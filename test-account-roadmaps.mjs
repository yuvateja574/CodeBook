
import assert from "node:assert/strict";

import {
    createRoadmapStorageService
} from "./src/services/accountRoadmapStorage.js";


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

const accountA = createRoadmapStorageService(
    createTestStorage()
);

const accountB = createRoadmapStorageService(
    createTestStorage()
);

const guest = createRoadmapStorageService(
    createTestStorage()
);


// ==========================================
// SAMPLE ROADMAP
// ==========================================

const roadmap = {

    id: crypto.randomUUID(),

    title: "Python Developer Roadmap",

    subject: "Python",

    level: "Beginner",

    duration: 30,

    dailyMinutes: 60,

    goal: "Programming",

    description: "Learn Python fundamentals.",

    phases: [

        {
            id: "phase-1",

            title: "Fundamentals",

            topics: [

                {
                    id: "topic-1",
                    title: "Variables",
                    completed: false
                },

                {
                    id: "topic-2",
                    title: "Operators",
                    completed: false
                },

                {
                    id: "topic-3",
                    title: "Functions",
                    completed: false
                },

                {
                    id: "topic-4",
                    title: "Loops",
                    completed: false
                }
            ]
        }
    ],

    projects: ["Calculator"],

    createdAt: new Date().toISOString()
};


// ==========================================
// TEST 1: SAVE ROADMAP
// ==========================================

accountA.saveRoadmap(roadmap);

assert.equal(
    accountA.getRoadmaps().length,
    1
);

console.log("PASS: Save roadmap");


// ==========================================
// TEST 2: ACCOUNT ISOLATION
// ==========================================

assert.equal(
    accountB.getRoadmaps().length,
    0
);

console.log("PASS: Account isolation");


// ==========================================
// TEST 3: GUEST ISOLATION
// ==========================================

assert.equal(
    guest.getRoadmaps().length,
    0
);

console.log("PASS: Guest isolation");


// ==========================================
// TEST 4: RETRIEVE ROADMAP
// ==========================================

assert.equal(
    accountA.getRoadmapById(roadmap.id).title,
    roadmap.title
);

console.log("PASS: Retrieve roadmap");


// ==========================================
// TEST 5: INITIAL PROGRESS
// ==========================================

const initial = accountA.getRoadmapProgress(
    roadmap
);

assert.equal(initial.total, 4);
assert.equal(initial.completed, 0);
assert.equal(initial.percentage, 0);

console.log("PASS: Initial progress");


// ==========================================
// TEST 6: COMPLETE TOPIC
// ==========================================

let updated = accountA.toggleRoadmapTopic(

    roadmap,

    "phase-1",

    "topic-1"
);

accountA.saveRoadmap(updated);

assert.equal(

    accountA.getRoadmapProgress(updated)
        .percentage,

    25
);

console.log("PASS: Complete topic");


// ==========================================
// TEST 7: SAVE PROGRESS
// ==========================================

const saved = accountA.getRoadmapById(
    roadmap.id
);

assert.equal(
    saved.phases[0].topics[0].completed,
    true
);

assert.equal(
    roadmap.phases[0].topics[0].completed,
    false
);

console.log("PASS: Persist progress without mutation");


// ==========================================
// TEST 8: COMPLETE ALL TOPICS
// ==========================================

for (const topicId of [
    "topic-2",
    "topic-3",
    "topic-4"
]) {

    updated = accountA.toggleRoadmapTopic(

        updated,

        "phase-1",

        topicId
    );
}

accountA.saveRoadmap(updated);

assert.equal(

    accountA.getRoadmapProgress(updated)
        .percentage,

    100
);

console.log("PASS: Complete roadmap");


// ==========================================
// TEST 9: ROADMAP STATISTICS
// ==========================================

const stats = accountA.getRoadmapStatistics();

assert.equal(stats.totalRoadmaps, 1);
assert.equal(stats.completedRoadmaps, 1);
assert.equal(stats.completedTopics, 4);
assert.equal(stats.overallProgress, 100);

console.log("PASS: Roadmap statistics");


// ==========================================
// TEST 10: RESET PROGRESS
// ==========================================

const reset = accountA.resetRoadmapProgress(
    updated
);

accountA.saveRoadmap(reset);

assert.equal(

    accountA.getRoadmapProgress(reset)
        .percentage,

    0
);

console.log("PASS: Reset progress");


// ==========================================
// TEST 11: SEARCH ROADMAP
// ==========================================

assert.equal(
    accountA.searchRoadmaps("python").length,
    1
);

console.log("PASS: Search roadmaps");


// ==========================================
// TEST 12: INVALID ROADMAP
// ==========================================

assert.throws(() => {

    accountA.saveRoadmap({

        id: "invalid",

        title: "Invalid roadmap",

        phases: null
    });
});

console.log("PASS: Reject invalid roadmap");


// ==========================================
// TEST 13: DELETE ROADMAP
// ==========================================

accountA.deleteRoadmap(roadmap.id);

assert.equal(
    accountA.getRoadmaps().length,
    0
);

console.log("PASS: Delete roadmap");


// ==========================================
// TEST 14: MAXIMUM ROADMAP LIMIT
// ==========================================

const samples = Array.from(

    { length: 35 },

    (_, index) => ({

        ...roadmap,

        id: `roadmap-${index}`
    })
);

accountA.saveRoadmaps(samples);

assert.equal(
    accountA.getRoadmaps().length,
    30
);

console.log("PASS: Maximum roadmap limit");


// ==========================================
// TEST 15: CLEAR ACCOUNT ROADMAPS
// ==========================================

accountB.saveRoadmap(roadmap);

accountA.clearRoadmaps();

assert.equal(accountA.getRoadmaps().length, 0);
assert.equal(accountB.getRoadmaps().length, 1);
assert.equal(guest.getRoadmaps().length, 0);

console.log("PASS: Clear preserves other accounts");


// ==========================================
// FINAL REPORT
// ==========================================

console.log("\n================================");
console.log("ACCOUNT ROADMAP TEST REPORT");
console.log("================================");
console.log("Passed: 15");
console.log("Failed: 0");
console.log("Total: 15");
console.log("================================");
console.log("All roadmap storage tests passed.");
