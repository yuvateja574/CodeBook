import {
    questionBank,
    getBankStatistics
} from "../src/data/quizzes/index.js";

import {
    validateQuestion,
    generateQuiz,
    evaluateQuiz,
    getQuestionStatistics
} from "../src/services/quizEngine.js";

let passed = 0;
let failed = 0;

const allIds = new Set();

for (const [subject, questions] of
    Object.entries(questionBank)) {

    const statistics =
        getQuestionStatistics(questions);

    let subjectPassed = 0;
    let subjectFailed = 0;

    for (const question of questions) {

        const valid =
            validateQuestion(question) &&
            !allIds.has(question.id);

        if (valid) {

            passed++;
            subjectPassed++;

        } else {

            failed++;
            subjectFailed++;

            console.log(
                "INVALID QUESTION:",
                question.id
            );

        }

        allIds.add(question.id);
    }

    console.log(
        subject.toUpperCase(),
        {
            total: statistics.total,
            beginner: statistics.beginner,
            intermediate: statistics.intermediate,
            advanced: statistics.advanced,
            passed: subjectPassed,
            failed: subjectFailed
        }
    );

    if (
        statistics.total !== 50 ||
        statistics.beginner !== 20 ||
        statistics.intermediate !== 20 ||
        statistics.advanced !== 10
    ) {
        throw new Error(
            `Incorrect distribution: ${subject}`
        );
    }

    // Test randomized quiz and evaluation
    const quiz = generateQuiz(
        questions,
        { count: 10 }
    );

    const answers = Object.fromEntries(
        quiz.map(q => [
            q.id,
            q.correctAnswer
        ])
    );

    const result = evaluateQuiz(
        quiz,
        answers
    );

    if (result.percentage !== 100) {

        throw new Error(
            `Evaluation failed: ${subject}`
        );

    }
}

console.log("\n==============================");
console.log("CODEBOOK QUESTION BANK REPORT");
console.log("==============================");

console.log(getBankStatistics());

console.log("Passed:", passed);
console.log("Failed:", failed);

if (failed > 0 || passed !== 600) {

    process.exitCode = 1;

    console.log("Verification failed.");

} else {

    console.log("All 600 questions validated.");

}