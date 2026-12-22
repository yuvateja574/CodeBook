import { writeFileSync } from "node:fs";

import {
    lessonLibrary
} from "../src/data/lessons/index.js";

const metadata = {};

let totalLessons = 0;

for (const [subjectId, lessons] of Object.entries(
    lessonLibrary
)) {

    metadata[subjectId] = lessons.map(lesson => ({
        id: lesson.id
    }));

    totalLessons += lessons.length;

    console.log(
        subjectId.toUpperCase(),
        ":",
        lessons.length,
        "lessons"
    );
}

const output = `
/*
 * Automatically generated lesson metadata.
 * Do not edit manually.
 */

export const lessonMetadata = ${JSON.stringify(
    metadata,
    null,
    4
)};

export function getLessonMetadata(subjectId) {
    return lessonMetadata[subjectId] || [];
}
`;

const outputPath = new URL(
    "../src/data/lessons/metadata.js",
    import.meta.url
);

writeFileSync(outputPath, output, "utf8");

console.log("\nMetadata generated successfully.");
console.log("Total subjects:", Object.keys(metadata).length);
console.log("Total lessons:", totalLessons);