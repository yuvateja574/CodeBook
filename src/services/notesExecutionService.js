
import {
    validateNote
} from "./syncService.js";

import {
    recordsEqual
} from "./conflictResolutionService.js";

import {
    prepareConditionalWrite
} from "./conditionalWriteService.js";

export const NOTES_EXECUTION_ENABLED = false;

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Validate a note synchronization plan

export function validateNotesExecutionPlan(plan) {

    if (!plan || typeof plan !== "object") {
        throw new Error("Invalid note plan.");
    }

    const noteId = plan.noteId ?? plan.key;

    if (
        typeof noteId !== "string" ||
        !UUID_PATTERN.test(noteId)
    ) {
        throw new Error("Invalid note ID.");
    }

    if (
        plan.category !== undefined &&
        plan.category !== "notes"
    ) {
        throw new Error("Invalid category.");
    }

    if (
        plan.key !== undefined &&
        plan.key !== noteId
    ) {
        throw new Error("Note key mismatch.");
    }

    if (plan.requiresReview !== false) {
        throw new Error(
            "Manual review is required."
        );
    }

    if (
        plan.action !== "upload" &&
        plan.action !== "download"
    ) {
        throw new Error(
            "Unsupported note operation."
        );
    }

    if (plan.local !== null) {

        if (
            !validateNote(plan.local) ||
            plan.local.id !== noteId
        ) {
            throw new Error("Invalid local note.");
        }
    }

    if (plan.remote !== null) {

        if (
            !plan.remote ||
            plan.remote.noteId !== noteId ||
            plan.remote.deleted !== false ||
            !validateNote(plan.remote.note) ||
            plan.remote.note.id !== noteId ||
            !Number.isSafeInteger(
                plan.remote.revision
            ) ||
            plan.remote.revision < 1
        ) {
            throw new Error(
                "Invalid cloud note."
            );
        }
    }

    if (
        plan.expectedRevision !==
        (plan.remote?.revision ?? null)
    ) {
        throw new Error(
            "Cloud revision mismatch."
        );
    }

    if (
        plan.action === "upload" &&
        !plan.local
    ) {
        throw new Error(
            "Local note is missing."
        );
    }

    if (
        plan.action === "download" &&
        !plan.remote
    ) {
        throw new Error(
            "Cloud note is missing."
        );
    }

    return noteId;
}

// Prepare local notes after a download.
// This function does not modify storage.

export function prepareNotesDownload({

    notes,

    noteId,

    expectedLocal,

    cloudNote

}) {

    if (
        !Array.isArray(notes) ||
        !notes.every(validateNote)
    ) {
        throw new Error(
            "Invalid local notes collection."
        );
    }

    const ids = new Set(
        notes.map(note => note.id)
    );

    if (ids.size !== notes.length) {
        throw new Error(
            "Duplicate local note IDs."
        );
    }

    if (
        !validateNote(cloudNote) ||
        cloudNote.id !== noteId
    ) {
        throw new Error(
            "Invalid downloaded note."
        );
    }

    const current = notes.find(
        note => note.id === noteId
    ) ?? null;

    if (!recordsEqual(
        current,
        expectedLocal
    )) {
        throw new Error(
            "Local note changed. Refresh preview."
        );
    }

    const nextNotes = structuredClone(notes);

    const index = nextNotes.findIndex(
        note => note.id === noteId
    );

    if (index === -1) {

        nextNotes.push(
            structuredClone(cloudNote)
        );

    } else {

        nextNotes[index] =
            structuredClone(cloudNote);
    }

    return {

        notes: nextNotes,

        noteId,

        operation:
            index === -1 ? "insert" : "replace",

        mode: "preview",

        applied: false
    };
}

// Account-specific notes execution service

export function createNotesExecutionService({

    syncService,

    notesSync

} = {}) {

    if (!syncService || !notesSync) {
        throw new Error(
            "Synchronization dependencies required."
        );
    }

    async function prepare(plan) {

        const originalPlan =
            structuredClone(plan);

        const noteId =
            validateNotesExecutionPlan(
                originalPlan
            );

        const userId =
            await syncService.verifyAccount();

        const cloud =
            await notesSync.readCloudNote(noteId);

        if (
            await syncService.verifyAccount() !==
            userId
        ) {
            throw new Error(
                "Account changed during preparation."
            );
        }

        if (!recordsEqual(
            cloud,
            originalPlan.remote
        )) {
            throw new Error(
                "Cloud note changed. Refresh preview."
            );
        }

        const notes =
            syncService.getLocalSnapshot().notes;

        if (
            !Array.isArray(notes) ||
            !notes.every(validateNote)
        ) {
            throw new Error(
                "Invalid local notes collection."
            );
        }

        if (
            new Set(notes.map(n => n.id)).size
            !== notes.length
        ) {
            throw new Error(
                "Duplicate local note IDs."
            );
        }

        const local = notes.find(
            note => note.id === noteId
        ) ?? null;

        if (!recordsEqual(
            local,
            originalPlan.local
        )) {
            throw new Error(
                "Local note changed. Refresh preview."
            );
        }

        if (originalPlan.action === "upload") {

            const writePlan =
                prepareConditionalWrite({

                    userId,

                    category: "notes",

                    key: noteId,

                    record: local,

                    expectedRevision:
                        originalPlan.expectedRevision
                });

            return {

                action: "upload",

                noteId,

                writePlan,

                mode: "preview",

                applied: false
            };
        }

        const downloadPlan =
            prepareNotesDownload({

                notes,

                noteId,

                expectedLocal:
                    originalPlan.local,

                cloudNote: cloud.note
            });

        return {

            action: "download",

            noteId,

            downloadPlan,

            expectedRevision:
                originalPlan.expectedRevision,

            mode: "preview",

            applied: false
        };
    }

    async function execute() {

        throw new Error(
            "Live notes synchronization is disabled."
        );
    }

    return Object.freeze({

        prepare,

        execute
    });
}
