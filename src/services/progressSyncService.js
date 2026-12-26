
import {
    SYNC_ACTIONS,
    recordsEqual,
    resolveRecordConflict
} from "./conflictResolutionService.js";

const TABLE = "codebook_progress";

export const PROGRESS_CLOUD_WRITES_ENABLED = false;

// Validate lesson ID

function validateLessonId(lessonId) {

    return typeof lessonId === "string" &&
        lessonId.length >= 1 &&
        lessonId.length <= 200;
}

// Validate cloud revision

function validRevision(revision) {

    return Number.isSafeInteger(revision) &&
        revision >= 1;
}

// Create an individual progress synchronization plan

export function createProgressSyncPlan({

    lessonId,

    local = null,

    remote = null,

    history = null

}) {

    if (!validateLessonId(lessonId)) {

        throw new Error(
            "Invalid lesson ID."
        );
    }

    // Local progress uses true for completed
    // and null for absent or incomplete.

    if (local !== true && local !== null) {

        throw new Error(
            "Invalid local completion status."
        );
    }

    if (remote !== null) {

        if (
            remote.lessonId !== lessonId ||
            typeof remote.completed !== "boolean" ||
            !validRevision(remote.revision)
        ) {

            throw new Error(
                "Invalid cloud progress record."
            );
        }
    }

    if (history !== null) {

        if (
            history.category !== "progress" ||
            history.key !== lessonId ||
            !validRevision(history.revision) ||
            typeof history.deleted !== "boolean"
        ) {

            throw new Error(
                "Invalid progress synchronization history."
            );
        }

        if (
            history.deleted
                ? history.base !== null
                : history.base !== true
        ) {

            throw new Error(
                "Invalid progress base version."
            );
        }
    }

    const cloudValue =
        remote?.completed === true
            ? true
            : null;

    const result = resolveRecordConflict({

        local,

        cloud: cloudValue,

        base: history?.base ?? null,

        hasBase: history !== null,

        cloudDeleted:
            remote?.completed === false

    });

    let requiresReview =
        result.requiresReview;

    const reviewReasons = [];

    if (result.requiresReview) {

        reviewReasons.push(result.reason);
    }

    // Never automatically remove completed lessons.

    if (
        result.action === SYNC_ACTIONS.DELETE_LOCAL ||
        result.action === SYNC_ACTIONS.DELETE_CLOUD
    ) {

        requiresReview = true;

        reviewReasons.push(
            "Completion removal requires manual review."
        );
    }

    // Previously synchronized cloud record disappeared.

    if (history && !remote) {

        requiresReview = true;

        reviewReasons.push(
            "Previously synchronized cloud record is missing."
        );
    }

    // Cloud revision moved backwards.

    if (
        history &&
        remote &&
        remote.revision < history.revision
    ) {

        requiresReview = true;

        reviewReasons.push(
            "Cloud revision is older than synchronization history."
        );
    }

    // Same revision but different completion status.

    if (
        history &&
        remote &&
        remote.revision === history.revision &&
        !recordsEqual(history.base, cloudValue)
    ) {

        requiresReview = true;

        reviewReasons.push(
            "Unexpected completion status at the same revision."
        );
    }

    // Restoring incomplete cloud progress needs review.

    if (
        remote?.completed === false &&
        local === true
    ) {

        requiresReview = true;

        reviewReasons.push(
            "Local lesson is completed but cloud lesson is incomplete."
        );
    }

    return {

        category: "progress",

        key: lessonId,

        lessonId,

        action: result.action,

        reason: result.reason,

        requiresReview,

        reviewReasons,

        local,

        remote: structuredClone(remote),

        expectedRevision:
            remote?.revision ?? null,

        mode: "preview"

    };
}

// Create account-specific progress sync service

export function createProgressSyncService({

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

    // Prevent duplicate lesson records.

    function createUniqueMap(records, getKey) {

        const map = new Map();

        for (const record of records) {

            const key = getKey(record);

            if (!validateLessonId(key)) {

                throw new Error(
                    "Invalid progress record key."
                );
            }

            if (map.has(key)) {

                throw new Error(
                    "Duplicate progress record."
                );
            }

            map.set(key, record);
        }

        return map;
    }

    // Generate synchronization plans.

    async function getSyncPlans() {

        const userId =
            await syncService.verifyAccount();

        const localProgress =
            syncService.getLocalSnapshot().progress;

        const history =
            metadataService.getCategoryRecords(
                "progress"
            );

        const cloudProgress =
            await syncService.getCloudProgress();

        const localMap = createUniqueMap(

            localProgress,

            lessonId => lessonId

        );

        const cloudMap = createUniqueMap(

            cloudProgress,

            record => record.lessonId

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

        for (const lessonId of keys) {

            plans.push(

                createProgressSyncPlan({

                    lessonId,

                    local: localMap.has(lessonId)
                        ? true
                        : null,

                    remote:
                        cloudMap.get(lessonId) ?? null,

                    history:
                        historyMap.get(lessonId) ?? null

                })
            );
        }

        // Verify that the account has not changed.

        if (
            await syncService.verifyAccount() !==
            userId
        ) {

            throw new Error(
                "Account changed during planning."
            );
        }

        // Verify that local progress has not changed.

        if (!recordsEqual(

            localProgress,

            syncService.getLocalSnapshot().progress

        )) {

            throw new Error(
                "Local progress changed. Refresh preview."
            );
        }

        // Verify synchronization history.

        if (!recordsEqual(

            history,

            metadataService.getCategoryRecords(
                "progress"
            )

        )) {

            throw new Error(
                "Sync history changed. Refresh preview."
            );
        }

        return {

            plans,

            total: plans.length,

            localCompleted:
                localProgress.length,

            cloudCompleted:
                cloudProgress.filter(
                    record => record.completed
                ).length,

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

    // Retrieve one cloud progress record.

    async function readCloudProgress(lessonId) {

        if (!validateLessonId(lessonId)) {

            throw new Error(
                "Invalid lesson ID."
            );
        }

        const userId =
            await syncService.verifyAccount();

        const { data, error } = await supabase

            .from(TABLE)

            .select(
                "user_id,lesson_id,completed,revision,updated_at"
            )

            .eq("user_id", userId)

            .eq("lesson_id", lessonId)

            .maybeSingle();

        if (error) {

            throw new Error(
                "Unable to retrieve cloud progress."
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
            data.lesson_id !== lessonId ||
            typeof data.completed !== "boolean" ||
            !validRevision(data.revision)
        ) {

            throw new Error(
                "Invalid cloud progress record."
            );
        }

        return {

            lessonId: data.lesson_id,

            completed: data.completed,

            revision: data.revision,

            updatedAt: data.updated_at

        };
    }

    // Cloud writes remain disabled.

    async function uploadProgress() {

        throw new Error(

            "Cloud writes are disabled until " +
            "security and revision tests are complete."

        );
    }

    return Object.freeze({

        getSyncPlans,

        readCloudProgress,

        uploadProgress

    });
}
