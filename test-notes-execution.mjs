
import test from "node:test";
import assert from "node:assert/strict";

import {
    NOTES_EXECUTION_ENABLED,
    validateNotesExecutionPlan,
    prepareNotesDownload,
    createNotesExecutionService
} from "./src/services/notesExecutionService.js";

const USER_ID =
    "11111111-1111-4111-8111-111111111111";

const NOTE_ID =
    "22222222-2222-4222-8222-222222222222";

const note = {

    id: NOTE_ID,

    title: "Python Notes",

    content: "Variables and data types",

    code: "x = 10",

    subject: "Python",

    color: "purple",

    pinned: false,

    createdAt: "2026-12-25T10:00:00Z",

    updatedAt: "2026-12-25T10:00:00Z"
};

const cloudNote = {

    ...note,

    content: "Updated Python notes"
};

const remote = {

    noteId: NOTE_ID,

    note: cloudNote,

    deleted: false,

    revision: 2,

    updatedAt: "2026-12-25T11:00:00Z"
};

const uploadPlan = {

    category: "notes",

    noteId: NOTE_ID,

    key: NOTE_ID,

    action: "upload",

    local: note,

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

    notes = [note],

    cloud = null,

    verifyAccount = async () => USER_ID

} = {}) {

    return createNotesExecutionService({

        syncService: {

            verifyAccount,

            getLocalSnapshot: () => ({

                notes
            })
        },

        notesSync: {

            readCloudNote: async () => cloud
        }
    });
}

test("1. Valid upload plan", () => {

    assert.equal(
        validateNotesExecutionPlan(uploadPlan),
        NOTE_ID
    );
});

test("2. Valid download plan", () => {

    assert.equal(
        validateNotesExecutionPlan(downloadPlan),
        NOTE_ID
    );
});

test("3. Invalid note ID rejected", () => {

    assert.throws(() =>

        validateNotesExecutionPlan({

            ...uploadPlan,

            noteId: "invalid"
        })
    );
});

test("4. Conflict requires manual review", () => {

    assert.throws(() =>

        validateNotesExecutionPlan({

            ...uploadPlan,

            requiresReview: true
        }),

        /Manual review/
    );
});

test("5. Deletion operation rejected", () => {

    assert.throws(() =>

        validateNotesExecutionPlan({

            ...uploadPlan,

            action: "delete-local"
        })
    );
});

test("6. Missing local note rejected", () => {

    assert.throws(() =>

        validateNotesExecutionPlan({

            ...uploadPlan,

            local: null
        })
    );
});

test("7. Deleted cloud note rejected", () => {

    assert.throws(() =>

        validateNotesExecutionPlan({

            ...downloadPlan,

            remote: {

                ...remote,

                deleted: true
            }
        })
    );
});

test("8. Incorrect revision rejected", () => {

    assert.throws(() =>

        validateNotesExecutionPlan({

            ...downloadPlan,

            expectedRevision: 1
        })
    );
});

test("9. Prepare new local note", () => {

    const result = prepareNotesDownload({

        notes: [],

        noteId: NOTE_ID,

        expectedLocal: null,

        cloudNote
    });

    assert.equal(result.notes.length, 1);

    assert.equal(result.operation, "insert");

    assert.equal(result.applied, false);
});

test("10. Prepare existing note replacement", () => {

    const result = prepareNotesDownload({

        notes: [note],

        noteId: NOTE_ID,

        expectedLocal: note,

        cloudNote
    });

    assert.equal(result.notes.length, 1);

    assert.equal(result.operation, "replace");

    assert.deepEqual(
        result.notes[0],
        cloudNote
    );
});

test("11. Original notes remain unchanged", () => {

    const notes = [structuredClone(note)];

    const original = structuredClone(notes);

    prepareNotesDownload({

        notes,

        noteId: NOTE_ID,

        expectedLocal: note,

        cloudNote
    });

    assert.deepEqual(notes, original);
});

test("12. Duplicate local notes rejected", () => {

    assert.throws(() =>

        prepareNotesDownload({

            notes: [note, note],

            noteId: NOTE_ID,

            expectedLocal: note,

            cloudNote
        }),

        /Duplicate/
    );
});

test("13. Changed local note rejected", () => {

    assert.throws(() =>

        prepareNotesDownload({

            notes: [{

                ...note,

                title: "Changed locally"
            }],

            noteId: NOTE_ID,

            expectedLocal: note,

            cloudNote
        }),

        /Local note changed/
    );
});

test("14. Prepare cloud upload", async () => {

    const service = createService();

    const result =
        await service.prepare(uploadPlan);

    assert.equal(result.action, "upload");

    assert.equal(
        result.writePlan.operation,
        "insert"
    );

    assert.equal(result.applied, false);
});

test("15. Prepare cloud download", async () => {

    const service = createService({

        cloud: remote
    });

    const result =
        await service.prepare(downloadPlan);

    assert.equal(result.action, "download");

    assert.equal(result.applied, false);

    assert.deepEqual(

        result.downloadPlan.notes[0],

        cloudNote
    );
});

test("16. Changed cloud revision rejected", async () => {

    const service = createService({

        cloud: {

            ...remote,

            revision: 3
        }
    });

    await assert.rejects(

        () => service.prepare(downloadPlan),

        /Cloud note changed/
    );
});

test("17. Changed account rejected", async () => {

    let calls = 0;

    const service = createService({

        verifyAccount: async () =>

            ++calls === 1
                ? USER_ID
                : NOTE_ID
    });

    await assert.rejects(

        () => service.prepare(uploadPlan),

        /Account changed/
    );
});

test("18. Live synchronization disabled", async () => {

    const service = createService();

    assert.equal(
        NOTES_EXECUTION_ENABLED,
        false
    );

    await assert.rejects(

        () => service.execute(),

        /disabled/
    );
});
