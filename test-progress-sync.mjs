
import test from "node:test";

import assert from "node:assert/strict";

import {

    createProgressSyncPlan,

    createProgressSyncService,

    PROGRESS_CLOUD_WRITES_ENABLED

} from "./src/services/progressSyncService.js";

const lessonId = "python-variables";

const remote = {

    lessonId,

    completed: true,

    revision: 1

};

const history = {

    category: "progress",

    key: lessonId,

    base: true,

    revision: 1,

    deleted: false

};

test("1. New local completed lesson", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true

    });

    assert.equal(plan.action, "upload");

    assert.equal(plan.requiresReview, false);
});

test("2. Cloud-only completed lesson", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        remote

    });

    assert.equal(plan.action, "download");
});

test("3. Matching completed lesson", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote

    });

    assert.equal(plan.action, "matching");
});

test("4. Both versions absent", () => {

    const plan = createProgressSyncPlan({

        lessonId

    });

    assert.equal(plan.action, "no-action");
});

test("5. Local completion removed", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: null,

        remote,

        history

    });

    assert.equal(plan.action, "delete-cloud");

    assert.equal(plan.requiresReview, true);
});

test("6. Cloud completion removed", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote: {

            ...remote,

            completed: false,

            revision: 2

        },

        history

    });

    assert.equal(plan.action, "delete-local");

    assert.equal(plan.requiresReview, true);
});

test("7. Incomplete cloud lesson without history", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote: {

            ...remote,

            completed: false

        }

    });

    assert.equal(plan.action, "conflict");

    assert.equal(plan.requiresReview, true);
});

test("8. Missing cloud record requires review", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("9. Older cloud revision requires review", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote,

        history: {

            ...history,

            revision: 5

        }

    });

    assert.equal(plan.requiresReview, true);
});

test("10. Invalid revision rejected", () => {

    assert.throws(() =>

        createProgressSyncPlan({

            lessonId,

            remote: {

                ...remote,

                revision: 0

            }

        })
    );
});

test("11. Invalid lesson ID rejected", () => {

    assert.throws(() =>

        createProgressSyncPlan({

            lessonId: ""

        })
    );
});

test("12. Invalid local status rejected", () => {

    assert.throws(() =>

        createProgressSyncPlan({

            lessonId,

            local: "completed"

        })
    );
});

test("13. Invalid cloud status rejected", () => {

    assert.throws(() =>

        createProgressSyncPlan({

            lessonId,

            remote: {

                ...remote,

                completed: "true"

            }

        })
    );
});

test("14. Mismatched cloud lesson rejected", () => {

    assert.throws(() =>

        createProgressSyncPlan({

            lessonId,

            remote: {

                ...remote,

                lessonId: "another-lesson"

            }

        })
    );
});

test("15. Unexpected status at same revision", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote: {

            ...remote,

            completed: false

        },

        history

    });

    assert.equal(plan.requiresReview, true);

    assert.ok(plan.reviewReasons.length > 0);
});

test("16. Restored local progress", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote: {

            ...remote,

            completed: false,

            revision: 2

        },

        history: {

            ...history,

            base: null,

            deleted: true,

            revision: 2

        }

    });

    assert.equal(plan.action, "upload");

    assert.equal(plan.requiresReview, true);
});

test("17. Previously incomplete lesson remains incomplete", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: null,

        remote: {

            ...remote,

            completed: false,

            revision: 2

        },

        history: {

            ...history,

            base: null,

            deleted: true,

            revision: 2

        }

    });

    assert.equal(plan.action, "no-action");

    assert.equal(plan.requiresReview, false);
});

test("18. Expected revision preserved", () => {

    const plan = createProgressSyncPlan({

        lessonId,

        local: true,

        remote

    });

    assert.equal(plan.expectedRevision, 1);
});

test("19. Cloud writes remain disabled", () => {

    assert.equal(

        PROGRESS_CLOUD_WRITES_ENABLED,

        false

    );
});

test("20. Upload operation blocked", async () => {

    const service = createProgressSyncService({

        syncService: {},

        metadataService: {},

        supabase: {}

    });

    await assert.rejects(

        () => service.uploadProgress(),

        /Cloud writes are disabled/

    );
});

test("21. Combined progress synchronization preview", async () => {

    const service = createProgressSyncService({

        syncService: {

            verifyAccount: async () => "test-user",

            getLocalSnapshot: () => ({

                progress: [
                    "python-variables",
                    "python-strings"
                ]

            }),

            getCloudProgress: async () => [

                {

                    lessonId: "python-variables",

                    completed: true,

                    revision: 1

                },

                {

                    lessonId: "python-lists",

                    completed: true,

                    revision: 1

                }

            ]

        },

        metadataService: {

            getCategoryRecords: () => []

        },

        supabase: {}

    });

    const result = await service.getSyncPlans();

    assert.equal(result.total, 3);

    assert.equal(result.localCompleted, 2);

    assert.equal(result.cloudCompleted, 2);

    assert.equal(result.uploads, 1);

    assert.equal(result.downloads, 1);

    assert.equal(result.matching, 1);

    assert.equal(result.reviewRequired, 0);
});

test("22. Account change during preview rejected", async () => {

    let calls = 0;

    const service = createProgressSyncService({

        syncService: {

            verifyAccount: async () =>

                ++calls === 1
                    ? "account-a"
                    : "account-b",

            getLocalSnapshot: () => ({

                progress: []

            }),

            getCloudProgress: async () => []

        },

        metadataService: {

            getCategoryRecords: () => []

        },

        supabase: {}

    });

    await assert.rejects(

        () => service.getSyncPlans(),

        /Account changed/

    );
});
