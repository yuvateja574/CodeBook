
import {
    validateNote
} from "./syncService.js";

import {
    SYNC_ACTIONS,
    recordsEqual,
    resolveRecordConflict
} from "./conflictResolutionService.js";

const TABLE = "codebook_notes";

export const NOTES_CLOUD_WRITES_ENABLED = false;

function validRevision(value) {

    return Number.isSafeInteger(value) &&
        value >= 1;
}

export function createNoteSyncPlan({

    noteId,

    local = null,

    remote = null,

    history = null

}) {

    if (
        local !== null &&
        (
            !validateNote(local) ||
            local.id !== noteId
        )
    ) {

        throw new Error("Invalid local note.");
    }

    if (remote !== null) {

        if (
            remote.noteId !== noteId ||
            !validRevision(remote.revision) ||
            typeof remote.deleted !== "boolean"
        ) {

            throw new Error(
                "Invalid cloud note metadata."
            );
        }

        if (
            !remote.deleted &&
            (
                !validateNote(remote.note) ||
                remote.note.id !== noteId
            )
        ) {

            throw new Error(
                "Invalid cloud note content."
            );
        }
    }

    if (history !== null) {

        if (
            history.category !== "notes" ||
            history.key !== noteId ||
            !validRevision(history.revision)
        ) {

            throw new Error(
                "Invalid synchronization history."
            );
        }
    }

    const result = resolveRecordConflict({

        local,

        cloud: remote?.note ?? null,

        base: history?.base ?? null,

        hasBase: history !== null,

        cloudDeleted: remote?.deleted ?? false

    });

    let requiresReview =
        result.requiresReview;

    // Missing records do not prove intentional deletion.

    if (
        result.action === SYNC_ACTIONS.DELETE_LOCAL ||
        result.action === SYNC_ACTIONS.DELETE_CLOUD
    ) {

        requiresReview = true;
    }

    // Previously synchronized remote record disappeared.

    if (history && !remote) {

        requiresReview = true;
    }

    // Cloud revision moved backwards.

    if (
        history &&
        remote &&
        remote.revision < history.revision
    ) {

        requiresReview = true;
    }

    // Restoration of a deleted cloud note.

    if (remote?.deleted && local !== null) {

        requiresReview = true;
    }

    return {

        noteId,

        action: result.action,

        reason: result.reason,

        requiresReview,

        local: structuredClone(local),

        remote: structuredClone(remote),

        expectedRevision:
            remote?.revision ?? null,

        mode: "preview"

    };
}

// Prepare account-specific note synchronization

export function createNotesSyncService({

    syncService,

    metadataService,

    supabase

}) {

    if (
        !syncService ||
        !metadataService ||
        !supabase
    ) {

        throw new Error(
            "Synchronization dependencies are required."
        );
    }

    // Generate synchronization plans without writing data

    async function getSyncPlans() {

        const userId =
            await syncService.verifyAccount();

        const localNotes =
            syncService.getLocalSnapshot().notes;

        const cloudNotes =
            await syncService.getCloudNotes();

        const history =
            metadataService.getCategoryRecords(
                "notes"
            );

        const localMap = new Map(

            localNotes.map(note => [
                note.id,
                note
            ])
        );

        if (localMap.size !== localNotes.length) {

            throw new Error(
                "Duplicate local note IDs."
            );
        }

        const cloudMap = new Map(

            cloudNotes.map(record => [
                record.noteId,
                record
            ])
        );

        if (cloudMap.size !== cloudNotes.length) {

            throw new Error(
                "Duplicate cloud note IDs."
            );
        }

        const historyMap = new Map(

            history.map(record => [
                record.key,
                record
            ])
        );

        const keys = new Set([

            ...localMap.keys(),

            ...cloudMap.keys(),

            ...historyMap.keys()

        ]);

        const plans = [];

        for (const noteId of keys) {

            plans.push(

                createNoteSyncPlan({

                    noteId,

                    local:
                        localMap.get(noteId) ?? null,

                    remote:
                        cloudMap.get(noteId) ?? null,

                    history:
                        historyMap.get(noteId) ?? null

                })
            );
        }

        if (
            await syncService.verifyAccount() !==
            userId
        ) {

            throw new Error(
                "Account changed during planning."
            );
        }

        const currentNotes =
            syncService.getLocalSnapshot().notes;

        if (!recordsEqual(localNotes, currentNotes)) {

            throw new Error(
                "Local notes changed. Refresh the preview."
            );
        }

        if (!recordsEqual(
            history,
            metadataService.getCategoryRecords("notes")
        )) {

            throw new Error(
                "Sync history changed. Refresh the preview."
            );
        }

        return {

            plans,

            total: plans.length,

            reviewRequired: plans.filter(
                plan => plan.requiresReview
            ).length,

            uploads: plans.filter(
                plan =>
                    plan.action === SYNC_ACTIONS.UPLOAD &&
                    !plan.requiresReview
            ).length,

            downloads: plans.filter(
                plan =>
                    plan.action === SYNC_ACTIONS.DOWNLOAD &&
                    !plan.requiresReview
            ).length,

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }

    // Retrieve one validated cloud note

    async function readCloudNote(noteId) {

        const userId =
            await syncService.verifyAccount();

        const { data, error } = await supabase
            .from(TABLE)
            .select(
                "user_id,note_id,data,deleted,revision,updated_at"
            )
            .eq("user_id", userId)
            .eq("note_id", noteId)
            .maybeSingle();

        if (error) {

            throw new Error(
                "Unable to read cloud note."
            );
        }

        if (
            await syncService.verifyAccount() !==
            userId
        ) {

            throw new Error(
                "Account changed during download."
            );
        }

        if (data === null) return null;

        if (
            data.user_id !== userId ||
            data.note_id !== noteId ||
            !validRevision(data.revision) ||
            typeof data.deleted !== "boolean"
        ) {

            throw new Error(
                "Invalid cloud note."
            );
        }

        if (
            !data.deleted &&
            (
                !validateNote(data.data) ||
                data.data.id !== noteId
            )
        ) {

            throw new Error(
                "Invalid downloaded note."
            );
        }

        return {

            noteId: data.note_id,

            note: data.deleted
                ? null
                : data.data,

            deleted: data.deleted,

            revision: data.revision,

            updatedAt: data.updated_at

        };
    }

    // Cloud writes intentionally locked

    async function uploadNote() {

        throw new Error(

            "Cloud writes are disabled until " +
            "security and revision tests are complete."

        );
    }

    return Object.freeze({

        getSyncPlans,

        readCloudNote,

        uploadNote

    });
}
