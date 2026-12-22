import { pythonQuestions } from "./python.js";
import { cQuestions } from "./c.js";
import { cppQuestions } from "./cpp.js";
import { javaQuestions } from "./java.js";
import { htmlQuestions } from "./html.js";
import { cssQuestions } from "./css.js";
import { javascriptQuestions } from "./javascript.js";
import { reactQuestions } from "./react.js";
import { sqlQuestions } from "./sql.js";
import { dsaQuestions } from "./dsa.js";
import { aimlQuestions } from "./aiml.js";
import { gitQuestions } from "./git.js";

export const questionBank = {

    python: pythonQuestions,
    c: cQuestions,
    cpp: cppQuestions,
    java: javaQuestions,
    html: htmlQuestions,
    css: cssQuestions,
    javascript: javascriptQuestions,
    react: reactQuestions,
    sql: sqlQuestions,
    dsa: dsaQuestions,
    aiml: aimlQuestions,
    git: gitQuestions

};

// Get subject questions
export function getQuestions(subjectId) {

    if (subjectId === "all") {
        return Object.values(questionBank).flat();
    }

    return questionBank[subjectId] || [];
}

// Get questions by difficulty
export function getQuestionsByDifficulty(
    subjectId,
    difficulty = "all"
) {

    const questions = getQuestions(subjectId);

    if (difficulty === "all") {
        return questions;
    }

    return questions.filter(
        question =>
            question.difficulty === difficulty
    );
}

// Total question bank statistics
export function getBankStatistics() {

    const questions =
        Object.values(questionBank).flat();

    return {

        subjects: Object.keys(questionBank).length,

        total: questions.length,

        beginner: questions.filter(
            q => q.difficulty === "beginner"
        ).length,

        intermediate: questions.filter(
            q => q.difficulty === "intermediate"
        ).length,

        advanced: questions.filter(
            q => q.difficulty === "advanced"
        ).length

    };
}