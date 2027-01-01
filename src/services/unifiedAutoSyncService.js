import { createSyncService } from "./syncService.js";
import { createAutoUploadService } from "./autoUploadService.js";
import { createAutoDownloadService } from "./autoDownloadService.js";
import { createAutoNoteEditService } from "./autoNoteEditService.js";
import { createAutoBookmarkEditService } from "./autoBookmarkEditService.js";
import { createAutoProgressEditService } from "./autoProgressEditService.js";

const REVIEW_KEY = "codebook-unified-auto-sync-review-v1";

const PAUSE_MESSAGES = new Set([
    "Sync paused.",
    "Automatic upload cancelled.",
    "Automatic download cancelled."
]);

export function createUnifiedTransferRunner({
    storage,
    workers,
    withLock
}) {
    const ids = Object.keys(workers);

    let busy = false;
    let epoch = 0;
    let memoryFailure = null;

    const cancel = () => { epoch++; };
    const isBusy = () => busy;

    function failure() {
        try {
            if (memoryFailure) return memoryFailure;

            const value = storage.getJSON(REVIEW_KEY, null);

            if (value === null) return null;

            if (
                value &&
                typeof value.id === "string" &&
                typeof value.message === "string"
            ) {
                return value;
            }

            throw Error("Invalid transfer review status.");
        } catch {
            return {
                id: "history",
                message: "Unable to read transfer review status."
            };
        }
    }

    function block(id, error) {
        memoryFailure = {
            id,
            message: error?.message || "Transfer failed.",
            savedAt: new Date().toISOString()
        };

        try {
            storage.setJSON(REVIEW_KEY, memoryFailure);
        } catch {
            // In-memory block remains.
        }

        return memoryFailure;
    }

    function clearFailure() {
        if (busy) {
            throw Error("Wait for the transfer to finish.");
        }

        storage.removeItem(REVIEW_KEY);
        memoryFailure = null;
    }

    function snapshot() {
        return Object.fromEntries(ids.map(id => {
            try {
                return [id, {
                    enabled: workers[id].enabled(),
                    error: ""
                }];
            } catch {
                return [id, {
                    enabled: false,
                    error: "Invalid transfer preferences."
                }];
            }
        }));
    }

    async function exclusive(guard, action) {
        if (busy) return { status: "busy" };
        if (!guard()) return { status: "paused" };

        busy = true;

        const token = ++epoch;

        const active = () =>
            token === epoch && guard();

        try {
            return await withLock(() => {
                if (!active()) {
                    return { status: "paused" };
                }

                const pending = failure();

                if (pending) {
                    return {
                        status: "review",
                        failure: pending
                    };
                }

                return action(active);
            });
        } finally {
            busy = false;
        }
    }

    async function run({
        guard = () => true,
        only = null,
        onProgress = () => {}
    } = {}) {
        if (only !== null && !ids.includes(only)) {
            throw Error("Unknown transfer.");
        }

        if (failure()) {
            return {
                status: "review",
                failure: failure(),
                results: []
            };
        }

        return exclusive(guard, async active => {
            const results = [];

            for (const id of only === null ? ids : [only]) {
                if (!active()) {
                    return { status: "paused", results };
                }

                const worker = workers[id];

                try {
                    if (!worker.enabled()) continue;

                    onProgress(id);

                    const value = await worker.run(
                        () => active() && worker.enabled()
                    );

                    if (value?.busy) {
                        throw Error("Transfer already running.");
                    }

                    if (!active()) {
                        return { status: "paused", results };
                    }

                    results.push({ id, ...value });

                } catch (error) {
                    if (
                        !active() &&
                        PAUSE_MESSAGES.has(error?.message)
                    ) {
                        return { status: "paused", results };
                    }

                    return {
                        status: "review",
                        failure: block(id, error),
                        results
                    };
                }
            }

            return { status: "complete", results };
        });
    }

    async function enable(id, guard = () => true) {
        if (!ids.includes(id)) {
            throw Error("Unknown transfer.");
        }

        if (failure()) {
            return {
                status: "review",
                failure: failure()
            };
        }

        return exclusive(guard, async active => {
            const worker = workers[id];

            try {
                if (worker.enabled()) {
                    return {
                        status: "enabled",
                        already: true
                    };
                }

                const count = await worker.enable(active);

                if (!active()) {
                    return { status: "paused" };
                }

                if (!worker.enabled()) {
                    throw Error("Enable was not confirmed.");
                }

                return { status: "enabled", count };

            } catch (error) {
                if (
                    !active() &&
                    PAUSE_MESSAGES.has(error?.message)
                ) {
                    return { status: "paused" };
                }

                return {
                    status: "review",
                    failure: block(id, error)
                };
            }
        });
    }

    function disable(id) {
        if (!ids.includes(id)) {
            throw Error("Unknown transfer.");
        }

        cancel();
        workers[id].disable();
    }

    return Object.freeze({
        snapshot,
        run,
        enable,
        disable,
        cancel,
        isBusy,
        failure,
        clearFailure
    });
}

export function createUnifiedAutoSyncService({
    storage,
    supabase,
    withLock,
    onDownload = () => {}
}) {
    const deps = {
        storage,
        supabase,
        syncService: createSyncService({
            storage,
            supabase
        })
    };

    const download = createAutoDownloadService(deps);

    const workers = {
        uploads: createAutoUploadService(deps),

        downloads: {
            ...download,

            async run(guard) {
                const r = await download.run(guard);

                if (r.downloaded) onDownload("all");

                return r;
            }
        },

        notes: createAutoNoteEditService({
            ...deps,
            onDownload: () => onDownload("notes")
        }),

        bookmarks: createAutoBookmarkEditService({
            ...deps,
            onDownload: () => onDownload("bookmarks")
        }),

        progress: createAutoProgressEditService({
            ...deps,
            onDownload: () => onDownload("progress")
        })
    };

    return createUnifiedTransferRunner({
        storage,
        workers,
        withLock
    });
}
