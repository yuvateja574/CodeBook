
import test from "node:test";

import assert from "node:assert/strict";

import {

    AUTOMATIC_SYNC_ENABLED,

    DEFAULT_SYNC_INTERVAL,

    validateSyncInterval,

    normalizeSchedulerConfig,

    calculateNextSyncTime,

    createSyncSchedulerService

} from "./src/services/syncSchedulerService.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const OTHER_USER =
    "22222222-2222-4222-8222-222222222222";

function createScheduler({

    online = true,

    verifyAccount = async () => USER_ID,

    getPreview = async () => ({})

} = {}) {

    return createSyncSchedulerService({

        syncService: {

            verifyAccount
        },

        getPreview,

        isOnline: () => online,

        now: () => 10000
    });
}

test("1. Default interval is five minutes", () => {

    assert.equal(

        DEFAULT_SYNC_INTERVAL,

        300000
    );
});

test("2. Minimum interval accepted", () => {

    assert.equal(

        validateSyncInterval(60000),

        true
    );
});

test("3. Maximum interval accepted", () => {

    assert.equal(

        validateSyncInterval(3600000),

        true
    );
});

test("4. Short interval rejected", () => {

    assert.equal(

        validateSyncInterval(1000),

        false
    );
});

test("5. Excessive interval rejected", () => {

    assert.equal(

        validateSyncInterval(7200000),

        false
    );
});

test("6. String interval rejected", () => {

    assert.equal(

        validateSyncInterval("300000"),

        false
    );
});

test("7. Scheduler disabled by default", () => {

    const config =
        normalizeSchedulerConfig();

    assert.equal(config.enabled, false);

    assert.equal(config.mode, "read-only");
});

test("8. Custom interval accepted", () => {

    const config =
        normalizeSchedulerConfig({

            interval: 600000
        });

    assert.equal(config.interval, 600000);
});

test("9. Invalid configuration rejected", () => {

    assert.throws(() =>

        normalizeSchedulerConfig({

            interval: -1
        })
    );
});

test("10. Next check time calculated", () => {

    assert.equal(

        calculateNextSyncTime(60000, 10000),

        70000
    );
});

test("11. Invalid timestamp rejected", () => {

    assert.throws(() =>

        calculateNextSyncTime(60000, -1)
    );
});

test("12. Scheduler starts stopped", () => {

    const scheduler = createScheduler();

    const status = scheduler.getStatus();

    assert.equal(status.running, false);

    assert.equal(status.status, "stopped");
});

test("13. Manual preview succeeds", async () => {

    const scheduler = createScheduler();

    const result =
        await scheduler.checkNow();

    assert.equal(result.success, true);

    assert.equal(

        scheduler.getStatus().successfulChecks,

        1
    );
});

test("14. Offline preview is blocked", async () => {

    let calls = 0;

    const scheduler = createScheduler({

        online: false,

        getPreview: async () => {

            calls++;
        }
    });

    const result =
        await scheduler.checkNow();

    assert.equal(result.status, "offline");

    assert.equal(calls, 0);
});

test("15. Preview failure is recorded", async () => {

    const scheduler = createScheduler({

        getPreview: async () => {

            throw new Error("Network error");
        }
    });

    const result =
        await scheduler.checkNow();

    assert.equal(result.success, false);

    assert.equal(

        scheduler.getStatus().failedChecks,

        1
    );
});

test("16. Account change is rejected", async () => {

    let calls = 0;

    const scheduler = createScheduler({

        verifyAccount: async () =>

            ++calls === 1

                ? USER_ID

                : OTHER_USER
    });

    const result =
        await scheduler.checkNow();

    assert.equal(

        result.status,

        "account-changed"
    );
});

test("17. Concurrent preview is blocked", async () => {

    const scheduler = createScheduler();

    const first = scheduler.checkNow();

    const second =
        await scheduler.checkNow();

    assert.equal(second.status, "busy");

    await first;
});

test("18. Stopped preview result is ignored", async () => {

    const scheduler = createScheduler();

    const pending = scheduler.checkNow();

    scheduler.stop();

    const result = await pending;

    assert.equal(result.status, "cancelled");
});

test("19. Status listener receives updates", async () => {

    const scheduler = createScheduler();

    const statuses = [];

    const unsubscribe =
        scheduler.subscribe(status => {

            statuses.push(status.status);
        });

    await scheduler.checkNow();

    unsubscribe();

    assert.ok(statuses.includes("checking"));

    assert.ok(statuses.includes("success"));
});

test("20. Unsubscribe removes listener", async () => {

    const scheduler = createScheduler();

    let calls = 0;

    const unsubscribe =
        scheduler.subscribe(() => calls++);

    unsubscribe();

    await scheduler.checkNow();

    assert.equal(calls, 0);
});

test("21. Configuration can be updated", () => {

    const scheduler = createScheduler();

    scheduler.configure({

        interval: 600000
    });

    assert.equal(

        scheduler.getStatus()
            .configuration.interval,

        600000
    );
});

test("22. Automatic scheduling remains disabled", () => {

    const scheduler = createScheduler();

    assert.equal(

        AUTOMATIC_SYNC_ENABLED,

        false
    );

    assert.throws(() =>

        scheduler.start(),

        /disabled/
    );
});

test("23. Reconnection does not bypass lock", async () => {

    const scheduler = createScheduler();

    const result =
        await scheduler.handleOnline();

    assert.equal(result.status, "disabled");
});

test("24. Status snapshot cannot modify scheduler", () => {

    const scheduler = createScheduler();

    const status = scheduler.getStatus();

    status.configuration.interval = 1;

    assert.equal(

        scheduler.getStatus()
            .configuration.interval,

        DEFAULT_SYNC_INTERVAL
    );
});
