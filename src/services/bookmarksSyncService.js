
import {
    validateBookmark
} from "./syncService.js";

import {
    SYNC_ACTIONS,
    recordsEqual,
    resolveRecordConflict
} from "./conflictResolutionService.js";

const TABLE = "codebook_bookmarks";

export const BOOKMARK_CLOUD_WRITES_ENABLED = false;

// Validate cloud revision

function validRevision(value) {

    return Number.isSafeInteger(value) &&
        value >= 1;
}

// Generate unique bookmark key

export function getBookmarkKey(bookmark) {

    if (!validateBookmark(bookmark)) {

        throw new Error(
            "Invalid bookmark record."
        );
    }

    return JSON.stringify([

        bookmark.subjectId,

        bookmark.lessonId

    ]);
}

// Validate and decode bookmark key

export function parseBookmarkKey(key) {

    if (typeof key !== "string") {

        throw new Error("Invalid bookmark key.");
    }

    const parts = JSON.parse(key);

    if (
        !Array.isArray(parts) ||
        parts.length !== 2 ||
        typeof parts[0] !== "string" ||
        typeof parts[1] !== "string" ||
        parts[0].length < 1 ||
        parts[0].length > 100 ||
        parts[1].length < 1 ||
        parts[1].length > 200 ||
        JSON.stringify(parts) !== key
    ) {

        throw new Error("Invalid bookmark key.");
    }

    return {

        subjectId: parts[0],

        lessonId: parts[1]

    };
}

// Normalize bookmark content.
// Device-specific IDs and creation dates
// are excluded from conflict comparison.

function comparableBookmark(bookmark) {

    if (bookmark === null) return null;

    return {

        subjectId: bookmark.subjectId,

        subjectName: bookmark.subjectName ?? "",

        lessonId: bookmark.lessonId,

        title: bookmark.title,

        chapter: bookmark.chapter ?? "",

        color: bookmark.color ?? ""

    };
}

// Create an individual synchronization plan

