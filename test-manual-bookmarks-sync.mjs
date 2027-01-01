import test from "node:test";
import assert from "node:assert/strict";
import { createAccountStorage } from "./src/services/accountStorage.js";
import { createBookmarkService } from "./src/services/accountBookmarkStorage.js";
import { createNotesService } from "./src/services/accountNotesStorage.js";
import { createSyncService } from "./src/services/syncService.js";
import { createManualBookmarksSyncService } from "./src/services/manualBookmarksSyncService.js";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";
const id = n => `33333333-3333-4333-8333-${String(n).padStart(12, "0")}`;
const bookmark = (n, subject = "python", title = `Lesson ${n}`) => ({
    id: id(n), subjectId: subject, subjectName: subject, lessonId: `lesson-${n}`,
    title, chapter: "Basics", color: "#8b5cf6", createdAt: "2026-12-25T10:00:00Z"
});
const key = row => JSON.stringify([row.subject_id, row.lesson_id]);
const row = (b, user = A, deleted = false) => ({
    user_id: user, subject_id: b.subjectId, lesson_id: b.lessonId,
    data: deleted ? {} : b, deleted, revision: 1, updated_at: "2026-12-25T10:00:00Z"
});

function harness(initial = [], initialCloud = [], user = A, isDesktop = true) {
    const memory = new Map();
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
        getItem: k => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v),
        removeItem: k => memory.delete(k)
    }});
    const storage = createAccountStorage({ userId: user, isDesktop });
    const bookmarks = createBookmarkService(storage);
    bookmarks.saveBookmarks(initial);
    const cloud = structuredClone(initialCloud);
    const control = { user, attempts: 0, beforeInsert: null, ambiguous: false };
    const supabase = {
        auth: { getUser: async () => ({ data: { user: { id: control.user } }, error: null }) },
        from(table) {
            assert.equal(table, "codebook_bookmarks");
            let owner;
            return {
                select() { return this; },
                eq(k, v) { assert.equal(k, "user_id"); owner = v; return this; },
                order() { return this; },
                async range(start, end) {
                    return { data: structuredClone(cloud.filter(r =>
                        r.user_id === owner && r.user_id === control.user
                    ).sort((x, y) => key(x).localeCompare(key(y))).slice(start, end + 1)), error: null };
                },
                insert(rows) {
                    return { async select() {
                        control.attempts++;
                        control.beforeInsert?.();
                        if (rows.some(r => r.user_id !== control.user ||
                            cloud.some(c => c.user_id === r.user_id && key(c) === key(r)))) {
                            return { data: null, error: { code: "23505" } };
                        }
                        cloud.push(...structuredClone(rows).map(r => ({
                            ...r, updated_at: "2026-12-25T10:00:00Z"
                        })));
                        if (control.ambiguous) return { data: null, error: { message: "Network error" } };
                        return { data: rows.map(({ user_id, subject_id, lesson_id, revision }) =>
                            ({ user_id, subject_id, lesson_id, revision })), error: null };
                    }};
                }
            };
        }
    };
    const syncService = createSyncService({ storage, supabase });
    const service = createManualBookmarksSyncService({ storage, supabase, syncService });
    return { storage, bookmarks, cloud, control, service };
}

