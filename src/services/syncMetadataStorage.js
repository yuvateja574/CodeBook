
export const SYNC_METADATA_KEY =
    "codebook-sync-metadata-v1";

export const SYNC_METADATA_VERSION = 1;

const CATEGORIES = [
    "notes",
    "bookmarks",
    "progress"
];

const MAX_RECORDS = 20000;

const MAX_BYTES = 2 * 1024 * 1024;

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isRecord(value) {

    return value !== null &&
        typeof value === "object" &&
        !Array.isArray(value);
}

function validateCategory(category) {

    if (!CATEGORIES.includes(category)) {

        throw new Error(
            "Invalid synchronization category."
        );
    }
}

function validateKey(category, key) {

    validateCategory(category);

    if (
        typeof key !== "string" ||
        !key.length ||
        key.length > 2000
    ) {

        throw new Error(
            "Invalid synchronization record key."
        );
    }

    if (category === "notes") {

        if (!UUID_PATTERN.test(key)) {

            throw new Error("Invalid note ID.");
        }
    }

    if (category === "progress") {

        if (key.length > 200) {

            throw new Error("Invalid lesson ID.");
        }
    }

    if (category === "bookmarks") {

        let parts;

        try {

            parts = JSON.parse(key);

        } catch {

            throw new Error(
                "Invalid bookmark key."
            );
        }

        if (
            !Array.isArray(parts) ||
            parts.length !== 2 ||
            typeof parts[0] !== "string" ||
            typeof parts[1] !== "string" ||
            !parts[0].length ||
            !parts[1].length ||
            parts[0].length > 100 ||
            parts[1].length > 200 ||
            JSON.stringify(parts) !== key
        ) {

            throw new Error(
                "Invalid bookmark key."
            );
        }
    }
}

function validateEntry(entry) {

    if (!isRecord(entry)) {

        throw new Error(
            "Invalid metadata record."
        );
    }

    validateKey(entry.category, entry.key);

    if (
        !Number.isSafeInteger(entry.revision) ||
        entry.revision < 1
    ) {

        throw new Error(
            "Invalid cloud revision."
        );
    }

    if (typeof entry.deleted !== "boolean") {

        throw new Error(
            "Invalid deletion status."
        );
    }

    if (entry.deleted) {

        if (entry.base !== null) {

            throw new Error(
                "Deleted records require a null base."
            );
        }

    } else if (entry.category === "progress") {

        if (entry.base !== true) {

            throw new Error(
                "Invalid progress base."
            );
        }

    } else {

        if (!isRecord(entry.base)) {

            throw new Error(
                "Invalid synchronized base record."
            );
        }

        if (
            entry.category === "notes" &&
            entry.base.id !== entry.key
        ) {

            throw new Error(
                "Note base ID does not match."
            );
        }

        if (
            entry.category === "bookmarks" &&
            JSON.stringify([
                entry.base.subjectId,
                entry.base.lessonId
            ]) !== entry.key
        ) {

            throw new Error(
                "Bookmark base key does not match."
            );
        }
    }

    if (
        typeof entry.syncedAt !== "string" ||
        !Number.isFinite(
            Date.parse(entry.syncedAt)
        )
    ) {

        throw new Error(
            "Invalid synchronization date."
        );
    }

    return entry;
}

function createEmptyMetadata() {

    return {

        version: SYNC_METADATA_VERSION,

        records: []

    };
}

function validateMetadata(metadata) {

    if (
        !isRecord(metadata) ||
        metadata.version !==
            SYNC_METADATA_VERSION ||
        !Array.isArray(metadata.records) ||
        metadata.records.length > MAX_RECORDS
    ) {

        throw new Error(
            "Invalid synchronization metadata."
        );
    }

    const seen = new Set();

    for (const entry of metadata.records) {

        validateEntry(entry);

        const identity = JSON.stringify([
            entry.category,
            entry.key
        ]);

        if (seen.has(identity)) {

            throw new Error(
                "Duplicate synchronization metadata."
            );
        }

        seen.add(identity);
    }

    return metadata;
}

// Create account-specific metadata service

export function createSyncMetadataService(storage) {

    if (!storage) {

        throw new Error(
            "Account storage is required."
        );
    }

    function isAvailable() {

        return typeof storage.scope === "string" &&
            storage.scope.startsWith("user:");
    }

    function requireAccount() {

        if (!isAvailable()) {

            throw new Error(
                "Synchronization history requires a web account."
            );
        }
    }

    // Read synchronization history

    function getMetadata() {

        requireAccount();

        const raw = storage.getItem(
            SYNC_METADATA_KEY
        );

        if (raw === null) {

            return createEmptyMetadata();
        }

        if (
            new TextEncoder().encode(raw).length >
            MAX_BYTES
        ) {

            throw new Error(
                "Synchronization metadata is too large."
            );
        }

        return validateMetadata(
            JSON.parse(raw)
        );
    }

    // Internal metadata persistence

    function saveMetadata(metadata) {

        requireAccount();

        validateMetadata(metadata);

        const serialized =
            JSON.stringify(metadata);

        if (
            new TextEncoder()
                .encode(serialized).length >
            MAX_BYTES
        ) {

            throw new Error(
                "Synchronization history storage limit reached."
            );
        }

        storage.setItem(
            SYNC_METADATA_KEY,
            serialized
        );

        return JSON.parse(serialized);
    }

    // Read one synchronized record

    function getRecord(category, key) {

        validateKey(category, key);

        return getMetadata().records.find(

            entry =>
                entry.category === category &&
                entry.key === key

        ) || null;
    }

    // Read records belonging to one category

    function getCategoryRecords(category) {

        validateCategory(category);

        return getMetadata().records.filter(

            entry => entry.category === category

        );
    }

    // Record a confirmed synchronized version.
    // Call only after successful sync verification.

    function saveRecord({

        category,

        key,

        base,

        revision,

        deleted = false

    }) {

        requireAccount();

        const entry = {

            category,

            key,

            base,

            revision,

            deleted,

            syncedAt: new Date().toISOString()

        };

        validateEntry(entry);

        const metadata = getMetadata();

        const index = metadata.records.findIndex(

            item =>
                item.category === category &&
                item.key === key

        );

        if (index >= 0) {

            const previous =
                metadata.records[index];

            if (revision < previous.revision) {

                throw new Error(
                    "Cannot save an older cloud revision."
                );
            }

            metadata.records[index] = entry;

        } else {

            metadata.records.push(entry);
        }

        saveMetadata(metadata);

        return structuredClone(entry);
    }

    // Get the base for three-way comparison

    function getBaseVersion(category, key) {

        const entry = getRecord(category, key);

        if (!entry) {

            return {

                hasBase: false,

                base: null,

                revision: null,

                deleted: false

            };
        }

        return {

            hasBase: true,

            base: entry.base,

            revision: entry.revision,

            deleted: entry.deleted

        };
    }

    // Synchronization history statistics

    function getStatistics() {

        const { records } = getMetadata();

        return {

            total: records.length,

            notes: records.filter(
                item => item.category === "notes"
            ).length,

            bookmarks: records.filter(
                item => item.category === "bookmarks"
            ).length,

            progress: records.filter(
                item => item.category === "progress"
            ).length,

            deleted: records.filter(
                item => item.deleted
            ).length,

            active: records.filter(
                item => !item.deleted
            ).length

        };
    }

    return Object.freeze({

        isAvailable,

        getMetadata,

        getRecord,

        getCategoryRecords,

        saveRecord,

        getBaseVersion,

        getStatistics

    });
}