export function createBookmarkSyncPlan({

    key,

    local = null,

    remote = null,

    history = null

}) {

    parseBookmarkKey(key);

    if (
        local !== null &&
        getBookmarkKey(local) !== key
    ) {

        throw new Error(
            "Local bookmark key does not match."
        );
    }

    if (remote !== null) {

        if (
            remote.key !== key ||
            !validRevision(remote.revision) ||
            typeof remote.deleted !== "boolean"
        ) {

            throw new Error(
                "Invalid cloud bookmark metadata."
            );
        }

        if (
            !remote.deleted &&
            getBookmarkKey(remote.bookmark) !== key
        ) {

            throw new Error(
                "Invalid cloud bookmark content."
            );
        }
    }

    if (history !== null) {

        if (
            history.category !== "bookmarks" ||
            history.key !== key ||
            !validRevision(history.revision) ||
            typeof history.deleted !== "boolean"
        ) {

            throw new Error(
                "Invalid bookmark synchronization history."
            );
        }

        if (
            history.deleted
                ? history.base !== null
                : getBookmarkKey(history.base) !== key
        ) {

            throw new Error(
                "Invalid bookmark base version."
            );
        }
    }

    const result = resolveRecordConflict({

        local: comparableBookmark(local),

        cloud: remote?.deleted
            ? null
            : comparableBookmark(
                remote?.bookmark ?? null
            ),

        base: comparableBookmark(
            history?.base ?? null
        ),

        hasBase: history !== null,

        cloudDeleted: remote?.deleted ?? false

    });

    let requiresReview =
        result.requiresReview;

    // Never automatically propagate deletions

    if (
        result.action === SYNC_ACTIONS.DELETE_LOCAL ||
        result.action === SYNC_ACTIONS.DELETE_CLOUD
    ) {

        requiresReview = true;
    }

    // Previously synchronized record disappeared

    if (history && !remote) {

        requiresReview = true;
    }

    // Reject stale cloud revisions

    if (
        history &&
        remote &&
        remote.revision < history.revision
    ) {

        requiresReview = true;
    }

    // Same revision but different cloud content

    if (
        history &&
        remote &&
        remote.revision === history.revision &&
        !recordsEqual(

            comparableBookmark(history.base),

            remote.deleted
                ? null
                : comparableBookmark(remote.bookmark)

        )
    ) {

        requiresReview = true;
    }

    // Restoration requires manual review

    if (remote?.deleted && local !== null) {

        requiresReview = true;
    }

    return {

        key,

        category: "bookmarks",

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

// Account-specific bookmark sync service

export function createBookmarksSyncService({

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

    function createUniqueMap(records, getKey) {

        const map = new Map();

        for (const record of records) {

            const key = getKey(record);

            if (map.has(key)) {

                throw new Error(
                    "Duplicate bookmark record."
                );
            }

            map.set(key, record);
        }

        return map;
    }

    // Generate synchronization plans

    async function getSyncPlans() {

        const userId =
            await syncService.verifyAccount();

        const localBookmarks =
            syncService.getLocalSnapshot().bookmarks;

        const history =
            metadataService.getCategoryRecords(
                "bookmarks"
            );

        const cloudBookmarks =
            await syncService.getCloudBookmarks();

        const localMap = createUniqueMap(

            localBookmarks,

            getBookmarkKey

        );

        const cloudMap = createUniqueMap(

            cloudBookmarks,

            record => record.key

        );

        const historyMap = createUniqueMap(

            history,

            record => record.key

        );

        const keys = new Set([

            ...localMap.keys(),

            ...cloudMap.keys(),

            ...historyMap.keys()

        ]);

        const plans = [];

        for (const key of keys) {

            plans.push(

                createBookmarkSyncPlan({

                    key,

                    local:
                        localMap.get(key) ?? null,

                    remote:
                        cloudMap.get(key) ?? null,

                    history:
                        historyMap.get(key) ?? null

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

        if (!recordsEqual(

            localBookmarks,

            syncService.getLocalSnapshot().bookmarks

        )) {

            throw new Error(
                "Local bookmarks changed. Refresh preview."
            );
        }

        if (!recordsEqual(

            history,

            metadataService.getCategoryRecords(
                "bookmarks"
            )

        )) {

            throw new Error(
                "Sync history changed. Refresh preview."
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

            matching: plans.filter(

                plan =>
                    plan.action === SYNC_ACTIONS.MATCHING &&
                    !plan.requiresReview

            ).length,

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }

    // Retrieve a single cloud bookmark

    async function readCloudBookmark(key) {

        const {

            subjectId,

            lessonId

        } = parseBookmarkKey(key);

        const userId =
            await syncService.verifyAccount();

        const { data, error } = await supabase

            .from(TABLE)

            .select(
                "user_id,subject_id,lesson_id,data,deleted,revision,updated_at"
            )

            .eq("user_id", userId)

            .eq("subject_id", subjectId)

            .eq("lesson_id", lessonId)

            .maybeSingle();

        if (error) {

            throw new Error(
                "Unable to read cloud bookmark."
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
            data.subject_id !== subjectId ||
            data.lesson_id !== lessonId ||
            !validRevision(data.revision) ||
            typeof data.deleted !== "boolean"
        ) {

            throw new Error(
                "Invalid cloud bookmark."
            );
        }

        if (
            !data.deleted &&
            getBookmarkKey(data.data) !== key
        ) {

            throw new Error(
                "Invalid cloud bookmark content."
            );
        }

        return {

            key,

            bookmark: data.deleted
                ? null
                : data.data,

            deleted: data.deleted,

            revision: data.revision,

            updatedAt: data.updated_at

        };
    }

    // Cloud writes remain locked

    async function uploadBookmark() {

        throw new Error(

            "Cloud writes are disabled until " +
            "security and revision tests are complete."

        );
    }

    return Object.freeze({

        getSyncPlans,

        readCloudBookmark,

        uploadBookmark

    });
}
