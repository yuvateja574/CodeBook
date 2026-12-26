
import {
    validateNote,
    validateBookmark,
    validateProgress
} from "./syncService.js";

export const CONDITIONAL_WRITES_ENABLED = false;

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const TABLES = Object.freeze({
    notes: "codebook_notes",
    bookmarks: "codebook_bookmarks",
    progress: "codebook_progress"
});

export function validateExpectedRevision(revision) {

    if (revision === null) {
        return true;
    }

    return Number.isSafeInteger(revision) &&
        revision >= 1;
}

export function classifyWriteResult({

    affectedRows,

    expectedRevision

}) {

    if (!validateExpectedRevision(expectedRevision)) {
        throw new Error("Invalid expected revision.");
    }

    if (affectedRows === 0) {

        return {
            success: false,
            status: "conflict",
            requiresRefresh: true
        };
    }

    if (affectedRows !== 1) {

        throw new Error(
            "Unexpected number of affected records."
        );
    }

    return {
        success: true,
        status: "applied",
        requiresRefresh: false
    };
}

export function prepareConditionalWrite({

    userId,

    category,

    key,

    record,

    expectedRevision = null

}) {

    if (
        typeof userId !== "string" ||
        !UUID_PATTERN.test(userId)
    ) {
        throw new Error("Invalid account ID.");
    }

    if (!Object.hasOwn(TABLES, category)) {
        throw new Error("Invalid category.");
    }

    if (!validateExpectedRevision(expectedRevision)) {
        throw new Error("Invalid expected revision.");
    }

    let identity;
    let values;

    switch (category) {

        case "notes":

            if (
                !validateNote(record) ||
                record.id !== key ||
                !UUID_PATTERN.test(key)
            ) {
                throw new Error("Invalid note record.");
            }

            identity = {
                user_id: userId,
                note_id: key
            };

            values = {
                data: structuredClone(record),
                deleted: false
            };

            break;

        case "bookmarks":

            if (!validateBookmark(record)) {
                throw new Error("Invalid bookmark.");
            }

            if (
                key !== JSON.stringify([
                    record.subjectId,
                    record.lessonId
                ])
            ) {
                throw new Error("Bookmark key mismatch.");
            }

            identity = {
                user_id: userId,
                subject_id: record.subjectId,
                lesson_id: record.lessonId
            };

            values = {
                data: structuredClone(record),
                deleted: false
            };

            break;

        case "progress":

            if (
                !validateProgress(key) ||
                record !== true
            ) {
                throw new Error(
                    "Invalid progress record."
                );
            }

            identity = {
                user_id: userId,
                lesson_id: key
            };

            values = {
                completed: true
            };

            break;
    }

    const operation =
        expectedRevision === null
            ? "insert"
            : "conditional-update";

    const filters = {
        ...identity
    };

    if (expectedRevision !== null) {

        filters.revision = expectedRevision;

        // Do not silently restore deleted records.

        if (
            category === "notes" ||
            category === "bookmarks"
        ) {
            filters.deleted = false;
        }

        if (category === "progress") {
            filters.completed = true;
        }
    }

    return {

        category,

        key,

        table: TABLES[category],

        operation,

        expectedRevision,

        identity,

        filters,

        values,

        executionEnabled: false,

        mode: "preview"
    };
}

export function createConditionalWriteService({

    syncService

} = {}) {

    if (
        !syncService ||
        typeof syncService.verifyAccount !== "function"
    ) {
        throw new Error(
            "Synchronization service is required."
        );
    }

    async function prepare(operation) {

        const userId =
            await syncService.verifyAccount();

        const plan = prepareConditionalWrite({

            ...operation,

            userId

        });

        if (
            await syncService.verifyAccount() !== userId
        ) {
            throw new Error(
                "Account changed during preparation."
            );
        }

        return plan;
    }

    async function execute() {

        throw new Error(
            "Conditional database writes are disabled."
        );
    }

    return Object.freeze({

        prepare,

        execute

    });
}
