import assert from "node:assert/strict";

import {
    createQuizService
} from "./src/services/accountQuizStorage.js";

function createTestStorage() {

    const records = new Map();

    return {

        getItem: key =>
            records.get(key) ?? null,

        setJSON: (key, value) =>
            records.set(key, JSON.stringify(value))
    };
}

const accountA = createQuizService(
    createTestStorage()
);

const accountB = createQuizService(
    createTestStorage()
);

const guest = createQuizService(
    createTestStorage()
);

const result = accountA.saveQuizResult({

    subjectId: "python",

    subjectName: "Python",

    totalQuestions: 10,

    correctAnswers: 8
});

assert.equal(result.percentage, 80);
console.log("PASS: Quiz score calculation");

assert.equal(accountA.getQuizHistory().length, 1);
console.log("PASS: Save quiz history");

assert.equal(accountB.getQuizHistory().length, 0);
console.log("PASS: Separate Account B storage");

assert.equal(guest.getQuizHistory().length, 0);
console.log("PASS: Separate guest storage");

assert.equal(
    accountA.getQuizStatistics().accuracy,
    80
);
console.log("PASS: Quiz statistics");

assert.equal(
    accountA.getSubjectHistory("python").length,
    1
);
console.log("PASS: Subject history");

assert.throws(() => accountA.saveQuizResult({
    totalQuestions: 10,
    correctAnswers: 15
}));
console.log("PASS: Invalid score rejected");

accountA.deleteQuizResult(result.id);

assert.equal(accountA.getQuizHistory().length, 0);
console.log("PASS: Delete quiz result");

accountA.saveQuizResult({
    subjectId: "java",
    totalQuestions: 5,
    correctAnswers: 4
});

accountA.clearQuizHistory();

assert.equal(accountA.getQuizHistory().length, 0);
console.log("PASS: Clear quiz history");

console.log("\nAll 9 quiz service tests passed.");
