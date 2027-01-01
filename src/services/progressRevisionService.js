import { validateProgress } from "./syncService.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { createProgressService } from "./accountProgressStorage.js";
import { createSyncMetadataService } from "./syncMetadataStorage.js";
import { createProgressSyncService } from "./progressSyncService.js";
import { markerKey } from "./autoUploadJournal.js";

const BACKUP = "codebook-progress-revision-backups-v1";

export function createProgressRevisionService({
    storage, syncService, supabase
}) {
    const progress = createProgressService(storage);
    const metadata = createSyncMetadataService(storage);

    const cloud = createProgressSyncService({
        syncService,
        metadataService: metadata,
        supabase
    });

    const reviews = new WeakMap();
    let busy = false;

    function check(guard) {
        if (!guard())
            throw new Error("Progress review cancelled.");
    }

    async function verify(guard, expected = null) {
        check(guard);

        const owner = await syncService.verifyAccount();

        check(guard);

        if (
            storage.scope !== "user:" + owner.toLowerCase() ||
            (expected !== null && owner !== expected)
        ) throw new Error("Account changed.");

        return owner;
    }

    function localSet() {
        const values = progress.getProgress();

        if (!values.every(validateProgress))
            throw new Error("Invalid local progress.");

        return new Set(values);
    }

    function validRemote(row) {
        return row &&
            validateProgress(row.lessonId) &&
            typeof row.completed === "boolean" &&
            Number.isSafeInteger(row.revision) &&
            row.revision >= 1 &&
            typeof row.updatedAt === "string" &&
            Number.isFinite(Date.parse(row.updatedAt));
    }

    function canResetCloud(id) {
        return storage.getItem(
            markerKey("progress", id)
        ) === "removed";
    }

    function getBackups() {
        const value = storage.getJSON(BACKUP, []);

        if (
            !Array.isArray(value) ||
            !value.every(x =>
                x &&
                typeof x.id === "string" &&
                validateProgress(x.lessonId) &&
                typeof x.completed === "boolean"
            )
        ) throw new Error("Invalid progress backups.");

        return value;
    }

    function backup(id, completed, side, revision) {
        const item = {
            id: crypto.randomUUID(),
            lessonId: id,
            completed,
            side,
            revision,
            savedAt: new Date().toISOString()
        };

        const next = [...getBackups(), item];

        if (
            new TextEncoder().encode(JSON.stringify(next)).length >
            2 * 1024 * 1024
        ) throw new Error("Backup storage is full. Export backups and stop.");

        storage.setJSON(BACKUP, next);

        if (!getBackups().some(x => recordsEqual(x, item)))
            throw new Error("Backup not verified. No update performed.");
    }

    function saveBase(id, completed, revision) {
        let metadataSaved = false;

        try {
            metadata.saveRecord({
                category: "progress",
                key: id,
                base: completed ? true : null,
                deleted: !completed,
                revision
            });

            metadataSaved = true;

        } catch {
            // Confirmed change already performed.
        }

        return { revision, metadataSaved };
    }

    async function preview(guard = () => true) {
        if (busy) throw new Error("Review is busy.");

        busy = true;

        try {
            const owner = await verify(guard);
            const rows = await syncService.getCloudProgress();

            await verify(guard, owner);

            const local = localSet();
            const items = [];
            const seen = new Set();

            for (const remote of rows) {
                if (!validRemote(remote) || seen.has(remote.lessonId))
                    throw new Error("Invalid cloud progress.");

                seen.add(remote.lessonId);

                const localCompleted = local.has(remote.lessonId);

                if (localCompleted !== remote.completed) {
                    items.push({
                        lessonId: remote.lessonId,
                        localCompleted,
                        remote,
                        canUpload:
                            localCompleted ||
                            canResetCloud(remote.lessonId)
                    });
                }
            }

            const result = {
                total: items.length,
                items: structuredClone(items.slice(0, 10))
            };

            reviews.set(result, structuredClone({
                owner,
                items: items.slice(0, 10)
            }));

            return result;

        } finally {
            busy = false;
        }
    }

    async function apply(
        review, id, direction, guard = () => true
    ) {
        if (busy) throw new Error("Review is busy.");

        const plan = reviews.get(review);
        const item = plan?.items.find(x => x.lessonId === id);

        if (
            !item ||
            !["upload", "download"].includes(direction)
        ) throw new Error("Review progress versions again.");

        reviews.delete(review);
        busy = true;

        try {
            const owner = await verify(guard, plan.owner);
            const remote = await cloud.readCloudProgress(id);

            await verify(guard, owner);

            const local = localSet().has(id);

            if (
                !validRemote(remote) ||
                !recordsEqual(remote, item.remote) ||
                local !== item.localCompleted
            ) throw new Error("Progress changed. Review again.");

            const previous = metadata.getRecord("progress", id);

            if (previous && previous.revision > remote.revision)
                throw new Error("Cloud revision is older than confirmed history.");

            if (direction === "download") {
                backup(id, local, "local", remote.revision);

                check(guard);

                const current = localSet();

                if (current.has(id) !== local)
                    throw new Error("Local progress changed.");

                if (remote.completed) current.add(id);
                else current.delete(id);

                progress.saveProgress([...current]);

                return saveBase(
                    id, remote.completed, remote.revision
                );
            }

            if (
                !item.canUpload ||
                (!local && !canResetCloud(id))
            ) throw new Error("No recorded local completion removal. Cloud reset blocked.");

            if (remote.revision >= Number.MAX_SAFE_INTEGER)
                throw new Error("Revision limit reached.");

            backup(id, remote.completed, "cloud", remote.revision);

            check(guard);

            if (
                localSet().has(id) !== local ||
                (!local && !canResetCloud(id))
            ) throw new Error("Local progress changed.");

            let response;

            try {
                response = await supabase
                    .from("codebook_progress")
                    .update({ completed: local })
                    .eq("user_id", owner)
                    .eq("lesson_id", id)
                    .eq("revision", remote.revision)
                    .eq("updated_at", remote.updatedAt)
                    .eq("completed", remote.completed)
                    .select("user_id,lesson_id,completed,revision,updated_at");

            } catch {
                throw new Error("Upload outcome unknown. Review before retrying.");
            }

            if (response.error || !Array.isArray(response.data))
                throw new Error("Upload not confirmed. Review before retrying.");

            if (!response.data.length)
                throw new Error("Cloud progress changed or access denied.");

            const r = response.data[0];

            if (
                response.data.length !== 1 ||
                r.user_id !== owner ||
                r.lesson_id !== id ||
                r.completed !== local ||
                r.revision !== remote.revision + 1 ||
                typeof r.updated_at !== "string" ||
                !Number.isFinite(Date.parse(r.updated_at))
            ) throw new Error("Unexpected cloud response. Review before retrying.");

            try {
                await verify(guard, owner);

                if (localSet().has(id) === local)
                    return saveBase(id, local, r.revision);

            } catch {
                // Confirmed upload already completed.
            }

            return {
                revision: r.revision,
                metadataSaved: false
            };

        } finally {
            busy = false;
        }
    }

    return Object.freeze({
        preview,
        apply,
        getBackups
    });
}
