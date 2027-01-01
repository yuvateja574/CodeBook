import {
    learningId,
    markerKey,
    downloadMarkerKey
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

export const AUTO_DOWNLOAD_CONSENT =
    "codebook-auto-download-consent-v1";

export const AUTO_DOWNLOAD_BASELINE =
    "codebook-auto-download-baseline-v1";

export function createAutoDownloadService({
    storage,
    syncService,
    supabase
}) {

    const deps = { storage, syncService, supabase };

    const categories = [
        [
            "notes",
            () => syncService.getCloudNotes(),
            createManualNotesSyncService(deps),
            r => r.noteId,
            r => r.id,
            r => r.deleted
        ],
        [
            "bookmarks",
            () => syncService.getCloudBookmarks(),
            createManualBookmarksSyncService(deps),
            r => r.key,
            r => r.key,
            r => r.deleted
        ],
        [
            "progress",
            () => syncService.getCloudProgress(),
            createManualProgressSyncService(deps),
            r => r.lessonId,
            r => r,
            r => !r.completed
        ]
    ];

    let running = false;

    function check(guard) {
        if (!guard()) {
            throw new Error("Automatic download cancelled.");
        }
    }

    async function verify(guard, expected = null) {

        check(guard);

        const owner =
            await syncService.verifyAccount();

        check(guard);

        if (
            storage.scope !== `user:${owner.toLowerCase()}` ||
            (expected !== null && owner !== expected)
        ) {
            throw new Error("Account changed.");
        }

        return owner;
    }

    function mark(category, id, value) {

        const key = downloadMarkerKey(category, id);

        if (storage.getItem(key) === null) {
            storage.setItem(key, value);
        }
    }

    function eligible(category, id) {

        const old =
            storage.getItem(markerKey(category, id));

        return (
            storage.getItem(downloadMarkerKey(category, id)) === null &&
            (old === null || old === "cloud")
        );
    }

    function enabled() {

        return (
            storage.getItem(AUTO_DOWNLOAD_CONSENT) === "true" &&
            storage.getItem(AUTO_DOWNLOAD_BASELINE) === "true"
        );
    }

    async function enable(guard) {

        if (running) {
            throw new Error("Automatic download is busy.");
        }

        running = true;

        try {

            const owner = await verify(guard);

            const cloud = await Promise.all(
                categories.map(([, read]) => read())
            );

            await verify(guard, owner);

            const local =
                syncService.getLocalSnapshot();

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
                            "baseline"
                        );
                    }
                }
            );

            check(guard);

            storage.setJSON(AUTO_DOWNLOAD_BASELINE, true);
            storage.setJSON(AUTO_DOWNLOAD_CONSENT, true);

        } finally {

            running = false;
        }
    }

    function disable() {
        storage.removeItem(AUTO_DOWNLOAD_CONSENT);
    }

    async function run(guard) {

        if (running) {
            return { downloaded: 0, busy: true };
        }

        running = true;

        let downloaded = 0;

        const allowed = () => guard() && enabled();

        try {

            const owner = await verify(allowed);

            for (const [
                category,
                readCloud,
                manual,
                remoteId,
                reviewId,
                inactive
            ] of categories) {

                const cloud = await readCloud();

                await verify(allowed, owner);

                const local =
                    syncService.getLocalSnapshot()[category];

                for (const record of local) {
                    mark(
                        category,
                        learningId(category, record),
                        "local"
                    );
                }

                for (const row of cloud) {

                    if (inactive(row)) {
                        mark(category, remoteId(row), "inactive");
                    }
                }

                const review = await manual.preview(
                    allowed,

                    (direction, id) =>
                        direction === "download" &&
                        eligible(category, id)
                );

                if (!review.downloads.length) continue;

                const ids = review.downloads.map(reviewId);

                check(allowed);

                if (ids.some(id => !eligible(category, id))) {
                    throw new Error("Sync history changed.");
                }

                const keys = ids.map(id =>
                    downloadMarkerKey(category, id)
                );

                const attempt =
                    "attempt:" + crypto.randomUUID();

                for (const key of keys) {
                    storage.setItem(key, attempt);
                }

                const result = await manual.execute(
                    review,
                    "download",

                    () =>
                        allowed() &&
                        keys.every(key =>
                            storage.getItem(key) === attempt
                        ) &&
                        ids.every(id => {

                            const old = storage.getItem(
                                markerKey(category, id)
                            );

                            return old === null || old === "cloud";
                        })
                );

                downloaded += result.count;
            }

            return { downloaded };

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