import { validateNote } from "./syncService.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { createNotesService } from "./accountNotesStorage.js";
import { createSyncMetadataService } from "./syncMetadataStorage.js";
import { createNotesSyncService } from "./notesSyncService.js";
import { prepareNotesDownload } from "./notesExecutionService.js";

const BACKUP_KEY = "codebook-note-revision-backups-v1";
const LIMIT = 10;
const MAX_BYTES = 2 * 1024 * 1024;

export function createNoteRevisionService({ storage, syncService, supabase }) {
    const notes = createNotesService(storage);
    const metadata = createSyncMetadataService(storage);
    const cloud = createNotesSyncService({ syncService, metadataService: metadata, supabase });
    const plans = new WeakMap();
    let running = false;

    function check(guard) {
        if (!guard()) throw new Error("Revision review cancelled.");
    }

    async function verify(guard, expected = null) {
        check(guard);
        const owner = await syncService.verifyAccount();
        check(guard);
        if (storage.scope !== `user:${owner.toLowerCase()}` ||
            (expected !== null && owner !== expected)) throw new Error("Account changed.");
        return owner;
    }

    function localMap() {
        const records = notes.getNotes();
        if (!records.every(validateNote)) throw new Error("Invalid local notes.");
        const map = new Map(records.map(note => [note.id, note]));
        if (map.size !== records.length) throw new Error("Duplicate local note IDs.");
        return map;
    }

    function validRemote(record) {
        return record && typeof record.noteId === "string" &&
            typeof record.deleted === "boolean" &&
            Number.isSafeInteger(record.revision) && record.revision >= 1 &&
            typeof record.updatedAt === "string" && Number.isFinite(Date.parse(record.updatedAt)) &&
            (record.deleted ? record.note === null :
                validateNote(record.note) && record.note.id === record.noteId);
    }

    function getBackups() {
        const value = storage.getJSON(BACKUP_KEY, []);
        if (!Array.isArray(value) || !value.every(item =>
            item && typeof item.id === "string" && validateNote(item.note))) {
            throw new Error("Revision backup storage is invalid.");
        }
        return value;
    }

    function backup(note, side, remoteRevision) {
        const item = {
            id: crypto.randomUUID(), savedAt: new Date().toISOString(),
            side, remoteRevision, note: structuredClone(note)
        };
        const next = [...getBackups(), item];
        if (new TextEncoder().encode(JSON.stringify(next)).length > MAX_BYTES) {
            throw new Error("Revision backup storage is full. Export backups and stop.");
        }
        storage.setJSON(BACKUP_KEY, next);
        if (!getBackups().some(record => record.id === item.id && recordsEqual(record, item))) {
            throw new Error("Backup could not be verified. No replacement performed.");
        }
    }

    async function preview(guard = () => true) {
        if (running) throw new Error("Revision review is busy.");
        running = true;
        try {
            const owner = await verify(guard);
            const rows = await syncService.getCloudNotes();
            await verify(guard, owner);
            const local = localMap();
            const items = [];
            const seen = new Set();
            for (const remote of rows) {
                if (!validRemote(remote) || seen.has(remote.noteId)) throw new Error("Invalid cloud note metadata.");
                seen.add(remote.noteId);
                const note = local.get(remote.noteId);
                if (note && !remote.deleted && !recordsEqual(note, remote.note)) {
                    items.push({ noteId: remote.noteId, local: note, remote });
                }
            }
            const result = { total: items.length, items: structuredClone(items.slice(0, LIMIT)) };
            plans.set(result, structuredClone({ owner, items: items.slice(0, LIMIT) }));
            return result;
        } finally { running = false; }
    }

    async function applyVersion(review, id, direction, guard = () => true) {
        if (!["download", "upload"].includes(direction)) throw new Error("Invalid revision direction.");
        if (running) throw new Error("Revision review is busy.");
        const plan = plans.get(review);
        const selected = plan?.items.find(item => item.noteId === id);
        if (!selected) throw new Error("Review the note versions again.");
        plans.delete(review);
        running = true;
        try {
            await verify(guard, plan.owner);
            const currentRemote = await cloud.readCloudNote(id);
            await verify(guard, plan.owner);
            const currentLocal = localMap().get(id);
            if (!currentLocal || !currentRemote || currentRemote.deleted ||
                !recordsEqual(currentRemote, selected.remote) ||
                !recordsEqual(currentLocal, selected.local)) throw new Error("A note version changed. Refresh review.");
            check(guard);

            const previous = metadata.getRecord("notes", id);
            if (previous && previous.revision > currentRemote.revision) {
                throw new Error("Cloud revision is older than the last confirmed revision.");
            }

            if (direction === "upload") {
                if (currentRemote.revision >= Number.MAX_SAFE_INTEGER) {
                    throw new Error("Cloud revision exceeds the supported range.");
                }
                backup(currentRemote.note, "cloud", currentRemote.revision);
                check(guard);
                if (!recordsEqual(localMap().get(id), currentLocal)) {
                    throw new Error("Local note changed. Refresh review.");
                }

                // The server trigger owns revision and updated_at. Only data is written.
                let response;
                try {
                    response = await supabase.from("codebook_notes")
                        .update({ data: currentLocal })
                        .eq("user_id", plan.owner)
                        .eq("note_id", id)
                        .eq("revision", currentRemote.revision)
                        .eq("updated_at", currentRemote.updatedAt)
                        .eq("deleted", false)
                        .select("user_id,note_id,data,deleted,revision,updated_at");
                } catch {
                    throw new Error("Cloud update outcome unknown. Review again before retrying.");
                }
                if (response.error || !Array.isArray(response.data)) {
                    throw new Error("Cloud update not confirmed. Review again before retrying.");
                }
                if (response.data.length === 0) {
                    throw new Error("Cloud note changed or access denied. Review again.");
                }
                const row = response.data[0];
                if (response.data.length !== 1 || row.user_id !== plan.owner ||
                    row.note_id !== id || row.deleted !== false ||
                    row.revision !== currentRemote.revision + 1 ||
                    typeof row.updated_at !== "string" || !Number.isFinite(Date.parse(row.updated_at)) ||
                    !recordsEqual(row.data, currentLocal)) {
                    throw new Error("Unexpected cloud result. Review again before retrying.");
                }
                // A request already sent may finish even if the account or local note changes.
                let metadataSaved = false;
                try {
                    await verify(guard, plan.owner);
                    if (recordsEqual(localMap().get(id), currentLocal)) {
                        metadata.saveRecord({ category: "notes", key: id, base: currentLocal,
                            revision: row.revision, deleted: false });
                        metadataSaved = true;
                    }
                } catch { /* cloud update already confirmed; do not undo or retry */ }
                return { revision: row.revision, metadataSaved };
            }

            backup(currentLocal, "local", currentRemote.revision);
            check(guard);
            // Final read + replace are synchronous while the workspace lock is held.
            const current = notes.getNotes();
            const update = prepareNotesDownload({
                notes: current, noteId: id, expectedLocal: selected.local,
                cloudNote: currentRemote.note
            });
            check(guard);
            notes.saveNotes(update.notes);

            let metadataSaved = false;
            try {
                metadata.saveRecord({ category: "notes", key: id, base: currentRemote.note,
                    revision: currentRemote.revision, deleted: false });
                metadataSaved = true;
            } catch { /* local replacement already completed */ }
            return { revision: currentRemote.revision, metadataSaved };
        } finally { running = false; }
    }

    return Object.freeze({
        preview, getBackups,
        applyCloudVersion: (review, id, guard) => applyVersion(review, id, "download", guard),
        applyLocalVersion: (review, id, guard) => applyVersion(review, id, "upload", guard)
    });
}