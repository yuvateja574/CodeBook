export const reviewLanguages = [
    "Python",
    "C",
    "C++",
    "Java",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "React",
    "SQL"
];

export const reviewTypes = [
    "Complete review",
    "Find bugs",
    "Optimize code",
    "Security review",
    "Explain code"
];

const languageIds = {
    Python: "python",
    C: "c",
    "C++": "cpp",
    Java: "java",
    JavaScript: "javascript",
    TypeScript: "typescript",
    HTML: "html",
    CSS: "css",
    React: "jsx",
    SQL: "sql"
};

function escapeText(value) {

    return String(value ?? "")

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/([\\`*_{}\[\]])/g, "\\$1");
}

function codeBlock(value, language = "text") {

    const text = String(value ?? "");

    const runs = text.match(/`+/g) || [];

    const length = Math.max(
        3,
        ...runs.map(run => run.length + 1)
    );

    const fence = "`".repeat(length);

    return `${fence}${language}\n${text}\n${fence}`;
}

// Language-specific review rules

const rules = [

    // Python

    {
        languages: ["Python"],
        category: "bug",
        severity: "Medium",
        pattern: /def\s+\w+\s*\([^)]*=\s*(?:\[\]|\{\})/,
        title: "Mutable default argument",
        advice: "Consider using None as the default and creating the list or dictionary inside the function."
    },

    {
        languages: ["Python"],
        category: "quality",
        severity: "Low",
        pattern: /except\s*:/,
        title: "Broad exception handler",
        advice: "Catch specific exceptions where possible so unexpected errors are not silently hidden."
    },

    {
        languages: ["Python"],
        category: "security",
        severity: "High",
        pattern: /\b(?:eval|exec)\s*\(/,
        title: "Dynamic code execution",
        advice: "Avoid executing untrusted input as code. Use a limited parser or explicit operations instead."
    },

    // C and C++

    {
        languages: ["C", "C++"],
        category: "security",
        severity: "High",
        pattern: /\bgets\s*\(/,
        title: "Unsafe input function",
        advice: "Use a bounded input operation such as fgets and check the buffer size."
    },

    {
        languages: ["C", "C++"],
        category: "security",
        severity: "Medium",
        pattern: /\b(?:strcpy|strcat|sprintf)\s*\(/,
        title: "Potential buffer overflow",
        advice: "Verify destination buffer bounds and prefer appropriately bounded operations."
    },

    {
        languages: ["C++"],
        category: "quality",
        severity: "Low",
        pattern: /using\s+namespace\s+std\s*;/,
        title: "Global namespace import",
        advice: "Consider explicit std:: prefixes, particularly in larger projects and header files."
    },

    // Java

    {
        languages: ["Java"],
        category: "bug",
        severity: "Medium",
        pattern: /(?:==|!=)\s*"[^"]*"|"[^"]*"\s*(?:==|!=)/,
        title: "Possible incorrect String comparison",
        advice: "When comparing String contents, use equals or Objects.equals rather than reference equality."
    },

    {
        languages: ["Java"],
        category: "quality",
        severity: "Low",
        pattern: /catch\s*\(\s*Exception\b/,
        title: "General exception handling",
        advice: "Consider handling more specific exception types."
    },

    // JavaScript, TypeScript and React

    {
        languages: [
            "JavaScript",
            "TypeScript",
            "React"
        ],
        category: "bug",
        severity: "Medium",
        pattern: /(^|[^=!])(?:==|!=)(?!=)/,
        title: "Loose equality comparison",
        advice: "Consider === or !== when implicit type conversion is not intended."
    },

    {
        languages: [
            "JavaScript",
            "TypeScript",
            "React"
        ],
        category: "quality",
        severity: "Low",
        pattern: /\bvar\s+\w+/,
        title: "Legacy variable declaration",
        advice: "Consider const or let for block-scoped variables."
    },

    {
        languages: [
            "JavaScript",
            "TypeScript",
            "React"
        ],
        category: "security",
        severity: "High",
        pattern: /\beval\s*\(/,
        title: "Potentially unsafe eval usage",
        advice: "Avoid passing untrusted content to eval. Prefer explicit functions or safe data parsing."
    },

    {
        languages: [
            "JavaScript",
            "TypeScript",
            "React"
        ],
        category: "security",
        severity: "Medium",
        pattern: /\.innerHTML\s*=/,
        title: "HTML injection risk",
        advice: "Use textContent for plain text, or safely sanitize HTML when markup is necessary."
    },

    // TypeScript

    {
        languages: ["TypeScript"],
        category: "quality",
        severity: "Low",
        pattern: /:\s*any\b|\bas\s+any\b/,
        title: "Explicit any type",
        advice: "Consider a specific type or unknown with appropriate validation."
    },

    // React

    {
        languages: ["React"],
        category: "security",
        severity: "Medium",
        pattern: /dangerouslySetInnerHTML/,
        title: "Raw HTML rendering",
        advice: "Ensure any rendered HTML is trusted or properly sanitized."
    },

    // CSS

    {
        languages: ["CSS"],
        category: "quality",
        severity: "Low",
        pattern: /\bwidth\s*:\s*\d{3,}px\b/,
        title: "Fixed-width layout",
        advice: "Check mobile responsiveness. Consider max-width and relative sizing where appropriate."
    },

    {
        languages: ["CSS"],
        category: "quality",
        severity: "Low",
        pattern: /!important\b/,
        title: "Important declaration",
        advice: "Review whether selector specificity or stylesheet organization can avoid unnecessary !important usage."
    }

];

// Find common patterns

function analyzeCode(language, code, purpose) {

    const lines = code.split(/\r?\n/);

    const issues = [];

    function addIssue(issue) {

        if (issues.length < 100) {

            issues.push(issue);
        }
    }

    for (
        let index = 0;
        index < lines.length;
        index++
    ) {

        const line = lines[index];

        const trimmed = line.trim();

        if (
            !trimmed ||
            trimmed.startsWith("//") ||
            trimmed.startsWith("--") ||
            (
                language === "Python" &&
                trimmed.startsWith("#")
            )
        ) {

            continue;
        }

        for (const rule of rules) {

            if (
                !rule.languages.includes(language)
            ) {

                continue;
            }

            if (rule.pattern.test(line)) {

                addIssue({

                    category: rule.category,

                    severity: rule.severity,

                    title: rule.title,

                    advice: rule.advice,

                    line: index + 1
                });
            }
        }

        // Check addition/subtraction mismatches

        const arithmeticLanguage = [

            "Python",

            "C",

            "C++",

            "Java",

            "JavaScript",

            "TypeScript"

        ].includes(language);

        const additionPurpose =
            /\b(add|addition|sum)\b/i.test(purpose);

        const subtractionPurpose =
            /\b(subtract|subtraction|difference)\b/i.test(purpose);

        const subtractionPattern =
            /\b[a-zA-Z_]\w*\s*-\s*[a-zA-Z_]\w*\b/;

        if (
            arithmeticLanguage &&
            additionPurpose &&
            !subtractionPurpose &&
            subtractionPattern.test(line)
        ) {

            addIssue({

                category: "bug",

                severity: "Medium",

                title: "Possible arithmetic operator mismatch",

                advice:
                    "The expected behavior mentions addition, but this line contains subtraction. Check whether + is intended instead of -.",

                line: index + 1
            });
        }

        // Long-line readability

        if (line.length > 120) {

            addIssue({

                category: "quality",

                severity: "Low",

                title: "Long source line",

                advice:
                    "Consider splitting this line if it improves readability.",

                line: index + 1
            });
        }
    }

    // HTML accessibility checks

    if (language === "HTML") {

        const images = code.matchAll(
            /<img\b[^>]*>/gi
        );

        for (const match of images) {

            if (!/\s+alt\s*=/i.test(match[0])) {

                addIssue({

                    category: "quality",

                    severity: "Medium",

                    title: "Image without alt text",

                    advice:
                        "Add meaningful alt text, or alt=\"\" for a purely decorative image.",

                    line:
                        code.slice(0, match.index)
                            .split(/\r?\n/).length
                });
            }
        }
    }

    // SQL safety checks

    if (language === "SQL") {

        const statements = code.matchAll(
            /\b(?:UPDATE|DELETE\s+FROM)\b[^;]*/gi
        );

        for (const statement of statements) {

            if (!/\bWHERE\b/i.test(statement[0])) {

                addIssue({

                    category: "security",

                    severity: "High",

                    title: "Possibly unrestricted database update or deletion",

                    advice:
                        "Verify the intended scope and WHERE condition before running this statement. Test using non-production data.",

                    line:
                        code.slice(0, statement.index)
                            .split(/\r?\n/).length
                });
            }
        }
    }

    // CSS contrast checks

    if (language === "CSS") {

        for (const block of code.matchAll(/\{([^{}]*)\}/g)) {

            const text = block[1];

            const foreground = text.match(
                /(?:^|;)\s*color\s*:\s*([^;]+)/i
            );

            const background = text.match(
                /(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i
            );

            if (
                foreground &&
                background &&
                foreground[1].trim().toLowerCase() ===
                background[1].trim().toLowerCase()
            ) {

                addIssue({

                    category: "bug",

                    severity: "Medium",

                    title: "Possible unreadable text",

                    advice:
                        "Text and background use the same declared color. Choose contrasting colors and verify the rendered result.",

                    line:
                        code.slice(0, block.index)
                            .split(/\r?\n/).length
                });
            }
        }
    }

    // React state mutation checks

    if (language === "React") {

        const states = code.matchAll(
            /\[\s*([A-Za-z_$][\w$]*)\s*,\s*[A-Za-z_$][\w$]*\s*\]\s*=\s*(?:React\.)?useState\s*\(/g
        );

        for (const state of states) {

            const variable = state[1];

            const escaped = variable.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const mutation = new RegExp(
                `(?:^|[^\\w$])${escaped}(?:\\s*(?:\\+\\+|--)|\\s*\\.(?:push|pop|splice|sort|reverse)\\s*\\()`
            );

            lines.forEach((line, index) => {

                if (mutation.test(line)) {

                    addIssue({

                        category: "bug",

                        severity: "Medium",

                        title: "Possible React state mutation",

                        advice:
                            "Update state using its setter and create a new array or object rather than mutating existing state.",

                        line: index + 1
                    });
                }
            });
        }
    }

    return issues;
}

// Basic structural explanation

function explainCode(code) {

    const lines = code.split(/\r?\n/);

    const points = [];

    lines.forEach((line, index) => {

        const text = line.trim();

        let explanation = "";

        if (
            /^(import|from|#include)\b/.test(text)
        ) {

            explanation =
                "Imports or includes a dependency.";
        }

        else if (/^class\s/.test(text)) {

            explanation =
                "Declares a class.";
        }

        else if (
            /^(?:async\s+)?(?:def|function)\s/.test(text)
        ) {

            explanation =
                "Declares a function.";
        }

        else if (/^(for|while)\b/.test(text)) {

            explanation =
                "Introduces a loop.";
        }

        else if (/^(if|else|elif)\b/.test(text)) {

            explanation =
                "Introduces conditional logic.";
        }

        else if (/^return\b/.test(text)) {

            explanation =
                "Returns a value from a function.";
        }

        else if (
            /\b(?:print|printf|console\.log|System\.out\.println)\s*\(/.test(text)
        ) {

            explanation =
                "Contains an output operation.";
        }

        else if (
            /^(SELECT|INSERT|UPDATE|DELETE)\b/i.test(text)
        ) {

            explanation =
                "Contains a database statement.";
        }

        if (explanation) {

            points.push(
                `- **Line ${index + 1}:** ${explanation}`
            );
        }
    });

    return points.slice(0, 30).join("\n") ||

        "No supported structural patterns were identified. Review the code manually.";
}

// Main review service

export async function reviewCode({

    language,

    code,

    reviewType,

    purpose = "",

    signal,

    onChunk,

    onDone

}) {

    const start = performance.now();

    signal?.throwIfAborted();

    if (!reviewLanguages.includes(language)) {

        throw new Error(
            "Invalid programming language."
        );
    }

    if (!reviewTypes.includes(reviewType)) {

        throw new Error(
            "Invalid review type."
        );
    }

    if (
        typeof code !== "string" ||
        !code.trim()
    ) {

        throw new Error(
            "Please enter your source code."
        );
    }

    if (code.length > 12000) {

        throw new Error(
            "Code must contain at most 12000 characters."
        );
    }

    if (
        typeof purpose !== "string" ||
        purpose.length > 500
    ) {

        throw new Error(
            "Purpose is too long."
        );
    }

    const issues = analyzeCode(
        language,
        code,
        purpose
    );

    const severityOrder = {
        High: 0,
        Medium: 1,
        Low: 2
    };

    issues.sort(

        (a, b) =>

            severityOrder[a.severity] -
            severityOrder[b.severity] ||

            a.line - b.line
    );

    let selectedIssues = issues;

    if (reviewType === "Find bugs") {

        selectedIssues = issues.filter(
            issue => issue.category === "bug"
        );
    }

    if (reviewType === "Optimize code") {

        selectedIssues = issues.filter(
            issue => issue.category === "quality"
        );
    }

    if (reviewType === "Security review") {

        selectedIssues = issues.filter(
            issue => issue.category === "security"
        );
    }

    const sections = [

        "# CodeBook Code Review",

        "## Review Summary",

        `- **Language:** ${language}`,

        `- **Review type:** ${reviewType}`,

        `- **Lines:** ${code.split(/\r?\n/).length}`,

        `- **Characters:** ${code.length}`,

        `- **Expected behavior:** ${escapeText(purpose || "Not specified")}`
    ];

    if (reviewType === "Explain code") {

        sections.push(

            "## Code Structure",

            explainCode(code),

            "## Original Source Code",

            codeBlock(
                code,
                languageIds[language]
            )
        );

    } else {

        sections.push(

            "## Issues Found",

            `Potential findings: ${selectedIssues.length}`
        );

        if (!selectedIssues.length) {

            sections.push(
                "No matching issues were detected by the available rules. This does not prove the code is correct or secure."
            );
        }

        selectedIssues
            .slice(0, 30)
            .forEach((issue, index) => {

                sections.push(

                    `### ${index + 1}. ${issue.title}`,

                    `**Severity:** ${issue.severity}`,

                    `**Line:** ${issue.line}`,

                    "**Status:** Requires verification",

                    issue.advice
                );
            });

        if (selectedIssues.length > 30) {

            sections.push(
                "Only the first 30 findings are displayed."
            );
        }

        sections.push(

            "## Recommended Improvements",

            "- Verify each reported issue against the intended behavior.",

            "- Test normal inputs and boundary cases.",

            "- Use descriptive variable names.",

            "- Handle unexpected inputs appropriately.",

            "- Use the language's compiler, linter and tests for deeper verification.",

            "## Expected Output",

            "Not calculated. The source code was not executed."
        );
    }

    sections.push(

        "---",

        "*This is a local, pattern-based code review. It may miss bugs or identify patterns in comments and strings. It does not compile, execute, automatically correct, or fully validate source code.*"
    );

    const response =
        sections.join("\n\n");

    signal?.throwIfAborted();

    onChunk?.(response);

    onDone?.(

        Number(
            (
                (performance.now() - start) /
                1000
            ).toFixed(2)
        )
    );

    return response;
}