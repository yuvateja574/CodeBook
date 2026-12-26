
import assert from "node:assert/strict";

import {
    createChallengeStorageService
} from "./src/services/accountChallengeStorage.js";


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

const accountA = createChallengeStorageService(
    createTestStorage()
);

const accountB = createChallengeStorageService(
    createTestStorage()
);

const guest = createChallengeStorageService(
    createTestStorage()
);


// ==========================================
// SAMPLE CHALLENGE
// ==========================================

const now = new Date();

const today = [

    now.getFullYear(),

    String(now.getMonth() + 1).padStart(2, "0"),

    String(now.getDate()).padStart(2, "0")

].join("-");

const challenge = {

    id: crypto.randomUUID(),

    title: "Sum of Two Numbers",

    language: "Python",

    difficulty: "Easy",

    topic: "Arrays and Lists",

    description: "Find the sum of two numbers.",

    constraints: "Use integer values.",

    date: today,

    userCode: "print(2 + 3)",

    testCases: [

        {
            input: "2 3",
            output: "5"
        }
    ],

    completed: false,

    attempts: 0,

    feedback: "",

    hint: "",

    solution: "",

    createdAt: now.toISOString()
};


// ==========================================
// TEST 1: SAVE CHALLENGE
// ==========================================

accountA.saveChallenge(challenge);

assert.equal(
    accountA.getChallenges().length,
    1
);

console.log("PASS: Save challenge");


// ==========================================
// TEST 2: ACCOUNT ISOLATION
// ==========================================

assert.equal(
    accountB.getChallenges().length,
    0
);

console.log("PASS: Account isolation");


// ==========================================
// TEST 3: GUEST ISOLATION
// ==========================================

assert.equal(
    guest.getChallenges().length,
    0
);

console.log("PASS: Guest isolation");


// ==========================================
// TEST 4: GET CHALLENGE BY ID
// ==========================================

assert.equal(

    accountA.getChallengeById(challenge.id).title,

    "Sum of Two Numbers"
);

console.log("PASS: Retrieve challenge");


// ==========================================
// TEST 5: DAILY CHALLENGE
// ==========================================

const daily = accountA.getDailyChallenge(

    "Python",

    "Easy",

    "Arrays and Lists"
);

assert.equal(daily.id, challenge.id);

console.log("PASS: Daily challenge retrieval");


// ==========================================
// TEST 6: SAVE DRAFT
// ==========================================

accountA.saveChallenge({

    ...challenge,

    userCode: "a = 2\nb = 3\nprint(a + b)"
});

assert.equal(

    accountA.getChallenges().length,

    1
);

assert.equal(

    accountA.getChallengeById(challenge.id).userCode,

    "a = 2\nb = 3\nprint(a + b)"
);

console.log("PASS: Update saved draft");


// ==========================================
// TEST 7: COMPLETE CHALLENGE
// ==========================================

accountA.saveChallenge({

    ...accountA.getChallengeById(challenge.id),

    completed: true,

    completedAt: new Date().toISOString(),

    completionDate: today,

    attempts: 1,

    feedback: "Sample test feedback."
});

assert.equal(

    accountA.getChallengeById(challenge.id).completed,

    true
);

console.log("PASS: Complete challenge");


// ==========================================
// TEST 8: CHALLENGE STATISTICS
// ==========================================

const stats = accountA.getChallengeStats();

assert.equal(stats.total, 1);

assert.equal(stats.completed, 1);

assert.equal(stats.pending, 0);

assert.equal(stats.points, 10);

assert.equal(stats.attempts, 1);

assert.equal(stats.streak, 1);

assert.equal(stats.completionRate, 100);

console.log("PASS: Challenge statistics");


// ==========================================
// TEST 9: SEARCH CHALLENGES
// ==========================================

assert.equal(

    accountA.searchChallenges("python").length,

    1
);

assert.equal(

    accountA.searchChallenges("sum").length,

    1
);

console.log("PASS: Search challenges");


// ==========================================
// TEST 10: INVALID RECORD
// ==========================================

assert.throws(() => {

    accountA.saveChallenge({

        id: "invalid",

        title: "Invalid challenge",

        testCases: null
    });
});

console.log("PASS: Reject invalid challenge");


// ==========================================
// TEST 11: DELETE CHALLENGE
// ==========================================

accountA.deleteChallenge(challenge.id);

assert.equal(

    accountA.getChallenges().length,

    0
);

console.log("PASS: Delete challenge");


// ==========================================
// TEST 12: MAXIMUM STORAGE LIMIT
// ==========================================

const sampleChallenges = Array.from(

    { length: 105 },

    (_, index) => ({

        ...challenge,

        id: `challenge-${index}`
    })
);

accountA.saveChallenges(sampleChallenges);

assert.equal(

    accountA.getChallenges().length,

    100
);

console.log("PASS: Maximum storage limit");


// ==========================================
// TEST 13: CLEAR ACCOUNT STORAGE
// ==========================================

accountB.saveChallenge(challenge);

accountA.clearChallenges();

assert.equal(

    accountA.getChallenges().length,

    0
);

assert.equal(

    accountB.getChallenges().length,

    1
);

assert.equal(

    guest.getChallenges().length,

    0
);

console.log("PASS: Clear preserves other accounts");


// ==========================================
// FINAL TEST REPORT
// ==========================================

console.log("\n================================");

console.log("ACCOUNT CHALLENGE TEST REPORT");

console.log("================================");

console.log("Passed: 13");

console.log("Failed: 0");

console.log("Total: 13");

console.log("================================");

console.log("All challenge storage tests passed.");
