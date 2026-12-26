
import {
    recordsEqual
} from "./conflictResolutionService.js";

import {
    createSyncMetadataService
} from "./syncMetadataStorage.js";

import {
    createNotesService
} from "./accountNotesStorage.js";

import {
    createBookmarkService
} from "./accountBookmarkStorage.js";

import {
    createProgressService
} from "./accountProgressStorage.js";

import {
    validateNote,
    validateBookmark,
    validateProgress
} from "./syncService.js";

export const CHANGE_TYPES = Object.freeze({

    CREATED: "created",

    MODIFIED: "modified",

    REMOVED: "removed",

    UNCHANGED: "unchanged",

    RESTORED: "restored"

});

const CATEGORIES = [
    "notes",
    "bookmarks",
    "progress"
];

// Identify the unique record key

function getRecordKey(category, record) {

    switch (category) {

        case "notes":

            if (!validateNote(record)) {

                throw new Error(
                    "Invalid local note."
                );
            }

            return record.id;

        case "bookmarks":

            if (!validateBookmark(record)) {

                throw new Error(
                    "Invalid local bookmark."
                );
            }

            return JSON.stringify([
                record.subjectId,
                record.lessonId
            ]);

        case "progress":

            if (!validateProgress(record)) {

                throw new Error(
                    "Invalid lesson ID."
                );
            }

            return record;

        default:

            throw new Error(
                "Invalid change tracking category."
            );
    }
}

// Compare current record with synchronized base

export function detectRecordChange({

    local = null,

    base = null,

    hasBase = false

} = {}) {

    if (!hasBase) {

        return local === null

            ? CHANGE_TYPES.UNCHANGED

            : CHANGE_TYPES.CREATED;
    }

    if (recordsEqual(local, base)) {

        return CHANGE_TYPES.UNCHANGED;
    }

    if (local === null) {

        return CHANGE_TYPES.REMOVED;
    }

    if (base === null) {

        return CHANGE_TYPES.RESTORED;
    }

    return CHANGE_TYPES.MODIFIED;
}

// Calculate change statistics

export function summarizeChanges(changes) {

    if (!Array.isArray(changes)) {

        throw new Error(
            "Invalid change records."
        );
    }

    const statistics = {

        total: changes.length,

        created: 0,

        modified: 0,

        removed: 0,

        restored: 0,

        unchanged: 0,

        pending: 0

    };

    for (const change of changes) {

        if (
            !Object.values(CHANGE_TYPES)
                .includes(change.type)
        ) {

            throw new Error(
                "Unknown change type."
            );
        }

        statistics[change.type]++;

        if (
            change.type !==
            CHANGE_TYPES.UNCHANGED
        ) {

            statistics.pending++;
        }
    }

    return statistics;
}

// Create account-specific tracking service

export function createChangeTrackingService(storage) {

    if (!storage) {

        throw new Error(
            "Account storage is required."
        );
    }

    const metadataService =
        createSyncMetadataService(storage);

    const notesService =
        createNotesService(storage);

    const bookmarkService =
        createBookmarkService(storage);

    const progressService =
        createProgressService(storage);

    function isAvailable() {

        return metadataService.isAvailable();
    }

    function requireAccount() {

        if (!isAvailable()) {

            throw new Error(
                "Change tracking requires a web account."
            );
        }
    }

    // Read current learning records

    function getLocalRecords(category) {

        requireAccount();

        switch (category) {

            case "notes":

                return notesService.getNotes();

            case "bookmarks":

                return bookmarkService.getBookmarks();

            case "progress":

                return progressService.getProgress();

            default:

                throw new Error(
                    "Invalid category."
                );
        }
    }

    // Detect changes in one category

    function getCategoryChanges(category) {

        requireAccount();

        const records =
            getLocalRecords(category);

        if (!Array.isArray(records)) {

            throw new Error(
                "Invalid local records."
            );
        }

        const metadata =
            metadataService.getCategoryRecords(
                category
            );

        const localMap = new Map();

        for (const record of records) {

            const key =
                getRecordKey(category, record);

            if (localMap.has(key)) {

                throw new Error(
                    "Duplicate local record key."
                );
            }

            localMap.set(

                key,

                category === "progress"
                    ? true
                    : record

            );
        }

        const baseMap = new Map(

            metadata.map(entry => [

                entry.key,

                entry

            ])
        );

        const keys = new Set([

            ...localMap.keys(),

            ...baseMap.keys()

        ]);

        const changes = [];

        for (const key of keys) {

            const local =
                localMap.get(key) ?? null;

            const previous =
                baseMap.get(key) ?? null;

            const base =
                previous?.base ?? null;

            const type = detectRecordChange({

                local,

                base,

                hasBase: previous !== null

            });

            changes.push({

                category,

                key,

                type,

                local,

                base,

                hasBase: previous !== null,

                revision:
                    previous?.revision ?? null,

                previouslyDeleted:
                    previous?.deleted ?? false,

                requiresReview:

                    type === CHANGE_TYPES.REMOVED ||

                    type === CHANGE_TYPES.RESTORED

            });
        }

        return changes;
    }

    // Retrieve all detected changes

    function getAllChanges() {

        requireAccount();

        return CATEGORIES.flatMap(

            category =>
                getCategoryChanges(category)

        );
    }

    // Retrieve pending changes

    function getPendingChanges() {

        return getAllChanges().filter(

            change =>
                change.type !==
                CHANGE_TYPES.UNCHANGED

        );
    }

    // Generate change tracking statistics

    function getStatistics() {

        const changes = getAllChanges();

        return {

            ...summarizeChanges(changes),

            categories: {

                notes: summarizeChanges(

                    changes.filter(
                        item =>
                            item.category === "notes"
                    )

                ),

                bookmarks: summarizeChanges(

                    changes.filter(
                        item =>
                            item.category === "bookmarks"
                    )

                ),

                progress: summarizeChanges(

                    changes.filter(
                        item =>
                            item.category === "progress"
                    )

                )

            },

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }

    return Object.freeze({

        isAvailable,

        getLocalRecords,

        getCategoryChanges,

        getAllChanges,

        getPendingChanges,

        getStatistics

    });
}
