
import {
    buildSearchIndex,
    globalSearch
} from "./searchEngine";





let cachedLessons = null;

// Normalize searchable text

function normalize(value) {

    return String(value ?? "")
        .toLowerCase()
        .trim();
}

// Split search query into words

function tokenize(value) {

    return normalize(value)
        .split(/[^a-z0-9+#]+/)
        .filter(Boolean);
}

// Calculate edit distance

function editDistance(a, b) {

    let previous = Array.from(
        { length: b.length + 1 },
        (_, i) => i
    );

    for (let i = 1; i <= a.length; i++) {

        const current = [i];

        for (let j = 1; j <= b.length; j++) {

            current[j] = Math.min(

                current[j - 1] + 1,

                previous[j] + 1,

                previous[j - 1] +
                    (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }

        previous = current;
    }

    return previous[b.length];
}

// Fuzzy matching

function fuzzyMatch(word, target) {

    if (word.length < 4 || word.length > 30) {

        return false;
    }

    if (Math.abs(word.length - target.length) > 2) {

        return false;
    }

    const allowed = word.length >= 7 ? 2 : 1;

    return editDistance(word, target) <= allowed;
}

// Prepare searchable items

function prepareItem(item) {

    return {

        ...item,

        normalizedTitle: normalize(item.title),

        normalizedSubject: normalize(
            item.subjectName
        ),

        normalizedCategory: normalize(
            item.category
        ),

        normalizedContent: normalize(
            item.searchableContent
        ),

        titleWords: tokenize(
            `${item.title} ${item.category}`
        )
    };
}

// Cached programming lesson index

function getLessonIndex() {

    if (!cachedLessons) {

        cachedLessons =
            buildSearchIndex().map(prepareItem);
    }

    return cachedLessons;
}

// Retrieve coding challenges

function getChallengeItems(getChallenges) {

    if (typeof getChallenges !== "function") {
        throw new Error("Account challenge reader is required.");
    }

    return getChallenges().map(item => ({

        id: `challenge-${item.id}`,

        type: "challenge",

        title: item.title,

        subjectName: item.language,

        category: item.topic,

        level: item.difficulty,

        color: "#f59e0b",

        description: item.description,

        searchableContent: [

            item.description,

            item.constraints,

            item.starterCode,

            item.userCode

        ].join(" "),

        resource: item

    }));
}

// Retrieve learning roadmaps

function getRoadmapItems(getRoadmaps) {

    if (typeof getRoadmaps !== "function") {
        throw new Error("Account roadmap reader is required.");
    }

    return getRoadmaps().flatMap(roadmap =>

        roadmap.phases.flatMap(phase =>

            phase.topics.map(topic => ({

                id: `roadmap-${roadmap.id}-${topic.id}`,

                type: "roadmap",

                title: topic.title || topic.name || "",

                subjectName: roadmap.subject,

                category: phase.title,

                level: roadmap.level,

                color: "#22c55e",

                description:
                    `${roadmap.title} - ${phase.title}`,

                searchableContent: [

                    roadmap.description,

                    phase.description,

                    phase.milestone

                ].join(" "),

                resource: {

                    roadmapId: roadmap.id,

                    roadmapTitle: roadmap.title,

                    phaseTitle: phase.title,

                    completed: topic.completed
                }

            }))
        )
    );
}

// Calculate intelligent search score

function calculateScore(item, query, words) {

    let score = 0;

    const title = item.normalizedTitle;

    const subject = item.normalizedSubject;

    const category = item.normalizedCategory;

    const content = item.normalizedContent;

    if (title === query) score += 300;

    if (title.startsWith(query)) score += 150;

    if (title.includes(query)) score += 100;

    if (category.includes(query)) score += 45;

    if (subject === query) score += 60;

    if (content.includes(query)) score += 20;

    let matchedWords = 0;

    for (const word of words) {

        if (title.includes(word)) {

            score += 45;

            matchedWords++;

        } else if (category.includes(word)) {

            score += 25;

            matchedWords++;

        } else if (subject.includes(word)) {

            score += 20;

            matchedWords++;

        } else if (content.includes(word)) {

            score += 5;

            matchedWords++;

        } else if (

            item.titleWords.some(target =>
                fuzzyMatch(word, target)
            )

        ) {

            score += 18;

            matchedWords++;
        }
    }

    if (words.length && matchedWords === 0) {

        return 0;
    }

    if (
        words.length > 1 &&
        matchedWords === words.length
    ) {

        score += 40;
    }

    return score;
}

// Account-based intelligent search

export function intelligentSearch(
    query,
    options = {}
) {

    const started = performance.now();

    const text = normalize(query).slice(0, 200);

    const words = tokenize(text).slice(0, 15);

    const {

        subject = "All",

        type = "all",

        limit = 50,

        getNotes,

        getBookmarks,
        getChallenges,
        getRoadmaps

    } = options;

    if (!text) {

        return {

            results: [],

            total: 0,

            warnings: [],

            duration: 0
        };
    }

    const warnings = [];

    let items = [];

    // Safely load search resources

    function addItems(loader, warning) {

        try {

            items.push(...loader());

        } catch {

            warnings.push(warning);
        }
    }

    // Search programming lessons

    if (type === "all" || type === "lesson") {

        addItems(

            getLessonIndex,

            "Unable to index lessons."
        );
    }

    // Search code examples

    if (type === "code") {

        addItems(

            () => getLessonIndex().filter(item =>

                item.normalizedContent.includes(text) ||

                words.some(word =>

                    item.normalizedContent.includes(word)
                )
            ),

            "Unable to search code examples."
        );
    }

    // Search current account notes and bookmarks

    for (const resourceType of ["note", "bookmark"]) {

        if (type === "all" || type === resourceType) {

            addItems(() => {

                const data = globalSearch(text, {

                    type: resourceType,

                    limit: Number.MAX_SAFE_INTEGER,

                    getNotes,

                    getBookmarks
                });

                warnings.push(...data.warnings);

                return data.results.map(prepareItem);

            }, `Unable to search ${resourceType}s.`);
        }
    }

    // Search coding challenges
    // Account storage integration connected

    if (type === "all" || type === "challenge") {

        addItems(

            () => getChallengeItems(getChallenges).map(prepareItem),

            "Unable to search coding challenges."
        );
    }

    // Search learning roadmaps
    // Account storage integration connected

    if (type === "all" || type === "roadmap") {

        addItems(

            () => getRoadmapItems(getRoadmaps).map(prepareItem),

            "Unable to search learning roadmaps."
        );
    }

    // Filter and rank results

    const results = items

        .filter(item =>

            subject === "All" ||

            normalize(item.subjectName) ===
                normalize(subject)
        )

        .map(item => ({

            ...item,

            score: calculateScore(
                item,
                text,
                words
            )
        }))

        .filter(item => item.score > 0)

        .sort((a, b) =>

            b.score - a.score ||

            String(a.title).localeCompare(
                String(b.title)
            )
        );

    return {

        results: results.slice(0, limit),

        total: results.length,

        warnings: [...new Set(warnings)],

        duration: Math.round(
            performance.now() - started
        )
    };
}

// Smart search suggestions

export function getSmartSuggestions(query) {

    const text = normalize(query);

    if (text.length < 2) return [];

    const words = tokenize(text);

    const matches = getLessonIndex()

        .map(item => ({

            title: item.title,

            score: calculateScore(

                item,

                text,

                words
            )
        }))

        .filter(item => item.score >= 18)

        .sort((a, b) => b.score - a.score)

        .map(item => item.title);

    return [...new Set(matches)].slice(0, 6);
}

