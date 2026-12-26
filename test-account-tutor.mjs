
import assert from "node:assert/strict";

import {
    createTutorStorageService
} from "./src/services/accountTutorStorage.js";


// ==========================================
// TEMPORARY STORAGE
// ==========================================

function createTestStorage() {

    const data = new Map();

    return {

        getItem(key) {

            return data.get(key) ?? null;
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

const accountA = createTutorStorageService(
    createTestStorage()
);

const accountB = createTutorStorageService(
    createTestStorage()
);

const guest = createTutorStorageService(
    createTestStorage()
);


// ==========================================
// SAMPLE CONFIGURATION
// ==========================================

const configuration = {

    subject: "Python",

    topic: "Object-Oriented Programming",

    level: "Beginner",

    style: "Step-by-step"
};


// ==========================================
// TEST 1: CREATE SESSION
// ==========================================

const session = accountA.createTutorSession(
    configuration
);

assert.ok(session.id);

assert.equal(

    session.title,

    "Python - Object-Oriented Programming"
);

assert.equal(session.messages.length, 0);

assert.equal(session.interactions, 0);

console.log("PASS: Create tutor session");


// ==========================================
// TEST 2: SAVE SESSION
// ==========================================

accountA.saveTutorSession(session);

assert.equal(

    accountA.getTutorSessions().length,

    1
);

console.log("PASS: Save tutor session");


// ==========================================
// TEST 3: ACCOUNT ISOLATION
// ==========================================

assert.equal(

    accountB.getTutorSessions().length,

    0
);

console.log("PASS: Account isolation");


// ==========================================
// TEST 4: GUEST ISOLATION
// ==========================================

assert.equal(

    guest.getTutorSessions().length,

    0
);

console.log("PASS: Guest isolation");


// ==========================================
// TEST 5: RETRIEVE SESSION
// ==========================================

const saved = accountA.getTutorSessionById(
    session.id
);

assert.equal(

    saved.configuration.subject,

    "Python"
);

assert.equal(

    saved.configuration.level,

    "Beginner"
);

console.log("PASS: Retrieve tutor session");


// ==========================================
// TEST 6: SAVE CONVERSATION
// ==========================================

const updated = {

    ...saved,

    interactions: 1,

    messages: [

        {
            id: crypto.randomUUID(),

            role: "user",

            content: "What is a class?"
        },

        {
            id: crypto.randomUUID(),

            role: "assistant",

            content: "A class is a blueprint for objects."
        }
    ]
};

accountA.saveTutorSession(updated);

assert.equal(

    accountA.getTutorSessions().length,

    1
);

assert.equal(

    accountA.getTutorSessionById(session.id)
        .messages.length,

    2
);

console.log("PASS: Update session conversation");


// ==========================================
// TEST 7: SESSION STATISTICS
// ==========================================

const stats = accountA.getTutorStatistics();

assert.equal(stats.totalSessions, 1);

assert.equal(stats.totalMessages, 2);

assert.equal(stats.totalInteractions, 1);

assert.equal(stats.subjectsStudied, 1);

console.log("PASS: Tutor statistics");


// ==========================================
// TEST 8: SEARCH SESSIONS
// ==========================================

assert.equal(

    accountA.searchTutorSessions("python").length,

    1
);

assert.equal(

    accountA.searchTutorSessions("object").length,

    1
);

assert.equal(

    accountA.searchTutorSessions("javascript").length,

    0
);

console.log("PASS: Search tutor sessions");


// ==========================================
// TEST 9: INVALID CONFIGURATION
// ==========================================

assert.throws(() => {

    accountA.createTutorSession({

        subject: null,

        topic: "Variables"
    });
});

console.log("PASS: Reject invalid configuration");


// ==========================================
// TEST 10: INVALID SESSION
// ==========================================

assert.throws(() => {

    accountA.saveTutorSession({

        id: "invalid",

        title: "Invalid session",

        configuration: null,

        messages: null
    });
});

console.log("PASS: Reject invalid session");


// ==========================================
// TEST 11: DELETE SESSION
// ==========================================

accountA.deleteTutorSession(session.id);

assert.equal(

    accountA.getTutorSessions().length,

    0
);

assert.equal(

    accountA.getTutorSessionById(session.id),

    null
);

console.log("PASS: Delete tutor session");


// ==========================================
// TEST 12: MAXIMUM SESSION LIMIT
// ==========================================

const sampleSessions = Array.from(

    { length: 35 },

    (_, index) => ({

        ...session,

        id: `session-${index}`
    })
);

accountA.saveTutorSessions(sampleSessions);

assert.equal(

    accountA.getTutorSessions().length,

    30
);

console.log("PASS: Maximum session limit");


// ==========================================
// TEST 13: CLEAR ACCOUNT SESSIONS
// ==========================================

accountB.saveTutorSession(

    accountB.createTutorSession(configuration)
);

accountA.clearTutorSessions();

assert.equal(

    accountA.getTutorSessions().length,

    0
);

assert.equal(

    accountB.getTutorSessions().length,

    1
);

assert.equal(

    guest.getTutorSessions().length,

    0
);

console.log("PASS: Clear preserves other accounts");


// ==========================================
// FINAL TEST REPORT
// ==========================================

console.log("\n================================");

console.log("ACCOUNT TUTOR TEST REPORT");

console.log("================================");

console.log("Passed: 13");

console.log("Failed: 0");

console.log("Total: 13");

console.log("================================");

console.log("All tutor storage tests passed.");
