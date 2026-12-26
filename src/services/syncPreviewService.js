
function summarizeCategory(preview) {

    const conflicts = new Set([

        ...(preview.conflicts || []),

        ...(preview.deletedInCloud || []),

        ...(preview.incompleteInCloud || [])

    ]);

    return {

        local: preview.localCount,

        cloud: preview.cloudCount,

        matching: preview.matching.length,

        localOnly: preview.localOnly.length,

        cloudOnly: preview.cloudOnly.length,

        conflicts: conflicts.size

    };
}

export async function createAdvancedSyncPreview(
    syncService
) {

    if (
        !syncService ||
        !syncService.isSyncAvailable()
    ) {

        throw new Error(
            "Cloud synchronization is unavailable."
        );
    }

    const userId =
        await syncService.verifyAccount();

    const initialSnapshot = JSON.stringify(
        syncService.getLocalSnapshot()
    );

    // Retrieve category comparisons

    const [
        notes,
        bookmarks,
        progress
    ] = await Promise.all([

        syncService.getNotesSyncPreview(),

        syncService.getBookmarksSyncPreview(),

        syncService.getProgressSyncPreview()

    ]);

    // Verify account again

    const currentUserId =
        await syncService.verifyAccount();

    if (currentUserId !== userId) {

        throw new Error(
            "Account changed during synchronization."
        );
    }

    // Detect local changes during preview

    const finalSnapshot = JSON.stringify(
        syncService.getLocalSnapshot()
    );

    if (initialSnapshot !== finalSnapshot) {

        throw new Error(
            "Local records changed. Refresh the preview."
        );
    }

    const categories = {

        notes: summarizeCategory(notes),

        bookmarks: summarizeCategory(bookmarks),

        progress: summarizeCategory(progress)

    };

    const totals = {

        local: 0,

        cloud: 0,

        matching: 0,

        localOnly: 0,

        cloudOnly: 0,

        conflicts: 0

    };

    for (
        const category of Object.values(categories)
    ) {

        for (
            const key of Object.keys(totals)
        ) {

            totals[key] += category[key];

        }
    }

    return {

        categories,

        totals,

        checkedAt: new Date().toISOString(),

        mode: "read-only"

    };
}
