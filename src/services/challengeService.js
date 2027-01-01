export const challengeLanguages = [
    "Python",
    "C",
    "C++",
    "Java",
    "JavaScript",
    "SQL"
];

export const challengeDifficulties = [
    "Easy",
    "Medium",
    "Hard"
];

export const challengeTopics = [
    "Arrays and Lists",
    "Database Queries"
];

export function getLocalDate(date = new Date()) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// LOCAL CHALLENGE BANK

const arrayTasks = [

    {
        id: "count-even",

        difficulty: "Easy",

        title: "Count Even Numbers",

        description:
            "Return the number of even integers in the given array.",

        constraints:
            "The array contains 0 to 1000 integers. Each value is between -1000 and 1000.",

        hint:
            "Use the remainder operator to check whether a number is divisible by 2.",

        testCases: [
            { input: "[2, 7, 4, 9]", output: "2" },
            { input: "[]", output: "0" },
            { input: "[-2, -3, 0]", output: "2" }
        ],

        pythonBody: `
count = 0
for value in values:
    if value % 2 == 0:
        count += 1
return count`,

        commonBody: `
int count = 0;
for (int i = 0; i < n; i++) {
    if (values[i] % 2 == 0) {
        count++;
    }
}
return count;`
    },

    {
        id: "increasing-run",

        difficulty: "Medium",

        title: "Longest Increasing Run",

        description:
            "Return the length of the longest contiguous strictly increasing section of an array. Return 0 when the array is empty.",

        constraints:
            "The array contains 0 to 1000 integers. Equal values do not extend an increasing run.",

        hint:
            "Track both the current increasing run and the longest run found so far.",

        testCases: [
            { input: "[1, 2, 3, 1, 2]", output: "3" },
            { input: "[5, 4, 3]", output: "1" },
            { input: "[]", output: "0" }
        ],

        pythonBody: `
if not values:
    return 0
current = 1
best = 1
for i in range(1, len(values)):
    if values[i] > values[i - 1]:
        current += 1
    else:
        current = 1
    best = max(best, current)
return best`,

        commonBody: `
if (n == 0) return 0;
int current = 1;
int best = 1;
for (int i = 1; i < n; i++) {
    if (values[i] > values[i - 1]) {
        current++;
    } else {
        current = 1;
    }
    if (current > best) best = current;
}
return best;`
    },

    {
        id: "non-adjacent-sum",

        difficulty: "Hard",

        title: "Maximum Non-Adjacent Sum",

        description:
            "Find the maximum sum obtainable by choosing numbers from the array without choosing adjacent elements. Choosing no elements is allowed.",

        constraints:
            "The array contains 0 to 1000 integers, each between -1000 and 1000.",

        hint:
            "For each number, compare including that number with skipping it. Keep track of the previous two results.",

        testCases: [
            { input: "[2, 7, 9, 3, 1]", output: "12" },
            { input: "[-5, -2]", output: "0" },
            { input: "[]", output: "0" }
        ],

        pythonBody: `
previous = 0
current = 0
for value in values:
    previous, current = current, max(current, previous + value)
return current`,

        commonBody: `
int previous = 0;
int current = 0;
for (int i = 0; i < n; i++) {
    int take = previous + values[i];
    int next = current > take ? current : take;
    previous = current;
    current = next;
}
return current;`
    }
];

