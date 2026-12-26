
import test from "node:test";
import assert from "node:assert/strict";

import {

    SYNC_EXECUTION_ENABLED,

    EXECUTION_STATUS,

    validateExecutionOperation,

    requiresManualReview,

    createExecutionQueue,

    summarizeExecutionQueue,

    createSyncExecutionEngine

} from "./src/services/syncExecutionEngine.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const NOTE_ID =
    "22222222-2222-4222-8222-222222222222";

const plan = {

    category: "notes",

    key: NOTE_ID,

    action: "upload",

    expectedRevision: null,

    requiresReview: false
};

function createEngine() {

    return createSyncExecutionEngine({

        syncService: {

            verifyAccount: async () => USER_ID
        }
    });
}

test("1. Valid upload operation", () => {

    assert.equal(
        validateExecutionOperation(plan),
        true
    );
});

test("2. Invalid category rejected", () => {

    assert.throws(() =>

        validateExecutionOperation({

            ...plan,

            category: "invalid"
        })
    );
});

test("3. Invalid action rejected", () => {

    assert.throws(() =>

        validateExecutionOperation({

            ...plan,

            action: "invalid"
        })
    );
});

test("4. Invalid revision rejected", () => {

    assert.throws(() =>

        validateExecutionOperation({

            ...plan,

            expectedRevision: 0
        })
    );
});

test("5. Invalid note ID rejected", () => {

    assert.throws(() =>

        validateExecutionOperation({

            ...plan,

            key: "invalid-note"
        })
    );
});

test("6. Valid bookmark key", () => {

    assert.equal(

        validateExecutionOperation({

            ...plan,

            category: "bookmarks",

            key: JSON.stringify([
                "python",
                "python-variables"
            ])
        }),

        true
    );
});

test("7. Valid progress key", () => {

    assert.equal(

        validateExecutionOperation({

            ...plan,

            category: "progress",

            key: "python-variables"
        }),

        true
    );
});

test("8. New operation is pending", () => {

    const queue = createExecutionQueue([plan]);

    assert.equal(

        queue[0].status,

        EXECUTION_STATUS.PENDING
    );
});

test("9. Conflict operation is blocked", () => {

    const queue = createExecutionQueue([{

        ...plan,

        action: "conflict",

        requiresReview: true
    }]);

    assert.equal(

        queue[0].status,

        EXECUTION_STATUS.BLOCKED
    );
});

test("10. Deletion requires review", () => {

    assert.equal(

        requiresManualReview({

            ...plan,

            action: "delete-cloud"
        }),

        true
    );
});

test("11. Local deletion is blocked", () => {

    const queue = createExecutionQueue([{

        ...plan,

        action: "delete-local"
    }]);

    assert.equal(

        queue[0].status,

        EXECUTION_STATUS.BLOCKED
    );
});

test("12. Matching records are skipped", () => {

    const queue = createExecutionQueue([{

        ...plan,

        action: "matching",

        expectedRevision: 1
    }]);

    assert.equal(

        queue[0].status,

        EXECUTION_STATUS.SKIPPED
    );
});

test("13. Duplicate operations rejected", () => {

    assert.throws(() =>

        createExecutionQueue([
            plan,
            plan
        ]),

        /Duplicate/
    );
});

test("14. Download requires revision", () => {

    assert.throws(() =>

        createExecutionQueue([{

            ...plan,

            action: "download"
        }]),

        /revision/
    );
});

test("15. Valid download operation", () => {

    const queue = createExecutionQueue([{

        ...plan,

        action: "download",

        expectedRevision: 2
    }]);

    assert.equal(
        queue[0].expectedRevision,
        2
    );
});

test("16. Empty queue statistics", () => {

    const stats = summarizeExecutionQueue([]);

    assert.equal(stats.total, 0);

    assert.equal(stats.progress, 0);
});

test("17. Pending queue statistics", () => {

    const queue = createExecutionQueue([plan]);

    const stats = summarizeExecutionQueue(queue);

    assert.equal(stats.pending, 1);

    assert.equal(stats.success, 0);

    assert.equal(stats.progress, 0);
});

test("18. Queue does not modify original plan", () => {

    const original = structuredClone(plan);

    createExecutionQueue([plan]);

    assert.deepEqual(plan, original);
});

test("19. Prepare execution preview", async () => {

    const engine = createEngine();

    const result = await engine.prepareExecution([
        plan
    ]);

    assert.equal(result.mode, "preview");

    assert.equal(result.executionEnabled, false);

    assert.equal(result.statistics.pending, 1);
});

test("20. Account change rejected", async () => {

    let calls = 0;

    const engine = createSyncExecutionEngine({

        syncService: {

            verifyAccount: async () =>

                ++calls === 1

                    ? USER_ID

                    : NOTE_ID
        }
    });

    await assert.rejects(

        () => engine.prepareExecution([plan]),

        /Account changed/
    );

    assert.equal(engine.isRunning(), false);
});

test("21. Live execution remains disabled", async () => {

    const engine = createEngine();

    assert.equal(
        SYNC_EXECUTION_ENABLED,
        false
    );

    await assert.rejects(

        () => engine.execute(),

        /disabled/
    );
});

test("22. Concurrent preparation is rejected", async () => {

    const engine = createEngine();

    const first = engine.prepareExecution([plan]);

    await assert.rejects(

        () => engine.prepareExecution([plan]),

        /already running/
    );

    await first;

    assert.equal(engine.isRunning(), false);
});
