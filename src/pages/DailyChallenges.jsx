import { useEditorPreferences } from "../hooks/useEditorPreferences.js";

import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    Code,
    Sparkles,
    Trophy,
    Flame,
    CheckCircle,
    Target,
    BookOpen,
    Lightbulb,
    Send,
    Square,
    Plus,
    Trash2,
    History,
    ArrowLeft
} from "lucide-react";

import ChatMessage from "../components/ai/ChatMessage";

import {

    challengeLanguages,
    challengeDifficulties,
    challengeTopics,
    generateChallenge,
    reviewChallengeSolution,
    generateChallengeHint,
    generateChallengeSolution,
    getLocalDate

} from "../services/challengeService";

import { useChallengeStorage } from "../hooks/useChallengeStorage.js";

import "../styles/daily-challenges.css";

export default function DailyChallenges() {
    const { editorStyle, wordWrap } = useEditorPreferences();

    const {
        getChallenges,
        saveChallenge,
        deleteChallenge,
        getDailyChallenge,
        getChallengeStats
    } = useChallengeStorage();

    const [language, setLanguage] =
        useState("Python");

    const [difficulty, setDifficulty] =
        useState("Easy");

    const [topic, setTopic] =
        useState("Arrays and Lists");

    const [challenges, setChallenges] =
        useState(getChallenges);

    const [active, setActive] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [action, setAction] =
        useState("");

    const [streamingText, setStreamingText] =
        useState("");

    const [resultTab, setResultTab] =
        useState("feedback");

    const [error, setError] =
        useState("");

    const controller = useRef(null);

    const mounted = useRef(false);

    useEffect(() => {

        mounted.current = true;

        return () => {

            mounted.current = false;

            controller.current?.abort();
        };

    }, []);

    function persist(challenge) {

        setActive(challenge);

        try {

            setChallenges(
                saveChallenge(challenge)
            );

        } catch {

            setError(
                "Changes could not be saved locally."
            );
        }
    }

    async function runRequest(
        requestAction,
        callback
    ) {

        if (controller.current) return;

        const request = new AbortController();

        controller.current = request;

        setLoading(true);

        setAction(requestAction);

        setError("");

        setStreamingText("");

        const timeout = setTimeout(

            () => request.abort(),

            120000
        );

        try {

            await callback(request.signal);

        } catch (err) {

            if (!mounted.current) return;

            setError(

                request.signal.aborted

                    ? "Request stopped or timed out."

                    : err.message ||
                      "Unable to complete request."
            );

        } finally {

            clearTimeout(timeout);

            if (controller.current === request) {

                controller.current = null;

                if (mounted.current) {

                    setLoading(false);

                    setAction("");

                    setStreamingText("");
                }
            }
        }
    }

    function openChallenge(challenge) {

        if (loading) return;

        setActive(challenge);

        setLanguage(challenge.language);

        setDifficulty(challenge.difficulty);

        setTopic(challenge.topic);

        setResultTab("feedback");

        setError("");
    }

    async function createChallenge(
        forceNew = false
    ) {

        if (loading) return;

        if (!forceNew) {

            const existing = getDailyChallenge(

                language,

                difficulty,

                topic
            );

            if (existing) {

                openChallenge(existing);

                return;
            }
        }

        await runRequest(

            "Generating challenge",

            async signal => {

                const challenge =
                    await generateChallenge({

                        language,

                        difficulty,

                        topic,

                        previousTitles:
                            challenges.map(
                                item => item.title
                            ),

                        signal
                    });

                signal.throwIfAborted();

                if (!mounted.current) return;

                persist(challenge);

                setResultTab("feedback");
            }
        );
    }

    function updateCode(code) {

        if (!active || loading) return;

        setActive({

            ...active,

            userCode: code
        });
    }

    function saveDraft() {

        if (!active || loading) return;

        setError("");

        persist(active);
    }

    async function requestFeedback() {

        if (
            !active ||
            !active.userCode.trim() ||
            loading
        ) return;

        const snapshot = active;

        setResultTab("feedback");

        await runRequest(

            "Reviewing solution",

            async signal => {

                const feedback =
                    await reviewChallengeSolution({

                        challenge: snapshot,

                        code: snapshot.userCode,

                        signal,

                        onChunk: text => {

                            if (
                                mounted.current &&
                                !signal.aborted
                            ) {
                                setStreamingText(text);
                            }
                        }
                    });

                signal.throwIfAborted();

                if (!mounted.current) return;

                persist({

                    ...snapshot,

                    feedback,

                    attempts:
                        (snapshot.attempts || 0) + 1
                });
            }
        );
    }

    async function requestHint() {

        if (!active || loading) return;

        setResultTab("hint");

        if (active.hint) return;

        const snapshot = active;

        await runRequest(

            "Preparing hint",

            async signal => {

                const hint =
                    await generateChallengeHint({

                        challenge: snapshot,

                        code: snapshot.userCode,

                        signal,

                        onChunk: text => {

                            if (
                                mounted.current &&
                                !signal.aborted
                            ) {
                                setStreamingText(text);
                            }
                        }
                    });

                signal.throwIfAborted();

                if (!mounted.current) return;

                persist({

                    ...snapshot,

                    hint
                });
            }
        );
    }

    async function requestSolution() {

        if (!active || loading) return;

        setResultTab("solution");

        if (active.solution) return;

        if (!window.confirm(
            "Reveal the complete solution?"
        )) return;

        const snapshot = active;

        await runRequest(

            "Preparing solution",

            async signal => {

                const solution =
                    await generateChallengeSolution({

                        challenge: snapshot,

                        signal,

                        onChunk: text => {

                            if (
                                mounted.current &&
                                !signal.aborted
                            ) {
                                setStreamingText(text);
                            }
                        }
                    });

                signal.throwIfAborted();

                if (!mounted.current) return;

                persist({

                    ...snapshot,

                    solution
                });
            }
        );
    }

    function markCompleted() {

        if (!active || loading) return;

        if (active.completed) return;

        if (!active.feedback) {

            setError(
                "Submit your solution for review first."
            );

            return;
        }

        if (!window.confirm(

            "Have you checked your solution and understood the problem?"

        )) return;

        persist({

            ...active,

            completed: true,

            completedAt: new Date().toISOString(),

            completionDate: getLocalDate()
        });
    }

    function removeChallenge(id) {

        if (loading) return;

        if (!window.confirm(
            "Delete this saved challenge?"
        )) return;

        try {

            setChallenges(
                deleteChallenge(id)
            );

            if (active?.id === id) {

                setActive(null);
            }

            setError("");

        } catch {

            setError(
                "Unable to delete challenge."
            );
        }
    }

    function backToSetup() {

        if (loading) return;

        if (active) {

            try {

                setChallenges(
                    saveChallenge(active)
                );

            } catch {

                setError(
                    "Unable to save current draft."
                );

                return;
            }
        }

        setActive(null);

        setError("");
    }

    const stats = getChallengeStats(challenges);

    const result = streamingText ||
        active?.[resultTab] || "";

    return (

        <div className="dc-page">

            <header className="dc-header">

                <div className="dc-logo">

                    <Code size={30} />

                </div>

                <div>

                    <h1>Daily Coding Challenges</h1>

                    <p>
                        Practice, solve and improve
                    </p>

                </div>

                {active && (

                    <button
                        className="dc-secondary"
                        disabled={loading}
                        onClick={backToSetup}
                    >

                        <Plus size={17} />

                        New Challenge

                    </button>
                )}

            </header>

            <div className="dc-stats">

                <div>

                    <CheckCircle size={24} />

                    <strong>
                        {stats.completed}
                    </strong>

                    <span>Completed</span>

                </div>

                <div>

                    <Flame size={24} />

                    <strong>
                        {stats.streak}
                    </strong>

                    <span>Day Streak</span>

                </div>

                <div>

                    <Trophy size={24} />

                    <strong>
                        {stats.points}
                    </strong>

                    <span>Practice Points</span>

                </div>

                <div>

                    <Target size={24} />

                    <strong>
                        {stats.attempts}
                    </strong>

                    <span>Code Reviews</span>

                </div>

            </div>

            {error && (

                <div
                    className="dc-error"
                    role="alert"
                >

                    {error}

                </div>
            )}

            {loading && (

                <div
                    className="dc-loading"
                    role="status"
                >

                    <div className="dc-spinner" />

                    <span>{action}...</span>

                    <button
                        className="dc-stop"
                        onClick={() =>
                            controller.current?.abort()
                        }
                    >

                        <Square size={15} />

                        Stop

                    </button>

                </div>
            )}

            <div className="dc-layout">

                <aside className="dc-history">

                    <h3>

                        <History size={19} />

                        Challenge History

                    </h3>

                    <p className="dc-muted">

                        {challenges.length} saved challenges

                    </p>

                    {challenges.length === 0 && (

                        <p className="dc-muted">

                            No challenges yet.

                        </p>
                    )}

                    {challenges.map(item => (

                        <div
                            key={item.id}
                            className={
                                "dc-history-item " +
                                (
                                    active?.id === item.id
                                        ? "selected"
                                        : ""
                                )
                            }
                        >

                            <button
                                className="dc-history-open"
                                disabled={loading}
                                onClick={() =>
                                    openChallenge(item)
                                }
                            >

                                <strong>

                                    {item.title}

                                </strong>

                                <span>

                                    {item.language}
                                    {" · "}
                                    {item.difficulty}

                                </span>

                                <small>

                                    {item.completed
                                        ? "Completed"
                                        : "In progress"
                                    }

                                </small>

                            </button>

                            <button
                                className="dc-delete"
                                disabled={loading}
                                aria-label="Delete challenge"
                                onClick={() =>
                                    removeChallenge(item.id)
                                }
                            >

                                <Trash2 size={16} />

                            </button>

                        </div>
                    ))}

                </aside>

                <main className="dc-content">

                    {!active && (

                        <section className="dc-panel">

                            <div className="dc-intro">

                                <Code size={48} />

                                <h2>

                                    Start Your Coding Practice

                                </h2>

                                <p>

                                    Choose your language, topic
                                    and difficulty.

                                </p>

                            </div>

                            <div className="dc-form">

                                <label>

                                    Programming Language

                                    <select
                                        value={language}
                                        disabled={loading}
                                        onChange={e => {

                                            const value =
                                                e.target.value;

                                            setLanguage(value);

                                            setTopic(
                                                value === "SQL"
                                                    ? "Database Queries"
                                                    : "Arrays and Lists"
                                            );
                                        }}
                                    >

                                        {challengeLanguages.map(
                                            item => (

                                                <option key={item}>

                                                    {item}

                                                </option>
                                            )
                                        )}

                                    </select>

                                </label>

                                <label>

                                    Difficulty

                                    <select
                                        value={difficulty}
                                        disabled={loading}
                                        onChange={e =>
                                            setDifficulty(
                                                e.target.value
                                            )
                                        }
                                    >

                                        {challengeDifficulties.map(
                                            item => (

                                                <option key={item}>

                                                    {item}

                                                </option>
                                            )
                                        )}

                                    </select>

                                </label>

                                <label className="dc-full">

                                    Topic

                                    <select
                                        value={topic}
                                        disabled={loading}
                                        onChange={e =>
                                            setTopic(e.target.value)
                                        }
                                    >

                                        {challengeTopics
                                            .filter(item =>

                                                language === "SQL"

                                                    ? item ===
                                                      "Database Queries"

                                                    : item !==
                                                      "Database Queries"
                                            )
                                            .map(item => (

                                                <option key={item}>

                                                    {item}

                                                </option>
                                            ))
                                        }

                                    </select>

                                </label>

                            </div>

                            <button
                                className="dc-primary"
                                disabled={loading}
                                onClick={() =>
                                    createChallenge(false)
                                }
                            >

                                <Sparkles size={19} />

                                Open Daily Challenge

                            </button>

                            <button
                                className="dc-secondary dc-wide"
                                disabled={loading}
                                onClick={() =>
                                    createChallenge(true)
                                }
                            >

                                <Plus size={17} />

                                Generate Another Problem

                            </button>

                        </section>
                    )}

                    {active && (

                        <>

                            <section className="dc-panel">

                                <button
                                    className="dc-secondary"
                                    disabled={loading}
                                    onClick={backToSetup}
                                >

                                    <ArrowLeft size={16} />

                                    Back to Setup

                                </button>

                                <div className="dc-problem-heading">

                                    <h2>{active.title}</h2>

                                    <span
                                        className={
                                            "dc-difficulty " +
                                            active.difficulty.toLowerCase()
                                        }
                                    >

                                        {active.difficulty}

                                    </span>

                                </div>

                                <div className="dc-tags">

                                    <span>
                                        {active.language}
                                    </span>

                                    <span>
                                        {active.topic}
                                    </span>

                                    {active.completed && (

                                        <span>

                                            Completed

                                        </span>
                                    )}

                                </div>

                                <h3>

                                    <BookOpen size={18} />

                                    Problem Description

                                </h3>

                                <p className="dc-description">

                                    {active.description}

                                </p>

                                <h3>Constraints</h3>

                                <p className="dc-description">

                                    {active.constraints}

                                </p>

                                <h3>Sample Test Cases</h3>

                                <div className="dc-table-wrap">

                                    <table className="dc-table">

                                        <thead>

                                            <tr>

                                                <th>Case</th>

                                                <th>Input</th>

                                                <th>Expected Output</th>

                                            </tr>

                                        </thead>

                                        <tbody>

                                            {active.testCases.map(
                                                (item, index) => (

                                                    <tr key={index}>

                                                        <td>
                                                            {index + 1}
                                                        </td>

                                                        <td>

                                                            <pre>
                                                                {item.input}
                                                            </pre>

                                                        </td>

                                                        <td>

                                                            <pre>
                                                                {item.output}
                                                            </pre>

                                                        </td>

                                                    </tr>
                                                )
                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            </section>

                            <section className="dc-panel">

                                <h3>

                                    <Code size={19} />

                                    Your Solution

                                </h3>

                                <textarea
                                    className="dc-editor"
                                    style={editorStyle}
                                    aria-label="Your solution"
                                    spellCheck={false}
                                    wrap={wordWrap ? "soft" : "off"}
                                    maxLength={8000}
                                    disabled={loading}
                                    value={active.userCode}
                                    onChange={e =>
                                        updateCode(e.target.value)
                                    }
                                />

                                <div className="dc-editor-info">

                                    <span>

                                        {
                                            active.userCode
                                                .split("\n")
                                                .length
                                        } lines

                                    </span>

                                    <span>

                                        {active.userCode.length}
                                        /8000 characters

                                    </span>

                                </div>

                                <p className="dc-muted">

                                    Remove private information
                                    and API keys before submitting.

                                </p>

                                <div className="dc-actions">

                                    <button
                                        className="dc-primary"
                                        disabled={
                                            loading ||
                                            !active.userCode.trim()
                                        }
                                        onClick={requestFeedback}
                                    >

                                        <Send size={17} />

                                        Submit for AI Review

                                    </button>

                                    <button
                                        className="dc-secondary"
                                        disabled={loading}
                                        onClick={saveDraft}
                                    >

                                        Save Draft

                                    </button>

                                    <button
                                        className="dc-secondary"
                                        disabled={loading}
                                        onClick={requestHint}
                                    >

                                        <Lightbulb size={17} />

                                        Get Hint

                                    </button>

                                    <button
                                        className="dc-secondary"
                                        disabled={loading}
                                        onClick={requestSolution}
                                    >

                                        <BookOpen size={17} />

                                        View Solution

                                    </button>

                                </div>

                            </section>

                            <section className="dc-panel">

                                <div className="dc-tabs">

                                    {[
                                        ["feedback", "AI Feedback"],
                                        ["hint", "Hint"],
                                        ["solution", "Solution"]
                                    ].map(([key, label]) => (

                                        <button
                                            key={key}
                                            disabled={loading}
                                            className={
                                                resultTab === key
                                                    ? "selected"
                                                    : ""
                                            }
                                            onClick={() =>
                                                setResultTab(key)
                                            }
                                        >

                                            {label}

                                        </button>
                                    ))}

                                </div>

                                {result ? (

                                    <div className="dc-result">

                                        <ChatMessage
                                            message={{
                                                role: "assistant",
                                                content: result
                                            }}
                                        />

                                    </div>

                                ) : (

                                    <div className="dc-empty">

                                        {loading

                                            ? "Preparing AI response..."

                                            : "Your feedback, hints and solutions will appear here."
                                        }

                                    </div>
                                )}

                                <button
                                    className="dc-complete"
                                    disabled={
                                        loading ||
                                        active.completed ||
                                        !active.feedback
                                    }
                                    onClick={markCompleted}
                                >

                                    <CheckCircle size={19} />

                                    {active.completed

                                        ? "Challenge Completed"

                                        : "Mark as Completed"
                                    }

                                </button>

                                <p className="dc-muted">

                                    Reviews do not execute code
                                    test results. Test your code
                                    independently before marking
                                    it complete.

                                </p>

                            </section>

                        </>
                    )}

                </main>

            </div>

            <footer className="dc-footer">

                Practice at your own pace.
                Streaks and points are optional progress indicators.

            </footer>

        </div>
    );
}


