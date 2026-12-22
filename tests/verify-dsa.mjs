import { spawnSync } from "node:child_process";

import {
    dsaLessons
} from "../src/data/lessons/dsa/all-chapters.js";

let passed = 0;
let failed = 0;

for (const lesson of dsaLessons) {

    for (const example of lesson.examples) {

        const result = spawnSync(
            "py",
            ["-3.13", "-c", example.code],
            {
                encoding: "utf8",
                timeout: 5000
            }
        );

        const actual = (result.stdout || "")
            .replace(/\r\n/g, "\n")
            .trim();

        const expected = String(example.output)
            .replace(/\r\n/g, "\n")
            .trim();

        if (
            !result.error &&
            result.status === 0 &&
            actual === expected
        ) {
            passed++;
        } else {
            failed++;

            console.log("\nFAILED:", lesson.title);
            console.log("Example:", example.title);
            console.log("Expected:", expected);
            console.log("Actual:", actual);
            console.log(
                "Error:",
                result.error?.message ||
                result.stderr ||
                "Output mismatch"
            );
        }
    }
}

console.log("\n==========================");
console.log("DSA PROGRAM TEST RESULTS");
console.log("==========================");
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Total:", passed + failed);

process.exitCode = failed ? 1 : 0;