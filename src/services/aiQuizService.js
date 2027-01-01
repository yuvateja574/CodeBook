import {
    questionBank
} from "../data/quizzes/index.js";

import {
    validateQuestion
} from "./quizEngine.js";

export const quizSubjects = [
    "Python",
    "C",
    "C++",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "DSA",
    "AI & ML",
    "Git"
];

export const quizDifficulties = [
    "Easy",
    "Medium",
    "Hard",
    "Mixed"
];

export const quizCounts = [
    1,
    3,
    5,
    10,
    20,
    30
];

const subjectIds = {
    Python: "python",
    C: "c",
    "C++": "cpp",
    Java: "java",
    HTML: "html",
    CSS: "css",
    JavaScript: "javascript",
    React: "react",
    SQL: "sql",
    DSA: "dsa",
    "AI & ML": "aiml",
    Git: "git"
};

const difficultyLevels = {
    Easy: ["beginner", "easy"],
    Medium: ["intermediate", "medium"],
    Hard: ["advanced", "hard"]
};

function normalize(value) {

    return String(value ?? "")

        .toLowerCase()

        .trim()

        .replace(/\s+/g, " ");
}

function getTokens(value) {

    const stopWords = new Set([

        "a", "an", "the",

        "of", "in", "and",

        "for", "to", "on"
    ]);

    return (
        normalize(value).match(/[a-z0-9_+#]+/g) ||
        []
    )

        .filter(word => !stopWords.has(word))

        .map(word => {

            if (
                word.length > 4 &&
                word.endsWith("s") &&
                !word.endsWith("ss")
            ) {

                return word.slice(0, -1);
            }

            return word;
        });
}

function matchesTopic(question, topic) {

    const search = normalize(topic);

    if (
        search === "all" ||
        search === "all topics" ||
        search === "general" ||
        search === "mixed"
    ) {

        return true;
    }

    const text = [

        question.question,

        question.topic,

        question.chapter,

        question.category,

        Array.isArray(question.tags)
            ? question.tags.join(" ")
            : question.tags

    ]

        .filter(Boolean)

        .join(" ");

    const availableTokens = new Set(
        getTokens(text)
    );

    // Treat combined topics as separate concepts

    const topics = search.split(
        /\s+(?:and|or)\s+|[,/&]/
    );

    return topics.some(item => {

        const tokens = getTokens(item);

        return tokens.length > 0 &&

            tokens.every(word =>
                availableTokens.has(word)
            );
    });
}
function getCandidates({
    subject,
    topic,
    difficulty
}) {

    const subjectId = subjectIds[subject];

    const questions =
        questionBank[subjectId] || [];

    const seen = new Set();

    return questions.filter(question => {

        if (!validateQuestion(question)) {

            return false;
        }

        const questionDifficulty = normalize(

            question.difficulty ??
            question.level
        );

        if (
            difficulty !== "Mixed" &&
            !difficultyLevels[difficulty]?.includes(
                questionDifficulty
            )
        ) {

            return false;
        }

        if (!matchesTopic(question, topic)) {

            return false;
        }

        const key = normalize(
            question.question
        );

        if (seen.has(key)) {

            return false;
        }

        seen.add(key);

        return true;
    });
}

export function getAvailableQuizCount(config) {

    return getCandidates(config).length;
}

// Randomize without modifying original questions

function shuffle(items) {

    const result = [...items];

    for (
        let index = result.length - 1;
        index > 0;
        index--
    ) {

        const random = Math.floor(
            Math.random() * (index + 1)
        );

        [result[index], result[random]] = [

            result[random],

            result[index]
        ];
    }

    return result;
}

// Local question bank generator

export async function generateAIQuiz({

    subject,

    topic,

    difficulty,

    count,

    signal,

    onProgress

}) {

    signal?.throwIfAborted();

    if (!quizSubjects.includes(subject)) {

        throw new Error(
            "Invalid programming subject."
        );
    }

    if (!quizDifficulties.includes(difficulty)) {

        throw new Error(
            "Invalid difficulty level."
        );
    }

    if (!quizCounts.includes(count)) {

        throw new Error(
            "Invalid question count."
        );
    }

    if (
        typeof topic !== "string" ||
        !topic.trim() ||
        topic.length > 150
    ) {

        throw new Error(
            "Enter a topic between 1 and 150 characters."
        );
    }

    const candidates = getCandidates({

        subject,

        topic,

        difficulty
    });

    if (candidates.length === 0) {

        throw new Error(
            "No matching questions found. Try another topic, difficulty, or enter All topics."
        );
    }

    if (candidates.length < count) {

        throw new Error(
            `Only ${candidates.length} matching questions are available. Please select a smaller count or enter All topics.`
        );
    }

    const questions = shuffle(candidates)

        .slice(0, count)

        .map(question => ({

            id: crypto.randomUUID(),

            question: question.question,

            options: [...question.options],

            correctAnswer: question.correctAnswer,

            explanation: question.explanation
        }));

    signal?.throwIfAborted();

    onProgress?.(
        questions.length,
        count
    );

    return questions;
}