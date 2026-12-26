
import {
    recordsEqual,
    getConflictOptions
} from "./conflictResolutionService.js";

export const CLOUD_SYNC_ENABLED = false;

export function createSyncManager({

    syncService,

    metadataService,

    notesSync,

    bookmarksSync,

    progressSync

}) {

    function isAvailable() {

        return Boolean(

            syncService?.isSyncAvailable() &&

            metadataService?.isAvailable() &&

            notesSync &&

            bookmarksSync &&

            progressSync

        );
    }

    function summarizePlans(plans) {

        return {

            total: plans.length,

            uploads: plans.filter(
                p => p.action === "upload" &&
                    !p.requiresReview
            ).length,

            downloads: plans.filter(
                p => p.action === "download" &&
                    !p.requiresReview
            ).length,

            matching: plans.filter(
                p => p.action === "matching" &&
                    !p.requiresReview
            ).length,

            unchanged: plans.filter(
                p => p.action === "no-action" &&
                    !p.requiresReview
            ).length,

            reviewRequired: plans.filter(
                p => p.requiresReview
            ).length

        };
    }

    async function generateSyncPlan() {

        if (!isAvailable()) {

            throw new Error(
                "Cloud synchronization is unavailable."
            );
        }

        const userId =
            await syncService.verifyAccount();

        const initialLocal =
            structuredClone(
                syncService.getLocalSnapshot()
            );

        const initialMetadata =
            structuredClone(
                metadataService.getMetadata()
            );

        const [
            notes,
            bookmarks,
            progress
        ] = await Promise.all([

            notesSync.getSyncPlans(),

            bookmarksSync.getSyncPlans(),

            progressSync.getSyncPlans()

        ]);

        if (
            await syncService.verifyAccount() !== userId
        ) {

            throw new Error(
                "Account changed during planning."
            );
        }

        if (!recordsEqual(

            initialLocal,

            syncService.getLocalSnapshot()

        )) {

            throw new Error(
                "Local data changed. Refresh the preview."
            );
        }

        if (!recordsEqual(

            initialMetadata,

            metadataService.getMetadata()

        )) {

            throw new Error(
                "Synchronization history changed."
            );
        }

        const categories = {

            notes: notes.plans.map(plan => ({

                ...plan,

                category: "notes",

                key: plan.noteId

            })),

            bookmarks: bookmarks.plans.map(plan => ({

                ...plan,

                category: "bookmarks"

            })),

            progress: progress.plans.map(plan => ({

                ...plan,

                category: "progress"

            }))

        };

        const allPlans = [

            ...categories.notes,

            ...categories.bookmarks,

            ...categories.progress

        ];

        const conflicts = allPlans

            .filter(plan => plan.requiresReview)

            .map(plan => ({

                ...plan,

                conflictId: JSON.stringify([

                    plan.category,

                    plan.key

                ]),

                options: getConflictOptions(
                    plan.category
                )

            }));

        return {

            planId: crypto.randomUUID(),

            categories: {

                notes: summarizePlans(
                    categories.notes
                ),

                bookmarks: summarizePlans(
                    categories.bookmarks
                ),

                progress: summarizePlans(
                    categories.progress
                )

            },

            totals: summarizePlans(allPlans),

            conflicts,

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }

    async function executeSync() {

        throw new Error(

            "Cloud synchronization execution " +
            "is currently disabled."

        );
    }

    return Object.freeze({

        isAvailable,

        generateSyncPlan,

        executeSync

    });
}
