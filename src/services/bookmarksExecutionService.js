
import {
    validateBookmark
} from "./syncService.js";

import {
    getBookmarkKey,
    parseBookmarkKey
} from "./bookmarksSyncService.js";

import {
    recordsEqual
} from "./conflictResolutionService.js";

import {
    prepareConditionalWrite
} from "./conditionalWriteService.js";

export const BOOKMARKS_EXECUTION_ENABLED = false;

// Validate bookmark synchronization plan

export function validateBookmarksExecutionPlan(plan) {

    if (
        !plan ||
        typeof plan !== "object" ||
        Array.isArray(plan)
    ) {
        throw new Error("Invalid bookmark plan.");
    }

    if (plan.category !== "bookmarks") {

        throw new Error("Invalid category.");
    }

    const key = plan.key;

    parseBookmarkKey(key);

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
            "Unsupported bookmark operation."
        );
    }

    if (plan.local !== null) {

        if (
            !validateBookmark(plan.local) ||
            getBookmarkKey(plan.local) !== key
        ) {

            throw new Error(
                "Invalid local bookmark."
            );
        }
    }

    if (plan.remote !== null) {

        if (
            !plan.remote ||
            plan.remote.key !== key ||
            plan.remote.deleted !== false ||
            !validateBookmark(
                plan.remote.bookmark
            ) ||
            getBookmarkKey(
                plan.remote.bookmark
            ) !== key ||
            !Number.isSafeInteger(
                plan.remote.revision
            ) ||
            plan.remote.revision < 1
        ) {

            throw new Error(
                "Invalid cloud bookmark."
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
            "Local bookmark is missing."
        );
    }

    if (
        plan.action === "download" &&
        !plan.remote
    ) {

        throw new Error(
            "Cloud bookmark is missing."
        );
    }

    return key;
}

// Validate complete bookmark collection

function validateCollection(bookmarks) {

    if (
        !Array.isArray(bookmarks) ||
        !bookmarks.every(validateBookmark)
    ) {

        throw new Error(
            "Invalid local bookmark collection."
        );
    }

    const keys = bookmarks.map(
        bookmark => getBookmarkKey(bookmark)
    );

    if (
        new Set(keys).size !== keys.length
    ) {

        throw new Error(
            "Duplicate local bookmark keys."
        );
    }
}

// Prepare local download without saving

export function prepareBookmarksDownload({

    bookmarks,

    key,

    expectedLocal,

    cloudBookmark

}) {

    parseBookmarkKey(key);

    validateCollection(bookmarks);

    if (
        !validateBookmark(cloudBookmark) ||
        getBookmarkKey(cloudBookmark) !== key
    ) {

        throw new Error(
            "Invalid downloaded bookmark."
        );
    }

    const current = bookmarks.find(

        bookmark =>
            getBookmarkKey(bookmark) === key

    ) ?? null;

    if (!recordsEqual(
        current,
        expectedLocal
    )) {

        throw new Error(
            "Local bookmark changed. Refresh preview."
        );
    }

    const nextBookmarks =
        structuredClone(bookmarks);

    const index = nextBookmarks.findIndex(

        bookmark =>
            getBookmarkKey(bookmark) === key
    );

    const downloaded =
        structuredClone(cloudBookmark);

    // Preserve the existing local bookmark identity.

    if (index !== -1) {

        downloaded.id =
            nextBookmarks[index].id;

        downloaded.createdAt =
            nextBookmarks[index].createdAt;

        nextBookmarks[index] = downloaded;

    } else {

        // Generate a local ID to avoid ID collisions.

        downloaded.id = crypto.randomUUID();

        nextBookmarks.push(downloaded);
    }

    validateCollection(nextBookmarks);

    return {

        bookmarks: nextBookmarks,

        key,

        operation:
            index === -1 ? "insert" : "replace",

        mode: "preview",

        applied: false
    };
}

// Account-specific execution service

export function createBookmarksExecutionService({

    syncService,

    bookmarksSync

} = {}) {

    if (
        !syncService ||
        !bookmarksSync
    ) {

        throw new Error(
            "Synchronization dependencies required."
        );
    }

    async function prepare(plan) {

        const originalPlan =
            structuredClone(plan);

        const key =
            validateBookmarksExecutionPlan(
                originalPlan
            );

        const userId =
            await syncService.verifyAccount();

        const cloud =
            await bookmarksSync.readCloudBookmark(
                key
            );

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
                "Cloud bookmark changed. Refresh preview."
            );
        }

        const bookmarks =
            syncService.getLocalSnapshot().bookmarks;

        validateCollection(bookmarks);

        const local = bookmarks.find(

            bookmark =>
                getBookmarkKey(bookmark) === key

        ) ?? null;

        if (!recordsEqual(
            local,
            originalPlan.local
        )) {

            throw new Error(
                "Local bookmark changed. Refresh preview."
            );
        }

        if (originalPlan.action === "upload") {

            const writePlan =
                prepareConditionalWrite({

                    userId,

                    category: "bookmarks",

                    key,

                    record: local,

                    expectedRevision:
                        originalPlan.expectedRevision
                });

            return {

                action: "upload",

                key,

                writePlan,

                mode: "preview",

                applied: false
            };
        }

        const downloadPlan =
            prepareBookmarksDownload({

                bookmarks,

                key,

                expectedLocal:
                    originalPlan.local,

                cloudBookmark:
                    cloud.bookmark
            });

        return {

            action: "download",

            key,

            downloadPlan,

            expectedRevision:
                originalPlan.expectedRevision,

            mode: "preview",

            applied: false
        };
    }

    async function execute() {

        throw new Error(

            "Live bookmarks synchronization is disabled."

        );
    }

    return Object.freeze({

        prepare,

        execute
    });
}
