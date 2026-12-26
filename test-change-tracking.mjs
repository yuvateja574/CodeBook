
import test from "node:test";

import assert from "node:assert/strict";

import {

    CHANGE_TYPES,

    detectRecordChange,

    summarizeChanges,

    createChangeTrackingService

} from "./src/services/changeTrackingService.js";

import {
    createAccountStorage
} from "./src/services/accountStorage.js";

import {
    createSyncMetadataService
} from "./src/services/syncMetadataStorage.js";

const USER_A =
    "11111111-1111-4111-8111-111111111111";

const USER_B =
    "22222222-2222-4222-8222-222222222222";

const original = {

    title: "Python",

    content: "Original content"

};

const modified = {

    title: "Python",

    content: "Updated content"

};

const memory = new Map();

globalThis.localStorage = {

    getItem(key) {

        return memory.get(key) ?? null;
    },

    setItem(key, value) {

        memory.set(key, String(value));
    },

    removeItem(key) {

        memory.delete(key);
    }
};

test.beforeEach(() => {

    memory.clear();
});

test("1. Detect new record", () => {

    assert.equal(

        detectRecordChange({
            local: original
        }),

        CHANGE_TYPES.CREATED
    );
});

test("2. Detect modified record", () => {

    assert.equal(

        detectRecordChange({

            local: modified,

            base: original,

            hasBase: true

        }),

        CHANGE_TYPES.MODIFIED
    );
});

test("3. Detect unchanged record", () => {

    assert.equal(

        detectRecordChange({

            local: original,

            base: original,

            hasBase: true

        }),

        CHANGE_TYPES.UNCHANGED
    );
});

test("4. Detect removed record", () => {

    assert.equal(

        detectRecordChange({

            local: null,

            base: original,

            hasBase: true

        }),

        CHANGE_TYPES.REMOVED
    );
});

test("5. Detect restored record", () => {

    assert.equal(

        detectRecordChange({

            local: original,

            base: null,

            hasBase: true

        }),

        CHANGE_TYPES.RESTORED
    );
});

test("6. Both versions absent", () => {

    assert.equal(

        detectRecordChange({}),

        CHANGE_TYPES.UNCHANGED
    );
});

test("7. Previously deleted record remains absent", () => {

    assert.equal(

        detectRecordChange({

            local: null,

            base: null,

            hasBase: true

        }),

        CHANGE_TYPES.UNCHANGED
    );
});

test("8. Object key order is ignored", () => {

    assert.equal(

        detectRecordChange({

            local: { a: 1, b: 2 },

            base: { b: 2, a: 1 },

            hasBase: true

        }),

        CHANGE_TYPES.UNCHANGED
    );
});

test("9. Detect new completed lesson", () => {

    assert.equal(

        detectRecordChange({
            local: true
        }),

        CHANGE_TYPES.CREATED
    );
});

test("10. Detect incomplete lesson", () => {

    assert.equal(

        detectRecordChange({

            local: null,

            base: true,

            hasBase: true

        }),

        CHANGE_TYPES.REMOVED
    );
});

test("11. Detect restored completed lesson", () => {

    assert.equal(

        detectRecordChange({

            local: true,

            base: null,

            hasBase: true

        }),

        CHANGE_TYPES.RESTORED
    );
});

test("12. Summarize pending changes", () => {

    const stats = summarizeChanges([

        { type: CHANGE_TYPES.CREATED },

        { type: CHANGE_TYPES.MODIFIED },

        { type: CHANGE_TYPES.REMOVED },

        { type: CHANGE_TYPES.RESTORED },

        { type: CHANGE_TYPES.UNCHANGED }

    ]);

    assert.equal(stats.total, 5);

    assert.equal(stats.pending, 4);

    assert.equal(stats.unchanged, 1);

    assert.equal(stats.created, 1);

    assert.equal(stats.modified, 1);

    assert.equal(stats.removed, 1);

    assert.equal(stats.restored, 1);
});

test("13. Empty change statistics", () => {

    const stats = summarizeChanges([]);

    assert.equal(stats.total, 0);

    assert.equal(stats.pending, 0);
});

test("14. Invalid change type rejected", () => {

    assert.throws(() =>

        summarizeChanges([
            { type: "invalid" }
        ])
    );
});

test("15. Invalid change array rejected", () => {

    assert.throws(() =>
        summarizeChanges(null)
    );
});

test("16. Empty account has no pending changes", () => {

    const storage = createAccountStorage({
        userId: USER_A
    });

    const service =
        createChangeTrackingService(storage);

    assert.equal(
        service.getPendingChanges().length,
        0
    );
});

test("17. Detect actual local progress change", () => {

    const storage = createAccountStorage({
        userId: USER_A
    });

    storage.setJSON(

        "codebook-progress",

        ["python-variables"]

    );

    const service =
        createChangeTrackingService(storage);

    const changes =
        service.getCategoryChanges("progress");

    assert.equal(changes.length, 1);

    assert.equal(
        changes[0].type,
        CHANGE_TYPES.CREATED
    );
});

test("18. Detect missing synchronized lesson", () => {

    const storage = createAccountStorage({
        userId: USER_A
    });

    const metadata =
        createSyncMetadataService(storage);

    metadata.saveRecord({

        category: "progress",

        key: "python-variables",

        base: true,

        revision: 1

    });

    const service =
        createChangeTrackingService(storage);

    const changes =
        service.getCategoryChanges("progress");

    assert.equal(changes.length, 1);

    assert.equal(
        changes[0].type,
        CHANGE_TYPES.REMOVED
    );

    assert.equal(
        changes[0].requiresReview,
        true
    );
});

test("19. Account isolation", () => {

    const storageA = createAccountStorage({
        userId: USER_A
    });

    storageA.setJSON(

        "codebook-progress",

        ["python-variables"]

    );

    const storageB = createAccountStorage({
        userId: USER_B
    });

    const service =
        createChangeTrackingService(storageB);

    assert.equal(
        service.getPendingChanges().length,
        0
    );
});

test("20. Guest tracking rejected", () => {

    const storage = createAccountStorage({
        userId: null
    });

    const service =
        createChangeTrackingService(storage);

    assert.equal(
        service.isAvailable(),
        false
    );

    assert.throws(() =>
        service.getAllChanges()
    );
});
