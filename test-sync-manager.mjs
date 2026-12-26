
import test from "node:test";
import assert from "node:assert/strict";

import {
    createSyncManager,
    CLOUD_SYNC_ENABLED
} from "./src/services/syncManager.js";

function createFixture() {

    const state = {

        userId: "test-account",

        available: true,

        local: {
            notes: [],
            bookmarks: [],
            progress: []
        },

        metadata: {
            version: 1,
            records: []
        },

        notes: [],
        bookmarks: [],
        progress: []
    };

    const dependencies = {

        syncService: {

            isSyncAvailable: () =>
                state.available,

            verifyAccount: async () =>
                state.userId,

            getLocalSnapshot: () =>
                structuredClone(state.local)
        },

        metadataService: {

            isAvailable: () => true,

            getMetadata: () =>
                structuredClone(state.metadata)
        },

        notesSync: {

            getSyncPlans: async () => ({
                plans: state.notes
            })
        },

        bookmarksSync: {

            getSyncPlans: async () => ({
                plans: state.bookmarks
            })
        },

        progressSync: {

            getSyncPlans: async () => ({
                plans: state.progress
            })
        }
    };

    return {

        state,

        dependencies,

        manager: createSyncManager(dependencies)
    };
}

function createPlan(key, action, requiresReview = false) {

    return {

        key,

        noteId: key,

        action,

        requiresReview,

        local: null,

        remote: null,

        reason: "Test synchronization plan"
    };
}

test("1. Synchronization manager is available", () => {

    const { manager } = createFixture();

    assert.equal(manager.isAvailable(), true);
});

test("2. Unavailable account is rejected", async () => {

    const { state, manager } = createFixture();

    state.available = false;

    assert.equal(manager.isAvailable(), false);

    await assert.rejects(

        () => manager.generateSyncPlan(),

        /unavailable/
    );
});

test("3. Empty synchronization plan", async () => {

    const { manager } = createFixture();

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.total, 0);

    assert.equal(result.conflicts.length, 0);
});

test("4. Count uploads", async () => {

    const { state, manager } = createFixture();

    state.notes = [
        createPlan("note-1", "upload")
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.uploads, 1);
});

test("5. Count downloads", async () => {

    const { state, manager } = createFixture();

    state.bookmarks = [
        createPlan("bookmark-1", "download")
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.downloads, 1);
});

test("6. Count matching records", async () => {

    const { state, manager } = createFixture();

    state.progress = [
        createPlan("lesson-1", "matching")
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.matching, 1);
});

test("7. Count unchanged records", async () => {

    const { state, manager } = createFixture();

    state.progress = [
        createPlan("lesson-1", "no-action")
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.unchanged, 1);
});

test("8. Conflicts require review", async () => {

    const { state, manager } = createFixture();

    state.notes = [
        createPlan("note-1", "conflict", true)
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.reviewRequired, 1);

    assert.equal(result.conflicts.length, 1);
});

test("9. Reviewed upload is not automatically ready", async () => {

    const { state, manager } = createFixture();

    state.notes = [
        createPlan("note-1", "upload", true)
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.uploads, 0);

    assert.equal(result.totals.reviewRequired, 1);
});

test("10. Note conflicts support Keep Both", async () => {

    const { state, manager } = createFixture();

    state.notes = [
        createPlan("note-1", "conflict", true)
    ];

    const result = await manager.generateSyncPlan();

    assert.ok(

        result.conflicts[0].options.some(
            option => option.id === "keep-both"
        )
    );
});

test("11. Bookmark conflicts exclude Keep Both", async () => {

    const { state, manager } = createFixture();

    state.bookmarks = [
        createPlan("bookmark-1", "conflict", true)
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(

        result.conflicts[0].options.some(
            option => option.id === "keep-both"
        ),

        false
    );
});

test("12. Account change invalidates plan", async () => {

    const {
        state,
        dependencies,
        manager
    } = createFixture();

    dependencies.notesSync.getSyncPlans =
        async () => {

            state.userId = "another-account";

            return { plans: [] };
        };

    await assert.rejects(

        () => manager.generateSyncPlan(),

        /Account changed/
    );
});

test("13. Local changes invalidate plan", async () => {

    const {
        state,
        dependencies,
        manager
    } = createFixture();

    dependencies.notesSync.getSyncPlans =
        async () => {

            state.local.progress.push(
                "new-lesson"
            );

            return { plans: [] };
        };

    await assert.rejects(

        () => manager.generateSyncPlan(),

        /Local data changed/
    );
});

test("14. Metadata changes invalidate plan", async () => {

    const {
        state,
        dependencies,
        manager
    } = createFixture();

    dependencies.notesSync.getSyncPlans =
        async () => {

            state.metadata.records.push({
                key: "changed"
            });

            return { plans: [] };
        };

    await assert.rejects(

        () => manager.generateSyncPlan(),

        /history changed/
    );
});

test("15. Cloud execution remains disabled", async () => {

    const { manager } = createFixture();

    assert.equal(CLOUD_SYNC_ENABLED, false);

    await assert.rejects(

        () => manager.executeSync(),

        /currently disabled/
    );
});

test("16. Combined synchronization statistics", async () => {

    const { state, manager } = createFixture();

    state.notes = [

        createPlan("note-1", "upload"),

        createPlan("note-2", "conflict", true)
    ];

    state.bookmarks = [

        createPlan("bookmark-1", "download")
    ];

    state.progress = [

        createPlan("lesson-1", "matching"),

        createPlan("lesson-2", "no-action")
    ];

    const result = await manager.generateSyncPlan();

    assert.equal(result.totals.total, 5);

    assert.equal(result.totals.uploads, 1);

    assert.equal(result.totals.downloads, 1);

    assert.equal(result.totals.matching, 1);

    assert.equal(result.totals.unchanged, 1);

    assert.equal(result.totals.reviewRequired, 1);

    assert.equal(result.mode, "read-only");

    assert.ok(result.planId);
});
