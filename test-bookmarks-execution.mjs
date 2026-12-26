
import test from "node:test";
import assert from "node:assert/strict";

import {

    BOOKMARKS_EXECUTION_ENABLED,

    validateBookmarksExecutionPlan,

    prepareBookmarksDownload,

    createBookmarksExecutionService

} from "./src/services/bookmarksExecutionService.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const BOOKMARK_ID =
    "22222222-2222-4222-8222-222222222222";

const bookmark = {

    id: BOOKMARK_ID,

    subjectId: "python",

    subjectName: "Python",

    lessonId: "python-variables",

    title: "Python Variables",

    chapter: "Fundamentals",

    color: "purple",

    createdAt: "2026-12-25T10:00:00Z"
};

const key = JSON.stringify([

    bookmark.subjectId,

    bookmark.lessonId
]);

const cloudBookmark = {

    ...bookmark,

    id: "33333333-3333-4333-8333-333333333333",

    title: "Updated Python Variables",

    color: "blue"
};

const remote = {

    key,

    bookmark: cloudBookmark,

    deleted: false,

    revision: 2,

    updatedAt: "2026-12-25T11:00:00Z"
};

const uploadPlan = {

    category: "bookmarks",

    key,

    action: "upload",

    local: bookmark,

    remote: null,

    expectedRevision: null,

    requiresReview: false
};

const downloadPlan = {

    ...uploadPlan,

    action: "download",

    remote,

    expectedRevision: 2
};

function createService({

    bookmarks = [bookmark],

    cloud = null,

    verifyAccount = async () => USER_ID

} = {}) {

    return createBookmarksExecutionService({

        syncService: {

            verifyAccount,

            getLocalSnapshot: () => ({

                bookmarks
            })
        },

        bookmarksSync: {

            readCloudBookmark: async () => cloud
        }
    });
}

test("1. Valid upload plan", () => {

    assert.equal(

        validateBookmarksExecutionPlan(
            uploadPlan
        ),

        key
    );
});

test("2. Valid download plan", () => {

    assert.equal(

        validateBookmarksExecutionPlan(
            downloadPlan
        ),

        key
    );
});

test("3. Invalid category rejected", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...uploadPlan,

            category: "notes"
        })
    );
});

test("4. Invalid bookmark key rejected", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...uploadPlan,

            key: "invalid-key"
        })
    );
});

test("5. Manual review operation blocked", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...uploadPlan,

            requiresReview: true
        }),

        /Manual review/
    );
});

test("6. Deletion operation rejected", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...uploadPlan,

            action: "delete-cloud"
        })
    );
});

test("7. Missing local bookmark rejected", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...uploadPlan,

            local: null
        })
    );
});

test("8. Deleted cloud bookmark rejected", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...downloadPlan,

            remote: {

                ...remote,

                deleted: true
            }
        })
    );
});

test("9. Incorrect revision rejected", () => {

    assert.throws(() =>

        validateBookmarksExecutionPlan({

            ...downloadPlan,

            expectedRevision: 1
        })
    );
});

test("10. Prepare new bookmark download", () => {

    const result =
        prepareBookmarksDownload({

            bookmarks: [],

            key,

            expectedLocal: null,

            cloudBookmark
        });

    assert.equal(
        result.bookmarks.length,
        1
    );

    assert.equal(
        result.operation,
        "insert"
    );

    assert.equal(
        result.applied,
        false
    );

    assert.notEqual(
        result.bookmarks[0].id,
        cloudBookmark.id
    );
});

test("11. Replace existing bookmark", () => {

    const result =
        prepareBookmarksDownload({

            bookmarks: [bookmark],

            key,

            expectedLocal: bookmark,

            cloudBookmark
        });

    assert.equal(
        result.bookmarks.length,
        1
    );

    assert.equal(
        result.operation,
        "replace"
    );

    assert.equal(
        result.bookmarks[0].title,
        cloudBookmark.title
    );
});

test("12. Preserve local bookmark identity", () => {

    const result =
        prepareBookmarksDownload({

            bookmarks: [bookmark],

            key,

            expectedLocal: bookmark,

            cloudBookmark
        });

    assert.equal(
        result.bookmarks[0].id,
        BOOKMARK_ID
    );

    assert.equal(
        result.bookmarks[0].createdAt,
        bookmark.createdAt
    );
});

test("13. Duplicate bookmark keys rejected", () => {

    assert.throws(() =>

        prepareBookmarksDownload({

            bookmarks: [
                bookmark,
                cloudBookmark
            ],

            key,

            expectedLocal: bookmark,

            cloudBookmark
        }),

        /Duplicate/
    );
});

test("14. Original bookmarks remain unchanged", () => {

    const bookmarks = [
        structuredClone(bookmark)
    ];

    const original =
        structuredClone(bookmarks);

    prepareBookmarksDownload({

        bookmarks,

        key,

        expectedLocal: bookmark,

        cloudBookmark
    });

    assert.deepEqual(
        bookmarks,
        original
    );
});

test("15. Changed local bookmark rejected", () => {

    assert.throws(() =>

        prepareBookmarksDownload({

            bookmarks: [{

                ...bookmark,

                color: "green"
            }],

            key,

            expectedLocal: bookmark,

            cloudBookmark
        }),

        /Local bookmark changed/
    );
});

test("16. Prepare bookmark upload", async () => {

    const service =
        createService();

    const result =
        await service.prepare(uploadPlan);

    assert.equal(
        result.action,
        "upload"
    );

    assert.equal(
        result.writePlan.table,
        "codebook_bookmarks"
    );

    assert.equal(
        result.applied,
        false
    );
});

test("17. Prepare bookmark download", async () => {

    const service =
        createService({

            cloud: remote
        });

    const result =
        await service.prepare(downloadPlan);

    assert.equal(
        result.action,
        "download"
    );

    assert.equal(

        result.downloadPlan.bookmarks[0].title,

        cloudBookmark.title
    );
});

test("18. Changed cloud revision rejected", async () => {

    const service =
        createService({

            cloud: {

                ...remote,

                revision: 3
            }
        });

    await assert.rejects(

        () => service.prepare(downloadPlan),

        /Cloud bookmark changed/
    );
});

test("19. Account change rejected", async () => {

    let calls = 0;

    const service =
        createService({

            verifyAccount: async () =>

                ++calls === 1

                    ? USER_ID

                    : BOOKMARK_ID
        });

    await assert.rejects(

        () => service.prepare(uploadPlan),

        /Account changed/
    );
});

test("20. Live execution remains disabled", async () => {

    const service =
        createService();

    assert.equal(

        BOOKMARKS_EXECUTION_ENABLED,

        false
    );

    await assert.rejects(

        () => service.execute(),

        /disabled/
    );
});
