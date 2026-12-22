import {
    aimlLessons,
    aimlChapters,
    aimlStatistics
} from "./all-chapters.js";

import {
    compatibleAIMLLessons,
    compatibilityExamples,
    compatibilityStatistics
} from "./compatibility.js";

export const expandedAIMLLessons = [
    ...compatibleAIMLLessons
];

export {
    aimlLessons,
    aimlChapters,
    aimlStatistics,
    compatibilityExamples,
    compatibilityStatistics
};