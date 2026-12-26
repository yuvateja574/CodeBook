
import test from "node:test";

import assert from "node:assert/strict";

import {
    createSyncMetadataService,
    SYNC_METADATA_KEY
} from "./src/services/syncMetadataStorage.js";

import {
    createAccountStorage
} from "./src/services/accountStorage.js";

const USER_A =
    "11111111-1111-4111-8111-111111111111";

const USER_B =
    "22222222-2222-4222-8222-222222222222";

const NOTE_ID =
    "33333333-3333-4333-8333-333333333333";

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

function setup(userId = USER_A) {

    const storage = createAccountStorage({
        userId
    });

    return createSyncMetadataService(storage);
}

function saveNote(service, revision = 1) {

    return service.saveRecord({

        category: "notes",

        key: NOTE_ID,

        base: {
            id: NOTE_ID,
            title: "Python Notes",
            content: "Variables and operators"
        },

        revision

    });
}

test.beforeEach(() => {

    memory.clear();
});

test("1. Empty synchronization history", () => {

    assert.equal(
        setup().getStatistics().total,
        0
    );
});

test("2. Save synchronized note", () => {

    const service = setup();

    saveNote(service);

    assert.equal(
        service.getStatistics().notes,
        1
    );
});

test("3. Retrieve synchronized record", () => {

    const service = setup();

    saveNote(service);

    assert.equal(

        service.getRecord(
            "notes",
            NOTE_ID
        ).base.title,

        "Python Notes"
    );
});

test("4. Update cloud revision", () => {

    const service = setup();

    saveNote(service, 1);

    saveNote(service, 2);

    assert.equal(

        service.getRecord(
            "notes",
            NOTE_ID
        ).revision,

        2
    );

    assert.equal(
        service.getStatistics().total,
        1
    );
});

test("5. Reject older revision", () => {

    const service = setup();

    saveNote(service, 5);

    assert.throws(() =>
        saveNote(service, 3)
    );
});

test("6. Retrieve base version", () => {

    const service = setup();

    saveNote(service);

    const base = service.getBaseVersion(
        "notes",
        NOTE_ID
    );

    assert.equal(base.hasBase, true);

    assert.equal(base.revision, 1);
});

test("7. Missing base version", () => {

    const base = setup().getBaseVersion(
        "notes",
        NOTE_ID
    );

    assert.equal(base.hasBase, false);

    assert.equal(base.base, null);
});

test("8. Save deleted note metadata", () => {

    const service = setup();

    saveNote(service);

    service.saveRecord({

        category: "notes",

        key: NOTE_ID,

        base: null,

        revision: 2,

        deleted: true

    });

    assert.equal(
        service.getStatistics().deleted,
        1
    );
});

test("9. Save bookmark metadata", () => {

    const service = setup();

    service.saveRecord({

        category: "bookmarks",

        key: JSON.stringify([
            "python",
            "variables"
        ]),

        base: {
            subjectId: "python",
            lessonId: "variables"
        },

        revision: 1

    });

    assert.equal(
        service.getStatistics().bookmarks,
        1
    );
});

test("10. Save progress metadata", () => {

    const service = setup();

    service.saveRecord({

        category: "progress",

        key: "python-variables",

        base: true,

        revision: 1

    });

    assert.equal(
        service.getStatistics().progress,
        1
    );
});

test("11. Account isolation", () => {

    saveNote(setup(USER_A));

    assert.equal(
        setup(USER_B).getStatistics().total,
        0
    );
});

test("12. Guest access rejected", () => {

    const service = setup(null);

    assert.equal(
        service.isAvailable(),
        false
    );

    assert.throws(() =>
        service.getMetadata()
    );
});

test("13. Desktop access rejected", () => {

    const storage = createAccountStorage({
        isDesktop: true
    });

    const service =
        createSyncMetadataService(storage);

    assert.equal(
        service.isAvailable(),
        false
    );

    assert.throws(() =>
        service.getMetadata()
    );
});

test("14. Invalid category rejected", () => {

    assert.throws(() =>

        setup().getCategoryRecords("invalid")
    );
});

test("15. Invalid revision rejected", () => {

    assert.throws(() =>
        saveNote(setup(), 0)
    );
});

test("16. Corrupted metadata rejected", () => {

    const storage = createAccountStorage({
        userId: USER_A
    });

    storage.setItem(
        SYNC_METADATA_KEY,
        "invalid-json"
    );

    assert.throws(() =>
        setup().getMetadata()
    );
});

test("17. Metadata persists across service instances", () => {

    saveNote(setup());

    assert.equal(
        setup().getStatistics().total,
        1
    );
});

test("18. Deleted record with non-null base rejected", () => {

    assert.throws(() =>

        setup().saveRecord({

            category: "notes",

            key: NOTE_ID,

            base: { id: NOTE_ID },

            revision: 1,

            deleted: true

        })
    );
});

test("19. Mismatched note ID rejected", () => {

    assert.throws(() =>

        setup().saveRecord({

            category: "notes",

            key: NOTE_ID,

            base: { id: USER_A },

            revision: 1

        })
    );
});

test("20. Category filtering", () => {

    const service = setup();

    saveNote(service);

    assert.equal(
        service.getCategoryRecords("notes").length,
        1
    );

    assert.equal(
        service.getCategoryRecords("bookmarks").length,
        0
    );
});
