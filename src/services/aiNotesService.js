import { NOTE_SUBJECTS } from "./notesStorage";
import { searchStudyLibrary } from "./studyService.js";

export const smartNoteSubjects = NOTE_SUBJECTS;

export const smartNoteLevels = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

export const smartNoteTypes = [
    "Detailed Notes",
    "Quick Summary",
    "Exam Preparation",
    "Code Examples",
    "Flashcards",
    "Interview Questions"
];

export const smartNoteActions = [
    "Improve Notes",
    "Simplify Notes",
    "Summarize Notes",
    "Add Examples",
    "Convert to Flashcards"
];

const subjectAliases = {
    python: "python",
    c: "c",
    "c programming": "c",
    "c++": "cpp",
    "c++ programming": "cpp",
    cpp: "cpp",
    java: "java",
    html: "html",
    css: "css",
    javascript: "javascript",
    react: "react",
    "react.js": "react",
    sql: "sql",
    dsa: "dsa",
    "data structures and algorithms": "dsa",
    "data structures & algorithms": "dsa",
    aiml: "aiml",
    "ai/ml": "aiml",
    "ai & ml": "aiml",
    "ai and ml": "aiml",
    "artificial intelligence and machine learning": "aiml",
    git: "git",
    "git & github": "git",
    "git and github": "git"
};

const languages = {
    python: "python",
    c: "c",
    cpp: "cpp",
    java: "java",
    html: "html",
    css: "css",
    javascript: "javascript",
    react: "jsx",
    sql: "sql",
    dsa: "text",
    aiml: "python",
    git: "bash"
};

