// Add-only, reviewed bookmark transfers. Never updates or deletes a record.
import { validateBookmark, SYNC_TABLES } from "./syncService.js";
import { prepareConditionalWrite } from "./conditionalWriteService.js";
import { createBookmarkService } from "./accountBookmarkStorage.js";

const BATCH_LIMIT = 10;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Match the identity and comparison semantics of the existing bookmarks preview.
const bookmarkKey = bookmark => JSON.stringify([bookmark.subjectId, bookmark.lessonId]);
function validKey(key) {
    try {
        const parts = JSON.parse(key);
        return typeof key === "string" && Array.isArray(parts) && parts.length === 2 &&
            typeof parts[0] === "string" && parts[0].length >= 1 && parts[0].length <= 100 &&
            typeof parts[1] === "string" && parts[1].length >= 1 && parts[1].length <= 200 &&
            JSON.stringify(parts) === key;
    } catch { return false; }
}

// JSONB may reorder object keys.
function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (value !== null && typeof value === "object") {
        return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
    }
    return value;
}
const equal = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
function comparable(bookmark) {
    return {
        subjectId: bookmark.subjectId, subjectName: bookmark.subjectName ?? "",
        lessonId: bookmark.lessonId, title: bookmark.title,
        chapter: bookmark.chapter ?? "", color: bookmark.color ?? ""
    };
}

function indexRecords(records, keyOf, valid) {
    if (!Array.isArray(records)) throw new Error("Invalid bookmarks collection.");
    const map = new Map();
    for (const record of records) {
        if (!valid(record)) throw new Error("Invalid bookmark record. No transfer performed.");
        const key = keyOf(record);
        if (map.has(key)) throw new Error("Duplicate bookmark key. No transfer performed.");
        map.set(key, record);
    }
    return map;
}

function validRemote(record) {
    return record && validKey(record.key) && typeof record.deleted === "boolean" &&
        Number.isSafeInteger(record.revision) && record.revision >= 1 &&
        (record.deleted ? record.bookmark === null :
            validateBookmark(record.bookmark) && bookmarkKey(record.bookmark) === record.key);
}

function summary(bookmark) {
    return { key: bookmarkKey(bookmark), title: bookmark.title, subject: bookmark.subjectName || bookmark.subjectId };
}

export function createManualBookmarksSyncService({ syncService, storage, supabase }) {
    const bookmarkService = createBookmarkService(storage);
    const reviewed = new WeakMap();
    let running = false;

    function check(guard) {
        if (!guard()) throw new Error("Transfer cancelled. Refresh the preview before continuing.");
    }

    async function verify(guard, expected = null) {
        check(guard);
        if (!supabase || !syncService.isSyncAvailable()) {
            throw new Error("Sign in to your cloud account first.");
        }
        const userId = await syncService.verifyAccount();
        check(guard);
        if (typeof userId !== "string" || !UUID.test(userId) ||
            storage.scope !== `user:${userId.toLowerCase()}` ||
            (expected !== null && userId !== expected)) {
            throw new Error("Account changed. Refresh the preview.");
        }
        return userId;
    }

    async function snapshot(guard, expected = null) {
        const userId = await verify(guard, expected);
        const records = await syncService.getCloudBookmarks();
        await verify(guard, userId);
        const local = indexRecords(bookmarkService.getBookmarks(), bookmarkKey, validateBookmark);
        const cloud = indexRecords(records, record => record.key, validRemote);
        return { userId, local, cloud };
    }

    async function preview(guard = () => true, allow = () => true) {
        if (running) throw new Error("A transfer is already running.");
        running = true;
        try {
            const { userId, local, cloud } = await snapshot(guard);
            const uploads = [];
            const downloads = [];
            let matching = 0;
            let conflicts = 0;
            let deleted = 0;
            for (const [key, bookmark] of local) {
                const remote = cloud.get(key);
                if (!remote) { if (allow("upload", key)) uploads.push(bookmark); }
                else if (remote.deleted) deleted++;
                else if (equal(comparable(bookmark), comparable(remote.bookmark))) matching++;
                else conflicts++;
            }
            for (const [key, remote] of cloud) {
                if (!remote.deleted && !local.has(key)) if (allow("download", key)) downloads.push(remote);
            }
            const result = {
                uploadTotal: uploads.length, downloadTotal: downloads.length,
                uploads: uploads.slice(0, BATCH_LIMIT).map(summary),
                downloads: downloads.slice(0, BATCH_LIMIT).map(record => summary(record.bookmark)),
                matching, conflicts, deleted
            };
            reviewed.set(result, structuredClone({
                userId, uploads: uploads.slice(0, BATCH_LIMIT), downloads: downloads.slice(0, BATCH_LIMIT)
            }));
            return result;
        } finally { running = false; }
    }

    async function execute(result, direction, guard = () => true) {
        if (running) throw new Error("A transfer is already running.");
        const plan = reviewed.get(result);
        if (!plan || !["upload", "download"].includes(direction)) {
            throw new Error("Review the bookmarks again before transferring.");
        }
        reviewed.delete(result);
        const selected = direction === "upload" ? plan.uploads : plan.downloads;
        if (!selected.length) throw new Error("No bookmarks selected for this transfer.");
        running = true;
        try {
            const { userId, local, cloud } = await snapshot(guard, plan.userId);
            for (const record of selected) {
                const key = direction === "upload" ? bookmarkKey(record) : record.key;
                const unchanged = direction === "upload"
                    ? equal(local.get(key), record) && !cloud.has(key)
                    : !local.has(key) && equal(cloud.get(key), record) && !record.deleted;
                if (!unchanged) throw new Error("Bookmarks changed since review. Refresh the preview.");
            }
            check(guard);
            if (direction === "upload") {
                // Requires own-row SELECT/INSERT RLS and a unique (user_id, subject_id, lesson_id) key.
                const rows = selected.map(bookmark => {
                    const write = prepareConditionalWrite({
                        userId, category: "bookmarks", key: bookmarkKey(bookmark),
                        record: bookmark, expectedRevision: null
                    });
                    return { ...write.identity, ...write.values, revision: 1 };
                });
                const { data, error } = await supabase.from(SYNC_TABLES.bookmarks)
                    .insert(rows).select("user_id,subject_id,lesson_id,revision");
                const keys = new Set(rows.map(row => JSON.stringify([row.subject_id, row.lesson_id])));
                if (error || !Array.isArray(data) || data.length !== rows.length ||
                    data.some(row => row.user_id !== userId || row.revision !== 1 ||
                        !keys.delete(JSON.stringify([row.subject_id, row.lesson_id]))) || keys.size !== 0) {
                    throw new Error("Upload could not be confirmed. Refresh the preview before retrying.");
                }
                await verify(guard, userId);
                return { direction, count: rows.length };
            }
            // Read current storage again and append synchronously. Do not replace existing bookmarks.
            const current = indexRecords(bookmarkService.getBookmarks(), bookmarkKey, validateBookmark);
            const usedIds = new Set([...current.values()].map(bookmark => bookmark.id));
            for (const record of selected) {
                if (current.has(record.key)) throw new Error("Local bookmarks changed. Refresh the preview.");
                // Bookmark identity is the subject/lesson pair; local display IDs are device-specific.
                let id;
                do { id = crypto.randomUUID(); } while (usedIds.has(id));
                usedIds.add(id);
                current.set(record.key, { ...structuredClone(record.bookmark), id });
            }
            check(guard);
            bookmarkService.saveBookmarks([...current.values()]);
            return { direction, count: selected.length };
        } finally { running = false; }
    }

    return Object.freeze({ preview, execute });
}
