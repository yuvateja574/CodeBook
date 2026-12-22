import { subjects } from "../data/subjects";
import { getLessons } from "../data/lessons";
import { getNotes } from "./notesStorage";
import { getBookmarks } from "./bookmarkStorage";

let lessonIndex = null;

// Normalize searchable text
function normalize(value) {
    return String(value ?? "")
        .toLowerCase()
        .trim();
}

// Build lesson search index
export function buildSearchIndex() {

    if (lessonIndex !== null) {
        return lessonIndex;
    }

    lessonIndex = subjects.flatMap(subject => {

        return getLessons(subject.id).map(lesson => ({

            id: `${subject.id}-${lesson.id}`,
            type: "lesson",

            subjectId: subject.id,
            subjectName: subject.name,

            lessonId: lesson.id,

            title: lesson.title,
            category: lesson.category || "",
            level: lesson.level || "",
            color: subject.color,

            description: lesson.explanation || "",

            searchableContent: [
                lesson.explanation,
                lesson.syntax,
                lesson.code,
                lesson.output,
                lesson.practice,
                lesson.interview,
                ...(lesson.points || []),
                JSON.stringify(lesson.examples || [])
            ].map(normalize).join(" ")

        }));

    });

    return lessonIndex;
}

// Rank search results
function calculateScore(item, query) {

    const title = normalize(item.title);
    const subject = normalize(item.subjectName);
    const category = normalize(item.category);
    const content = normalize(item.searchableContent);

    let score = 0;

    if (title === query) score += 150;

    if (title.startsWith(query)) score += 80;

    if (title.includes(query)) score += 60;

    if (category.includes(query)) score += 35;

    if (subject.includes(query)) score += 25;

    if (content.includes(query)) score += 10;

    const words = query.split(/\s+/);

    words.forEach(word => {

        if (title.includes(word)) score += 20;

        if (category.includes(word)) score += 10;

        if (content.includes(word)) score += 3;

    });

    return score;
}

// Convert personal notes into search results
function getNoteResults() {

    return getNotes().map(note => ({

        id: `note-${note.id}`,
        noteId: note.id,
        type: "note",

        title: note.title,
        subjectName: note.subject,
        category: "Personal Notes",
        description: note.content,
        color: note.color,

        searchableContent: [
            note.content,
            note.code
        ].map(normalize).join(" ")

    }));

}

// Convert bookmarks into search results
function getBookmarkResults() {

    return getBookmarks().map(bookmark => ({

        ...bookmark,

        id: `bookmark-${bookmark.id}`,
        type: "bookmark",

        category: bookmark.chapter,
        description: "Saved programming lesson",

        searchableContent: [
            bookmark.title,
            bookmark.chapter,
            bookmark.subjectName
        ].map(normalize).join(" ")

    }));

}

// Global search
export function globalSearch(
    query,
    options = {}
) {

    const text = normalize(query);

    if (!text) {
        return {
            results: [],
            total: 0,
            warnings: []
        };
    }

    const {
        subject = "All",
        type = "all",
        limit = 100
    } = options;

    const warnings = [];

    let items = [];

    if (type === "all" || type === "lesson") {
        items.push(...buildSearchIndex());
    }

    if (type === "all" || type === "note") {

        try {
            items.push(...getNoteResults());
        } catch {
            warnings.push("Unable to read personal notes.");
        }

    }

    if (type === "all" || type === "bookmark") {

        try {
            items.push(...getBookmarkResults());
        } catch {
            warnings.push("Unable to read bookmarks.");
        }

    }

    const results = items

        .filter(item =>
            subject === "All" ||
            item.subjectName === subject
        )

        .map(item => ({
            ...item,
            score: calculateScore(item, text)
        }))

        .filter(item => item.score > 0)

        .sort((a, b) =>
            b.score - a.score ||
            a.title.localeCompare(b.title)
        );

    return {
        results: results.slice(0, limit),
        total: results.length,
        warnings
    };
}

// Search suggestions
export const SEARCH_SUGGESTIONS = [
    "Python Functions",
    "C++ Classes",
    "Java Inheritance",
    "HTML Forms",
    "CSS Flexbox",
    "JavaScript Promises",
    "React Hooks",
    "SQL Joins",
    "Binary Search",
    "Machine Learning",
    "Git Commands"
];

// Library statistics
export function getSearchStatistics() {

    return {
        subjects: subjects.length,
        lessons: buildSearchIndex().length
    };

}