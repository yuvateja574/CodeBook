import test from "node:test";
import assert from "node:assert/strict";
import { createAccountStorage } from "./src/services/accountStorage.js";
import { createNotesService } from "./src/services/accountNotesStorage.js";
import { createSyncService } from "./src/services/syncService.js";
import { createSyncMetadataService } from "./src/services/syncMetadataStorage.js";
import { createNoteRevisionService } from "./src/services/noteRevisionService.js";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";

const note = (n, content = "local") => ({
    id: "33333333-3333-4333-8333-" +
        String(n).padStart(12, "0"),
    title: "Sample",
    content,
    code: "",
    subject: "General",
    color: "#8b5cf6",
    pinned: false
});

const row = (n, deleted = false, revision = 1, user_id = A) => ({
    user_id,
    note_id: n.id,
    data: n,
    deleted,
    revision,
    updated_at: "2026-12-26T00:00:00Z"
});

function harness(
    local = [note(1)],
    rows = [row(note(1, "cloud"))]
) {
    const memory = new Map();

    const control = {
        user: A,
        failBackup: false,
        failMeta: false,
        afterRead: null,
        beforeUpdate: null,
        afterUpdate: null,
        attempts: 0,
        badReturn: false,
        failAfterWrite: false
    };

    Object.defineProperty(globalThis, "localStorage", {
        configurable: true,
        value: {
            getItem: key => memory.get(key) ?? null,

            setItem(key, value) {
                if (
                    control.failBackup &&
                    key.endsWith("codebook-note-revision-backups-v1")
                ) throw Error("quota");

                if (
                    control.failMeta &&
                    key.endsWith("codebook-sync-metadata-v1")
                ) throw Error("quota");

                memory.set(key, value);
            },

            removeItem: key => memory.delete(key)
        }
    });

    const storage = createAccountStorage({
        userId: A,
        isDesktop: true
    });

    const notes = createNotesService(storage);
    notes.saveNotes(local);

    const supabase = {
        auth: {
            getUser: async () => ({
                data: { user: { id: control.user } },
                error: null
            })
        },

        from(table) {
            assert.equal(table, "codebook_notes");

            let owner, id, revision, timestamp, deleted, change;

            const visible = () => rows.filter(
                r => r.user_id === owner && owner === control.user
            );

            return {
                select() {
                    if (!change) return this;

                    return (async () => {
                        control.attempts++;

                        assert.equal(typeof owner, "string");
                        assert.equal(typeof id, "string");
                        assert.equal(typeof revision, "number");
                        assert.equal(typeof timestamp, "string");
                        assert.equal(deleted, false);

                        control.beforeUpdate?.();

                        const matching = visible().filter(
                            r => r.note_id === id &&
                                r.revision === revision &&
                                r.updated_at === timestamp &&
                                r.deleted === deleted
                        );

                        for (const r of matching) {
                            r.data = structuredClone(change.data);
                            r.revision++;
                            r.updated_at = "2026-12-26T00:01:00Z";
                        }

                        control.afterUpdate?.();

                        if (control.failAfterWrite)
                            throw Error("network");

                        const data = structuredClone(matching);

                        if (control.badReturn && data.length)
                            data[0].revision++;

                        return { data, error: null };
                    })();
                },

                update(value) {
                    assert.deepEqual(Object.keys(value), ["data"]);
                    change = value;
                    return this;
                },

                eq(key, value) {
                    if (key === "user_id") owner = value;
                    else if (key === "note_id") id = value;
                    else if (key === "revision") revision = value;
                    else if (key === "updated_at") timestamp = value;
                    else if (key === "deleted") deleted = value;
                    else assert.fail(key);
                    return this;
                },

                order() {
                    return this;
                },

                async range(start, end) {
                    return {
                        data: structuredClone(
                            visible().slice(start, end + 1)
                        ),
                        error: null
                    };
                },

                async maybeSingle() {
                    const data = structuredClone(
                        visible().find(r => r.note_id === id) ?? null
                    );

                    control.afterRead?.();

                    return { data, error: null };
                }
            };
        }
    };

    const syncService = createSyncService({ storage, supabase });

    const service = createNoteRevisionService({
        storage,
        supabase,
        syncService
    });

    return {
        storage,
        notes,
        rows,
        control,
        service,
        metadata: createSyncMetadataService(storage)
    };
}

