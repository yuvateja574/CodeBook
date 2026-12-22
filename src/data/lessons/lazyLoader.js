const lessonCache = new Map();

const pendingLoads = new Map();

const subjectLoaders = {

    python: async () => {
        const [basic, expanded] = await Promise.all([
            import("./python.js"),
            import("./python/index.js")
        ]);

        return [
            ...basic.pythonLessons,
            ...expanded.expandedPythonLessons
        ];
    },

    c: async () =>
        (await import("./c/index.js")).expandedCLessons,

    cpp: async () =>
        (await import("./cpp/index.js")).expandedCppLessons,

    java: async () =>
        (await import("./java.js")).javaLessons,

    html: async () =>
        (await import("./html/index.js")).expandedHtmlLessons,

    css: async () =>
        (await import("./css.js")).cssLessons,

    javascript: async () =>
        (await import("./javascript/index.js")).expandedJavaScriptLessons,

    react: async () =>
        (await import("./react/index.js")).expandedReactLessons,

    sql: async () =>
        (await import("./sql/index.js")).expandedSQLLessons,

    dsa: async () =>
        (await import("./dsa/index.js")).expandedDSALessons,

    aiml: async () =>
        (await import("./aiml/index.js")).expandedAIMLLessons,

    git: async () =>
        (await import("./git/index.js")).expandedGitLessons
};

export async function loadLessons(subjectId) {

    if (lessonCache.has(subjectId)) {
        return lessonCache.get(subjectId);
    }

    if (pendingLoads.has(subjectId)) {
        return pendingLoads.get(subjectId);
    }

    if (!Object.hasOwn(subjectLoaders, subjectId)) {
        throw new Error(`Unknown subject: ${subjectId}`);
    }

    const startTime = performance.now();

    const request = subjectLoaders[subjectId]()
        .then(lessons => {

            if (!Array.isArray(lessons)) {
                throw new Error(
                    `Invalid lessons for ${subjectId}`
                );
            }

            lessonCache.set(subjectId, lessons);

            console.log(
                `[CodeBook] ${subjectId}:`,
                lessons.length,
                "lessons loaded in",
                Math.round(performance.now() - startTime),
                "ms"
            );

            return lessons;
        })
        .finally(() => {
            pendingLoads.delete(subjectId);
        });

    pendingLoads.set(subjectId, request);

    return request;
}

export function getCachedLessons(subjectId) {
    return lessonCache.get(subjectId) || [];
}

export function isSubjectLoaded(subjectId) {
    return lessonCache.has(subjectId);
}

export function getLoadedSubjects() {
    return [...lessonCache.keys()];
}

export async function loadAllLessons() {

    const entries = await Promise.all(
        Object.keys(subjectLoaders).map(async subjectId => [
            subjectId,
            await loadLessons(subjectId)
        ])
    );

    return Object.fromEntries(entries);
}