const sqlTasks = [

    {
        id: "sql-filter",

        difficulty: "Easy",

        title: "Find Passing Students",

        description:
            "Given scores(id, score), return the IDs of students whose score is at least 60, sorted by ID.",

        constraints:
            "Return only the id column.",

        hint:
            "Use WHERE to filter rows and ORDER BY to sort the result.",

        starterCode:
            "-- Write your SELECT query here",

        referenceCode:
            "SELECT id FROM scores WHERE score >= 60 ORDER BY id;",

        testCases: [
            {
                input: "scores: (1,55), (2,60), (3,90)",
                output: "2\n3"
            },
            {
                input: "scores: (1,40)",
                output: "No rows"
            }
        ]
    },

    {
        id: "sql-group",

        difficulty: "Medium",

        title: "Count Course Enrollments",

        description:
            "Given enrollments(student_id, course), return each course and its number of enrollment rows, ordered by course name.",

        constraints:
            "Name the count column student_count.",

        hint:
            "Use GROUP BY with COUNT(*).",

        starterCode:
            "-- Write your aggregation query here",

        referenceCode:
            "SELECT course, COUNT(*) AS student_count\nFROM enrollments\nGROUP BY course\nORDER BY course;",

        testCases: [
            {
                input: "enrollments: (1,Python), (2,Python), (3,SQL)",
                output: "Python,2\nSQL,1"
            },
            {
                input: "enrollments: (1,Java)",
                output: "Java,1"
            }
        ]
    },

    {
        id: "sql-missing-orders",

        difficulty: "Hard",

        title: "Customers Without Orders",

        description:
            "Given customers(id) and orders(id, customer_id), return the IDs of customers who have no matching orders.",

        constraints:
            "Sort the returned customer IDs in ascending order.",

        hint:
            "Use NOT EXISTS with a correlated subquery.",

        starterCode:
            "-- Write your subquery here",

        referenceCode:
            "SELECT c.id\nFROM customers c\nWHERE NOT EXISTS (\n    SELECT 1 FROM orders o WHERE o.customer_id = c.id\n)\nORDER BY c.id;",

        testCases: [
            {
                input: "customers: 1,2,3; orders: (10,1), (11,3)",
                output: "2"
            },
            {
                input: "customers: 1,2; orders: none",
                output: "1\n2"
            }
        ]
    }
];

// LANGUAGE-SPECIFIC CODE

function indent(text, spaces = 4) {
    return text.trim()
        .split("\n")
        .map(line => " ".repeat(spaces) + line)
        .join("\n");
}

function buildReferenceCode(language, task) {

    if (language === "SQL") {
        return task.referenceCode;
    }

    const body = task.commonBody;

    switch (language) {

        case "Python":
            return `def solve(values):\n${
                indent(task.pythonBody)
            }`;

        case "C":
            return `int solve(const int values[], int n) {\n${
                indent(body)
            }\n}`;

        case "C++":
            return `#include <vector>\n\nint solve(const std::vector<int>& values) {\n    int n = (int) values.size();\n${
                indent(body)
            }\n}`;

        case "Java":
            return `class Solution {\n    static int solve(int[] values) {\n        int n = values.length;\n${
                indent(body, 8)
            }\n    }\n}`;

        case "JavaScript":
            return `function solve(values) {\n    const n = values.length;\n${
                indent(body.replace(/\bint\b/g, "let"))
            }\n}`;

        default:
            throw new Error("Unsupported language.");
    }
}

function getStarterCode(language, task) {

    switch (language) {

        case "Python":
            return "def solve(values):\n    # Write your solution\n    pass";

        case "C":
            return "int solve(const int values[], int n) {\n    // Write your solution\n    return 0;\n}";

        case "C++":
            return "#include <vector>\n\nint solve(const std::vector<int>& values) {\n    // Write your solution\n    return 0;\n}";

        case "Java":
            return "class Solution {\n    static int solve(int[] values) {\n        // Write your solution\n        return 0;\n    }\n}";

        case "JavaScript":
            return "function solve(values) {\n    // Write your solution\n    return 0;\n}";

        case "SQL":
            return task.starterCode;
    }
}

function findTask(challenge) {

    const bank = challenge.language === "SQL"
        ? sqlTasks
        : arrayTasks;

    return bank.find(
        item => item.id === challenge.localTaskId
    );
}

// CREATE CHALLENGE

