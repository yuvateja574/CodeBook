import {
    validateProgress,
    SYNC_TABLES
} from "./syncService.js";

import {
    prepareConditionalWrite
} from "./conditionalWriteService.js";

import {
    createProgressService
} from "./accountProgressStorage.js";

const BATCH_LIMIT = 10;

const UUID =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function indexLocal(progress) {

    if (
        !Array.isArray(progress) ||
        !progress.every(validateProgress)
    ) {
        throw new Error(
            "Invalid local lesson progress."
        );
    }

    return new Set(progress);
}

function indexCloud(records) {

    if (!Array.isArray(records)) {
        throw new Error(
            "Invalid cloud progress collection."
        );
    }

    const map = new Map();

    for (const record of records) {

        if (
            !record ||
            !validateProgress(record.lessonId) ||
            typeof record.completed !== "boolean" ||
            !Number.isSafeInteger(record.revision) ||
            record.revision < 1 ||
            map.has(record.lessonId)
        ) {
            throw new Error(
                "Invalid or duplicate cloud progress record."
            );
        }

        map.set(record.lessonId, record);
    }

    return map;
}

function sameProgress(a, b) {

    return Boolean(
        a &&
        b &&
        a.lessonId === b.lessonId &&
        a.completed === b.completed &&
        a.revision === b.revision &&
        a.updatedAt === b.updatedAt
    );
}

export function createManualProgressSyncService({
    syncService,
    storage,
    supabase
}) {

    const progressService =
        createProgressService(storage);

    const reviewed = new WeakMap();

    let running = false;

    function check(guard) {

        if (!guard()) {
            throw new Error(
                "Transfer cancelled. Review progress again."
            );
        }
    }

    async function verify(guard, expected = null) {

        check(guard);

        if (
            !supabase ||
            !syncService.isSyncAvailable()
        ) {
            throw new Error(
                "Sign in to your cloud account first."
            );
        }

        const userId =
            await syncService.verifyAccount();

        check(guard);

        if (
            typeof userId !== "string" ||
            !UUID.test(userId) ||
            storage.scope !==
                `user:${userId.toLowerCase()}` ||
            (expected !== null && userId !== expected)
        ) {
            throw new Error(
                "Account changed. Review progress again."
            );
        }

        return userId;
    }

    async function snapshot(guard, expected = null) {

        const userId = await verify(
            guard,
            expected
        );

        const records =
            await syncService.getCloudProgress();

        await verify(guard, userId);

        const local = indexLocal(
            progressService.getProgress()
        );

        const cloud = indexCloud(records);

        return {
            userId,
            local,
            cloud
        };
    }

    async function preview(guard = () => true, allow = () => true) {

        if (running) {
            throw new Error(
                "A progress transfer is already running."
            );
        }

        running = true;

        try {

            const {
                userId,
                local,
                cloud
            } = await snapshot(guard);

            const uploads = [];
            const downloads = [];

            let matching = 0;
            let incomplete = 0;

            for (const lessonId of local) {

                const remote = cloud.get(lessonId);

                if (!remote) {

                    if (allow("upload", lessonId)) uploads.push(lessonId);

                } else if (remote.completed) {

                    matching++;

                } else {

                    incomplete++;
                }
            }

            for (const [lessonId, remote] of cloud) {

                if (
                    remote.completed &&
                    !local.has(lessonId)
                ) {
                    if (allow("download", lessonId)) downloads.push(remote);
                }
            }

            const result = {

                uploadTotal: uploads.length,

                downloadTotal: downloads.length,

                uploads: uploads.slice(
                    0,
                    BATCH_LIMIT
                ),

                downloads: downloads
                    .slice(0, BATCH_LIMIT)
                    .map(record => record.lessonId),

                matching,

                incomplete
            };

            reviewed.set(
                result,
                structuredClone({
                    userId,
                    uploads: uploads.slice(
                        0,
                        BATCH_LIMIT
                    ),
                    downloads: downloads.slice(
                        0,
                        BATCH_LIMIT
                    )
                })
            );

            return result;

        } finally {

            running = false;
        }
    }

    async function execute(
        result,
        direction,
        guard = () => true
    ) {

        if (running) {

            throw new Error(
                "A progress transfer is already running."
            );
        }

        const plan = reviewed.get(result);

        if (
            !plan ||
            !["upload", "download"].includes(direction)
        ) {
            throw new Error(
                "Review the learning progress again before transferring."
            );
        }

        reviewed.delete(result);

        const selected =
            direction === "upload"
                ? plan.uploads
                : plan.downloads;

        if (!selected.length) {
            throw new Error(
                "No completed lessons selected for this transfer."
            );
        }

        running = true;

        try {

            const {
                userId,
                local,
                cloud
            } = await snapshot(
                guard,
                plan.userId
            );

            for (const record of selected) {

                const lessonId =
                    direction === "upload"
                        ? record
                        : record.lessonId;

                const unchanged =
                    direction === "upload"

                        ? local.has(lessonId) &&
                          !cloud.has(lessonId)

                        : !local.has(lessonId) &&
                          record.completed &&
                          sameProgress(
                              cloud.get(lessonId),
                              record
                          );

                if (!unchanged) {
                    throw new Error(
                        "Learning progress changed since review. Review again."
                    );
                }
            }

            check(guard);

            if (direction === "upload") {

                const rows = selected.map(lessonId => {

                    const write =
                        prepareConditionalWrite({
                            userId,
                            category: "progress",
                            key: lessonId,
                            record: true,
                            expectedRevision: null
                        });

                    return {
                        ...write.identity,
                        ...write.values,
                        revision: 1
                    };
                });

                const { data, error } =
                    await supabase
                        .from(SYNC_TABLES.progress)
                        .insert(rows)
                        .select(
                            "user_id,lesson_id,completed,revision"
                        );

                const ids = new Set(
                    rows.map(row => row.lesson_id)
                );

                if (
                    error ||
                    !Array.isArray(data) ||
                    data.length !== rows.length ||
                    data.some(row =>
                        row.user_id !== userId ||
                        row.completed !== true ||
                        row.revision !== 1 ||
                        !ids.delete(row.lesson_id)
                    ) ||
                    ids.size !== 0
                ) {
                    throw new Error(
                        "Upload could not be confirmed. Review progress again before retrying."
                    );
                }

                await verify(guard, userId);

                return {
                    direction,
                    count: rows.length
                };
            }

            const current = indexLocal(
                progressService.getProgress()
            );

            for (const record of selected) {

                if (current.has(record.lessonId)) {

                    throw new Error(
                        "Local progress changed. Review again."
                    );
                }

                current.add(record.lessonId);
            }

            check(guard);

            progressService.saveProgress(
                [...current]
            );

            return {
                direction,
                count: selected.length
            };

        } finally {

            running = false;
        }
    }

    return Object.freeze({
        preview,
        execute
    });
}