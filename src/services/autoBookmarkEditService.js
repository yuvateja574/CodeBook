import { createBookmarkService } from "./accountBookmarkStorage.js";
import {
    createBookmarksSyncService,
    getBookmarkKey,
    parseBookmarkKey
} from "./bookmarksSyncService.js";
import { createSyncMetadataService } from "./syncMetadataStorage.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { validateBookmark } from "./syncService.js";
import { markerKey } from "./autoUploadJournal.js";

export const AUTO_BOOKMARK_EDIT_KEY =
    "codebook-auto-bookmark-edits-v1";

const BACKUP = "codebook-bookmark-revision-backups-v1";

const fields = [
    "title",
    "subjectName",
    "chapter",
    "color"
];

const display = b =>
    Object.fromEntries(fields.map(f => [f, b[f] ?? ""]));

const valid = b =>
    validateBookmark(b) &&
    fields.every(f => b[f] == null || typeof b[f] === "string");

const dateOK = s =>
    typeof s === "string" && Number.isFinite(Date.parse(s));

const revOK = n =>
    Number.isSafeInteger(n) && n >= 1;

const sameDisplay = (a, b) =>
    Boolean(a && b && recordsEqual(display(a), display(b)));

const identity = b =>
    [b.id ?? null, b.createdAt ?? null];

