import { useEditorPreferences } from "../hooks/useEditorPreferences.js";

import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    Code,
    Sparkles,
    Bug,
    Copy,
    Check,
    Trash2,
    History,
    Square,
    RefreshCw,
    FileCode,
    Plus
} from "lucide-react";

import ChatMessage from "../components/ai/ChatMessage";

import {
    reviewCode,
    reviewLanguages,
    reviewTypes
} from "../services/aiReviewService";

import { useReviewStorage } from "../hooks/useReviewStorage.js";

import "../styles/ai-reviewer.css";

const examples = {

    Python: `def add(a, b):
    return a - b

print(add(10, 5))`,

    C: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 5;

    printf("%d", a - b);

    return 0;
}`,

    "C++": `#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 5;

    cout << a - b;

    return 0;
}`,

    Java: `class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 5;

        System.out.println(a - b);
    }
}`,

    JavaScript: `function add(a, b) {
    return a - b;
}

console.log(add(10, 5));`,

    TypeScript: `function add(a: number, b: number): number {
    return a - b;
}

console.log(add(10, 5));`,

    HTML: `<html>
<body>
    <h1>Welcome</h1>
    <img src="photo.jpg">
</body>
</html>`,

    CSS: `.container {
    width: 500px;
    color: white;
    background: white;
}`,

    React: `export default function Counter() {
    let count = 0;

    return (
        <button onClick={() => count++}>
            {count}
        </button>
    );
}`,

    SQL: `SELECT *
