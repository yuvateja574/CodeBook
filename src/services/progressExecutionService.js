
import {
    validateProgress
} from "./syncService.js";

import {
    recordsEqual
} from "./conflictResolutionService.js";

import {
    prepareConditionalWrite
} from "./conditionalWriteService.js";

export const PROGRESS_EXECUTION_ENABLED = false;

// Validate progress synchronization plan

export function validateProgressExecutionPlan(plan) {

    if (
        !plan ||
        typeof plan !== "object" ||
        Array.isArray(plan)
    ) {
        throw new Error("Invalid progress plan.");
    }

    if (plan.category !== "progress") {
        throw new Error("Invalid category.");
    }

    const lessonId = plan.lessonId ?? plan.key;

    if (!validateProgress(lessonId)) {
        throw new Error("Invalid lesson ID.");
    }

    if (plan.key !== lessonId) {
        throw new Error("Lesson key mismatch.");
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
            "Unsupported progress operation."
        );
    }

    if (
        plan.local !== true &&
        plan.local !== null
    ) {
        throw new Error(
            "Invalid local completion status."
        );
    }

    if (plan.remote !== null) {

        if (
            !plan.remote ||
            plan.remote.lessonId !== lessonId ||
            plan.remote.completed !== true ||
            !Number.isSafeInteger(
                plan.remote.revision
            ) ||
            plan.remote.revision < 1
        ) {
            throw new Error(
                "Invalid or incomplete cloud record."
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

    // Only new completed lessons can be uploaded
    // automatically in this preparation layer.

    if (plan.action === "upload") {

        if (plan.local !== true) {
            throw new Error(
                "Local lesson is not completed."
            );
        }

        if (plan.remote !== null) {
            throw new Error(
                "Cloud record already exists."
            );
        }
    }

    if (plan.action === "download") {

        if (!plan.remote) {
            throw new Error(
                "Cloud progress is missing."
            );
        }

        if (plan.local !== null) {
            throw new Error(
                "Local lesson is already completed."
            );
        }
    }

    return lessonId;
}

// Validate local progress collection

function validateCollection(progress) {

    if (
        !Array.isArray(progress) ||
        !progress.every(validateProgress)
    ) {
        throw new Error(
            "Invalid local progress collection."
        );
    }

    if (
        new Set(progress).size !== progress.length
    ) {
        throw new Error(
            "Duplicate completed lessons."
        );
    }
}

// Prepare downloaded progress in memory

export function prepareProgressDownload({

    progress,

    lessonId,

    expectedLocal,

    cloudProgress

}) {

    validateCollection(progress);

    if (!validateProgress(lessonId)) {
        throw new Error("Invalid lesson ID.");
    }

    if (
        !cloudProgress ||
        cloudProgress.lessonId !== lessonId ||
        cloudProgress.completed !== true ||
        !Number.isSafeInteger(
            cloudProgress.revision
        ) ||
        cloudProgress.revision < 1
    ) {
        throw new Error(
            "Invalid downloaded progress."
        );
    }

    const current = progress.includes(lessonId)
        ? true
        : null;

    if (current !== expectedLocal) {
        throw new Error(
            "Local progress changed. Refresh preview."
        );
    }

    const nextProgress = [...progress];

    if (!nextProgress.includes(lessonId)) {

        nextProgress.push(lessonId);
    }

    return {

        progress: nextProgress,

        lessonId,

        operation:
            current === true
                ? "unchanged"
                : "insert",

        mode: "preview",

        applied: false
    };
}

// Create account-specific execution service

export function createProgressExecutionService({

    syncService,

    progressSync

} = {}) {

    if (
        !syncService ||
        !progressSync
    ) {
        throw new Error(
            "Synchronization dependencies required."
        );
    }

    async function prepare(plan) {

        const originalPlan =
            structuredClone(plan);

        const lessonId =
            validateProgressExecutionPlan(
                originalPlan
            );

        const userId =
            await syncService.verifyAccount();

        const cloud =
            await progressSync.readCloudProgress(
                lessonId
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
                "Cloud progress changed. Refresh preview."
            );
        }

        const progress =
            syncService.getLocalSnapshot().progress;

        validateCollection(progress);

        const local = progress.includes(lessonId)
            ? true
            : null;

        if (local !== originalPlan.local) {
            throw new Error(
                "Local progress changed. Refresh preview."
            );
        }

        if (originalPlan.action === "upload") {

            const writePlan =
                prepareConditionalWrite({

                    userId,

                    category: "progress",

                    key: lessonId,

                    record: true,

                    expectedRevision:
                        originalPlan.expectedRevision
                });

            return {

                action: "upload",

                lessonId,

                writePlan,

                mode: "preview",

                applied: false
            };
        }

        const downloadPlan =
            prepareProgressDownload({

                progress,

                lessonId,

                expectedLocal:
                    originalPlan.local,

                cloudProgress: cloud
            });

        return {

            action: "download",

            lessonId,

            downloadPlan,

            expectedRevision:
                originalPlan.expectedRevision,

            mode: "preview",

            applied: false
        };
    }

    async function execute() {

        throw new Error(
            "Live progress synchronization is disabled."
        );
    }

    return Object.freeze({

        prepare,

        execute
    });
}