export function createAutoBookmarkEditService({
    storage,
    supabase,
    syncService,
    onDownload = () => {}
}) {
    const bookmarks = createBookmarkService(storage);

    const metadata = createSyncMetadataService(storage);

    const cloud = createBookmarksSyncService({
        syncService,
        metadataService: metadata,
        supabase
    });

    let busy = false;

    const keyOf = getBookmarkKey;

    function state() {
        const s = storage.getJSON(
            AUTO_BOOKMARK_EDIT_KEY,
            { enabled: false, bases: [] }
        );

        if (
            !s ||
            typeof s.enabled !== "boolean" ||
            !Array.isArray(s.bases) ||
            !s.bases.every(b =>
                b &&
                valid(b.bookmark) &&
                keyOf(b.bookmark) === b.key &&
                revOK(b.revision) &&
                dateOK(b.updatedAt) &&
                Array.isArray(b.localIdentity) &&
                b.localIdentity.length === 2
            ) ||
            new Set(s.bases.map(b => b.key)).size !== s.bases.length
        ) {
            throw Error("Invalid bookmark edit history.");
        }

        return s;
    }

    function save(key, value) {
        if (
            new TextEncoder().encode(JSON.stringify(value)).length >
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

    const disable = () =>
        storage.removeItem(AUTO_BOOKMARK_EDIT_KEY);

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

    function localMap() {
        const values = bookmarks.getBookmarks();

        if (!values.every(valid)) {
            throw Error("Invalid local bookmarks.");
        }

        const map = new Map(
            values.map(b => [keyOf(b), b])
        );

        if (map.size !== values.length) {
            throw Error("Duplicate local bookmark keys.");
        }

        return map;
    }

    function validRemote(r) {
        if (
            !r ||
            typeof r.deleted !== "boolean" ||
            !revOK(r.revision) ||
            !dateOK(r.updatedAt)
        ) return false;

        parseBookmarkKey(r.key);

        return r.deleted
            ? r.bookmark === null
            : valid(r.bookmark) &&
              keyOf(r.bookmark) === r.key;
    }

    async function snapshot(guard, owner) {
        const rows = await syncService.getCloudBookmarks();

        await verify(guard, owner);

        if (
            !rows.every(validRemote) ||
            new Set(rows.map(r => r.key)).size !== rows.length
        ) {
            throw Error("Invalid cloud bookmarks.");
        }

        return rows;
    }

    const baseOf = (r, local) => ({
        key: r.key,
        bookmark: r.bookmark,
        revision: r.revision,
        updatedAt: r.updatedAt,
        localIdentity: identity(local)
    });

    const removed = key =>
        storage.getItem(markerKey("bookmarks", key)) === "removed";

    function historyOK(r) {
        const old = metadata.getRecord("bookmarks", r.key);

        return !old || (
            !old.deleted && (
                old.revision < r.revision ||
                (
                    old.revision === r.revision &&
                    recordsEqual(old.base, r.bookmark)
                )
            )
        );
    }

    function backup(bookmark, side, revision) {
        const list = storage.getJSON(BACKUP, []);

        if (
            !Array.isArray(list) ||
            !list.every(b =>
                b &&
                typeof b.id === "string" &&
                valid(b.bookmark)
            )
        ) {
            throw Error("Invalid bookmark backup list.");
        }

        save(BACKUP, [
            ...list,
            {
                id: crypto.randomUUID(),
                savedAt: new Date().toISOString(),
                side,
                revision,
                bookmark: structuredClone(bookmark)
            }
        ]);
    }

    async function enable(guard = () => true) {
        if (busy) throw Error("Sync is busy.");

        busy = true;

        try {
            const owner = await verify(guard);
            const rows = await snapshot(guard, owner);
            const local = localMap();

            const bases = rows
                .filter(r =>
                    !r.deleted &&
                    !removed(r.key) &&
                    sameDisplay(r.bookmark, local.get(r.key)) &&
                    historyOK(r)
                )
                .map(r => baseOf(r, local.get(r.key)));

            check(guard);

            save(AUTO_BOOKMARK_EDIT_KEY, {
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
                state().bases.map(b => [b.key, b])
            );

            function remember(r, local) {
                check(guard);

                bases.set(r.key, baseOf(r, local));

                save(AUTO_BOOKMARK_EDIT_KEY, {
                    enabled: true,
                    bases: [...bases.values()]
                });
            }

            for (const r of rows) {
                check(guard);

                const local = localMap().get(r.key);
                const base = bases.get(r.key);

                if (r.deleted || !local) {
                    result.skipped++;
                    continue;
                }

                if (
                    removed(r.key) ||
                    !historyOK(r) ||
                    (
                        base && (
                            !recordsEqual(
                                base.localIdentity,
                                identity(local)
                            ) ||
                            r.revision < base.revision ||
                            (
                                r.revision === base.revision &&
                                (
                                    r.updatedAt !== base.updatedAt ||
                                    !recordsEqual(r.bookmark, base.bookmark)
                                )
                            )
                        )
                    )
                ) {
                    result.conflicts++;
                    continue;
                }

                if (sameDisplay(local, r.bookmark)) {
                    if (!recordsEqual(base, baseOf(r, local))) {
                        remember(r, local);
                    }

                    continue;
                }

                if (!base) {
                    result.conflicts++;
                    continue;
                }

                const localChanged =
                    !sameDisplay(local, base.bookmark);

                const remoteChanged =
                    r.revision !== base.revision ||
                    !recordsEqual(r.bookmark, base.bookmark);

                if (localChanged === remoteChanged) {
                    result.conflicts++;
                    continue;
                }

                if (result.processed >= 5) {
                    result.skipped++;
                    continue;
                }

                const latest =
                    await cloud.readCloudBookmark(r.key);

                await verify(guard, owner);

                if (
                    !recordsEqual(latest, r) ||
                    !recordsEqual(localMap().get(r.key), local) ||
                    removed(r.key)
                ) {
                    result.conflicts++;
                    continue;
                }

                if (localChanged) {

                    if (r.revision >= Number.MAX_SAFE_INTEGER) {
                        throw Error("Revision limit reached.");
                    }

                    const next = {
                        ...r.bookmark,
                        ...display(local)
                    };

                    if (!valid(next)) {
                        throw Error("Invalid merged bookmark.");
                    }

                    backup(r.bookmark, "cloud", r.revision);

                    check(guard);

                    if (
                        !recordsEqual(localMap().get(r.key), local) ||
                        removed(r.key)
                    ) {
                        result.conflicts++;
                        continue;
                    }

                    const { subjectId, lessonId } =
                        parseBookmarkKey(r.key);

                    let response;

                    try {
                        response = await supabase
                            .from("codebook_bookmarks")
                            .update({ data: next })
                            .eq("user_id", owner)
                            .eq("subject_id", subjectId)
                            .eq("lesson_id", lessonId)
                            .eq("revision", r.revision)
                            .eq("updated_at", r.updatedAt)
                            .eq("deleted", false)
                            .select(
                                "user_id,subject_id,lesson_id,data,deleted,revision,updated_at"
                            );

                        const x = response.data?.[0];

                        if (
                            response.error ||
                            response.data?.length !== 1 ||
                            x?.user_id !== owner ||
                            x.subject_id !== subjectId ||
                            x.lesson_id !== lessonId ||
                            x.deleted !== false ||
                            x.revision !== r.revision + 1 ||
                            !dateOK(x.updated_at) ||
                            !recordsEqual(x.data, next)
                        ) {
                            throw Error("Cloud update not confirmed.");
                        }

                    } catch {
                        disable();

                        throw Error(
                            "Cloud update not confirmed. Review versions before enabling again."
                        );
                    }

                    await verify(guard, owner);

                    const x = response.data[0];

                    remember({
                        key: r.key,
                        bookmark: x.data,
                        revision: x.revision,
                        updatedAt: x.updated_at
                    }, local);

                    metadata.saveRecord({
                        category: "bookmarks",
                        key: r.key,
                        base: x.data,
                        revision: x.revision,
                        deleted: false
                    });

                    result.uploaded++;

                } else {

                    const next = {
                        ...local,
                        ...display(r.bookmark)
                    };

                    if (!valid(next)) {
                        throw Error("Invalid merged bookmark.");
                    }

                    backup(local, "local", r.revision);

                    check(guard);

                    const list = localMap();

                    if (
                        !recordsEqual(list.get(r.key), local) ||
                        removed(r.key)
                    ) {
                        result.conflicts++;
                        continue;
                    }

                    list.set(r.key, next);

                    bookmarks.saveBookmarks([...list.values()]);

                    onDownload();

                    remember(r, next);

                    metadata.saveRecord({
                        category: "bookmarks",
                        key: r.key,
                        base: r.bookmark,
                        revision: r.revision,
                        deleted: false
                    });

                    result.downloaded++;
                }

                result.processed++;
            }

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