export async function generateChallenge({
    language,
    difficulty,
    topic,
    signal
}) {

    signal?.throwIfAborted();

    if (
        !challengeLanguages.includes(language) ||
        !challengeDifficulties.includes(difficulty)
    ) {
        throw new Error(
            "Invalid challenge configuration."
        );
    }

    if (
        language === "SQL" &&
        topic !== "Database Queries"
    ) {
        throw new Error(
            "Select Database Queries for SQL."
        );
    }

    if (
        language !== "SQL" &&
        topic !== "Arrays and Lists"
    ) {
        throw new Error(
            "Select Arrays and Lists for this language."
        );
    }

    const bank = language === "SQL"
        ? sqlTasks
        : arrayTasks;

    const task = bank.find(
        item => item.difficulty === difficulty
    );

    if (!task) {
        throw new Error(
            "No matching challenge available."
        );
    }

    const starterCode = getStarterCode(
        language,
        task
    );

    return {
        id: crypto.randomUUID(),

        localTaskId: task.id,

        source: "local-challenge-bank",

        title: task.title,

        description: task.description,

        constraints: task.constraints,

        starterCode,

        testCases: task.testCases.map(
            item => ({ ...item })
        ),

        language,
        difficulty,
        topic,

        date: getLocalDate(),

        createdAt: new Date().toISOString(),

        userCode: starterCode,

        feedback: "",
        hint: "",
        solution: "",

        attempts: 0,

        completed: false,
        completedAt: null,
        completionDate: null
    };
}

// LOCAL REVIEW

export async function reviewChallengeSolution({
    challenge,
    code,
    signal,
    onChunk
}) {

    signal?.throwIfAborted();

    if (!code?.trim()) {
        throw new Error(
            "Please enter your solution."
        );
    }

    if (code.length > 8000) {
        throw new Error("Solution is too large.");
    }

    const task = findTask(challenge);

    const normalize = value =>
        String(value || "")
            .replace(/\r\n/g, "\n")
            .trim();

    let summary;

    if (
        normalize(code) ===
        normalize(challenge.starterCode)
    ) {

        summary =
            "Your code still matches the starter template. Complete the missing logic before reviewing.";

    } else if (
        task &&
        normalize(code) === normalize(
            buildReferenceCode(challenge.language, task)
        )
    ) {

        summary =
            "Your submitted code matches the prepared reference solution.";

    } else {

        summary =
            "Your code differs from the prepared reference. It may still be correct, but automatic correctness validation is unavailable.";
    }

    const feedback = `## Review Summary

${summary}

## Manual Testing Checklist

- Compare your result with every sample case.
- Check edge cases and empty inputs.
- Verify that your code meets the stated constraints.

## Recommended Improvements

${task?.hint || "Review the problem requirements and trace your algorithm manually."}

No code was executed or compiled. Test cases have not been automatically validated.
`;

    onChunk?.(feedback);

    return feedback;
}

// LOCAL HINT

export async function generateChallengeHint({
    challenge,
    signal,
    onChunk
}) {

    signal?.throwIfAborted();

    const task = findTask(challenge);

    const hint = task?.hint ||
        "Break the problem into smaller steps and trace the sample inputs.";

    onChunk?.(hint);

    return hint;
}

// PREPARED REFERENCE SOLUTION

export async function generateChallengeSolution({
    challenge,
    signal,
    onChunk
}) {

    signal?.throwIfAborted();

    const task = findTask(challenge);

    if (!task) {

        const message =
            "A prepared reference solution is not available for this older challenge.";

        onChunk?.(message);

        return message;
    }

    const code = buildReferenceCode(
        challenge.language,
        task
    );

    const languageTag = {
        Python: "python",
        C: "c",
        "C++": "cpp",
        Java: "java",
        JavaScript: "javascript",
        SQL: "sql"
    }[challenge.language];

    const fence = "```";

    const solution = [
        "## Approach",
        task.hint,
        "",
        "## Reference Solution",
        "",
        fence + languageTag,
        code,
        fence,
        "",
        "This is a prepared educational solution. It has not been executed by CodeBook."
    ].join("\n");

    onChunk?.(solution);

    return solution;
}