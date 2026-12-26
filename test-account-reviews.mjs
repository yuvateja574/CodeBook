
import assert from "node:assert/strict";

import {
    createReviewStorageService
} from "./src/services/accountReviewStorage.js";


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

const accountA = createReviewStorageService(
    createTestStorage()
);

const accountB = createReviewStorageService(
    createTestStorage()
);

const guest = createReviewStorageService(
    createTestStorage()
);


// ==========================================
// SAMPLE REVIEW
// ==========================================

const sample = {

    language: "Python",

    code: "def add(a, b):\n    return a - b",

    purpose: "Add two numbers",

    reviewType: "Complete review",

    response: "Sample feedback: Use addition instead of subtraction.",

    source: "offline-sample"
};


// ==========================================
// TEST 1: SAVE REVIEW
// ==========================================

accountA.saveReview(sample);

assert.equal(accountA.getReviews().length, 1);

console.log("PASS: Save review");


// ==========================================
// TEST 2: ACCOUNT ISOLATION
// ==========================================

assert.equal(accountB.getReviews().length, 0);

console.log("PASS: Account isolation");


// ==========================================
// TEST 3: GUEST ISOLATION
// ==========================================

assert.equal(guest.getReviews().length, 0);

console.log("PASS: Guest isolation");


// ==========================================
// TEST 4: AUTOMATIC ID AND DATE
// ==========================================

const saved = accountA.getReviews()[0];

assert.ok(saved.id);
assert.ok(saved.createdAt);

console.log("PASS: Automatic ID and date");


// ==========================================
// TEST 5: RETRIEVE REVIEW
// ==========================================

assert.equal(

    accountA.getReviewById(saved.id).language,

    "Python"
);

console.log("PASS: Retrieve review");


// ==========================================
// TEST 6: UPDATE REVIEW
// ==========================================

accountA.saveReview({

    ...saved,

    response: "Updated sample feedback."
});

assert.equal(accountA.getReviews().length, 1);

assert.equal(

    accountA.getReviewById(saved.id).response,

    "Updated sample feedback."
);

console.log("PASS: Update review");


// ==========================================
// TEST 7: SEARCH REVIEWS
// ==========================================

assert.equal(

    accountA.searchReviews("python").length,

    1
);

assert.equal(

    accountA.searchReviews("javascript").length,

    0
);

console.log("PASS: Search reviews");


// ==========================================
// TEST 8: FILTER BY LANGUAGE
// ==========================================

assert.equal(

    accountA.getReviewsByLanguage("Python").length,

    1
);

console.log("PASS: Filter by language");


// ==========================================
// TEST 9: REVIEW STATISTICS
// ==========================================

const stats = accountA.getReviewStatistics();

assert.equal(stats.totalReviews, 1);

assert.equal(stats.languagesReviewed, 1);

assert.equal(stats.totalCodeLines, 2);

console.log("PASS: Review statistics");


// ==========================================
// TEST 10: INVALID REVIEW
// ==========================================

assert.throws(() => {

    accountA.saveReview({

        code: null,

        response: null
    });
});

console.log("PASS: Reject invalid review");


// ==========================================
// TEST 11: DELETE REVIEW
// ==========================================

accountA.deleteReview(saved.id);

assert.equal(accountA.getReviews().length, 0);

assert.equal(

    accountA.getReviewById(saved.id),

    null
);

console.log("PASS: Delete review");


// ==========================================
// TEST 12: MAXIMUM REVIEW LIMIT
// ==========================================

for (let i = 0; i < 35; i++) {

    accountA.saveReview({

        ...sample,

        id: `review-${i}`
    });
}

assert.equal(accountA.getReviews().length, 30);

console.log("PASS: Maximum review limit");


// ==========================================
// TEST 13: CLEAR ACCOUNT HISTORY
// ==========================================

accountB.saveReview(sample);

accountA.clearReviews();

assert.equal(accountA.getReviews().length, 0);

assert.equal(accountB.getReviews().length, 1);

assert.equal(guest.getReviews().length, 0);

console.log("PASS: Clear preserves other accounts");


// ==========================================
// FINAL TEST REPORT
// ==========================================

console.log("\n================================");

console.log("ACCOUNT REVIEW TEST REPORT");

console.log("================================");

console.log("Passed: 13");

console.log("Failed: 0");

console.log("Total: 13");

console.log("================================");

console.log("All review storage tests passed.");
