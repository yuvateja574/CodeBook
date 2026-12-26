
export const SYNC_ACTIONS = Object.freeze({

    MATCHING: "matching",

    UPLOAD: "upload",

    DOWNLOAD: "download",

    DELETE_LOCAL: "delete-local",

    DELETE_CLOUD: "delete-cloud",

    CONFLICT: "conflict",

    NO_ACTION: "no-action"

});

// Normalize JSON object keys for comparison

function normalize(value) {

    if (Array.isArray(value)) {

        return value.map(normalize);
    }

    if (value !== null &&
        typeof value === "object") {

        return Object.fromEntries(

            Object.keys(value)
                .sort()
                .map(key => [

                    key,

                    normalize(value[key])

                ])
        );
    }

    return value;
}

// Compare JSON-compatible records

export function recordsEqual(first, second) {

    return JSON.stringify(normalize(first)) ===
        JSON.stringify(normalize(second));
}

// Create a synchronization decision

function decision(action, reason) {

    return {

        action,

        reason,

        requiresReview:
            action === SYNC_ACTIONS.CONFLICT

    };
}

// Compare local, cloud and previous versions

export function resolveRecordConflict({

    local = null,

    cloud = null,

    base = null,

    hasBase = false,

    cloudDeleted = false

} = {}) {

    const remote = cloudDeleted
        ? null
        : cloud;

    // Deleted cloud record with a local copy

    if (
        cloudDeleted &&
        local !== null &&
        !hasBase
    ) {

        return decision(

            SYNC_ACTIONS.CONFLICT,

            "Cloud record was previously deleted."
        );
    }

    // Both versions are identical

    if (recordsEqual(local, remote)) {

        return decision(

            local === null
                ? SYNC_ACTIONS.NO_ACTION
                : SYNC_ACTIONS.MATCHING,

            "Local and cloud versions match."
        );
    }

    // First synchronization

    if (!hasBase) {

        if (
            local !== null &&
            remote === null
        ) {

            return decision(

                SYNC_ACTIONS.UPLOAD,

                "Record exists only locally."
            );
        }

        if (
            local === null &&
            remote !== null
        ) {

            return decision(

                SYNC_ACTIONS.DOWNLOAD,

                "Record exists only in the cloud."
            );
        }

        return decision(

            SYNC_ACTIONS.CONFLICT,

            "Different versions without sync history."
        );
    }

    // Detect changes since previous synchronization

    const localChanged =
        !recordsEqual(local, base);

    const cloudChanged =
        !recordsEqual(remote, base);

    // Both versions changed

    if (localChanged && cloudChanged) {

        return decision(

            SYNC_ACTIONS.CONFLICT,

            "Both versions changed since the last sync."
        );
    }

    // Only local version changed

    if (localChanged && !cloudChanged) {

        return decision(

            local === null
                ? SYNC_ACTIONS.DELETE_CLOUD
                : SYNC_ACTIONS.UPLOAD,

            "Only the local version changed."
        );
    }

    // Only cloud version changed

    if (!localChanged && cloudChanged) {

        return decision(

            remote === null
                ? SYNC_ACTIONS.DELETE_LOCAL
                : SYNC_ACTIONS.DOWNLOAD,

            "Only the cloud version changed."
        );
    }

    return decision(

        SYNC_ACTIONS.CONFLICT,

        "Unable to determine a safe resolution."
    );
}

// Available manual conflict resolution choices

export function getConflictOptions(category) {

    const options = [

        {
            id: "keep-local",
            label: "Keep Local Version"
        },

        {
            id: "keep-cloud",
            label: "Keep Cloud Version"
        },

        {
            id: "skip",
            label: "Resolve Later"
        }
    ];

    // Notes can be duplicated with a new ID.
    // Bookmarks and progress have unique lesson keys.

    if (category === "notes") {

        options.splice(2, 0, {

            id: "keep-both",

            label: "Keep Both Versions"

        });
    }

    return options;
}

// Summarize synchronization decisions

export function getResolutionStatistics(
    decisions = []
) {

    if (!Array.isArray(decisions)) {

        throw new Error(
            "Invalid synchronization decisions."
        );
    }

    const statistics = {

        total: decisions.length,

        matching: 0,

        uploads: 0,

        downloads: 0,

        localDeletions: 0,

        cloudDeletions: 0,

        conflicts: 0,

        unchanged: 0

    };

    for (const item of decisions) {

        switch (item.action) {

            case SYNC_ACTIONS.MATCHING:

                statistics.matching++;
                break;

            case SYNC_ACTIONS.UPLOAD:

                statistics.uploads++;
                break;

            case SYNC_ACTIONS.DOWNLOAD:

                statistics.downloads++;
                break;

            case SYNC_ACTIONS.DELETE_LOCAL:

                statistics.localDeletions++;
                break;

            case SYNC_ACTIONS.DELETE_CLOUD:

                statistics.cloudDeletions++;
                break;

            case SYNC_ACTIONS.CONFLICT:

                statistics.conflicts++;
                break;

            case SYNC_ACTIONS.NO_ACTION:

                statistics.unchanged++;
                break;

            default:

                throw new Error(
                    "Unknown synchronization action."
                );
        }
    }

    return statistics;
}
