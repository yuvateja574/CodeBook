
import test from "node:test";
import assert from "node:assert/strict";

import {

    PROGRESS_EXECUTION_ENABLED,

    validateProgressExecutionPlan,

    prepareProgressDownload,

    createProgressExecutionService

} from "./src/services/progressExecutionService.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const lessonId = "python-variables";

const remote = {

    lessonId,

    completed: true,

    revision: 2,

    updatedAt: "2026-12-25T10:00:00Z"
};

const uploadPlan = {

    category: "progress",

    key: lessonId,

    lessonId,

    action: "upload",

    local: true,

    remote: null,

    expectedRevision: null,

    requiresReview: false
};

const downloadPlan = {

    ...uploadPlan,

    action: "download",

    local: null,

    remote,

    expectedRevision: 2
};

function createService({

    progress = [lessonId],

    cloud = null,

    verifyAccount = async () => USER_ID

} = {}) {

    return createProgressExecutionService({

        syncService: {

            verifyAccount,

            getLocalSnapshot: () => ({
                progress
            })
        },

        progressSync: {

            readCloudProgress: async () => cloud
        }
    });
}

test("1. Valid upload plan", () => {

    assert.equal(

        validateProgressExecutionPlan(
            uploadPlan
        ),

        lessonId
    );
});

test("2. Valid download plan", () => {

    assert.equal(

        validateProgressExecutionPlan(
            downloadPlan
        ),

        lessonId
    );
});

test("3. Invalid category rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...uploadPlan,

            category: "notes"
        })
    );
});

test("4. Invalid lesson ID rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...uploadPlan,

            lessonId: "",

            key: ""
        })
    );
});

test("5. Manual review operation blocked", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...uploadPlan,

            requiresReview: true
        }),

        /Manual review/
    );
});

test("6. Deletion operation rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...uploadPlan,

            action: "delete-local"
        })
    );
});

test("7. Incomplete local lesson rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...uploadPlan,

            local: null
        })
    );
});

test("8. Incomplete cloud lesson rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...downloadPlan,

            remote: {

                ...remote,

                completed: false
            }
        })
    );
});

test("9. Incorrect revision rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...downloadPlan,

            expectedRevision: 1
        })
    );
});

test("10. Prepare completed lesson download", () => {

    const result = prepareProgressDownload({

        progress: [],

        lessonId,

        expectedLocal: null,

        cloudProgress: remote
    });

    assert.deepEqual(
        result.progress,
        [lessonId]
    );

    assert.equal(
        result.operation,
        "insert"
    );

    assert.equal(
        result.applied,
        false
    );
});

test("11. Preserve other completed lessons", () => {

    const result = prepareProgressDownload({

        progress: ["python-strings"],

        lessonId,

        expectedLocal: null,

        cloudProgress: remote
    });

    assert.deepEqual(

        result.progress,

        [
            "python-strings",
            lessonId
        ]
    );
});

test("12. Prevent duplicate completed lessons", () => {

    const result = prepareProgressDownload({

        progress: [lessonId],

        lessonId,

        expectedLocal: true,

        cloudProgress: remote
    });

    assert.equal(
        result.progress.length,
        1
    );

    assert.equal(
        result.operation,
        "unchanged"
    );
});

test("13. Reject duplicate local collection", () => {

    assert.throws(() =>

        prepareProgressDownload({

            progress: [
                lessonId,
                lessonId
            ],

            lessonId,

            expectedLocal: true,

            cloudProgress: remote
        }),

        /Duplicate/
    );
});

test("14. Original progress remains unchanged", () => {

    const progress = [
        "python-strings"
    ];

    prepareProgressDownload({

        progress,

        lessonId,

        expectedLocal: null,

        cloudProgress: remote
    });

    assert.deepEqual(

        progress,

        ["python-strings"]
    );
});

test("15. Changed local progress rejected", () => {

    assert.throws(() =>

        prepareProgressDownload({

            progress: [lessonId],

            lessonId,

            expectedLocal: null,

            cloudProgress: remote
        }),

        /Local progress changed/
    );
});

test("16. Prepare progress upload", async () => {

    const service = createService();

    const result =
        await service.prepare(uploadPlan);

    assert.equal(
        result.action,
        "upload"
    );

    assert.equal(
        result.writePlan.table,
        "codebook_progress"
    );

    assert.equal(
        result.writePlan.values.completed,
        true
    );

    assert.equal(
        result.applied,
        false
    );
});

test("17. Prepare progress download", async () => {

    const service = createService({

        progress: [],

        cloud: remote
    });

    const result =
        await service.prepare(downloadPlan);

    assert.equal(
        result.action,
        "download"
    );

    assert.deepEqual(

        result.downloadPlan.progress,

        [lessonId]
    );
});

test("18. Changed cloud revision rejected", async () => {

    const service = createService({

        progress: [],

        cloud: {

            ...remote,

            revision: 3
        }
    });

    await assert.rejects(

        () => service.prepare(downloadPlan),

        /Cloud progress changed/
    );
});

test("19. Account change rejected", async () => {

    let calls = 0;

    const service = createService({

        verifyAccount: async () =>

            ++calls === 1

                ? USER_ID

                : "22222222-2222-4222-8222-222222222222"
    });

    await assert.rejects(

        () => service.prepare(uploadPlan),

        /Account changed/
    );
});

test("20. Live execution remains disabled", async () => {

    const service = createService();

    assert.equal(

        PROGRESS_EXECUTION_ENABLED,

        false
    );

    await assert.rejects(

        () => service.execute(),

        /disabled/
    );
});

test("21. Existing cloud upload rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...uploadPlan,

            remote,

            expectedRevision: 2
        }),

        /already exists/
    );
});

test("22. Existing local download rejected", () => {

    assert.throws(() =>

        validateProgressExecutionPlan({

            ...downloadPlan,

            local: true
        }),

        /already completed/
    );
});
