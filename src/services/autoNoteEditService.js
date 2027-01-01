import { createNotesService } from "./accountNotesStorage.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { validateNote } from "./syncService.js";
import { createSyncMetadataService } from "./syncMetadataStorage.js";
import { createNotesSyncService } from "./notesSyncService.js";
import { prepareNotesDownload } from "./notesExecutionService.js";

export const AUTO_NOTE_EDIT_KEY = "codebook-auto-note-edits-v1";

const BACKUP_KEY = "codebook-note-revision-backups-v1";
const MAX_BYTES = 2 * 1024 * 1024;
const LIMIT = 5;

const dateOK = value =>
    typeof value === "string" &&
    Number.isFinite(Date.parse(value));

const revOK = value =>
    Number.isSafeInteger(value) && value >= 1;

export function createAutoNoteEditService({
    storage,
    supabase,
    syncService,
    onDownload = () => {}
}) {
    const notes = createNotesService(storage);
    const metadata = createSyncMetadataService(storage);

    const cloud = createNotesSyncService({
        syncService,
        metadataService: metadata,
        supabase
    });

    let busy = false;

    function state() {
        const s = storage.getJSON(AUTO_NOTE_EDIT_KEY, {
            enabled: false,
            bases: []
        });

        if (
            !s ||
            typeof s.enabled !== "boolean" ||
            !Array.isArray(s.bases) ||
            !s.bases.every(b =>
                b &&
                validateNote(b.note) &&
                revOK(b.revision) &&
                dateOK(b.updatedAt)
            ) ||
            new Set(s.bases.map(b => b.note.id)).size !== s.bases.length
        ) {
            throw Error("Invalid automatic note edit history.");
        }

        return s;
    }

    function persist(key, value) {
        if (
            new TextEncoder()
                .encode(JSON.stringify(value))
                .length > MAX_BYTES
        ) {
            throw Error("Sync history or backups are full. Pause and export backups.");
        }

        storage.setJSON(key, value);

        if (!recordsEqual(storage.getJSON(key), value)) {
            throw Error("Storage verification failed.");
        }
    }

    const enabled = () => state().enabled;

    function disable() {
        storage.removeItem(AUTO_NOTE_EDIT_KEY);
    }

    function stopWith(message) {
        try {
            disable();
        } catch {
            // Report failure to the caller.
        }

        throw Error(message);
    }

    function check(guard) {
        if (!guard()) throw Error("Sync paused.");
    }

    async function verify(guard, expected) {
        check(guard);

        const owner = await syncService.verifyAccount();

        check(guard);

        if (
            storage.scope !== "user:" + owner.toLowerCase() ||
            (expected && owner !== expected)
        ) {
            throw Error("Account changed.");
        }

        return owner;
    }

    function localMap() {
        const list = notes.getNotes();

        if (!list.every(validateNote)) {
            throw Error("Invalid local notes.");
        }

        const map = new Map(list.map(n => [n.id, n]));

        if (map.size !== list.length) {
            throw Error("Duplicate note IDs.");
        }

        return map;
    }

    function validRemote(r) {
        return r &&
            typeof r.noteId === "string" &&
            typeof r.deleted === "boolean" &&
            revOK(r.revision) &&
            dateOK(r.updatedAt) &&
            (
                r.deleted
                    ? r.note === null
                    : validateNote(r.note) &&
                      r.note.id === r.noteId
            );
    }

    async function snapshot(guard, owner) {
        const rows = await syncService.getCloudNotes();

        await verify(guard, owner);

        if (
            !rows.every(validRemote) ||
            new Set(rows.map(r => r.noteId)).size !== rows.length
        ) {
            throw Error("Invalid cloud notes.");
        }

        return rows;
    }

    function baseOf(r) {
        return {
            note: r.note,
            revision: r.revision,
            updatedAt: r.updatedAt
        };
    }

    function knownHistoryAllows(r) {
        const old = metadata.getRecord("notes", r.noteId);

        return !old ||
            old.revision < r.revision ||
            (
                old.revision === r.revision &&
                !old.deleted &&
                recordsEqual(old.base, r.note)
            );
    }

    async function enable(guard = () => true) {
        if (busy) throw Error("Sync is busy.");

        busy = true;

        try {
            const owner = await verify(guard);
            const rows = await snapshot(guard, owner);
            const local = localMap();
            const bases = [];

            for (const r of rows) {
                if (
                    !r.deleted &&
                    recordsEqual(local.get(r.noteId), r.note) &&
                    knownHistoryAllows(r)
                ) {
                    bases.push(baseOf(r));
                }
            }

            check(guard);

            persist(AUTO_NOTE_EDIT_KEY, {
                enabled: true,
                bases
            });

            return bases.length;

        } finally {
            busy = false;
        }
    }

    function backup(note, side, revision) {
        const list = storage.getJSON(BACKUP_KEY, []);

        if (
            !Array.isArray(list) ||
            !list.every(b =>
                b &&
                typeof b.id === "string" &&
                validateNote(b.note)
            )
        ) {
            throw Error("Invalid revision backup list.");
        }

        persist(BACKUP_KEY, [
            ...list,
            {
                id: crypto.randomUUID(),
                savedAt: new Date().toISOString(),
                side,
                remoteRevision: revision,
                note: structuredClone(note)
            }
        ]);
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
                state().bases.map(b => [b.note.id, b])
            );

            function remember(r) {
                check(guard);

                bases.set(r.noteId, baseOf(r));

                persist(AUTO_NOTE_EDIT_KEY, {
                    enabled: true,
                    bases: [...bases.values()]
                });
            }

            for (const r of rows) {
                check(guard);

                const local = localMap().get(r.noteId);
                const base = bases.get(r.noteId);

                if (r.deleted || !local) {
                    result.skipped++;
                    continue;
                }

                if (
                    !knownHistoryAllows(r) ||
                    (
                        base &&
                        (
                            r.revision < base.revision ||
                            (
                                r.revision === base.revision &&
                                (
                                    r.updatedAt !== base.updatedAt ||
                                    !recordsEqual(r.note, base.note)
                                )
                            )
                        )
                    )
                ) {
                    result.conflicts++;
                    continue;
                }

                if (recordsEqual(local, r.note)) {
                    if (!recordsEqual(base, baseOf(r))) {
                        remember(r);
                    }
                    continue;
                }

                if (!base) {
                    result.conflicts++;
                    continue;
                }

                const localChanged =
                    !recordsEqual(local, base.note);

                const remoteChanged =
                    r.revision !== base.revision ||
                    !recordsEqual(r.note, base.note);

                if (localChanged === remoteChanged) {
                    result.conflicts++;
                    continue;
                }

                if (result.processed >= LIMIT) {
                    result.skipped++;
                    continue;
                }

                const latest =
                    await cloud.readCloudNote(r.noteId);

                await verify(guard, owner);

                if (
                    !recordsEqual(latest, r) ||
                    !recordsEqual(localMap().get(r.noteId), local)
                ) {
                    result.conflicts++;
                    continue;
                }

                if (localChanged) {
                    if (r.revision >= Number.MAX_SAFE_INTEGER) {
                        throw Error("Revision limit reached.");
                    }

                    backup(r.note, "cloud", r.revision);
                    check(guard);

                    if (!recordsEqual(localMap().get(r.noteId), local)) {
                        continue;
                    }

                    let response;

                    try {
                        response = await supabase
                            .from("codebook_notes")
                            .update({ data: local })
                            .eq("user_id", owner)
                            .eq("note_id", r.noteId)
                            .eq("revision", r.revision)
                            .eq("updated_at", r.updatedAt)
                            .eq("deleted", false)
                            .select("user_id,note_id,data,deleted,revision,updated_at");

                    } catch {
                        stopWith("Cloud update outcome unknown. Review versions before enabling again.");
                    }

                    if (
                        response.error ||
                        !Array.isArray(response.data) ||
                        response.data.length !== 1
                    ) {
                        stopWith("Cloud update not confirmed. Review versions before enabling again.");
                    }

                    const saved = response.data[0];

                    if (
                        saved.user_id !== owner ||
                        saved.note_id !== r.noteId ||
                        saved.deleted !== false ||
                        saved.revision !== r.revision + 1 ||
                        !dateOK(saved.updated_at) ||
                        !recordsEqual(saved.data, local)
                    ) {
                        stopWith("Unexpected cloud response. Review versions before enabling again.");
                    }

                    await verify(guard, owner);

                    remember({
                        noteId: r.noteId,
                        note: saved.data,
                        revision: saved.revision,
                        updatedAt: saved.updated_at
                    });

                    metadata.saveRecord({
                        category: "notes",
                        key: r.noteId,
                        base: saved.data,
                        revision: saved.revision,
                        deleted: false
                    });

                    result.uploaded++;

                } else {
                    backup(local, "local", r.revision);
                    check(guard);

                    const update = prepareNotesDownload({
                        notes: notes.getNotes(),
                        noteId: r.noteId,
                        expectedLocal: local,
                        cloudNote: r.note
                    });

                    check(guard);

                    notes.saveNotes(update.notes);

                    onDownload();

                    remember(r);

                    metadata.saveRecord({
                        category: "notes",
                        key: r.noteId,
                        base: r.note,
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