FROM students
WHERE marks = NULL;`
};

export default function AICodeReviewer() {
    const { editorStyle, wordWrap } = useEditorPreferences();

    const {
        getReviews,
        saveReview,
        deleteReview,
        clearReviews
    } = useReviewStorage();

    const [language, setLanguage] =
        useState("Python");

    const [code, setCode] =
        useState(examples.Python);

    const [purpose, setPurpose] =
        useState("Add two numbers and print the sum.");

    const [reviewType, setReviewType] =
        useState("Complete review");

    const [response, setResponse] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [copied, setCopied] =
        useState(false);

    const [responseTime, setResponseTime] =
        useState(null);

    const [reviews, setReviews] =
        useState(getReviews);

    const controller = useRef(null);

    const mounted = useRef(false);

    const lineNumbers = useRef(null);

    const copyTimer = useRef(null);

    useEffect(() => {

        mounted.current = true;

        return () => {

            mounted.current = false;

            controller.current?.abort();

            clearTimeout(copyTimer.current);
        };

    }, []);

    function loadExample() {

        if (loading) return;

        if (
            code.trim() &&
            !window.confirm(
                "Replace the current code with an example?"
            )
        ) return;

        setCode(examples[language] || "");
        setPurpose("");
        setResponse("");
        setError("");
        setResponseTime(null);
    }

    function newReview() {

        if (loading) return;

        setCode("");
        setPurpose("");
        setResponse("");
        setError("");
        setResponseTime(null);
    }

function createSampleReview() {

    if (loading || controller.current) return;

    const sampleCode = examples.Python;

    const sampleResponse = [
        "## Offline Sample Review",
        "",
        "This is a predefined demonstration, not an AI-generated review.",
        "",
        "### 1. Identified Issue",
        "",
        "The add() function uses subtraction instead of addition.",
        "",
        "### 2. Original Code",
        "",
        "```python",
        sampleCode,
        "```",
        "",
        "### 3. Corrected Code",
        "",
        "```python",
        "def add(a, b):",
        "    return a + b",
        "",
        "print(add(10, 5))",
        "```",
        "",
        "### 4. Expected Output",
        "",
        "```text",
        "15",
        "```",
        "",
        "### 5. Explanation",
        "",
        "The + operator adds the two numbers.",
        "The - operator subtracts the second number.",
        "",
        "Test the corrected code independently."
    ].join("\n");

    try {

        const updated = saveReview({

            language: "Python",

            code: sampleCode,

            purpose: "Add two numbers and print the sum.",

            reviewType: "Offline Sample Review",

            response: sampleResponse,

            responseTime: null,

            source: "offline-sample"
        });

        setReviews(updated);

        setLanguage("Python");

        setCode(sampleCode);

        setPurpose(
            "Add two numbers and print the sum."
        );

        setReviewType("Complete review");

        setResponse(sampleResponse);

        setResponseTime(null);

        setError("");

    } catch (err) {

        setError(
            err.message ||
            "Unable to save sample review."
        );
    }
}


    async function analyzeCode() {

        if (
            controller.current ||
            !code.trim()
        ) return;

        const request = new AbortController();

        controller.current = request;

        const configuration = {
            language,
            code,
            purpose,
            reviewType
        };

        setLoading(true);
        setError("");
        setResponse("");
        setResponseTime(null);

        const timeout = setTimeout(
            () => request.abort(),
            120000
        );

        let elapsed = null;

        try {

            const result = await reviewCode({

                ...configuration,

                signal: request.signal,

                onChunk: text => {

                    if (mounted.current) {
                        setResponse(text);
                    }
                },

                onDone: time => {

                    elapsed = time;

                    if (mounted.current) {
                        setResponseTime(time);
                    }
                }
            });

            request.signal.throwIfAborted();

            if (!mounted.current) return;

            setResponse(result);

            try {

                setReviews(
                    saveReview({

                        ...configuration,

                        response: result,

                        responseTime: elapsed
                    })
                );

            } catch {

                setError(
                    "Review completed, but history could not be saved."
                );
            }

        } catch (err) {

            if (!mounted.current) return;

            setResponse("");

            setError(
                request.signal.aborted
                    ? "Review stopped or timed out."
                    : err.message || "Unable to review code."
            );

        } finally {

            clearTimeout(timeout);

            if (controller.current === request) {

                controller.current = null;

                if (mounted.current) {
                    setLoading(false);
                }
            }
        }
    }

    async function copyReview() {

        try {

            await navigator.clipboard.writeText(
                response
            );

            if (!mounted.current) return;

            setCopied(true);

            clearTimeout(copyTimer.current);

            copyTimer.current = setTimeout(
                () => setCopied(false),
                1800
            );

        } catch {

            if (mounted.current) {
                setError("Unable to copy review.");
            }
        }
    }

    function openReview(item) {

        if (loading) return;

        setLanguage(item.language);

        setCode(item.code);

        setPurpose(item.purpose || "");

        setReviewType(item.reviewType);

        setResponse(item.response);

        setResponseTime(
            item.responseTime ?? null
        );

        setError("");
    }

    function removeReview(id) {

        if (loading) return;

        if (!window.confirm(
            "Delete this saved review?"
        )) return;

        try {

            setReviews(deleteReview(id));

        } catch {

            setError("Unable to delete review.");
        }
    }

    function removeAllReviews() {

        if (loading) return;

        if (!window.confirm(
            "Delete all saved code reviews?"
        )) return;

        try {

            setReviews(clearReviews());

        } catch {

            setError("Unable to clear history.");
        }
    }

    const lines = code.split("\n").length;

    return (

        <div className="reviewer-page">

            <header className="reviewer-header">

                <div className="reviewer-logo">
                    <Code size={30} />
                </div>

                <div>

                    <h1>Code Reviewer</h1>

                    <p>
                        Analyze, debug and improve your code
                    </p>

                </div>

            </header>

            <div className="reviewer-workspace">

                <section className="reviewer-editor-panel">

                    <div className="reviewer-panel-title">

                        <FileCode size={20} />

                        <h2>Source Code</h2>

                    </div>

                    <div className="reviewer-config">

                        <div>

                            <label htmlFor="review-language">
                                Language
                            </label>

                            <select
                                id="review-language"
                                value={language}
                                disabled={loading}
                                onChange={event =>
                                    setLanguage(event.target.value)
                                }
                            >

                                {reviewLanguages.map(item => (

                                    <option key={item}>
                                        {item}
                                    </option>
                                ))}

                            </select>

                        </div>

                        <div>

                            <label htmlFor="review-type">
                                Review Type
                            </label>

                            <select
                                id="review-type"
                                value={reviewType}
                                disabled={loading}
                                onChange={event =>
                                    setReviewType(event.target.value)
                                }
                            >

                                {reviewTypes.map(item => (

                                    <option key={item}>
                                        {item}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    <div className="reviewer-purpose">

                        <label htmlFor="review-purpose">
                            Expected behavior (optional)
                        </label>

                        <input
                            id="review-purpose"
                            value={purpose}
                            maxLength={500}
                            disabled={loading}
                            placeholder="What should your program do?"
                            onChange={event =>
                                setPurpose(event.target.value)
                            }
                        />

                    </div>

                    <div className="reviewer-toolbar">

<button
    disabled={loading}
    onClick={createSampleReview}
>
    <FileCode size={15} />

    Create Sample Review

</button>


                        <button
                            disabled={loading}
                            onClick={loadExample}
                        >
                            <RefreshCw size={15} />
                            Load Example
                        </button>

                        <button
                            disabled={loading}
                            onClick={newReview}
                        >
                            <Plus size={15} />
                            New Review
                        </button>

                    </div>

                    <div className="reviewer-code-editor">

                        <div
                            className="reviewer-line-numbers"
                            style={{ ...editorStyle, display: wordWrap ? "none" : undefined }}
                            ref={lineNumbers}
                            aria-hidden="true"
                        >

                            {Array.from(
                                { length: lines },
                                (_, index) => (

                                    <div key={index}>
                                        {index + 1}
                                    </div>
                                )
                            )}

                        </div>

                        <textarea
                            value={code}
                            maxLength={12000}
                            disabled={loading}
                            spellCheck={false}
                            style={editorStyle}
                            wrap={wordWrap ? "soft" : "off"}
                            aria-label="Source code"
                            placeholder="Paste your programming code here..."
                            onChange={event =>
                                setCode(event.target.value)
                            }
                            onScroll={event => {

                                if (lineNumbers.current) {

                                    lineNumbers.current.scrollTop =
                                        event.currentTarget.scrollTop;
                                }
                            }}
                        />

                    </div>

                    <div className="reviewer-editor-footer">

                        <span>{lines} lines</span>

                        <span>
                            {code.length}/12000 characters
                        </span>

                    </div>

                    <p className="reviewer-note">
                        Remove passwords, API keys and other
                        private information before reviewing code.
                    </p>

                    {loading ? (

                        <button
                            className="reviewer-stop"
                            onClick={() =>
                                controller.current?.abort()
                            }
                        >
                            <Square size={18} />
                            Stop Review
                        </button>

                    ) : (

                        <button
                            className="reviewer-primary"
                            disabled={!code.trim()}
                            onClick={analyzeCode}
                        >
                            <Sparkles size={19} />
                            Analyze Code
                        </button>

                    )}

                </section>

                <section className="reviewer-result-panel">

                    <div className="reviewer-panel-title">

                        <Bug size={20} />

                        <h2>AI Review Result</h2>

                        {response && !loading && (

                            <button
                                className="reviewer-copy"
                                onClick={copyReview}
                            >

                                {copied
                                    ? <Check size={16} />
                                    : <Copy size={16} />
                                }

                                {copied ? "Copied" : "Copy"}

                            </button>
                        )}

                    </div>

                    {error && (

                        <div
                            className="reviewer-error"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}

                    {!response && !loading && (

                        <div className="reviewer-empty">

                            <Code size={52} />

                            <h3>Ready to review your code</h3>

                            <p>
                                Enter your source code and click
                                Analyze Code to get AI feedback.
                            </p>

                        </div>
                    )}

                    {loading && !response && (

                        <div
                            className="reviewer-loading"
                            role="status"
                        >

                            <div className="reviewer-spinner" />

                            <h3>Analyzing your code...</h3>

                            <p>
                                Checking logic and possible issues.
                            </p>

                        </div>
                    )}

                    {response && (

                        <div className="reviewer-response">

                            <ChatMessage
                                message={{
                                    role: "assistant",
                                    content: response
                                }}
                            />

                        </div>
                    )}

                    {responseTime !== null && (

                        <div className="reviewer-time">

                            Review time: {responseTime}s

                        </div>
                    )}

                </section>

            </div>

            <section className="reviewer-history">

                <div className="reviewer-panel-title">

                    <History size={20} />

                    <h2>Review History</h2>

                    {reviews.length > 0 && (

                        <button
                            className="reviewer-clear"
                            disabled={loading}
                            onClick={removeAllReviews}
                        >
                            Clear History
                        </button>
                    )}

                </div>

                {reviews.length === 0 && (

                    <p className="reviewer-note">
                        No saved reviews yet.
                    </p>
                )}

                <div className="reviewer-history-grid">

                    {reviews.map(item => (

                        <div
                            key={item.id}
                            className="reviewer-history-item"
                        >

                            <button
                                className="reviewer-history-open"
                                disabled={loading}
                                onClick={() =>
                                    openReview(item)
                                }
                            >

                                <strong>
                                    {item.language}
                                </strong>

                                <span>
                                    {item.reviewType}
                                </span>

                                <small>
                                    {new Date(
                                        item.createdAt
                                    ).toLocaleString()}
                                </small>

                            </button>

                            <button
                                className="reviewer-delete"
                                disabled={loading}
                                aria-label="Delete review"
                                onClick={() =>
                                    removeReview(item.id)
                                }
                            >
                                <Trash2 size={17} />
                            </button>

                        </div>
                    ))}

                </div>

            </section>

            <footer className="reviewer-footer">

                Local reviews use basic code patterns, not compiler results.
                Always test corrected code independently.

            </footer>

        </div>
    );
}


