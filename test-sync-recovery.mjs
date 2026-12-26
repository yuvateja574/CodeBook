
import test from "node:test";
import assert from "node:assert/strict";

import {

    AUTOMATIC_RETRY_ENABLED,

    calculateRetryDelay,

    classifySyncFailure,

    createRecoveryEntry,

    getDueRetries,

    summarizeRecoveryQueue,

    createSyncRecoveryService

} from "./src/services/syncRecoveryService.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const OPERATION_ID =
    "22222222-2222-4222-8222-222222222222";

const operation = {

    operationId: OPERATION_ID,

    category: "progress",

    key: "python-variables",

    attempts: 0,

    failure: {
        status: 503
    },

    now: 10000
};

function createService() {

    return createSyncRecoveryService({

        syncService: {

            verifyAccount: async () => USER_ID
        }
    });
}

test("1. First retry waits two seconds", () => {

    assert.equal(
        calculateRetryDelay(1),
        2000
    );
});

test("2. Second retry waits four seconds", () => {

    assert.equal(
        calculateRetryDelay(2),
        4000
    );
});

test("3. Fifth retry waits 32 seconds", () => {

    assert.equal(
        calculateRetryDelay(5),
        32000
    );
});

test("4. Invalid attempt rejected", () => {

    assert.throws(() =>
        calculateRetryDelay(6)
    );
});

test("5. Server retry delay respected", () => {

    assert.equal(
        calculateRetryDelay(1, 30000),
        30000
    );
});

test("6. Offline connection detected", () => {

    const result = classifySyncFailure({
        online: false
    });

    assert.equal(
        result.action,
        "wait-online"
    );
});

test("7. Network timeout is retryable", () => {

    const result = classifySyncFailure({
        code: "TIMEOUT"
    });

    assert.equal(result.retryable, true);
});

test("8. Authentication error classified", () => {

    const result = classifySyncFailure({
        status: 401
    });

    assert.equal(result.action, "sign-in");
});

test("9. Permission error stops operation", () => {

    const result = classifySyncFailure({
        status: 403
    });

    assert.equal(result.action, "stop");
});

test("10. Revision conflict requires refresh", () => {

    const result = classifySyncFailure({
        status: 409
    });

    assert.equal(result.action, "refresh");
});

test("11. Rate limit supports read retry", () => {

    const result = classifySyncFailure({
        status: 429
    });

    assert.equal(result.retryable, true);
});

test("12. Server failure supports read retry", () => {

    const result = classifySyncFailure({
        status: 503
    });

    assert.equal(result.retryable, true);
});

test("13. Invalid data requires review", () => {

    const result = classifySyncFailure({
        status: 400
    });

    assert.equal(
        result.action,
        "manual-review"
    );
});

test("14. Uncertain write requires verification", () => {

    const result = classifySyncFailure({

        operationType: "write",

        writeOutcomeUnknown: true
    });

    assert.equal(

        result.action,

        "verify-cloud-state"
    );

    assert.equal(result.retryable, false);
});

test("15. Write timeout is not blindly retried", () => {

    const result = classifySyncFailure({

        operationType: "write",

        code: "TIMEOUT"
    });

    assert.equal(

        result.action,

        "verify-cloud-state"
    );
});

test("16. Recovery entry created", () => {

    const entry =
        createRecoveryEntry(operation);

    assert.equal(entry.retryable, true);

    assert.equal(entry.nextRetryAt, 12000);
});

test("17. Retry limit enforced", () => {

    const entry = createRecoveryEntry({

        ...operation,

        attempts: 5
    });

    assert.equal(entry.retryable, false);

    assert.equal(entry.nextRetryAt, null);

    assert.equal(entry.action, "manual-review");
});

test("18. Future retry is not ready", () => {

    const entry =
        createRecoveryEntry(operation);

    assert.equal(

        getDueRetries([entry], 11000).length,

        0
    );
});

test("19. Due retry identified", () => {

    const entry =
        createRecoveryEntry(operation);

    assert.equal(

        getDueRetries([entry], 12000).length,

        1
    );
});

test("20. Recovery statistics generated", () => {

    const entry =
        createRecoveryEntry(operation);

    const stats =
        summarizeRecoveryQueue([entry]);

    assert.equal(stats.total, 1);

    assert.equal(stats.retry, 1);
});

test("21. Add failure to recovery queue", async () => {

    const service = createService();

    await service.addFailure(operation);

    const queue = await service.getQueue();

    assert.equal(queue.length, 1);
});

test("22. Duplicate queue entry rejected", async () => {

    const service = createService();

    await service.addFailure(operation);

    await assert.rejects(

        () => service.addFailure(operation),

        /already exists/
    );
});

test("23. Remove recovery entry", async () => {

    const service = createService();

    await service.addFailure(operation);

    await service.removeEntry(OPERATION_ID);

    assert.equal(

        (await service.getQueue()).length,

        0
    );
});

test("24. Clear recovery queue", async () => {

    const service = createService();

    await service.addFailure(operation);

    service.clearQueue();

    assert.equal(

        (await service.getQueue()).length,

        0
    );
});

test("25. Account change clears queue", async () => {

    let userId = USER_ID;

    const service = createSyncRecoveryService({

        syncService: {

            verifyAccount: async () => userId
        }
    });

    await service.addFailure(operation);

    userId = OPERATION_ID;

    await assert.rejects(

        () => service.getQueue(),

        /Account changed/
    );

    assert.equal(

        (await service.getQueue()).length,

        0
    );
});

test("26. Automatic retries remain disabled", async () => {

    const service = createService();

    assert.equal(
        AUTOMATIC_RETRY_ENABLED,
        false
    );

    await assert.rejects(

        () => service.retryOperation(),

        /disabled/
    );
});
