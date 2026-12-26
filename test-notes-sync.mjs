
import test from "node:test";
import assert from "node:assert/strict";

import {

    createNoteSyncPlan,

    createNotesSyncService,

    NOTES_CLOUD_WRITES_ENABLED

} from "./src/services/notesSyncService.js";

const ID =
    "33333333-3333-4333-8333-333333333333";

const note = {

    id: ID,

    title: "Python Notes",

    content: "Variables",

    code: "x = 10",

    subject: "Python",

    color: "purple",

    pinned: false,

    createdAt: "2026-12-25T10:00:00Z",

    updatedAt: "2026-12-25T10:00:00Z"

};

const remote = {

    noteId: ID,

    note,

    deleted: false,

    revision: 1

};

const history = {

    category: "notes",

    key: ID,

    base: note,

    revision: 1,

    deleted: false

};

test("1. New local note", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note

    });

    assert.equal(plan.action, "upload");

    assert.equal(plan.requiresReview, false);
});

test("2. Cloud-only note", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        remote

    });

    assert.equal(plan.action, "download");
});

test("3. Matching note", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note,

        remote

    });

    assert.equal(plan.action, "matching");
});

test("4. Different first-sync versions", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: {
            ...note,
            content: "Local changes"
        },

        remote

    });

    assert.equal(plan.requiresReview, true);
});

test("5. Local modification", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: {
            ...note,
            content: "Updated content"
        },

        remote,

        history

    });

    assert.equal(plan.action, "upload");
});

test("6. Cloud modification", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note,

        remote: {

            ...remote,

            note: {
                ...note,
                content: "Cloud changes"
            },

            revision: 2

        },

        history

    });

    assert.equal(plan.action, "download");
});

test("7. Missing local note requires review", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        remote,

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("8. Missing cloud record requires review", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note,

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("9. Deleted cloud note requires review", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note,

        remote: {

            ...remote,

            note: null,

            deleted: true,

            revision: 2

        },

        history

    });

    assert.equal(plan.requiresReview, true);
});

test("10. Invalid revision rejected", () => {

    assert.throws(() =>

        createNoteSyncPlan({

            noteId: ID,

            remote: {

                ...remote,

                revision: 0

            }

        })
    );
});

test("11. Older cloud revision requires review", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note,

        remote,

        history: {

            ...history,

            revision: 5

        }

    });

    assert.equal(plan.requiresReview, true);
});

test("12. Invalid local note rejected", () => {

    assert.throws(() =>

        createNoteSyncPlan({

            noteId: ID,

            local: { title: "Invalid" }

        })
    );
});

test("13. Expected revision preserved", () => {

    const plan = createNoteSyncPlan({

        noteId: ID,

        local: note,

        remote

    });

    assert.equal(plan.expectedRevision, 1);
});

test("14. Cloud writes remain disabled", () => {

    assert.equal(

        NOTES_CLOUD_WRITES_ENABLED,

        false

    );
});

test("15. Upload operation is blocked", async () => {

    const service = createNotesSyncService({

        syncService: {},

        metadataService: {},

        supabase: {}

    });

    await assert.rejects(

        () => service.uploadNote(),

        /Cloud writes are disabled/

    );
});