test("web review is read-only; upload creates own rows with composite identity", async () => {
    const h = harness([bookmark(1)], [row(bookmark(2), B)], A, false);
    const p = await h.service.preview();
    assert.equal(p.uploadTotal, 1);
    assert.equal(p.downloadTotal, 0);
    assert.equal(h.control.attempts, 0);
    assert.deepEqual(await h.service.execute(p, "upload"), { direction: "upload", count: 1 });
    assert.deepEqual(h.cloud.find(r => r.user_id === A), row(bookmark(1)));
    assert.equal(h.cloud.length, 2);
    assert.equal((await h.service.preview()).matching, 1);
    await assert.rejects(h.service.execute(p, "upload"), /Review/);
});
test("desktop download adds fresh ID and preserves existing records and notes", async () => {
    const h = harness([bookmark(1)], [row(bookmark(2)), row(bookmark(3), B)]);
    const notes = createNotesService(h.storage);
    const sample = { id: id(9), title: "Sample", content: "Keep" };
    notes.saveNotes([sample]);
    const p = await h.service.preview();
    assert.equal(p.downloadTotal, 1);
    assert.deepEqual(await h.service.execute(p, "download"), { direction: "download", count: 1 });
    const [first, second] = h.bookmarks.getBookmarks();
    assert.deepEqual(first, bookmark(1));
    assert.notEqual(second.id, bookmark(2).id);
    assert.deepEqual({ ...second, id: bookmark(2).id }, bookmark(2));
    assert.deepEqual(notes.getNotes(), [sample]);
    assert.equal((await h.service.preview()).matching, 1);
    assert.equal((await h.service.preview()).downloadTotal, 0);
});
test("same subject/lesson matches despite device ID and creation time differences", async () => {
    const h = harness([bookmark(1)], [row({ ...bookmark(1), id: id(9), createdAt: "2026-12-20" })]);
    const p = await h.service.preview();
    assert.equal(p.matching, 1);
    assert.equal(p.uploadTotal + p.downloadTotal, 0);
});
test("same lesson ID under different subjects is not a duplicate", async () => {
    const h = harness([bookmark(1, "python"), { ...bookmark(1, "java"), id: id(2) }]);
    const p = await h.service.preview();
    assert.equal(p.uploadTotal, 2);
    await h.service.execute(p, "upload");
    assert.equal(new Set(h.cloud.map(key)).size, 2);
});
test("conflicting and cloud-deleted bookmarks skipped", async () => {
    const h = harness([bookmark(1), bookmark(2)], [row(bookmark(1, "python", "Different")), row(bookmark(2), A, true)]);
    const p = await h.service.preview();
    assert.equal(p.conflicts, 1);
    assert.equal(p.deleted, 1);
    assert.equal(p.uploadTotal + p.downloadTotal, 0);
});
test("changed local bookmark blocks upload", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    h.bookmarks.saveBookmarks([bookmark(1, "python", "Changed")]);
    await assert.rejects(h.service.execute(p, "upload"), /changed/);
    assert.equal(h.control.attempts, 0);
});
test("changed cloud revision blocks download", async () => {
    const h = harness([], [row(bookmark(1))]);
    const p = await h.service.preview();
    h.cloud[0].revision = 2;
    await assert.rejects(h.service.execute(p, "download"), /changed/);
    assert.deepEqual(h.bookmarks.getBookmarks(), []);
});
test("local bookmark added after review not overwritten", async () => {
    const h = harness([], [row(bookmark(1))]);
    const p = await h.service.preview();
    h.bookmarks.saveBookmarks([bookmark(1, "python", "Local")]);
    await assert.rejects(h.service.execute(p, "download"), /changed/);
    assert.equal(h.bookmarks.getBookmarks()[0].title, "Local");
});
test("racing cloud insert cannot overwrite", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    h.control.beforeInsert = () => h.cloud.push(row(bookmark(1, "python", "Other device")));
    await assert.rejects(h.service.execute(p, "upload"), /could not be confirmed/);
    assert.equal(h.cloud[0].data.title, "Other device");
});
test("account switch blocks transfer", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    h.control.user = B;
    await assert.rejects(h.service.execute(p, "upload"), /Account changed/);
    assert.equal(h.control.attempts, 0);
});
test("cancelled transfer never writes", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    await assert.rejects(h.service.execute(p, "upload", () => false), /cancelled/);
    assert.equal(h.control.attempts, 0);
});
test("duplicate local composite keys fail closed", async () => {
    const h = harness([bookmark(1), { ...bookmark(1), id: id(2) }]);
    await assert.rejects(h.service.preview(), /Duplicate/);
    assert.equal(h.control.attempts, 0);
});
test("malformed cloud revision fails closed", async () => {
    const h = harness([], [{ ...row(bookmark(1)), revision: 0 }]);
    await assert.rejects(h.service.preview(), /Invalid bookmark/);
});
test("cloud tombstone added after review blocks upload", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    h.cloud.push(row(bookmark(1), A, true));
    await assert.rejects(h.service.execute(p, "upload"), /changed/);
    assert.equal(h.control.attempts, 0);
});
test("only ten reviewed bookmarks transferred per batch", async () => {
    const h = harness(Array.from({ length: 12 }, (_, i) => bookmark(i + 1)));
    const p = await h.service.preview();
    assert.equal(p.uploadTotal, 12);
    assert.equal(p.uploads.length, 10);
    await h.service.execute(p, "upload");
    assert.equal((await h.service.preview()).uploadTotal, 2);
});
test("ambiguous response after commit requires new review, no duplicate rows", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    h.control.ambiguous = true;
    await assert.rejects(h.service.execute(p, "upload"), /could not be confirmed/);
    const next = await h.service.preview();
    assert.equal(next.matching, 1);
    assert.equal(next.uploadTotal, 0);
    assert.equal(h.cloud.length, 1);
});
test("fabricated or modified review cannot expand the authorized batch", async () => {
    const h = harness([bookmark(1)]);
    const p = await h.service.preview();
    await assert.rejects(h.service.execute({ ...p }, "upload"), /Review/);
    p.uploads.push(bookmark(99));
    await h.service.execute(p, "upload");
    assert.equal(h.cloud.length, 1);
});