function escapeText(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/([\\`*_{}\[\]])/g, "\\$1");
}

function codeBlock(value, language = "text") {

    const text = String(value ?? "");

    const runs = text.match(/`+/g) || [];

    const length = Math.max(
        3,
        ...runs.map(run => run.length + 1)
    );

    const fence = "`".repeat(length);

    return `${fence}${language}\n${text}\n${fence}`;
}

function getText(value, depth = 0) {

    if (!value || depth > 5) return "";

    if (typeof value === "string") {
        return value.trim();
    }

    if (typeof value === "number") {
        return String(value);
    }

    if (Array.isArray(value)) {

        return value
            .map(item => getText(item, depth + 1))
            .filter(Boolean)
            .join("\n");
    }

    if (typeof value === "object") {

        return Object.entries(value)
            .filter(([key]) =>
                ![
                    "id",
                    "code",
                    "output",
                    "examples"
                ].includes(key)
            )
            .map(([, item]) =>
                getText(item, depth + 1)
            )
            .filter(Boolean)
            .join("\n");
    }

    return "";
}

function getSubjectId(subject) {

    const normalized = subject
        .trim()
        .toLowerCase();

    if (
        normalized === "general" ||
        normalized === "all subjects"
    ) {

        return undefined;
    }

    const subjectId =
        subjectAliases[normalized];

    if (!subjectId) {

        throw new Error(
            `Unsupported library subject: ${subject}`
        );
    }

    return subjectId;
}

function getExplanation(item) {

    const lesson = item.lesson || item;

    const sections = [

        lesson.definition,

        lesson.description,

        lesson.explanation,

        lesson.content,

        lesson.syntax,

        lesson.keyPoints,

        lesson.concepts

    ]
        .map(value => getText(value))
        .filter(Boolean);

    return [...new Set(sections)].join("\n\n");
}

function getSentences(value) {

    return String(value || "")

        .split(/\n+|(?<=[.!?])\s+/)

        .map(item => item.trim())

        .filter(item => item.length > 15);
}

function getSummary(value, limit = 4) {

    return getSentences(value)
        .slice(0, limit)
        .map(item => `- ${escapeText(item)}`)
        .join("\n");
}

function formatExamples(item, subjectId) {

    const lesson = item.lesson || item;

    const examples = Array.isArray(
        lesson.examples
    )
        ? lesson.examples
        : [];

    const output = [];

    for (const [index, example] of
        examples.slice(0, 5).entries()) {

        if (!example) continue;

        const code = typeof example === "string"
            ? example
            : getText(example.code);

        if (!code) continue;

        output.push(
            `### ${escapeText(
                example.title ||
                `Example ${index + 1}`
            )}`
        );

        const explanation = getText(
            example.explanation ||
            example.description
        );

        if (explanation) {

            output.push(
                escapeText(explanation)
            );
        }

        output.push(
            codeBlock(
                code,
                languages[
                    item.subjectId || subjectId
                ] || "text"
            )
        );

        const expectedOutput = getText(
            example.output ??
            example.expectedOutput
        );

        if (expectedOutput) {

            output.push(
                "**Expected output from lesson:**",
                codeBlock(expectedOutput)
            );
        }
    }

    return output.join("\n\n");
}

// Detailed notes

function detailedNotes(results, subjectId) {

    return results.map(item => {

        const explanation =
            getExplanation(item);

        const examples =
            formatExamples(item, subjectId);

        return [
            `## ${escapeText(item.title)}`,

            explanation
                ? escapeText(explanation)
                : "No explanation is available in this lesson.",

            examples
                ? `## Examples\n\n${examples}`
                : ""

        ].filter(Boolean).join("\n\n");

    }).join("\n\n---\n\n");
}

// Quick summary

function quickSummary(results) {

    return results.map(item => {

        const summary = getSummary(
            getExplanation(item)
        );

        return [
            `## ${escapeText(item.title)}`,

            summary ||
            "No summary text is available."

        ].join("\n\n");

    }).join("\n\n");
}

// Exam preparation

function examNotes(results) {

    return results.map(item => {

        const title = escapeText(item.title);

        return [
            `## ${title}`,

            "### Important revision points",

            getSummary(
                getExplanation(item),
                6
            ) || "Review the original lesson.",

            "### Practice questions",

            `1. What is ${title}?`,

            `2. Explain the main concepts of ${title}.`,

            `3. Write and explain a suitable example of ${title}.`,

            `4. Describe its applications, where applicable.`

        ].join("\n\n");

    }).join("\n\n---\n\n");
}

// Code examples

function exampleNotes(results, subjectId) {

    const sections = results.map(item => {

        const examples =
            formatExamples(item, subjectId);

        if (!examples) return "";

        return [

            `## ${escapeText(item.title)}`,

            examples

        ].join("\n\n");

    }).filter(Boolean);

    return sections.join("\n\n---\n\n") ||

        "No stored code examples were found for this topic.";
}

// Flashcards

function flashcards(results) {

    const cards = [];

    for (const item of results) {

        const sentences = getSentences(
            getExplanation(item)
        );

        if (!sentences.length) continue;

        cards.push([

            `### Flashcard ${cards.length + 1}`,

            `**Question:** What should you know about ${escapeText(item.title)}?`,

            `**Answer:** ${escapeText(sentences[0])}`

        ].join("\n\n"));

        if (cards.length >= 15) break;
    }

    return cards.join("\n\n---\n\n") ||

        "No suitable flashcards were found.";
}

// Interview practice

function interviewNotes(results) {

    return results.map((item, index) => {

        const title = escapeText(item.title);

        const answer = getSummary(
            getExplanation(item),
            3
        );

        return [

            `## Question ${index + 1}`,

            `**Explain ${title}.**`,

            "### Answer notes",

            answer ||
            "Review the original lesson.",

            "**Follow-up practice:**",

            `Explain ${title} with a practical example.`

        ].join("\n\n");

    }).join("\n\n---\n\n");
}

// Source-based flashcards

function sourceFlashcards(source) {

    const sentences = getSentences(source)
        .slice(0, 15);

    return sentences.map((sentence, index) => {

        const words = sentence.split(/\s+/);

        const answer = words.pop();

        const question =
            words.join(" ") + " ______";

        return [

            `### Flashcard ${index + 1}`,

            `**Complete the statement:** ${escapeText(question)}`,

            `**Answer:** ${escapeText(answer)}`

        ].join("\n\n");

    }).join("\n\n---\n\n") ||

        codeBlock(source);
}

// Main Smart Notes service

export async function generateSmartNotes({

    subject,

    topic,

    level,

    type,

    source = "",

    signal,

    onChunk,

    onDone

}) {

    const start = performance.now();

    signal?.throwIfAborted();

    if (!smartNoteSubjects.includes(subject)) {

        throw new Error("Invalid subject.");
    }

    if (!smartNoteLevels.includes(level)) {

        throw new Error(
            "Invalid learning level."
        );
    }

    if (
        !smartNoteTypes.includes(type) &&
        !smartNoteActions.includes(type)
    ) {

        throw new Error("Invalid note type.");
    }

    if (
        typeof topic !== "string" ||
        !topic.trim() ||
        topic.length > 200
    ) {

        throw new Error(
            "Enter a topic with 1 to 200 characters."
        );
    }

    if (
        typeof source !== "string" ||
        source.length > 12000
    ) {

        throw new Error(
            "Source notes exceed 12000 characters."
        );
    }

    if (
        smartNoteActions.includes(type) &&
        !source.trim()
    ) {

        throw new Error(
            "Source notes are required."
        );
    }

    const subjectId = getSubjectId(subject);

    let results = [];

    const sourceOnly = [

        "Improve Notes",

        "Simplify Notes",

        "Summarize Notes",

        "Convert to Flashcards"

    ].includes(type);

    if (!sourceOnly) {

        results = await searchStudyLibrary(
            topic,
            {
                subjectId,

                limit:
                    type === "Flashcards" ||
                    type === "Interview Questions"
                        ? 15
                        : 5
            }
        );
    }

    signal?.throwIfAborted();

    if (!Array.isArray(results)) {

        results = [];
    }

    if (
        !sourceOnly &&
        results.length === 0 &&
        !source.trim()
    ) {

        throw new Error(
            "No matching lessons found. Try a more specific programming topic."
        );
    }

    let content = "";

    switch (type) {

        case "Detailed Notes":

            content = detailedNotes(
                results,
                subjectId
            );

            break;

        case "Quick Summary":

            content = source.trim()

                ? getSummary(source, 6)

                : quickSummary(results);

            break;

        case "Exam Preparation":

            content = examNotes(results);

            break;

        case "Code Examples":

            content = exampleNotes(
                results,
                subjectId
            );

            break;

        case "Flashcards":

            content = source.trim()

                ? sourceFlashcards(source)

                : flashcards(results);

            break;

        case "Interview Questions":

            content = interviewNotes(results);

            break;

        case "Improve Notes":

            content = [

                "## Original Notes",

                codeBlock(source),

                "## Important Points",

                getSummary(source, 8),

                "## Improvement Checklist",

                "- Check definitions.",

                "- Add relevant examples.",

                "- Organize concepts under headings.",

                "- Verify technical accuracy."

            ].join("\n\n");

            break;

        case "Simplify Notes":

            content = [

                "## Short Reading Extract",

                getSummary(source, 6),

                "## Original Notes",

                codeBlock(source)

            ].join("\n\n");

            break;

        case "Summarize Notes":

            content = [

                "## Extractive Summary",

                getSummary(source, 8) ||

                    codeBlock(source),

                "Review the original notes for omitted details."

            ].join("\n\n");

            break;

        case "Add Examples":

            content = [

                "## Original Notes",

                codeBlock(source),

                "## Related Library Examples",

                exampleNotes(
                    results,
                    subjectId
                )

            ].join("\n\n");

            break;

        case "Convert to Flashcards":

            content = sourceFlashcards(source);

            break;

        default:

            throw new Error(
                "Unsupported note type."
            );
    }

    if (!content.trim()) {

        content =
            "No suitable lesson content was found.";
    }

    const result = [

        `# ${escapeText(topic.trim())}`,

        `**Subject:** ${escapeText(subject)}`,

        `**Learning level:** ${escapeText(level)}`,

        `**Format:** ${escapeText(type)}`,

        "**Source:** CodeBook local study materials or supplied notes.",

        "---",

        content,

        "---",

        "*These notes use stored lessons and text extraction, not generative AI. Review related lessons for completeness.*"

    ].join("\n\n");

    signal?.throwIfAborted();

    onChunk?.(result);

    onDone?.(
        (performance.now() - start) / 1000
    );

    return result;
}