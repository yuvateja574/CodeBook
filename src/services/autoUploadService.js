import {
    AUTO_UPLOAD_BASELINE,
    AUTO_UPLOAD_CONSENT,
    learningId,
    markerKey
} from "./autoUploadJournal.js";

import {
    createManualNotesSyncService
} from "./manualNotesSyncService.js";

import {
    createManualBookmarksSyncService
} from "./manualBookmarksSyncService.js";

import {
    createManualProgressSyncService
} from "./manualProgressSyncService.js";

export function createAutoUploadService({
    storage,
    syncService,
    supabase
}) {

    const deps = {
        storage,
        syncService,
        supabase
    };

    const categories = [

        [
            "notes",
            () => syncService.getCloudNotes(),
            createManualNotesSyncService(deps),
            r => r.noteId,
            r => r.id
        ],

        [
            "bookmarks",
            () => syncService.getCloudBookmarks(),
            createManualBookmarksSyncService(deps),
            r => r.key,
            r => r.key
        ],

        [
            "progress",
            () => syncService.getCloudProgress(),
            createManualProgressSyncService(deps),
            r => r.lessonId,
            r => r
        ]
    ];

    let running = false;

    function check(guard) {

        if (!guard()) {
            throw new Error(
                "Automatic upload cancelled."
            );
        }
    }

    function mark(category, id, value) {

        const key = markerKey(category, id);

        if (storage.getItem(key) === null) {

            storage.setItem(key, value);
        }
    }

    function enabled() {

        return (
            storage.getItem(AUTO_UPLOAD_CONSENT) === "true" &&
            storage.getItem(AUTO_UPLOAD_BASELINE) === "true"
        );
    }

    async function enable(guard) {

        if (running) {
            throw new Error("Automatic upload is busy.");
        }

        running = true;

        try {

            check(guard);

            const owner =
                await syncService.verifyAccount();

            if (
                storage.scope !==
                `user:${owner.toLowerCase()}`
            ) {
                throw new Error("Account changed.");
            }

            const cloud = await Promise.all(
                categories.map(([, read]) => read())
            );

            if (
                await syncService.verifyAccount() !== owner
            ) {
                throw new Error("Account changed.");
            }

            check(guard);

            const local =
                syncService.getLocalSnapshot();

            // Existing items remain under manual review.

            categories.forEach(
                ([category, , , remoteId], i) => {

                    for (const record of local[category]) {

                        mark(
                            category,
                            learningId(category, record),
                            "baseline"
                        );
                    }

                    for (const record of cloud[i]) {

                        mark(
                            category,
                            remoteId(record),
                            "cloud"
                        );
                    }
                }
            );

            check(guard);

            storage.setJSON(
                AUTO_UPLOAD_BASELINE,
                true
            );

            storage.setJSON(
                AUTO_UPLOAD_CONSENT,
                true
            );

        } finally {

            running = false;
        }
    }

    function disable() {

        storage.removeItem(
            AUTO_UPLOAD_CONSENT
        );
    }

    async function run(guard) {

        if (running) {
            return {
                uploaded: 0,
                busy: true
            };
        }

        running = true;

        let uploaded = 0;

        const allowed = () =>
            guard() && enabled();

        try {

            check(allowed);

            const owner =
                await syncService.verifyAccount();

            if (
                storage.scope !==
                `user:${owner.toLowerCase()}`
            ) {
                throw new Error("Account changed.");
            }

            for (const [
                category,
                readCloud,
                manual,
                remoteId,
                reviewId
            ] of categories) {

                const cloud = await readCloud();

                if (
                    await syncService.verifyAccount() !== owner
                ) {
                    throw new Error("Account changed.");
                }

                check(allowed);

                for (const row of cloud) {

                    mark(
                        category,
                        remoteId(row),
                        "cloud"
                    );
                }

                const review = await manual.preview(
                    allowed,

                    (direction, id) =>
                        direction === "upload" &&
                        storage.getItem(
                            markerKey(category, id)
                        ) === null
                );

                if (!review.uploads.length) continue;

                const keys = review.uploads.map(
                    item => markerKey(
                        category,
                        reviewId(item)
                    )
                );

                check(allowed);

                if (
                    keys.some(key =>
                        storage.getItem(key) !== null
                    )
                ) {
                    throw new Error("Sync history changed.");
                }

                const attempt =
                    "attempt:" + crypto.randomUUID();

                // Reserve before sending.
                // Uncertain transfers require manual review.

                for (const key of keys) {

                    storage.setItem(
                        key,
                        attempt
                    );
                }

                const result = await manual.execute(
                    review,
                    "upload",

                    () =>
                        allowed() &&
                        keys.every(key =>
                            storage.getItem(key) === attempt
                        )
                );

                uploaded += result.count;
            }

            return { uploaded };

        } finally {

            running = false;
        }
    }

    return Object.freeze({
        enabled,
        enable,
        disable,
        run
    });
}