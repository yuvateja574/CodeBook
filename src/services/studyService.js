const SUBJECT_NAMES = {
    python: "Python",
    c: "C Programming",
    cpp: "C++",
    java: "Java",
    html: "HTML",
    css: "CSS",
    javascript: "JavaScript",
    react: "React",
    sql: "SQL",
    dsa: "Data Structures and Algorithms",
    aiml: "Artificial Intelligence and Machine Learning",
    git: "Git and GitHub"
};

const STOP_WORDS = new Set([
    "what", "is", "are", "the", "a", "an",
    "explain", "about", "please", "tell",
    "me", "how", "does", "do", "in", "of",
    "can", "you", "give", "with", "example",
    "examples", "define", "show"
]);

function normalize(value) {
    return String(value ?? "")
        .toLowerCase()
        .replace(/c\+\+/g, " cpp ")
        .replace(/[^a-z0-9_]+/g, " ")
        .trim();
}

function tokenize(value) {

    return [...new Set(
        normalize(value)
            .split(/\s+/)
            .filter(word =>
                word && !STOP_WORDS.has(word)
            )
            .map(word =>
                word.length > 4 &&
                word.endsWith("s") &&
                !word.endsWith("ss")
                    ? word.slice(0, -1)
                    : word
            )
    )];
}

function toText(value, depth = 0) {

    if (depth > 4 || value == null) {
        return "";
    }

    if (typeof value === "string") {
        return value;
    }

    if (Array.isArray(value)) {
        return value
            .map(item => toText(item, depth + 1))
            .join(" ");
    }

    if (typeof value === "object") {
        return Object.values(value)
            .map(item => toText(item, depth + 1))
            .join(" ");
    }

    return String(value);
}

export async function searchStudyLibrary(
    question,
    options = {}
) {

    const keywords = tokenize(question);

    if (!keywords.length) {
        return [];
    }

    const {
        subjectId = null,
        limit = 5
    } = options;

    // Load the library only when a search is requested.
    const { lessonLibrary } =
        await import("../data/lessons/index.js");

    const results = [];

    for (const [id, lessons] of Object.entries(
        lessonLibrary
    )) {

        if (subjectId && subjectId !== id) {
            continue;
        }

        const subjectName = SUBJECT_NAMES[id] || id;

        const subjectWords = new Set(
            tokenize(`${id} ${subjectName}`)
        );

        for (const lesson of lessons) {

            const title = String(
                lesson.title ||
                lesson.name ||
                "Untitled lesson"
            );

            const chapter = toText(
                lesson.chapter || ""
            );

            const content = toText([
                lesson.description,
                lesson.explanation,
                lesson.content,
                lesson.definition,
                lesson.examples
            ]).slice(0, 16000);

            const titleWords = new Set(
                tokenize(title)
            );

            const chapterWords = new Set(
                tokenize(chapter)
            );

            const contentWords = new Set(
                tokenize(content)
            );

            let score = 0;
            let contentMatches = 0;

            for (const keyword of keywords) {

                if (titleWords.has(keyword)) {
                    score += 12;
                    contentMatches++;
                }

                if (chapterWords.has(keyword)) {
                    score += 5;
                    contentMatches++;
                }

                if (contentWords.has(keyword)) {
                    score += 2;
                    contentMatches++;
                }

                if (subjectWords.has(keyword)) {
                    score += 4;
                }
            }

            if (score > 0 && contentMatches > 0) {

                results.push({
                    subjectId: id,
                    subject: subjectName,
                    title,
                    chapter,
                    score,
                    lesson
                });
            }
        }
    }

    return results
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.max(1, Math.min(limit, 20)));
}