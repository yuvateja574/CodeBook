// Manual, add-only notes sync. Existing preview and global execution flags stay unchanged.
import { validateNote, SYNC_TABLES } from "./syncService.js";
import { prepareConditionalWrite } from "./conditionalWriteService.js";
import { createNotesService } from "./accountNotesStorage.js";

const BATCH_LIMIT = 10;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// JSONB can return object keys in a different order.
function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (value !== null && typeof value === "object") {
        return Object.fromEntries(Object.keys(value).sort()
            .map(key => [key, canonical(value[key])]));
    }
    return value;
}
const equal = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));

function indexRecords(records, keyOf, valid) {
    if (!Array.isArray(records)) throw new Error("Invalid notes collection.");
    const map = new Map();
    for (const record of records) {
        if (!valid(record)) throw new Error("Invalid note record. No transfer performed.");
        const key = keyOf(record);
        if (map.has(key)) throw new Error("Duplicate note ID. No transfer performed.");
        map.set(key, record);
    }
    return map;
}

function validRemote(record) {
    return record && typeof record.noteId === "string" && UUID.test(record.noteId) &&
        typeof record.deleted === "boolean" &&
        Number.isSafeInteger(record.revision) && record.revision >= 1 &&
        (record.deleted ? record.note === null :
            validateNote(record.note) && record.note.id === record.noteId);
}

export function createManualNotesSyncService({ syncService, storage, supabase }) {
    const notesService = createNotesService(storage);
    let running = false;
    const reviewed = new WeakMap();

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
            (expected !== null && expected !== userId)) {
            throw new Error("Account changed. Refresh the preview.");
        }
        return userId;
    }

    async function snapshot(guard, expected = null) {
        const userId = await verify(guard, expected);
        const records = await syncService.getCloudNotes();
        await verify(guard, userId);
        const local = indexRecords(notesService.getNotes(), note => note.id, validateNote);
        const cloud = indexRecords(records, record => record.noteId, validRemote);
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
            for (const [id, note] of local) {
                const remote = cloud.get(id);
                if (!remote) { if (allow("upload", id)) uploads.push(note); }
                else if (remote.deleted) deleted++;
                else if (equal(note, remote.note)) matching++;
                else conflicts++;
            }
            for (const [id, remote] of cloud) {
                if (!remote.deleted && !local.has(id)) if (allow("download", id)) downloads.push(remote);
            }
            const result = {
                uploadTotal: uploads.length,
                downloadTotal: downloads.length,
                uploads: uploads.slice(0, BATCH_LIMIT).map(note => ({ id: note.id, title: note.title })),
                downloads: downloads.slice(0, BATCH_LIMIT).map(record => ({
                    id: record.noteId, title: record.note.title
                })),
                matching, conflicts, deleted
            };
            // Keep exact reviewed records privately; never trust edited UI state.
            reviewed.set(result, structuredClone({
                userId,
                uploads: uploads.slice(0, BATCH_LIMIT),
                downloads: downloads.slice(0, BATCH_LIMIT)
            }));
            return result;
        } finally {
            running = false;
        }
    }

    async function execute(result, direction, guard = () => true) {
        if (running) throw new Error("A transfer is already running.");
        const plan = reviewed.get(result);
        if (!plan || !["upload", "download"].includes(direction)) {
            throw new Error("Review the notes again before transferring.");
        }
        reviewed.delete(result); // one use only, including failures
        const selected = direction === "upload" ? plan.uploads : plan.downloads;
        if (!selected.length) throw new Error("No notes selected for this transfer.");
        running = true;
        try {
            const { userId, local, cloud } = await snapshot(guard, plan.userId);
            for (const record of selected) {
                const id = direction === "upload" ? record.id : record.noteId;
                const unchanged = direction === "upload"
                    ? equal(local.get(id), record) && !cloud.has(id)
                    : !local.has(id) && equal(cloud.get(id), record) && !record.deleted;
                if (!unchanged) throw new Error("Notes changed since review. Refresh the preview.");
            }
            check(guard);

            if (direction === "upload") {
                // INSERT only: unique (user_id,note_id) must exist. No upsert or update.
                // RLS must restrict INSERT/SELECT to the authenticated owner.
                const rows = selected.map(note => {
                    const write = prepareConditionalWrite({
                        userId, category: "notes", key: note.id,
                        record: note, expectedRevision: null
                    });
                    return { ...write.identity, ...write.values, revision: 1 };
                });
                const { data, error } = await supabase.from(SYNC_TABLES.notes)
                    .insert(rows).select("user_id,note_id,revision");
                const ids = new Set(rows.map(row => row.note_id));
                if (error || !Array.isArray(data) || data.length !== rows.length ||
                    data.some(row => row.user_id !== userId ||
                        !ids.delete(row.note_id) || row.revision !== 1) || ids.size !== 0) {
                    throw new Error("Upload could not be confirmed. Refresh the preview before retrying.");
                }
                await verify(guard, userId);
                return { direction, count: rows.length };
            }

            // Final local read and synchronous append: never replace an existing ID.
            // Use one active CodeBook window/tab per device during transfers.
            const current = indexRecords(notesService.getNotes(), note => note.id, validateNote);
            for (const record of selected) {
                if (current.has(record.noteId)) {
                    throw new Error("Local notes changed. Refresh the preview.");
                }
                current.set(record.noteId, structuredClone(record.note));
            }
            check(guard);
            notesService.saveNotes([...current.values()]);
            return { direction, count: selected.length };
        } finally {
            running = false;
        }
    }

    return Object.freeze({ preview, execute });
}
