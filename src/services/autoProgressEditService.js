import { createProgressService } from "./accountProgressStorage.js";
import { createProgressSyncService } from "./progressSyncService.js";
import { createSyncMetadataService } from "./syncMetadataStorage.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { validateProgress } from "./syncService.js";
import { progressRemovalKey } from "./autoUploadJournal.js";

const KEY = "codebook-auto-progress-edits-v1";

const BACKUP = "codebook-progress-revision-backups-v1";

const revOK = n =>
    Number.isSafeInteger(n) && n >= 1;

const dateOK = s =>
    typeof s === "string" &&
    Number.isFinite(Date.parse(s));

const validRemote = r =>
    r &&
    validateProgress(r.lessonId) &&
    typeof r.completed === "boolean" &&
    revOK(r.revision) &&
    dateOK(r.updatedAt);

export function createAutoProgressEditService({
    storage,
    supabase,
    syncService,
    onDownload = () => {}
}) {
    const progress = createProgressService(storage);

    const metadata = createSyncMetadataService(storage);

    const cloud = createProgressSyncService({
        syncService,
        metadataService: metadata,
        supabase
    });

    let busy = false;

    const removal = id =>
        storage.getItem(progressRemovalKey(id));

    function state() {

        const s = storage.getJSON(KEY, {
            enabled: false,
            bases: []
        });

        if (
            !s ||
            typeof s.enabled !== "boolean" ||
            !Array.isArray(s.bases) ||
            !s.bases.every(b =>
                validRemote(b) &&
                (
                    b.removal === null ||
                    typeof b.removal === "string"
                )
            ) ||
            new Set(
                s.bases.map(b => b.lessonId)
            ).size !== s.bases.length
        ) {
            throw Error("Invalid automatic progress history.");
        }

        return s;
    }

    function save(key, value) {

        if (
            new TextEncoder()
                .encode(JSON.stringify(value)).length >
            2 * 1024 * 1024
        ) {
            throw Error("History or backups full. Export backups and stop.");
        }

        storage.setJSON(key, value);

        if (!recordsEqual(storage.getJSON(key), value)) {
            throw Error("Storage verification failed.");
        }
    }

    const enabled = () => state().enabled;

    const disable = () => storage.removeItem(KEY);

    function check(guard) {
        if (!guard()) throw Error("Sync paused.");
    }

    async function verify(guard, expected) {

        check(guard);

        const owner = await syncService.verifyAccount();

        check(guard);

        if (
            storage.scope !== "user:" + owner.toLowerCase() ||
            (expected && expected !== owner)
        ) {
            throw Error("Account changed.");
        }

        return owner;
    }

    function localSet() {

        const ids = progress.getProgress();

        if (!ids.every(validateProgress)) {
            throw Error("Invalid local progress.");
        }

        return new Set(ids);
    }

    async function snapshot(guard, owner) {

        const rows = await syncService.getCloudProgress();

        await verify(guard, owner);

        if (
            !rows.every(validRemote) ||
            new Set(rows.map(r => r.lessonId)).size !== rows.length
        ) {
            throw Error("Invalid cloud progress.");
        }

        return rows;
    }

    function historyOK(r, history) {

        const old = history.get(r.lessonId);

        return !old ||
            old.revision < r.revision ||
            (
                old.revision === r.revision &&
                old.deleted === !r.completed &&
                old.base === (r.completed ? true : null)
            );
    }

    const historyMap = () =>
        new Map(
            metadata.getCategoryRecords("progress")
                .map(x => [x.key, x])
        );

    const baseOf = r => ({
        ...r,
        removal: removal(r.lessonId)
    });

    function backup(r, side) {

        const list = storage.getJSON(BACKUP, []);

        if (
            !Array.isArray(list) ||
            !list.every(b =>
                b &&
                typeof b.id === "string" &&
                validateProgress(b.lessonId) &&
                typeof b.completed === "boolean"
            )
        ) {
            throw Error("Invalid progress backups.");
        }

        save(BACKUP, [
            ...list,
            {
                id: crypto.randomUUID(),
                savedAt: new Date().toISOString(),
                lessonId: r.lessonId,
                completed: false,
                side,
                revision: r.revision
            }
        ]);
    }

    async function enable(guard = () => true) {

        if (busy) throw Error("Sync is busy.");

        busy = true;

        try {

            const owner = await verify(guard);
            const rows = await snapshot(guard, owner);

            const local = localSet();
            const history = historyMap();

            const bases = rows
                .filter(r =>
                    local.has(r.lessonId) === r.completed &&
                    historyOK(r, history)
                )
                .map(baseOf);

            check(guard);

            save(KEY, {
                enabled: true,
                bases
            });

            return bases.length;

        } finally {

            busy = false;
        }
    }

    async function run(externalGuard = () => true) {

        if (busy) throw Error("Sync is busy.");

        busy = true;

        const guard = () =>
            externalGuard() && enabled();

        const result = {
            uploaded: 0,
            downloaded: 0,
            conflicts: 0,
            skipped: 0,
            processed: 0
        };

        try {

            const owner = await verify(guard);

            const rows = await snapshot(guard, owner);

            const bases = new Map(
                state().bases.map(b => [b.lessonId, b])
            );

            const history = historyMap();

            let changed = false;

            function remember(r, marker = removal(r.lessonId)) {

                const next = {
                    ...r,
                    removal: marker
                };

                if (!recordsEqual(bases.get(r.lessonId), next)) {
                    bases.set(r.lessonId, next);
                    changed = true;
                }
            }

            function flush() {

                check(guard);

                if (changed) {

                    save(KEY, {
                        enabled: true,
                        bases: [...bases.values()]
                    });

                    changed = false;
                }
            }

            for (const r of rows) {

                check(guard);

                const id = r.lessonId;
                const local = localSet().has(id);

                const base = bases.get(id);
                const marker = removal(id);

                if (
                    !historyOK(r, history) ||
                    (
                        base && (
                            r.revision < base.revision ||
                            (
                                r.revision === base.revision &&
                                (
                                    r.completed !== base.completed ||
                                    r.updatedAt !== base.updatedAt
                                )
                            )
                        )
                    )
                ) {
                    result.conflicts++;
                    continue;
                }

                if (local === r.completed) {

                    remember(r, marker);
                    continue;
                }

                // Only a new completion from a matching
                // incomplete baseline may synchronize.
                // Automatic resets are never performed.

                if (
                    !base ||
                    base.completed ||
                    marker !== base.removal ||
                    (
                        local &&
                        r.revision !== base.revision
                    ) ||
                    (
                        !local &&
                        r.revision !== base.revision + 1
                    )
                ) {
                    result.conflicts++;
                    continue;
                }

                if (result.processed >= 5) {
                    result.skipped++;
                    continue;
                }

                const latest =
                    await cloud.readCloudProgress(id);

                await verify(guard, owner);

                if (
                    !recordsEqual(latest, r) ||
                    localSet().has(id) !== local ||
                    removal(id) !== marker
                ) {
                    result.conflicts++;
                    continue;
                }

                if (local) {

                    if (r.revision >= Number.MAX_SAFE_INTEGER) {
                        throw Error("Revision limit reached.");
                    }

                    backup(r, "cloud");

                    check(guard);

                    if (
                        !localSet().has(id) ||
                        removal(id) !== marker
                    ) {
                        result.conflicts++;
                        continue;
                    }

                    let response;

                    try {

                        response = await supabase
                            .from("codebook_progress")
                            .update({ completed: true })
                            .eq("user_id", owner)
                            .eq("lesson_id", id)
                            .eq("revision", r.revision)
                            .eq("updated_at", r.updatedAt)
                            .eq("completed", false)
                            .select(
                                "user_id,lesson_id,completed,revision,updated_at"
                            );

                        const x = response.data?.[0];

                        if (
                            response.error ||
                            response.data?.length !== 1 ||
                            x?.user_id !== owner ||
                            x.lesson_id !== id ||
                            x.completed !== true ||
                            x.revision !== r.revision + 1 ||
                            !dateOK(x.updated_at)
                        ) {
                            throw Error("Cloud completion not confirmed.");
                        }

                    } catch {

                        disable();

                        throw Error(
                            "Cloud completion not confirmed. Review progress before enabling again."
                        );
                    }

                    await verify(guard, owner);

                    const x = response.data[0];

                    remember({
                        lessonId: id,
                        completed: true,
                        revision: x.revision,
                        updatedAt: x.updated_at
                    }, marker);

                    flush();

                    metadata.saveRecord({
                        category: "progress",
                        key: id,
                        base: true,
                        revision: x.revision,
                        deleted: false
                    });

                    result.uploaded++;

                } else {

                    backup(r, "local");

                    check(guard);

                    const current = localSet();

                    if (
                        current.has(id) ||
                        removal(id) !== marker
                    ) {
                        result.conflicts++;
                        continue;
                    }

                    current.add(id);

                    progress.saveProgress([...current]);

                    onDownload();

                    remember(r, marker);

                    flush();

                    metadata.saveRecord({
                        category: "progress",
                        key: id,
                        base: true,
                        revision: r.revision,
                        deleted: false
                    });

                    result.downloaded++;
                }

                result.processed++;
            }

            flush();

            return result;

        } finally {

            busy = false;
        }
    }

    return Object.freeze({
        enabled,
        enable,
        disable,
        run
    });
}