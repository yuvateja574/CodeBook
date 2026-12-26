
import test from "node:test";
import assert from "node:assert/strict";

import {
    CONDITIONAL_WRITES_ENABLED,
    validateExpectedRevision,
    classifyWriteResult,
    prepareConditionalWrite,
    createConditionalWriteService
} from "./src/services/conditionalWriteService.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const NOTE_ID =
    "22222222-2222-4222-8222-222222222222";

const note = {
    id: NOTE_ID,
    title: "Python Notes",
    content: "Variables",
    code: "x = 10",
    subject: "Python",
    color: "purple",
    pinned: false,
    createdAt: "2026-12-25T10:00:00Z",
    updatedAt: "2026-12-25T10:00:00Z"
};

const bookmark = {
    id: NOTE_ID,
    subjectId: "python",
    subjectName: "Python",
    lessonId: "python-variables",
    title: "Variables",
    chapter: "Fundamentals",
    color: "purple",
    createdAt: "2026-12-25T10:00:00Z"
};

const operation = {
    userId: USER_ID,
    category: "notes",
    key: NOTE_ID,
    record: note,
    expectedRevision: null
};

test("1. Null revision is valid", () => {
    assert.equal(
        validateExpectedRevision(null),
        true
    );
});

test("2. Positive revision is valid", () => {
    assert.equal(
        validateExpectedRevision(5),
        true
    );
});

test("3. Zero revision rejected", () => {
    assert.equal(
        validateExpectedRevision(0),
        false
    );
});

test("4. Negative revision rejected", () => {
    assert.equal(
        validateExpectedRevision(-1),
        false
    );
});

test("5. String revision rejected", () => {
    assert.equal(
        validateExpectedRevision("2"),
        false
    );
});

test("6. Prepare note insertion", () => {

    const plan =
        prepareConditionalWrite(operation);

    assert.equal(plan.operation, "insert");

    assert.equal(plan.table, "codebook_notes");
});

test("7. Prepare conditional update", () => {

    const plan = prepareConditionalWrite({
        ...operation,
        expectedRevision: 2
    });

    assert.equal(
        plan.operation,
        "conditional-update"
    );

    assert.equal(plan.filters.revision, 2);
});

test("8. Account filter preserved", () => {

    const plan =
        prepareConditionalWrite(operation);

    assert.equal(
        plan.filters.user_id,
        USER_ID
    );
});

test("9. Deleted notes protected", () => {

    const plan = prepareConditionalWrite({
        ...operation,
        expectedRevision: 2
    });

    assert.equal(
        plan.filters.deleted,
        false
    );
});

test("10. Invalid account rejected", () => {

    assert.throws(() =>
        prepareConditionalWrite({
            ...operation,
            userId: "invalid"
        })
    );
});

test("11. Invalid category rejected", () => {

    assert.throws(() =>
        prepareConditionalWrite({
            ...operation,
            category: "unknown"
        })
    );
});

test("12. Invalid note rejected", () => {

    assert.throws(() =>
        prepareConditionalWrite({
            ...operation,
            record: {}
        })
    );
});

test("13. Prepare bookmark update", () => {

    const plan = prepareConditionalWrite({

        userId: USER_ID,

        category: "bookmarks",

        key: JSON.stringify([
            "python",
            "python-variables"
        ]),

        record: bookmark,

        expectedRevision: 3
    });

    assert.equal(
        plan.table,
        "codebook_bookmarks"
    );

    assert.equal(
        plan.filters.subject_id,
        "python"
    );

    assert.equal(plan.filters.revision, 3);
});

test("14. Prepare completed lesson", () => {

    const plan = prepareConditionalWrite({

        userId: USER_ID,

        category: "progress",

        key: "python-variables",

        record: true
    });

    assert.equal(
        plan.table,
        "codebook_progress"
    );

    assert.equal(
        plan.values.completed,
        true
    );
});

test("15. Incomplete lesson mutation rejected", () => {

    assert.throws(() =>
        prepareConditionalWrite({

            userId: USER_ID,

            category: "progress",

            key: "python-variables",

            record: false
        })
    );
});

test("16. Zero affected rows means conflict", () => {

    const result = classifyWriteResult({

        affectedRows: 0,

        expectedRevision: 2
    });

    assert.equal(result.success, false);

    assert.equal(result.status, "conflict");
});

test("17. One affected row means applied", () => {

    const result = classifyWriteResult({

        affectedRows: 1,

        expectedRevision: 2
    });

    assert.equal(result.success, true);
});

test("18. Multiple affected rows rejected", () => {

    assert.throws(() =>
        classifyWriteResult({

            affectedRows: 2,

            expectedRevision: 2
        })
    );
});

test("19. Original note remains unchanged", () => {

    const original = structuredClone(note);

    const plan =
        prepareConditionalWrite(operation);

    plan.values.data.title = "Changed";

    assert.deepEqual(note, original);
});

test("20. Live writes remain disabled", async () => {

    const service =
        createConditionalWriteService({

            syncService: {
                verifyAccount: async () => USER_ID
            }
        });

    assert.equal(
        CONDITIONAL_WRITES_ENABLED,
        false
    );

    await assert.rejects(
        () => service.execute(),
        /disabled/
    );
});

test("21. Authenticated identity enforced", async () => {

    const service =
        createConditionalWriteService({

            syncService: {
                verifyAccount: async () => USER_ID
            }
        });

    const plan = await service.prepare({

        ...operation,

        userId: NOTE_ID
    });

    assert.equal(
        plan.identity.user_id,
        USER_ID
    );
});

test("22. Account change rejected", async () => {

    let calls = 0;

    const service =
        createConditionalWriteService({

            syncService: {

                verifyAccount: async () =>

                    ++calls === 1
                        ? USER_ID
                        : NOTE_ID
            }
        });

    await assert.rejects(

        () => service.prepare(operation),

        /Account changed/
    );
});
