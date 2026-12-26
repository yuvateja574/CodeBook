
import assert from "node:assert/strict";

import {
    createBackupService,
    validateAccountBackup
} from "./src/services/accountBackupService.js";


// ==========================================
// TEMPORARY STORAGE
// ==========================================

function createTestStorage() {

    const data = new Map();

    return {

        getItem(key) {
            return data.get(key) ?? null;
        },

        setItem(key, value) {
            data.set(key, value);
        },

        setJSON(key, value) {
            data.set(key, JSON.stringify(value));
        },

        removeItem(key) {
            data.delete(key);
        }
    };
}


// ==========================================
// CREATE TEST ACCOUNTS
// ==========================================

const storageA = createTestStorage();

const storageB = createTestStorage();

const guestStorage = createTestStorage();

const accountA = createBackupService(storageA);

const accountB = createBackupService(storageB);

const guest = createBackupService(guestStorage);

const NOTES = "codebook-personal-notes-v1";

const PROGRESS = "codebook-progress";

const BOOKMARKS = "codebook-bookmarks-v1";

const QUIZZES = "codebook-quiz-history-v1";

const PROFILE = "codebook-profile-v1";

let passed = 0;

let failed = 0;


// ==========================================
// TEST RUNNER
// ==========================================

async function test(name, callback) {

    try {

        await callback();

        passed++;

        console.log(`PASS: ${name}`);

    } catch (error) {

        failed++;

        console.error(`FAIL: ${name}`);

        console.error(error.message);
    }
}


// ==========================================
// SAMPLE LEARNING DATA
// ==========================================

storageA.setJSON(NOTES, [

    {
        id: "note-1",
        title: "Python Notes",
        content: "Python programming",
        code: "print('Hello')"
    }
]);

storageA.setJSON(PROGRESS, [

    "python-introduction",

    "python-variables"
]);

storageA.setJSON(BOOKMARKS, [

    {
        id: "bookmark-1",
        subjectId: "python",
        lessonId: "python-introduction"
    }
]);

storageA.setJSON(QUIZZES, [

    {
        id: "quiz-1",
        subjectId: "python",
        totalQuestions: 10,
        correctAnswers: 8,
        percentage: 80,
        completedAt: new Date().toISOString()
    }
]);

storageA.setJSON(PROFILE, {

    name: "Test Developer",

    bio: "Learning programming",

    skillLevel: "Beginner",

    learningGoal: "Full Stack Development",

    dailyTarget: 60,

    preferredLanguages: ["Python"],

    avatarColor: "#8b5cf6"
});


// ==========================================
// TEST 1: STORAGE STATISTICS
// ==========================================

await test("Storage statistics", () => {

    const stats = accountA.getStorageStats();

    assert.equal(stats.records, 6);

    assert.equal(stats.details.length, 12);

    assert.ok(stats.bytes > 0);

    assert.ok(stats.details.every(item => item.valid));
});


// ==========================================
// TEST 2: CREATE BACKUP
// ==========================================

await test("Create account backup", () => {

    const backup = accountA.createBackup();

    assert.equal(backup.application, "CodeBook");

    assert.equal(backup.version, 3);

    assert.equal(Object.keys(backup.data).length, 5);
});


// ==========================================
// TEST 3: ACCOUNT ISOLATION
// ==========================================

await test("Account B remains separate", () => {

    assert.equal(accountB.getStorageStats().records, 0);
});


// ==========================================
// TEST 4: GUEST ISOLATION
// ==========================================

await test("Guest storage remains separate", () => {

    assert.equal(guest.getStorageStats().records, 0);
});


// ==========================================
// TEST 5: BACKUP PREVIEW
// ==========================================

await test("Backup preview", () => {

    const backup = accountA.createBackup();

    const preview = accountA.getBackupPreview(backup);

    assert.equal(preview.length, 5);

    assert.equal(

        preview.reduce(
            (sum, item) => sum + item.count,
            0
        ),

        6
    );
});


