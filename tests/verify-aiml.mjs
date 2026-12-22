
import { spawnSync } from "node:child_process";

import { existsSync } from "node:fs";

import path from "node:path";

import {
    aimlLessons
} from "../src/data/lessons/aiml/all-chapters.js";

const python = path.resolve(
    ".venv-aiml",
    "Scripts",
    "python.exe"
);

if (!existsSync(python)) {
    console.error("AI ML Python environment not found.");
    process.exit(1);
}

let passed = 0;
let failed = 0;
let total = 0;

for (const lesson of aimlLessons) {

    for (const example of lesson.examples) {

        total++;

        const result = spawnSync(
            python,
            ["-c", example.code],
            {
                encoding: "utf8",
                timeout: 60000,
                windowsHide: true,
                env: {
                    ...process.env,
                    OMP_NUM_THREADS: "1",
                    MKL_NUM_THREADS: "1",
                    MPLBACKEND: "Agg"
                }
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

        if (total % 10 === 0) {
            console.log(
                `Progress: ${total}/540 | Passed: ${passed} | Failed: ${failed}`
            );
        }
    }
}

console.log("\n==============================");

console.log("AI ML PROGRAM TEST RESULTS");

console.log("==============================");

console.log("Passed:", passed);

console.log("Failed:", failed);

console.log("Total:", total);

console.log(
    "Success Rate:",
    `${(passed/total*100).toFixed(2)}%`
);

process.exitCode = failed ? 1 : 0;