test("Preview detects differing notes only", async () => {
    const h = harness(
        [note(1), note(2), note(3), note(4)],
        [
            row(note(1, "cloud")),
            row(note(2)),
            row(note(3), true),
            row(note(5, "cloud")),
            row(note(4, "other"), false, 1, B)
        ]
    );

    const review = await h.service.preview();

    assert.equal(review.total, 1);
    assert.deepEqual(
        h.notes.getNotes(),
        [note(1), note(2), note(3), note(4)]
    );
    assert.deepEqual(h.service.getBackups(), []);
});

test("Cloud version download and backup", async () => {
    const h = harness([note(1), note(2)]);
    const review = await h.service.preview();

    await h.service.applyCloudVersion(review, note(1).id);

    assert.deepEqual(
        h.notes.getNotes(),
        [note(1, "cloud"), note(2)]
    );

    assert.deepEqual(h.service.getBackups()[0].note, note(1));

    assert.equal(
        h.metadata.getRecord("notes", note(1).id).revision,
        1
    );

    assert.deepEqual(
        h.metadata.getRecord("notes", note(1).id).base,
        note(1, "cloud")
    );

    assert.equal((await h.service.preview()).total, 0);

    await assert.rejects(
        h.service.applyCloudVersion(review, note(1).id),
        /Review/
    );
});

test("Changed local note cannot be overwritten", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.notes.saveNotes([note(1, "new edit")]);

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id),
        /changed/
    );

    assert.deepEqual(h.notes.getNotes(), [note(1, "new edit")]);
    assert.equal(h.service.getBackups().length, 0);
});

test("Changed cloud revision is rejected", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.rows[0].revision++;

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id),
        /changed/
    );

    assert.deepEqual(h.notes.getNotes(), [note(1)]);
});

test("Cloud deletion cannot be applied", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.rows[0].deleted = true;

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id),
        /changed/
    );
});

test("Account switch stops download", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.afterRead = () => h.control.user = B;

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id),
        /Account changed/
    );

    assert.deepEqual(h.notes.getNotes(), [note(1)]);
});

test("Backup failure prevents replacement", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.failBackup = true;

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id),
        /quota/
    );

    assert.deepEqual(h.notes.getNotes(), [note(1)]);
});

test("Metadata failure is reported", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.failMeta = true;

    const result = await h.service.applyCloudVersion(
        p, note(1).id
    );

    assert.equal(result.metadataSaved, false);
    assert.deepEqual(h.notes.getNotes(), [note(1, "cloud")]);
    assert.deepEqual(h.service.getBackups()[0].note, note(1));
});

test("Invalid revision is refused", async () => {
    const h = harness(
        [note(1)],
        [row(note(1, "cloud"), false, 0)]
    );

    await assert.rejects(
        h.service.preview(),
        /Invalid cloud note metadata/
    );
});

test("Cancellation prevents replacement", async () => {
    const h = harness();
    const p = await h.service.preview();
    let active = true;

    h.control.afterRead = () => active = false;

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id, () => active),
        /cancelled/
    );

    assert.deepEqual(h.notes.getNotes(), [note(1)]);
});

test("Forged preview is refused", async () => {
    const h = harness();
    const p = await h.service.preview();

    await assert.rejects(
        h.service.applyCloudVersion(
            structuredClone(p),
            note(1).id
        ),
        /Review/
    );

    p.items[0].remote.note.content = "tampered";

    await h.service.applyCloudVersion(p, note(1).id);

    assert.deepEqual(h.notes.getNotes(), [note(1, "cloud")]);
});

