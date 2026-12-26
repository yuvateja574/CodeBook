
import test from "node:test";

import assert from "node:assert/strict";

import {

    SYNC_ACTIONS,

    recordsEqual,

    resolveRecordConflict,

    getConflictOptions,

    getResolutionStatistics

} from "./src/services/conflictResolutionService.js";

const original = {
    title: "Python",
    content: "Original note"
};

const localEdit = {
    title: "Python",
    content: "Local changes"
};

const cloudEdit = {
    title: "Python",
    content: "Cloud changes"
};

test("1. Matching records", () => {

    assert.equal(

        resolveRecordConflict({
            local: original,
            cloud: original
        }).action,

        SYNC_ACTIONS.MATCHING
    );
});

test("2. Local-only record", () => {

    assert.equal(

        resolveRecordConflict({
            local: original
        }).action,

        SYNC_ACTIONS.UPLOAD
    );
});

test("3. Cloud-only record", () => {

    assert.equal(

        resolveRecordConflict({
            cloud: original
        }).action,

        SYNC_ACTIONS.DOWNLOAD
    );
});

test("4. First sync conflict", () => {

    assert.equal(

        resolveRecordConflict({
            local: localEdit,
            cloud: cloudEdit
        }).action,

        SYNC_ACTIONS.CONFLICT
    );
});

test("5. Only local changed", () => {

    assert.equal(

        resolveRecordConflict({
            local: localEdit,
            cloud: original,
            base: original,
            hasBase: true
        }).action,

        SYNC_ACTIONS.UPLOAD
    );
});

test("6. Only cloud changed", () => {

    assert.equal(

        resolveRecordConflict({
            local: original,
            cloud: cloudEdit,
            base: original,
            hasBase: true
        }).action,

        SYNC_ACTIONS.DOWNLOAD
    );
});

test("7. Both versions changed", () => {

    assert.equal(

        resolveRecordConflict({
            local: localEdit,
            cloud: cloudEdit,
            base: original,
            hasBase: true
        }).action,

        SYNC_ACTIONS.CONFLICT
    );
});

test("8. Local deletion", () => {

    assert.equal(

        resolveRecordConflict({
            local: null,
            cloud: original,
            base: original,
            hasBase: true
        }).action,

        SYNC_ACTIONS.DELETE_CLOUD
    );
});

test("9. Cloud deletion", () => {

    assert.equal(

        resolveRecordConflict({
            local: original,
            cloudDeleted: true,
            base: original,
            hasBase: true
        }).action,

        SYNC_ACTIONS.DELETE_LOCAL
    );
});

test("10. Deleted cloud record without history", () => {

    assert.equal(

        resolveRecordConflict({
            local: original,
            cloudDeleted: true
        }).action,

        SYNC_ACTIONS.CONFLICT
    );
});

test("11. Local edit and cloud deletion", () => {

    assert.equal(

        resolveRecordConflict({
            local: localEdit,
            cloudDeleted: true,
            base: original,
            hasBase: true
        }).action,

        SYNC_ACTIONS.CONFLICT
    );
});

test("12. Object key order does not matter", () => {

    assert.equal(

        recordsEqual(
            { a: 1, b: 2 },
            { b: 2, a: 1 }
        ),

        true
    );
});

test("13. Keep both is available for notes", () => {

    assert.equal(

        getConflictOptions("notes").some(
            item => item.id === "keep-both"
        ),

        true
    );
});

test("14. Keep both is unavailable for bookmarks", () => {

    assert.equal(

        getConflictOptions("bookmarks").some(
            item => item.id === "keep-both"
        ),

        false
    );
});

test("15. Resolution statistics", () => {

    const stats = getResolutionStatistics([

        { action: SYNC_ACTIONS.UPLOAD },

        { action: SYNC_ACTIONS.DOWNLOAD },

        { action: SYNC_ACTIONS.CONFLICT },

        { action: SYNC_ACTIONS.MATCHING }

    ]);

    assert.equal(stats.total, 4);
    assert.equal(stats.uploads, 1);
    assert.equal(stats.downloads, 1);
    assert.equal(stats.conflicts, 1);
    assert.equal(stats.matching, 1);
});

test("16. Both versions absent", () => {

    assert.equal(

        resolveRecordConflict({}).action,

        SYNC_ACTIONS.NO_ACTION
    );
});

test("17. Unknown action rejected", () => {

    assert.throws(() =>

        getResolutionStatistics([
            { action: "invalid" }
        ])
    );
});
