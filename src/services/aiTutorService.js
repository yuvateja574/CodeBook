import { searchStudyLibrary } from "./studyService.js";

export const tutorSubjects = [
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

export const tutorLevels = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

export const tutorStyles = [
    "Step-by-step",
    "Practical examples",
    "Exam preparation",
    "Interview preparation"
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

const actions = [
    "start",
    "answer",
    "hint",
    "example",
    "next",
    "simplify",
    "summary"
];

// Safe Markdown text

function escapeText(value) {

    return String(value ?? "")

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/([\\`*_{}\[\]])/g, "\\$1");
}

// Safe code blocks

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

// Extract available lesson text

function getText(value, depth = 0) {

    if (value == null || depth > 5) {

        return "";
    }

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

            .filter(([key]) => ![
                "id",
                "examples",
                "code",
                "output"
            ].includes(key))

            .map(([, item]) =>
                getText(item, depth + 1)
            )

            .filter(Boolean)

            .join("\n");
    }

    return "";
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

    return [...new Set(sections)]

        .join("\n\n");
}

function getPoints(text, limit = 5) {

    return String(text || "")

        .split(/\n+|(?<=[.!?])\s+/)

        .map(value => value.trim())

        .filter(value => value.length > 10)

        .slice(0, limit)

        .map(value => `- ${escapeText(value)}`)

        .join("\n");
}

function getExamples(item) {

    const lesson = item.lesson || item;

    if (!Array.isArray(lesson.examples)) {

        return [];
    }

    return lesson.examples

        .map(example => {

            if (!example) return null;

            if (typeof example === "string") {

                return {
                    code: example
                };
            }

            return example;
        })

        .filter(example =>
            example &&
            getText(example.code)
        );
}

// Format a stored example

function formatExample(
    item,
    subjectId,
    exampleIndex = 0
) {

    const examples = getExamples(item);

    if (!examples.length) {

        return "No stored example is available for this concept.";
    }

    if (exampleIndex >= examples.length) {

        return "You have reached the last stored example for this concept.";
    }

    const example = examples[exampleIndex];

    const explanation = getText(
        example.explanation ||
        example.description
    );

    const expectedOutput = getText(
        example.output ??
        example.expectedOutput
    );

    return [

        `### Example ${exampleIndex + 1} of ${examples.length}`,

        escapeText(
            example.title || "Programming example"
        ),

        explanation
            ? escapeText(explanation)
            : "",

        codeBlock(
            getText(example.code),

            languages[
                item.subjectId || subjectId
            ] || "text"
        ),

        expectedOutput

            ? `**Expected output from lesson:**\n\n${codeBlock(expectedOutput)}`

            : ""

    ].filter(Boolean).join("\n\n");
}

// Read learning position from session history

function getProgress(messages) {

    let conceptIndex = 0;

    let exampleIndex = -1;

    const visited = new Set();

    for (const item of messages) {

        if (
            item.role !== "assistant" ||
            typeof item.content !== "string"
        ) {

            continue;
        }

        const concept = item.content.match(
            /^## Concept (\d+):/m
        );

        if (!concept) continue;

        const index = Number(concept[1]) - 1;

        if (index < 0) continue;

        if (index !== conceptIndex) {

            exampleIndex = -1;
        }

        conceptIndex = index;

        visited.add(index);

        const example = item.content.match(
            /^### Example (\d+) of \d+/m
        );

        if (example) {

            exampleIndex = Number(example[1]) - 1;
        }
    }

    return {

        conceptIndex,

        exampleIndex,

        visited
    };
}

// Create practice questions

function practiceQuestion(item, style) {

    const title = escapeText(item.title);

    switch (style) {

        case "Practical examples":

            return `Write a small program demonstrating ${title}, and explain its output.`;

        case "Exam preparation":

            return `Define ${title} and explain its important concepts with an example.`;

        case "Interview preparation":

            return `How would you explain ${title} in a technical interview?`;

        default:

            return `Explain ${title} in your own words.`;
    }
}

// Teach one concept at a time

function teachConcept(
    item,
    index,
    configuration,
    subjectId
) {

    const explanation = getExplanation(item);

    const example = formatExample(
        item,
        subjectId
    );

    const question = practiceQuestion(
        item,
        configuration.style
    );

    const lessonText = getPoints(
        explanation,
        6
    ) || "Review the original lesson for details.";

    const sections = [

        `## Concept ${index + 1}: ${escapeText(item.title)}`,

        "### Explanation",

        lessonText,

        example,

        "### Practice Question",

        question,

        "Try answering before checking the reference notes."

    ];

    if (
        configuration.style ===
        "Practical examples"
    ) {

        sections.splice(
            1,
            3,
            example,
            "### Explanation",
            lessonText
        );
    }

    return sections.join("\n\n");
}

// Main tutor service

export async function askTutor({

    configuration,

    messages = [],

    action = "answer",

    message = "",

    signal,

    onChunk,

    onDone

}) {

    const start = performance.now();

    signal?.throwIfAborted();

    if (!configuration) {

        throw new Error(
            "Tutor configuration is missing."
        );
    }

    const {
        subject,
        topic,
        level,
        style
    } = configuration;

    if (!tutorSubjects.includes(subject)) {

        throw new Error("Invalid subject.");
    }

    if (!tutorLevels.includes(level)) {

        throw new Error(
            "Invalid knowledge level."
        );
    }

    if (!tutorStyles.includes(style)) {

        throw new Error(
            "Invalid teaching style."
        );
    }

    if (
        typeof topic !== "string" ||
        !topic.trim() ||
        topic.length > 150
    ) {

        throw new Error(
            "Enter a valid learning topic."
        );
    }

    if (!actions.includes(action)) {

        throw new Error("Invalid tutor action.");
    }

    if (
        typeof message !== "string" ||
        message.length > 5000
    ) {

        throw new Error(
            "Your message is too long."
        );
    }

    const subjectId = subjectIds[subject];

    const results = await searchStudyLibrary(

        topic,

        {
            subjectId,
            limit: 10
        }
    );

    signal?.throwIfAborted();

    if (
        !Array.isArray(results) ||
        !results.length
    ) {

        throw new Error(
            "No matching lessons found. Try another programming topic."
        );
    }

    const progress = getProgress(
        Array.isArray(messages)
            ? messages
            : []
    );

    let index = Math.min(
        progress.conceptIndex,
        results.length - 1
    );

    if (action === "start") {

        index = 0;
    }

    let item = results[index];

    let heading = `## Concept ${index + 1}: ${escapeText(item.title)}`;

    let response = "";

    switch (action) {

        case "start":

            response = teachConcept(
                item,
                index,
                configuration,
                subjectId
            );

            break;

        case "answer":

            response = [

                heading,

                "### Answer Review",

                "Compare your response with these reference points.",

                getPoints(
                    getExplanation(item),
                    5
                ),

                "### Self-check",

                "- Did you explain the main concept correctly?",

                "- Did you use the correct terminology?",

                "- Can you provide a working example?",

                "### Follow-up Question",

                practiceQuestion(item, style),

                "*Your answer has not been automatically graded.*"

            ].join("\n\n");

            break;

        case "hint":

            response = [

                heading,

                "### Learning Hint",

                `Think about the purpose of ${escapeText(item.title)}.`,

                "- Identify what the concept does.",

                "- Recall its syntax or main rules.",

                "- Consider a small example.",

                "- Try explaining the result step by step."

            ].join("\n\n");

            break;

        case "example":

            response = [

                heading,

                formatExample(
                    item,
                    subjectId,
                    progress.exampleIndex + 1
                )

            ].join("\n\n");

            break;

        case "simplify":

            response = [

                heading,

                "### Short Explanation",

                getPoints(
                    getExplanation(item),
                    3
                ) || "Review the original lesson.",

                "### Remember",

                `Focus on what ${escapeText(item.title)} does and when it is useful.`

            ].join("\n\n");

            break;

        case "next":

            if (index + 1 >= results.length) {

                response = [

                    heading,

                    "### End of available concepts",

                    "You have reached the last matching concept in this learning session.",

                    "Review the material or start a new topic."

                ].join("\n\n");

                break;
            }

            index++;

            item = results[index];

            response = teachConcept(
                item,
                index,
                configuration,
                subjectId
            );

            break;

        case "summary":

            const visited = [...progress.visited]

                .filter(value =>
                    value >= 0 &&
                    value < results.length
                );

            response = [

                "# Learning Session Summary",

                `**Subject:** ${escapeText(subject)}`,

                `**Topic:** ${escapeText(topic)}`,

                `**Level:** ${escapeText(level)}`,

                `**Concepts displayed:** ${visited.length}`,

                "### Covered Concepts",

                visited.length

                    ? visited
                        .map(value => {

                            const lesson =
                                results[value];

                            return `- ${escapeText(lesson.title)}`;
                        })

                        .join("\n")

                    : "No concepts have been recorded yet.",

                "### Revision Recommendations",

                "- Review each covered lesson.",

                "- Practice its programming examples.",

                "- Explain each concept independently.",

                "*Concepts displayed do not represent verified mastery.*"

            ].join("\n\n");

            break;
    }

    response += [

        "",

        "---",

        "*CodeBook Programming Tutor uses existing library lessons. Responses are not generated or graded by an external AI.*"

    ].join("\n\n");

    signal?.throwIfAborted();

    onChunk?.(response);

    onDone?.(
        (performance.now() - start) / 1000
    );

    return response;
}