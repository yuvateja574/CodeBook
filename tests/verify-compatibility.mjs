
import { spawnSync } from "node:child_process";
import path from "node:path";

import {
    compatibilityExamples
} from "../src/data/lessons/aiml/compatibility.js";

const python = path.resolve(
    ".venv-aiml",
    "Scripts",
    "python.exe"
);

let passed = 0;
let failed = 0;

const total = compatibilityExamples.length;

for (const [index, example] of compatibilityExamples.entries()) {

    const result = spawnSync(
        python,
        ["-c", example.code],
        {
            encoding: "utf8",
            timeout: 60000,
            windowsHide: true
        }
    );

    const actual = (result.stdout || "")
        .replace(/\r\n/g, "\n")
        .trim();

    const expected = String(example.output).trim();

    if (
        !result.error &&
        result.status === 0 &&
        actual === expected
    ) {
        passed++;

        console.log(
            `[PASS] ${index+1}/${total} ${example.title}`
        );

    } else {
        failed++;

        console.log(
            `[FAIL] ${index+1}/${total} ${example.title}`
        );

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

console.log("\n==============================");
console.log("COMPATIBILITY TEST RESULTS");
console.log("==============================");
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Total:", total);
console.log(
    "Success Rate:",
    `${(passed/total*100).toFixed(2)}%`
);

process.exitCode = failed ? 1 : 0;
