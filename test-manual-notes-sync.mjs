import test from "node:test";
import assert from "node:assert/strict";
import { createAccountStorage } from "./src/services/accountStorage.js";
import { createNotesService } from "./src/services/accountNotesStorage.js";
import { createSyncService } from "./src/services/syncService.js";
import { createManualNotesSyncService } from "./src/services/manualNotesSyncService.js";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";
const id = n => `33333333-3333-4333-8333-${String(n).padStart(12, "0")}`;
const note = (n, content = "Sample note") => ({
    id: id(n), title: `Note ${n}`, content, code: "", subject: "General",
    color: "#8b5cf6", pinned: false,
    createdAt: "2026-12-25T10:00:00Z", updatedAt: "2026-12-25T10:00:00Z"
});
const row = (n, user = A, deleted = false) => ({
    user_id: user, note_id: n.id, data: n, deleted,
    revision: 1, updated_at: "2026-12-25T10:00:00Z"
});

function harness(initial = [], initialCloud = [], user = A) {
    const memory = new Map();
    // A separate in-memory browser storage for each test.
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
        getItem: key => memory.get(key) ?? null,
        setItem: (key, value) => memory.set(key, value),
        removeItem: key => memory.delete(key)
    }});
    const storage = createAccountStorage({ userId: user, isDesktop: true });
    const notes = createNotesService(storage);
    notes.saveNotes(initial);
    const cloud = structuredClone(initialCloud);
    const control = { user, attempts: 0, fail: false, beforeRead: null, beforeInsert: null };
    const supabase = {
        auth: { getUser: async () => ({ data: { user: { id: control.user } }, error: null }) },
        from(table) {
            assert.equal(table, "codebook_notes");
            let owner;
            return {
                select() { return this; },
                eq(key, value) { assert.equal(key, "user_id"); owner = value; return this; },
                order() { return this; },
                async range(start, end) {
                    control.beforeRead?.();
                    return { data: structuredClone(cloud.filter(r =>
                        r.user_id === owner && r.user_id === control.user)
                        .sort((x, y) => x.note_id.localeCompare(y.note_id)).slice(start, end + 1)),
                    error: null };
                },
                insert(rows) {
                    return { async select() {
                        control.attempts++;
                        control.beforeInsert?.();
                        if (control.fail || rows.some(r => r.user_id !== control.user ||
                            cloud.some(c => c.user_id === r.user_id && c.note_id === r.note_id))) {
                            return { data: null, error: { code: "23505" } };
                        }
                        cloud.push(...structuredClone(rows).map(r => ({
                            ...r, updated_at: "2026-12-25T10:00:00Z"
                        })));
                        return { data: rows.map(({ user_id, note_id, revision }) =>
                            ({ user_id, note_id, revision })), error: null };
                    }};
                }
            };
        }
    };
    const syncService = createSyncService({ storage, supabase });
    const service = createManualNotesSyncService({ storage, supabase, syncService });
    return { storage, notes, cloud, control, service, supabase };
}

test("review is read-only; upload preserves IDs and creates only owner rows", async () => {
    const h = harness([note(1)], [row(note(2), B)]);
    const p = await h.service.preview();
    assert.equal(p.uploadTotal, 1);
    assert.equal(p.downloadTotal, 0);
    assert.equal(h.control.attempts, 0);
    assert.deepEqual(await h.service.execute(p, "upload"), { direction: "upload", count: 1 });
    assert.deepEqual(h.cloud.find(r => r.user_id === A).data, note(1));
    assert.equal(h.cloud.length, 2);
    assert.equal((await h.service.preview()).matching, 1);
    await assert.rejects(h.service.execute(p, "upload"), /Review/);
});

test("download appends only missing notes and preserves unrelated local notes", async () => {
    const h = harness([note(1)], [row(note(2)), row(note(3), B)]);
    const p = await h.service.preview();
    assert.equal(p.downloadTotal, 1);
    assert.deepEqual(await h.service.execute(p, "download"), { direction: "download", count: 1 });
    assert.deepEqual(h.notes.getNotes(), [note(1), note(2)]);
    assert.equal((await h.service.preview()).downloadTotal, 0);
});

test("different versions and deleted cloud records are not eligible", async () => {
    const h = harness([note(1), note(2)], [row(note(1, "Different")), row(note(2), A, true)]);
    const p = await h.service.preview();
    assert.equal(p.conflicts, 1);
    assert.equal(p.deleted, 1);
    assert.equal(p.uploadTotal + p.downloadTotal, 0);
    assert.equal(h.control.attempts, 0);
});

test("changed local note blocks stale upload", async () => {
    const h = harness([note(1)]);
    const p = await h.service.preview();
    h.notes.updateNote(id(1), { content: "Changed" });
    await assert.rejects(h.service.execute(p, "upload"), /changed/);
    assert.equal(h.control.attempts, 0);
});

test("cloud revision changed after preview blocks stale download", async () => {
    const h = harness([], [row(note(1))]);
    const p = await h.service.preview();
    h.cloud[0].revision = 2;
    await assert.rejects(h.service.execute(p, "download"), /changed/);
    assert.deepEqual(h.notes.getNotes(), []);
});

test("local note created after preview is not overwritten", async () => {
    const h = harness([], [row(note(1))]);
    const p = await h.service.preview();
    h.notes.saveNotes([note(1, "Local work")]);
    await assert.rejects(h.service.execute(p, "download"), /changed/);
    assert.equal(h.notes.getNotes()[0].content, "Local work");
});

test("cloud insert racing with transfer fails rather than overwriting", async () => {
    const h = harness([note(1)]);
    const p = await h.service.preview();
    h.control.beforeInsert = () => h.cloud.push(row(note(1, "Other device")));
    await assert.rejects(h.service.execute(p, "upload"), /could not be confirmed/);
    assert.equal(h.cloud[0].data.content, "Other device");
});

test("account change blocks transfer", async () => {
    const h = harness([note(1)]);
    const p = await h.service.preview();
    h.control.user = B;
    await assert.rejects(h.service.execute(p, "upload"), /Account changed/);
    assert.equal(h.control.attempts, 0);
});

test("cancelled review blocks transfer", async () => {
    const h = harness([note(1)]);
    const p = await h.service.preview();
    await assert.rejects(h.service.execute(p, "upload", () => false), /cancelled/);
    assert.equal(h.control.attempts, 0);
});

test("duplicate local notes fail closed", async () => {
    const h = harness([note(1), note(1)]);
    await assert.rejects(h.service.preview(), /Duplicate/);
    assert.equal(h.control.attempts, 0);
});

test("invalid remote revision fails closed", async () => {
    const h = harness([], [{ ...row(note(1)), revision: 0 }]);
    await assert.rejects(h.service.preview(), /Invalid note/);
});

test("no silent resurrection of cloud note after deletion between review and upload", async () => {
    const h = harness([note(1)]);
    const p = await h.service.preview();
    h.cloud.push(row(note(1), A, true));
    await assert.rejects(h.service.execute(p, "upload"), /changed/);
    assert.equal(h.control.attempts, 0);
});

test("batch limit avoids oversized requests; re-review handles remaining notes", async () => {
    const h = harness(Array.from({ length: 12 }, (_, i) => note(i + 1)));
    const p = await h.service.preview();
    assert.equal(p.uploadTotal, 12);
    assert.equal(p.uploads.length, 10);
    await h.service.execute(p, "upload");
    assert.equal((await h.service.preview()).uploadTotal, 2);
});