// ==========================================
// TEST 6: INVALID BACKUP VERSION
// ==========================================

await test("Reject unsupported backup version", () => {

    const backup = accountA.createBackup();

    backup.version = 999;

    assert.throws(() => {

        validateAccountBackup(backup);
    });
});


// ==========================================
// TEST 7: INVALID QUIZ SCORE
// ==========================================

await test("Reject invalid quiz records", () => {

    const backup = accountA.createBackup();

    backup.data[QUIZZES][0].percentage = 150;

    assert.throws(() => {

        validateAccountBackup(backup);
    });
});


// ==========================================
// TEST 8: UNKNOWN STORAGE CATEGORY
// ==========================================

await test("Reject unknown storage categories", () => {

    const backup = accountA.createBackup();

    backup.data["unknown-key"] = [];

    assert.throws(() => {

        validateAccountBackup(backup);
    });
});


// ==========================================
// TEST 9: RESTORE BACKUP
// ==========================================

await test("Restore account backup", () => {

    const backup = accountA.createBackup();

    storageA.setJSON(NOTES, []);

    storageA.setJSON(PROGRESS, []);

    const count = accountA.restoreBackup(backup);

    assert.equal(count, 5);

    assert.equal(accountA.getStorageStats().records, 6);

    assert.deepEqual(

        accountA.createBackup().data,

        backup.data
    );
});


// ==========================================
// TEST 10: RESTORE DOES NOT AFFECT OTHERS
// ==========================================

await test("Restore preserves account isolation", () => {

    assert.equal(accountB.getStorageStats().records, 0);

    assert.equal(guest.getStorageStats().records, 0);
});


// ==========================================
// TEST 11: INVALID JSON FILE
// ==========================================

await test("Reject invalid JSON file", async () => {

    const file = new Blob(["invalid-json"]);

    await assert.rejects(

        () => accountA.readBackupFile(file)
    );
});


// ==========================================
// TEST 12: FILE SIZE LIMIT
// ==========================================

await test("Reject oversized backup file", async () => {

    const file = new Blob([

        new Uint8Array(5 * 1024 * 1024 + 1)
    ]);

    await assert.rejects(

        () => accountA.readBackupFile(file)
    );
});


// ==========================================
// TEST 13: RESTORE ROLLBACK
// ==========================================

await test("Rollback after restore failure", () => {

    const storage = createTestStorage();

    storage.setJSON(PROGRESS, ["original-lesson"]);

    const original = storage.getItem(PROGRESS);

    const originalSetJSON = storage.setJSON;

    storage.setJSON = function (key, value) {

        if (key === NOTES) {

            throw new Error("Simulated storage failure");
        }

        originalSetJSON(key, value);
    };

    const service = createBackupService(storage);

    const backup = {

        application: "CodeBook",

        version: 2,

        data: {

            [PROGRESS]: ["new-lesson"],

            [NOTES]: []
        }
    };

    assert.throws(

        () => service.restoreBackup(backup),

        /Previous data restored/
    );

    assert.equal(

        storage.getItem(PROGRESS),

        original
    );

    assert.equal(storage.getItem(NOTES), null);
});


// ==========================================
// TEST 14: VALID BACKUP FILE
// ==========================================

await test("Read valid backup file", async () => {

    const backup = accountA.createBackup();

    const file = new Blob([

        JSON.stringify(backup)

    ], {

        type: "application/json"
    });

    const restored = await accountA.readBackupFile(file);

    assert.deepEqual(restored, backup);
});


// ==========================================
// FINAL TEST REPORT
// ==========================================

console.log("\n================================");

console.log("ACCOUNT BACKUP TEST REPORT");

console.log("================================");

console.log(`Passed: ${passed}`);

console.log(`Failed: ${failed}`);

console.log(`Total: ${passed + failed}`);

console.log("================================");

if (failed > 0) {

    process.exitCode = 1;

} else {

    console.log("All account backup tests passed.");
}