test("Older cloud revision is rejected", async () => {
    const h = harness();

    h.metadata.saveRecord({
        category: "notes",
        key: note(1).id,
        base: note(1),
        revision: 2
    });

    const p = await h.service.preview();

    await assert.rejects(
        h.service.applyCloudVersion(p, note(1).id),
        /older/
    );

    assert.equal(h.service.getBackups().length, 0);
});

test("Local version upload updates only owner row", async () => {
    const h = harness(
        [note(1), note(2)],
        [
            row(note(1, "cloud")),
            row(note(2, "cloud")),
            row(note(1, "other"), false, 1, B)
        ]
    );

    const p = await h.service.preview();
    const result = await h.service.applyLocalVersion(p, note(1).id);

    assert.deepEqual(result, {
        revision: 2,
        metadataSaved: true
    });

    assert.deepEqual(h.rows[0].data, note(1));
    assert.deepEqual(h.rows[1].data, note(2, "cloud"));
    assert.deepEqual(h.rows[2].data, note(1, "other"));

    assert.deepEqual(
        h.service.getBackups()[0].note,
        note(1, "cloud")
    );

    assert.equal(h.service.getBackups()[0].side, "cloud");

    assert.equal(
        h.metadata.getRecord("notes", note(1).id).revision,
        2
    );

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /Review/
    );
});

test("Concurrent cloud edit is protected", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.beforeUpdate = () => {
        h.rows[0].revision++;
        h.rows[0].data = note(1, "new cloud");
    };

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /changed or access denied/
    );

    assert.deepEqual(h.rows[0].data, note(1, "new cloud"));

    assert.equal(
        h.metadata.getRecord("notes", note(1).id),
        null
    );
});

test("Deleted cloud notes are not restored", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.beforeUpdate = () => {
        h.rows[0].deleted = true;
        h.rows[0].revision++;
    };

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /changed or access denied/
    );

    assert.equal(h.rows[0].deleted, true);
    assert.deepEqual(h.rows[0].data, note(1, "cloud"));
});

test("Account switch prevents upload", async () => {
    const h = harness(
        [note(1)],
        [
            row(note(1, "cloud")),
            row(note(1, "other"), false, 1, B)
        ]
    );

    const p = await h.service.preview();

    h.control.beforeUpdate = () => h.control.user = B;

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /access denied/
    );

    assert.deepEqual(
        h.rows.map(r => r.data),
        [note(1, "cloud"), note(1, "other")]
    );
});

test("Cloud backup failure prevents upload", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.failBackup = true;

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /quota/
    );

    assert.equal(h.control.attempts, 0);
});

test("Unexpected server response is rejected", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.badReturn = true;

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /Unexpected cloud result/
    );

    assert.equal(
        h.metadata.getRecord("notes", note(1).id),
        null
    );
});

test("Network failure does not cause unsafe retry", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.failAfterWrite = true;

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /outcome unknown/
    );

    assert.equal(h.control.attempts, 1);
    assert.equal(h.metadata.getRecord("notes", note(1).id), null);
    assert.deepEqual(h.rows[0].data, note(1));
    assert.equal((await h.service.preview()).total, 0);
});

test("New local edit during upload is preserved", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.afterUpdate = () =>
        h.notes.saveNotes([note(1, "new local")]);

    const result = await h.service.applyLocalVersion(
        p, note(1).id
    );

    assert.deepEqual(result, {
        revision: 2,
        metadataSaved: false
    });

    assert.deepEqual(h.notes.getNotes(), [note(1, "new local")]);
    assert.equal(h.metadata.getRecord("notes", note(1).id), null);
});

test("Stale local review blocks upload", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.notes.saveNotes([note(1, "new")]);

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /changed/
    );

    assert.equal(h.control.attempts, 0);
});

test("Changed cloud timestamp blocks upload", async () => {
    const h = harness();
    const p = await h.service.preview();

    h.control.beforeUpdate = () => {
        h.rows[0].updated_at = "2026-12-26T00:02:00Z";
    };

    await assert.rejects(
        h.service.applyLocalVersion(p, note(1).id),
        /changed or access denied/
    );

    assert.deepEqual(h.rows[0].data, note(1, "cloud"));
});
