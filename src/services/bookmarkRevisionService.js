import { validateBookmark } from "./syncService.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { createBookmarkService } from "./accountBookmarkStorage.js";
import { createSyncMetadataService } from "./syncMetadataStorage.js";
import {
    createBookmarksSyncService,
    getBookmarkKey,
    parseBookmarkKey
} from "./bookmarksSyncService.js";

const BACKUP = "codebook-bookmark-revision-backups-v1";
const fields = ["title", "subjectName", "chapter", "color"];

const valid = value => validateBookmark(value) &&
    fields.every(field =>
        value[field] == null || typeof value[field] === "string"
    );

const comparable = value => Object.fromEntries(
    fields.map(field => [field, value[field] ?? ""])
);

function mergeDisplay(destination, source) {
    const next = { ...destination, ...comparable(source) };

    if (!valid(next))
        throw new Error("Invalid merged bookmark.");

    return next;
}

export function createBookmarkRevisionService({
    storage, syncService, supabase
}) {
    const bookmarks = createBookmarkService(storage);
    const metadata = createSyncMetadataService(storage);

    const cloud = createBookmarksSyncService({
        syncService,
        metadataService: metadata,
        supabase
    });

    const reviews = new WeakMap();
    let busy = false;

    function check(guard) {
        if (!guard())
            throw new Error("Revision review cancelled.");
    }

    async function verify(guard, expected = null) {
        check(guard);

        const owner = await syncService.verifyAccount();

        check(guard);

        if (
            storage.scope !== "user:" + owner.toLowerCase() ||
            (expected !== null && expected !== owner)
        ) throw new Error("Account changed.");

        return owner;
    }

    function localMap() {
        const values = bookmarks.getBookmarks();

        if (!values.every(valid))
            throw new Error("Invalid local bookmarks.");

        const map = new Map(
            values.map(value => [getBookmarkKey(value), value])
        );

        if (map.size !== values.length)
            throw new Error("Duplicate bookmark keys.");

        return map;
    }

    function validRemote(row) {
        if (!row || typeof row.deleted !== "boolean")
            return false;

        parseBookmarkKey(row.key);

        return Number.isSafeInteger(row.revision) &&
            row.revision >= 1 &&
            typeof row.updatedAt === "string" &&
            Number.isFinite(Date.parse(row.updatedAt)) &&
            (row.deleted
                ? row.bookmark === null
                : valid(row.bookmark) &&
                    getBookmarkKey(row.bookmark) === row.key);
    }

    function getBackups() {
        const list = storage.getJSON(BACKUP, []);

        if (
            !Array.isArray(list) ||
            !list.every(x =>
                x && typeof x.id === "string" && valid(x.bookmark)
            )
        ) throw new Error("Invalid bookmark backup storage.");

        return list;
    }

    function backup(bookmark, side, revision) {
        const item = {
            id: crypto.randomUUID(),
            savedAt: new Date().toISOString(),
            side,
            revision,
            bookmark: structuredClone(bookmark)
        };

        const next = [...getBackups(), item];

        if (
            new TextEncoder().encode(JSON.stringify(next)).length
            > 2 * 1024 * 1024
        ) throw new Error("Backup storage is full. Export backups and stop.");

        storage.setJSON(BACKUP, next);

        if (!getBackups().some(x => recordsEqual(x, item)))
            throw new Error("Backup not verified. No update performed.");
    }

    async function preview(guard = () => true) {
        if (busy) throw new Error("Review is busy.");

        busy = true;

        try {
            const owner = await verify(guard);
            const rows = await syncService.getCloudBookmarks();

            await verify(guard, owner);

            const local = localMap();
            const items = [];
            const seen = new Set();

            for (const remote of rows) {
                if (!validRemote(remote) || seen.has(remote.key))
                    throw new Error("Invalid cloud bookmark.");

                seen.add(remote.key);

                const bookmark = local.get(remote.key);

                if (
                    bookmark &&
                    !remote.deleted &&
                    !recordsEqual(
                        comparable(bookmark),
                        comparable(remote.bookmark)
                    )
                ) {
                    items.push({
                        key: remote.key,
                        local: bookmark,
                        remote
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
        review, key, direction, guard = () => true
    ) {
        if (busy) throw new Error("Review is busy.");

        const plan = reviews.get(review);
        const selected = plan?.items.find(item => item.key === key);

        if (!selected || !["upload", "download"].includes(direction))
            throw new Error("Review bookmark versions again.");

        reviews.delete(review);
        busy = true;

        try {
            const owner = await verify(guard, plan.owner);
            const remote = await cloud.readCloudBookmark(key);

            await verify(guard, owner);

            const local = localMap().get(key);

            if (
                !local || !remote || !validRemote(remote) ||
                remote.deleted ||
                !recordsEqual(local, selected.local) ||
                !recordsEqual(remote, selected.remote)
            ) throw new Error("Bookmark changed. Review again.");

            const previous = metadata.getRecord("bookmarks", key);

            if (previous && previous.revision > remote.revision)
                throw new Error("Cloud revision is older than confirmed history.");

            if (direction === "download") {
                const next = mergeDisplay(local, remote.bookmark);

                backup(local, "local", remote.revision);
                check(guard);

                const current = localMap();

                if (!recordsEqual(current.get(key), local))
                    throw new Error("Local bookmark changed. Review again.");

                current.set(key, next);
                bookmarks.saveBookmarks([...current.values()]);

                return saveBase(key, remote.bookmark, remote.revision);
            }

            if (remote.revision >= Number.MAX_SAFE_INTEGER)
                throw new Error("Revision limit reached.");

            const next = mergeDisplay(remote.bookmark, local);

            backup(remote.bookmark, "cloud", remote.revision);

            check(guard);

            if (!recordsEqual(localMap().get(key), local))
                throw new Error("Local bookmark changed.");

            const { subjectId, lessonId } = parseBookmarkKey(key);

            let response;

            try {
                response = await supabase
                    .from("codebook_bookmarks")
                    .update({ data: next })
                    .eq("user_id", owner)
                    .eq("subject_id", subjectId)
                    .eq("lesson_id", lessonId)
                    .eq("revision", remote.revision)
                    .eq("updated_at", remote.updatedAt)
                    .eq("deleted", false)
                    .select(
                        "user_id,subject_id,lesson_id,data,deleted,revision,updated_at"
                    );

            } catch {
                throw new Error("Upload outcome unknown. Review before retrying.");
            }

            if (response.error || !Array.isArray(response.data))
                throw new Error("Upload not confirmed. Review before retrying.");

            if (!response.data.length)
                throw new Error("Cloud bookmark changed or access denied.");

            const r = response.data[0];

            if (
                response.data.length !== 1 ||
                r.user_id !== owner ||
                r.subject_id !== subjectId ||
                r.lesson_id !== lessonId ||
                r.deleted !== false ||
                r.revision !== remote.revision + 1 ||
                !Number.isFinite(Date.parse(r.updated_at)) ||
                !recordsEqual(r.data, next)
            ) throw new Error("Unexpected cloud result. Review before retrying.");

            try {
                await verify(guard, owner);

                if (recordsEqual(localMap().get(key), local))
                    return saveBase(key, next, r.revision);

            } catch {
                // Confirmed cloud update cannot be rolled back here.
            }

            return {
                revision: r.revision,
                metadataSaved: false
            };

        } finally {
            busy = false;
        }
    }

    function saveBase(key, base, revision) {
        let metadataSaved = false;

        try {
            metadata.saveRecord({
                category: "bookmarks",
                key,
                base,
                revision,
                deleted: false
            });

            metadataSaved = true;

        } catch {
            // Replacement already completed.
        }

        return { revision, metadataSaved };
    }

    return Object.freeze({
        preview,
        apply,
        getBackups
    });
}
