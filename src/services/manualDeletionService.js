import { createNotesService } from "./accountNotesStorage.js";
import { createBookmarkService } from "./accountBookmarkStorage.js";
import { validateNote, validateBookmark } from "./syncService.js";
import { getBookmarkKey, parseBookmarkKey } from "./bookmarksSyncService.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { markerKey } from "./autoUploadJournal.js";

const BASE = "codebook-deletion-baselines-v1";
const BACKUP = "codebook-deletion-backups-v1";

const identity = (category, key) =>
    JSON.stringify([category, key]);

const display = b => [
    b.title,
    b.subjectName ?? "",
    b.chapter ?? "",
    b.color ?? ""
];

const equal = (c, a, b) => c === "notes"
    ? recordsEqual(a, b)
    : recordsEqual(display(a), display(b));

export function createManualDeletionService({
    storage,
    supabase,
    syncService,
    allowDeletion = false
}) {
    const notes = createNotesService(storage);
    const bookmarks = createBookmarkService(storage);

    const adapters = {
        notes: {
            table: "codebook_notes",
            list: notes.getNotes,
            save: notes.saveNotes,
            key: n => n.id,
            valid: validateNote,
            cloud: syncService.getCloudNotes,
            keyRemote: r => r.noteId,
            value: r => r.note
        },
        bookmarks: {
            table: "codebook_bookmarks",
            list: bookmarks.getBookmarks,
            save: bookmarks.saveBookmarks,
            key: getBookmarkKey,
            valid: validateBookmark,
            cloud: syncService.getCloudBookmarks,
            keyRemote: r => r.key,
            value: r => r.bookmark
        }
    };

    const reviews = new WeakMap();
    let busy = false;

    function check(guard) {
        if (!guard()) {
            throw Error("Deletion review cancelled.");
        }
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

    function localMap(c) {
        const a = adapters[c];
        const result = new Map();

        for (const record of a.list()) {
            if (
                !a.valid(record) ||
                result.has(a.key(record))
            ) {
                throw Error("Invalid local records.");
            }

            result.set(a.key(record), record);
        }

        return result;
    }

    function validRevision(r) {
        return Number.isSafeInteger(r.revision) &&
            r.revision >= 1 &&
            typeof r.updatedAt === "string" &&
            Number.isFinite(Date.parse(r.updatedAt));
    }

    function readList(key) {
        const result = storage.getJSON(key, []);

        if (!Array.isArray(result)) {
            throw Error("Invalid deletion history.");
        }

        return result;
    }

    function saveList(key, list) {
        if (
            new TextEncoder()
                .encode(JSON.stringify(list))
                .length > 2 * 1024 * 1024
        ) {
            throw Error("Deletion history storage is full. Stop and export backups.");
        }

        storage.setJSON(key, list);

        if (!recordsEqual(readList(key), list)) {
            throw Error("History save not verified.");
        }
    }

    function baselines() {
        const result = new Map();

        for (const b of readList(BASE)) {
            const a = adapters[b.category];

            if (
                !a ||
                !a.valid(b.local) ||
                !a.valid(b.cloud) ||
                a.key(b.local) !== b.key ||
                a.key(b.cloud) !== b.key ||
                !validRevision(b) ||
                !equal(b.category, b.local, b.cloud) ||
                result.has(identity(b.category, b.key))
            ) {
                throw Error("Invalid deletion baselines.");
            }

            result.set(identity(b.category, b.key), b);
        }

        return result;
    }

    function filters(q, c, key, owner) {
        q = q.eq("user_id", owner);

        if (c === "notes") {
            return q.eq("note_id", key);
        }

        const { subjectId, lessonId } =
            parseBookmarkKey(key);

        return q
            .eq("subject_id", subjectId)
            .eq("lesson_id", lessonId);
    }

    function columns(c) {
        return "user_id," +
            (c === "notes"
                ? "note_id"
                : "subject_id,lesson_id") +
            ",data,deleted,revision,updated_at";
    }

    function validateRow(row, c, key, owner) {
        const a = adapters[c];

        if (
            !row ||
            row.user_id !== owner ||
            !a.valid(row.data) ||
            a.key(row.data) !== key ||
            typeof row.deleted !== "boolean" ||
            !validRevision({
                revision: row.revision,
                updatedAt: row.updated_at
            }) ||
            (c === "notes"
                ? row.note_id !== key
                : JSON.stringify([
                    row.subject_id,
                    row.lesson_id
                ]) !== key)
        ) {
            throw Error("Unexpected cloud record. Review again.");
        }

        return row;
    }

    async function readRow(c, key, owner) {
        const { data, error } = await filters(
            supabase.from(adapters[c].table)
                .select(columns(c)),
            c, key, owner
        ).maybeSingle();

        if (error) {
            throw Error("Cloud record could not be verified.");
        }

        return validateRow(data, c, key, owner);
    }

    function matchingBase(c, b, remote) {
        return b &&
            b.revision === remote.revision &&
            b.updatedAt === remote.updatedAt &&
            recordsEqual(
                b.cloud,
                adapters[c].value(remote)
            );
    }

    async function scan(guard, remember = false) {
        if (busy) {
            throw Error("Deletion review is busy.");
        }

        busy = true;

        try {
            const owner = await verify(guard);
            const history = baselines();
            const items = [];
            const snapshots = {};

            let matched = 0;
            let blocked = 0;

            for (const c of Object.keys(adapters)) {
                snapshots[c] = await adapters[c].cloud();

                await verify(guard, owner);
            }

            for (const c of Object.keys(adapters)) {
                const a = adapters[c];
                const local = localMap(c);

                for (const remote of snapshots[c]) {
                    const key = a.keyRemote(remote);
                    const id = identity(c, key);
                    const record = local.get(key);
                    const base = history.get(id);
                    const value = a.value(remote);

                    if (!validRevision(remote)) {
                        throw Error("Invalid cloud revision.");
                    }

                    if (
                        !remote.deleted &&
                        record &&
                        base?.revision > remote.revision
                    ) {
                        throw Error("An older cloud revision was returned.");
                    }

                    if (
                        !remote.deleted &&
                        record &&
                        equal(c, record, value)
                    ) {
                        matched++;

                        if (remember) {
                            history.set(id, {
                                category: c,
                                key,
                                local: record,
                                cloud: value,
                                revision: remote.revision,
                                updatedAt: remote.updatedAt
                            });
                        }

                    } else if (!remote.deleted && !record) {

                        if (
                            storage.getItem(
                                markerKey(c, key)
                            ) === "removed" &&
                            matchingBase(c, base, remote)
                        ) {
                            items.push({
                                category: c,
                                key,
                                direction: "cloud",
                                title: value.title,
                                base,
                                remote
                            });
                        } else {
                            blocked++;
                        }

                    } else if (remote.deleted && record) {

                        if (
                            base &&
                            remote.revision === base.revision + 1 &&
                            recordsEqual(record, base.local)
                        ) {
                            items.push({
                                category: c,
                                key,
                                direction: "local",
                                title: record.title,
                                base,
                                remote
                            });

                        } else {
                            blocked++;
                        }

                    } else if (!remote.deleted && record) {
                        blocked++;
                    }
                }
            }

            check(guard);

            if (remember) {
                saveList(BASE, [...history.values()]);
            }

            const result = {
                matched,
                blocked,
                total: items.length,
                items: structuredClone(items.slice(0, 10))
            };

            reviews.set(result, {
                owner,
                items: structuredClone(items.slice(0, 10))
            });

            return result;

        } finally {
            busy = false;
        }
    }

    async function apply(
        review,
        category,
        key,
        guard = () => true
    ) {
        if (!allowDeletion) {
            throw Error("Deletion is disabled.");
        }

        if (busy) {
            throw Error("Deletion review is busy.");
        }

        const plan = reviews.get(review);

        const item = plan?.items.find(
            x => x.category === category && x.key === key
        );

        if (!item) {
            throw Error("Review deletions again.");
        }

        reviews.delete(review);
        busy = true;

        try {
            const owner = await verify(guard, plan.owner);
            const a = adapters[category];

            const row = await readRow(
                category, key, owner
            );

            await verify(guard, owner);

            const base = baselines().get(
                identity(category, key)
            );

            const local = localMap(category);

            if (
                !recordsEqual(base, item.base) ||
                row.revision !== item.remote.revision ||
                row.updated_at !== item.remote.updatedAt ||
                !recordsEqual(row.data, base.cloud)
            ) {
                throw Error("Cloud record or baseline changed. Review again.");
            }

            if (item.direction === "cloud") {
                if (
                    row.deleted ||
                    local.has(key) ||
                    storage.getItem(
                        markerKey(category, key)
                    ) !== "removed" ||
                    row.revision !== base.revision ||
                    row.revision >= Number.MAX_SAFE_INTEGER
                ) {
                    throw Error("Deletion is no longer safe. Review again.");
                }

            } else if (
                !row.deleted ||
                row.revision !== base.revision + 1 ||
                !recordsEqual(local.get(key), base.local)
            ) {
                throw Error("Local record changed. No deletion performed.");
            }

            const backup = {
                id: crypto.randomUUID(),
                savedAt: new Date().toISOString(),
                category,
                key,
                direction: item.direction,
                cloud: row.data,
                local: local.get(key) ?? base.local,
                localWasAlreadyMissing: !local.has(key),
                revision: row.revision
            };

            saveList(
                BACKUP,
                [...readList(BACKUP), backup]
            );

            check(guard);

            if (item.direction === "local") {
                const current = localMap(category);

                if (
                    !recordsEqual(
                        current.get(key),
                        base.local
                    )
                ) {
                    throw Error("Local record changed.");
                }

                current.delete(key);

                a.save([...current.values()]);

                if (localMap(category).has(key)) {
                    throw Error("Local removal not confirmed.");
                }

                return "Local copy removed. Backup saved.";
            }

            if (
                localMap(category).has(key) ||
                storage.getItem(
                    markerKey(category, key)
                ) !== "removed"
            ) {
                throw Error("Local record changed.");
            }

            let response;

            try {
                response = await filters(
                    supabase.from(a.table)
                        .update({ deleted: true }),
                    category,
                    key,
                    owner
                )
                    .eq("revision", row.revision)
                    .eq("updated_at", row.updated_at)
                    .eq("deleted", false)
                    .select(columns(category));

            } catch {
                throw Error("Cloud outcome unknown. Review before retrying.");
            }

            if (
                response.error ||
                !Array.isArray(response.data) ||
                response.data.length !== 1
            ) {
                throw Error("Cloud deletion not confirmed. Review before retrying.");
            }

            const saved = validateRow(
                response.data[0],
                category,
                key,
                owner
            );

            if (
                !saved.deleted ||
                saved.revision !== row.revision + 1 ||
                !recordsEqual(saved.data, row.data)
            ) {
                throw Error("Unexpected cloud result. Review again.");
            }

            return "Cloud copy marked deleted. Backup saved. No database row erased.";

        } finally {
            busy = false;
        }
    }

    return Object.freeze({
        preview: (guard = () => true) => scan(guard),
        recordMatching: (guard = () => true) =>
            scan(guard, true),
        apply,
        getBackups: () => readList(BACKUP)
    });
}
