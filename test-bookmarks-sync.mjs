
import test from "node:test";

import assert from "node:assert/strict";

import {

    getBookmarkKey,

    parseBookmarkKey,

    createBookmarkSyncPlan,

    createBookmarksSyncService,

    BOOKMARK_CLOUD_WRITES_ENABLED

} from "./src/services/bookmarksSyncService.js";

const bookmark = {

    id: "33333333-3333-4333-8333-333333333333",

    subjectId: "python",

    subjectName: "Python",

    lessonId: "python-variables",

    title: "Variables",

    chapter: "Fundamentals",

    color: "purple",

    createdAt: "2026-12-25T10:00:00Z"

};

const key = getBookmarkKey(bookmark);

const remote = {

    key,

    bookmark,

    deleted: false,

    revision: 1

};

const history = {

    category: "bookmarks",

    key,

    base: bookmark,

    deleted: false,

    revision: 1

};

test("1. Generate bookmark key", () => {

    assert.equal(

        key,

        JSON.stringify([
            "python",
            "python-variables"
        ])
    );
});

test("2. Decode bookmark key", () => {

    assert.deepEqual(

        parseBookmarkKey(key),

        {
            subjectId: "python",
            lessonId: "python-variables"
        }
    );
});

test("3. Invalid bookmark key rejected", () => {

    assert.throws(() =>
        parseBookmarkKey("invalid")
    );
});

test("4. New local bookmark", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark

    });

    assert.equal(plan.action, "upload");

    assert.equal(plan.requiresReview, false);
});

test("5. Cloud-only bookmark", () => {

    const plan = createBookmarkSyncPlan({

        key,

        remote

    });

    assert.equal(plan.action, "download");
});

test("6. Matching bookmarks", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        remote

    });

    assert.equal(plan.action, "matching");
});

test("7. Device-specific IDs are ignored", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: {

            ...bookmark,

            id: "different-device-id",

            createdAt: "2026-12-24T10:00:00Z"

        },

        remote

    });

    assert.equal(plan.action, "matching");
});

test("8. First synchronization conflict", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: {

            ...bookmark,

            title: "Updated Variables"

        },

        remote

    });

    assert.equal(plan.action, "conflict");

    assert.equal(plan.requiresReview, true);
});

test("9. Local bookmark modification", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: {

            ...bookmark,

            color: "blue"

        },

        remote,

        history

    });

    assert.equal(plan.action, "upload");
});

test("10. Cloud bookmark modification", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        remote: {

            ...remote,

            revision: 2,

            bookmark: {

                ...bookmark,

                color: "green"

            }
        },

        history

    });

    assert.equal(plan.action, "download");
});

test("11. Missing local bookmark requires review", () => {

    const plan = createBookmarkSyncPlan({

        key,

        remote,

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("12. Missing cloud bookmark requires review", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("13. Deleted cloud bookmark requires review", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        remote: {

            ...remote,

            bookmark: null,

            deleted: true,

            revision: 2

        },

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("14. Invalid revision rejected", () => {

    assert.throws(() =>

        createBookmarkSyncPlan({

            key,

            remote: {

                ...remote,

                revision: 0

            }
        })
    );
});

test("15. Older revision requires review", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        remote,

        history: {

            ...history,

            revision: 5

        }
    });

    assert.equal(plan.requiresReview, true);
});

test("16. Unexpected content at same revision", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        remote: {

            ...remote,

            bookmark: {

                ...bookmark,

                title: "Unexpected content"

            }
        },

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("17. Mismatched bookmark rejected", () => {

    assert.throws(() =>

        createBookmarkSyncPlan({

            key,

            local: {

                ...bookmark,

                lessonId: "another-lesson"

            }
        })
    );
});

test("18. Cloud writes disabled", () => {

    assert.equal(

        BOOKMARK_CLOUD_WRITES_ENABLED,

        false

    );
});

test("19. Upload operation blocked", async () => {

    const service = createBookmarksSyncService({

        syncService: {},

        metadataService: {},

        supabase: {}

    });

    await assert.rejects(

        () => service.uploadBookmark(),

        /Cloud writes are disabled/

    );
});

test("20. Expected revision preserved", () => {

    const plan = createBookmarkSyncPlan({

        key,

        local: bookmark,

        remote

    });

    assert.equal(plan.expectedRevision, 1);
});
