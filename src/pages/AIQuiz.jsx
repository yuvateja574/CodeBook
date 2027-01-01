
import {
    useState,
    useRef,
    useEffect
} from "react";

import {
    Brain,
    Sparkles,
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    XCircle,
    Trophy,
    RefreshCw,
    Loader2,
    BookOpen,
    Target,
    ListChecks
} from "lucide-react";

import {
    generateAIQuiz,
    quizSubjects,
    quizDifficulties,
    quizCounts,
    getAvailableQuizCount
} from "../services/aiQuizService";

import "../styles/ai-quiz.css";

export default function AIQuiz() {

    // Default test configuration
    const [subject, setSubject] = useState("Python");

    const [topic, setTopic] =
        useState("Functions and recursion");

    const [difficulty, setDifficulty] =
        useState("Medium");

    const [count, setCount] = useState(10);

    const [stage, setStage] = useState("setup");

    const [questions, setQuestions] = useState([]);

    const [answers, setAnswers] = useState({});

    const [current, setCurrent] = useState(0);

    const [loading, setLoading] = useState(false);

    const [generated, setGenerated] = useState(0);

    const [error, setError] = useState("");

    const [configuration, setConfiguration] =
        useState(null);

    const controller = useRef(null);
    const mounted = useRef(false);

    useEffect(() => {

        mounted.current = true;

        return () => {

            mounted.current = false;

            controller.current?.abort();
        };

    }, []);

    async function startQuiz() {

        if (controller.current) return;

        if (!topic.trim()) {

            setError("Please enter a quiz topic.");

            return;
        }

        const config = {
            subject,
            topic: topic.trim(),
            difficulty,
            count
        };

        const request = new AbortController();

        controller.current = request;

        setLoading(true);
        setGenerated(0);
        setError("");

        const timeout = setTimeout(
            () => request.abort(),
            240000
        );

        try {

            const result = await generateAIQuiz({

                ...config,

                signal: request.signal,

                onProgress: completed => {

                    if (mounted.current) {
                        setGenerated(completed);
                    }
                }
            });

            request.signal.throwIfAborted();

            if (!mounted.current) return;

            setConfiguration(config);
            setQuestions(result);
            setAnswers({});
            setCurrent(0);
            setStage("quiz");

        } catch (err) {

            if (mounted.current) {

                setError(
                    request.signal.aborted
                        ? "Quiz generation stopped or timed out."
                        : err.message || "Quiz generation failed."
                );
            }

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

    function selectAnswer(index) {

        if (stage !== "quiz") return;

        setAnswers(previous => ({
            ...previous,
            [current]: index
        }));
    }

    function submitQuiz() {

        if (
            Object.keys(answers).length <
            questions.length
        ) {

            if (!window.confirm(
                "Some questions are unanswered. Submit anyway?"
            )) {
                return;
            }
        }

        setStage("result");
    }

    function retryQuiz() {

        setAnswers({});
        setCurrent(0);
        setStage("quiz");
    }

    function resetQuiz() {

        setQuestions([]);
        setAnswers({});
        setCurrent(0);
        setError("");
        setGenerated(0);
        setStage("setup");
    }

    function leaveQuiz() {

        if (Object.keys(answers).length > 0) {

            if (!window.confirm(
                "Leave this quiz? Your current answers will be lost."
            )) {
                return;
            }
        }

        resetQuiz();
    }

    const answeredCount =
        Object.keys(answers).length;

    const score = questions.reduce(
        (total, question, index) =>
            total + (
                answers[index] === question.correctAnswer
                    ? 1
                    : 0
            ),
        0
    );

    const percentage = questions.length
        ? Math.round(score / questions.length * 100)
        : 0;

    const incorrectCount = answeredCount - score;

    const unansweredCount =
        questions.length - answeredCount;

    const question = questions[current];

    return (

        <div className="aiq-page">

            <header className="aiq-header">

                <div className="aiq-logo">
                    <Brain size={30} />
                </div>

                <div>
                    <h1>Quiz Generator</h1>
                    <p>
                        Learn, practice and test your
                        programming knowledge.
                    </p>
                </div>

            </header>

            {/* Quiz configuration */}

            {stage === "setup" && (

                <section className="aiq-setup">

                    <div className="aiq-intro">

                        <Sparkles size={38} />

                        <h2>Create Your Quiz</h2>

                        <p>
                            Generate fresh programming questions
                            using artificial intelligence.
                        </p>

                    </div>

                    <div className="aiq-form">

                        <label htmlFor="aiq-subject">
                            Programming Subject
                        </label>

                        <select
                            id="aiq-subject"
                            value={subject}
                            disabled={loading}
                            onChange={event =>
                                setSubject(event.target.value)
                            }
                        >

                            {quizSubjects.map(item => (

                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>
                            ))}

                        </select>

                        <label htmlFor="aiq-topic">
                            Topic
                        </label>

                        <input
                            id="aiq-topic"
                            value={topic}
                            maxLength={150}
                            disabled={loading}
                            placeholder="Example: Functions and recursion"
                            onChange={event =>
                                setTopic(event.target.value)
                            }
                        />

                        <label>Difficulty Level</label>

                        <div className="aiq-options">

                            {quizDifficulties.map(item => (

                                <button
                                    key={item}
                                    disabled={loading}
                                    aria-pressed={difficulty === item}
                                    className={
                                        difficulty === item
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        setDifficulty(item)
                                    }
                                >
                                    {item}
                                </button>
                            ))}

                        </div>

                        <label>Number of Questions</label>

                        <p style={{
    color: "#a78bfa",
    marginBottom: "12px",
    fontSize: "14px"
}}>
    Available questions: {
        getAvailableQuizCount({
            subject,
            topic,
            difficulty
        })
    }
</p>

<div className="aiq-options">

                            {quizCounts.map(item => (

                                <button
                                    key={item}
                                    disabled={loading || item > getAvailableQuizCount({ subject, topic, difficulty })}
                                    aria-pressed={count === item}
                                    className={
                                        count === item
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => setCount(item)}
                                >
                                    {item}
                                </button>
                            ))}

                        </div>

                        <div className="aiq-summary">

                            <BookOpen size={22} />

                            <div>

                                <strong>
                                    {subject} — {topic}
                                </strong>

                                <p>
                                    {difficulty} difficulty
                                    {" · "}
                                    {count} questions
                                    {" · "}
                                    {count} marks
                                </p>

                            </div>

                        </div>

                        {error && (

                            <div
                                className="aiq-error"
                                role="alert"
                            >
                                {error}
                            </div>
                        )}

                        {loading ? (

                            <div
                                className="aiq-loading"
                                role="status"
                            >

                                <Loader2
                                    className="aiq-spinner"
                                    size={28}
                                />

                                <strong>
                                    Generating your quiz...
                                </strong>

                                <p>
                                    {generated} of {count}
                                    {" "}questions generated
                                </p>

                                <div className="aiq-progress">

                                    <div style={{
                                        width:
                                            `${generated / count * 100}%`
                                    }} />

                                </div>

                                <button
                                    className="aiq-secondary"
                                    onClick={() =>
                                        controller.current?.abort()
                                    }
                                >
                                    Cancel Generation
                                </button>

                            </div>

                        ) : (

                            <button
                                className="aiq-primary"
                                onClick={startQuiz}
                                disabled={!topic.trim() || count > getAvailableQuizCount({ subject, topic, difficulty })}
                            >
                                <Sparkles size={20} />
                                Generate Quiz
                            </button>
                        )}

                    </div>

                </section>
            )}

            {/* Interactive quiz */}

            {stage === "quiz" && question && (

                <section className="aiq-quiz">

                    <div className="aiq-toolbar">

                        <button
                            className="aiq-secondary"
                            onClick={leaveQuiz}
                        >
                            <ArrowLeft size={17} />
                            Exit Quiz
                        </button>

                        <span>
                            {configuration?.subject}
                            {" · "}
                            {configuration?.difficulty}
                        </span>

                    </div>

                    <div className="aiq-progress-info">

                        <strong>
                            Question {current + 1}
                            {" of "}
                            {questions.length}
                        </strong>

                        <span>
                            {answeredCount} answered
                        </span>

                    </div>

                    <div className="aiq-progress">

                        <div style={{
                            width:
                                `${answeredCount / questions.length * 100}%`
                        }} />

                    </div>

                    <div className="aiq-question-card">

                        <span className="aiq-question-label">
                            QUESTION {current + 1}
                        </span>

                        <h2>{question.question}</h2>

                        <div className="aiq-answer-list">

                            {question.options.map(
                                (option, index) => (

                                    <button
                                        key={index}
                                        aria-pressed={
                                            answers[current] === index
                                        }
                                        className={
                                            "aiq-answer " +
                                            (
                                                answers[current] === index
                                                    ? "selected"
                                                    : ""
                                            )
                                        }
                                        onClick={() =>
                                            selectAnswer(index)
                                        }
                                    >

                                        <span className="aiq-letter">

                                            {String.fromCharCode(
                                                65 + index
                                            )}

                                        </span>

                                        <span>{option}</span>

                                        {answers[current] === index && (
                                            <CheckCircle size={20} />
                                        )}

                                    </button>
                                )
                            )}

                        </div>

                    </div>

                    <div className="aiq-navigation">

                        <button
                            className="aiq-secondary"
                            disabled={current === 0}
                            onClick={() =>
                                setCurrent(value => value - 1)
                            }
                        >
                            <ArrowLeft size={18} />
                            Previous
                        </button>

                        {current < questions.length - 1 ? (

                            <button
                                className="aiq-primary"
                                onClick={() =>
                                    setCurrent(value => value + 1)
                                }
                            >
                                Next
                                <ArrowRight size={18} />
                            </button>

                        ) : (

                            <button
                                className="aiq-primary"
                                onClick={submitQuiz}
                            >
                                <ListChecks size={18} />
                                Submit Quiz
                            </button>
                        )}

                    </div>

                    <div className="aiq-question-grid">

                        {questions.map((item, index) => (

                            <button
                                key={item.id}
                                aria-label={
                                    `Question ${index + 1}`
                                }
                                aria-current={
                                    current === index
                                        ? "step"
                                        : undefined
                                }
                                className={
                                    (
                                        answers[index] !== undefined
                                            ? "answered "
                                            : ""
                                    ) +
                                    (
                                        current === index
                                            ? "current"
                                            : ""
                                    )
                                }
                                onClick={() => setCurrent(index)}
                            >
                                {index + 1}
                            </button>
                        ))}

                    </div>

                </section>
            )}

            {/* Results */}

            {stage === "result" && (

                <section className="aiq-results">

                    <div className="aiq-result-hero">

                        <Trophy size={48} />

                        <h2>Quiz Completed!</h2>

                        <p>
                            {configuration?.subject}
                            {" — "}
                            {configuration?.topic}
                        </p>

                        <div
                            className="aiq-score-ring"
                            style={{
                                background:
                                    `conic-gradient(
                                        #22c55e ${percentage}%,
                                        #263247 0
                                    )`
                            }}
                        >

                            <div>
                                <strong>{percentage}%</strong>
                                <span>Accuracy</span>
                            </div>

                        </div>

                        <h3>
                            {score} / {questions.length} marks
                        </h3>

                    </div>

                    <div className="aiq-stat-grid">

                        <div className="aiq-stat correct">

                            <CheckCircle size={25} />

                            <strong>{score}</strong>

                            <span>Correct</span>

                        </div>

                        <div className="aiq-stat incorrect">

                            <XCircle size={25} />

                            <strong>{incorrectCount}</strong>

                            <span>Incorrect</span>

                        </div>

                        <div className="aiq-stat">

                            <Target size={25} />

                            <strong>{unansweredCount}</strong>

                            <span>Unanswered</span>

                        </div>

                    </div>

                    <div className="aiq-result-actions">

                        <button
                            className="aiq-secondary"
                            onClick={retryQuiz}
                        >
                            <RefreshCw size={18} />
                            Retry Quiz
                        </button>

                        <button
                            className="aiq-primary"
                            onClick={resetQuiz}
                        >
                            <Sparkles size={18} />
                            New Quiz
                        </button>

                    </div>

                    <h2 className="aiq-review-title">
                        Answer Review
                    </h2>

                    {questions.map((item, index) => {

                        const selected = answers[index];

                        const correct =
                            selected === item.correctAnswer;

                        return (

                            <article
                                key={item.id}
                                className="aiq-review-card"
                            >

                                <div className="aiq-review-heading">

                                    {correct ? (

                                        <CheckCircle
                                            color="#22c55e"
                                            size={23}
                                        />

                                    ) : (

                                        <XCircle
                                            color="#f87171"
                                            size={23}
                                        />
                                    )}

                                    <strong>
                                        Question {index + 1}
                                    </strong>

                                </div>

                                <h3>{item.question}</h3>

                                {item.options.map(
                                    (option, optionIndex) => (

                                        <div
                                            key={optionIndex}
                                            className={
                                                "aiq-review-option " +
                                                (
                                                    optionIndex ===
                                                    item.correctAnswer
                                                        ? "right"
                                                        : optionIndex ===
                                                          selected
                                                            ? "wrong"
                                                            : ""
                                                )
                                            }
                                        >

                                            {String.fromCharCode(
                                                65 + optionIndex
                                            )}
                                            {". "}
                                            {option}

                                            {optionIndex ===
                                                item.correctAnswer && (
                                                <CheckCircle size={17} />
                                            )}

                                        </div>
                                    )
                                )}

                                <p className="aiq-your-answer">

                                    Your answer:{" "}

                                    {selected === undefined
                                        ? "Not answered"
                                        : item.options[selected]}

                                </p>

                                <div className="aiq-explanation">

                                    <strong>Explanation</strong>

                                    <p>{item.explanation}</p>

                                </div>

                            </article>
                        );
                    })}

                </section>
            )}

            <footer className="aiq-footer">
                AI-generated questions may contain mistakes.
                Verify important answers using your programming lessons.
            </footer>

        </div>
    );
}
