import {
    useState,
    useEffect,
    useRef,
    useCallback
} from "react";

import {
    GraduationCap,
    BookOpen,
    Trophy,
    Target,
    History
} from "lucide-react";

import QuizSetup from "../components/quiz/QuizSetup";
import QuizQuestion from "../components/quiz/QuizQuestion";
import QuizResult from "../components/quiz/QuizResult";
import QuizHistory from "../components/quiz/QuizHistory";

import {
    getQuestions,
    getBankStatistics
} from "../data/quizzes";

import {
    generateQuiz,
    evaluateQuiz
} from "../services/quizEngine";

import { useQuizStorage } from "../hooks/useQuizStorage.js";

import "../styles/quiz.css";

export default function Quiz() {

    const {
        getQuizHistory,
        saveQuizResult,
        deleteQuizResult,
        clearQuizHistory
    } = useQuizStorage();


    const [screen, setScreen] =
        useState("setup");

    const [settings, setSettings] =
        useState(null);

    const [questions, setQuestions] =
        useState([]);

    const [answers, setAnswers] =
        useState({});

    const [currentIndex, setCurrentIndex] =
        useState(0);

    const [remaining, setRemaining] =
        useState(0);

    const [result, setResult] =
        useState(null);

    const [error, setError] =
        useState("");

    const [initial] = useState(() => {

        try {
            return {
                history: getQuizHistory(),
                error: ""
            };
        } catch (err) {
            return {
                history: [],
                error: err.message
            };
        }

    });

    const [history, setHistory] =
        useState(initial.history);

    const startTime = useRef(0);
    const deadline = useRef(0);
    const submitted = useRef(false);

    const bankStats = getBankStatistics();

    function startQuiz(config) {

        try {

            const selected = generateQuiz(
                getQuestions(config.subjectId),
                {
                    count: config.count,
                    difficulty: config.difficulty
                }
            );

            const duration = selected.length * 60;

            setSettings({
                ...config,
                count: selected.length,
                duration
            });

            setQuestions(selected);
            setAnswers({});
            setCurrentIndex(0);
            setRemaining(duration);
            setResult(null);
            setError("");

            submitted.current = false;
            startTime.current = Date.now();

            deadline.current =
                startTime.current + duration * 1000;

            setScreen("quiz");

        } catch (err) {

            setError(err.message);

        }
    }

    const finishQuiz = useCallback(() => {

        if (submitted.current || !settings) {
            return;
        }

        submitted.current = true;

        const evaluation = evaluateQuiz(
            questions,
            answers
        );

        const timeTaken = Math.floor(
            (Date.now() - startTime.current) / 1000
        );

        const finalResult = {
            ...evaluation,

            subjectId: settings.subjectId,
            subjectName: settings.subjectName,
            difficulty: settings.difficulty,

            timeTaken: settings.timed
                ? Math.min(timeTaken, settings.duration)
                : timeTaken
        };

        setResult(finalResult);
        setScreen("result");

        try {

            // Save summary only to reduce storage usage.
            const { review, ...summary } = finalResult;

            saveQuizResult(summary);

            setHistory(getQuizHistory());

        } catch (err) {

            setError(
                "Quiz completed, but history could not be saved: "
                + err.message
            );

        }

    }, [questions, answers, settings, saveQuizResult, getQuizHistory]);

    // Quiz countdown
    useEffect(() => {

        if (screen !== "quiz" || !settings?.timed) {
            return;
        }

        function updateTimer() {

            const seconds = Math.max(
                0,
                Math.ceil(
                    (deadline.current - Date.now()) / 1000
                )
            );

            setRemaining(seconds);

            if (seconds === 0) {
                finishQuiz();
            }
        }

        updateTimer();

        const timer = setInterval(updateTimer, 250);

        return () => clearInterval(timer);

    }, [screen, settings, finishQuiz]);

    // Warn before refreshing during a quiz.
    useEffect(() => {

        if (screen !== "quiz") return;

        function warnBeforeLeaving(event) {
            event.preventDefault();
            event.returnValue = "";
        }

        window.addEventListener(
            "beforeunload",
            warnBeforeLeaving
        );

        return () => window.removeEventListener(
            "beforeunload",
            warnBeforeLeaving
        );

    }, [screen]);

    function selectAnswer(questionId, optionIndex) {

        if (submitted.current) return;

        if (
            settings?.timed &&
            Date.now() >= deadline.current
        ) {
            finishQuiz();
            return;
        }

        setAnswers(previous => ({
            ...previous,
            [questionId]: optionIndex
        }));
    }

    function submitQuiz() {

        const unanswered = questions.filter(
            q => answers[q.id] === undefined
        ).length;

        if (
            unanswered > 0 &&
            !window.confirm(
                `You have ${unanswered} unanswered questions. Submit anyway?`
            )
        ) {
            return;
        }

        finishQuiz();
    }

    function exitQuiz() {

        if (
            window.confirm(
                "Exit this quiz? Your current attempt will not be saved."
            )
        ) {
            setScreen("setup");
        }
    }

    function removeHistory(id) {

        if (!window.confirm("Delete this quiz record?")) {
            return;
        }

        try {
            setHistory(deleteQuizResult(id));
        } catch (err) {
            setError(err.message);
        }
    }

    function removeAllHistory() {

        if (!window.confirm("Clear all quiz history?")) {
            return;
        }

        try {
            setHistory(clearQuizHistory());
        } catch (err) {
            setError(err.message);
        }
    }

    const averageScore = history.length
        ? Math.round(
            history.reduce(
                (sum, item) => sum + item.percentage,
                0
            ) / history.length
        )
        : 0;

    const bestScore = history.reduce(
        (best, item) =>
            Math.max(best, item.percentage),
        0
    );

    const dashboardStats = [
        {
            label: "Question Bank",
            value: bankStats.total,
            icon: BookOpen
        },
        {
            label: "Quizzes Completed",
            value: history.length,
            icon: GraduationCap
        },
        {
            label: "Average Score",
            value: `${averageScore}%`,
            icon: Target
        },
        {
            label: "Best Score",
            value: `${bestScore}%`,
            icon: Trophy
        }
    ];

    return (
        <div className="quiz-page">

            <div className="quiz-page-heading">

                <div className="quiz-heading-icon">
                    <GraduationCap size={32} />
                </div>

                <div>
                    <h1>Quiz & Practice</h1>

                    <p>
                        Test your knowledge and improve
                        your programming skills.
                    </p>
                </div>

            </div>

            {(error || initial.error) && (
                <div className="quiz-error" role="alert">
                    {error || initial.error}
                </div>
            )}

            {(screen === "setup" ||
                screen === "history") && (

                <>

                    <div className="quiz-stats-grid">

                        {dashboardStats.map(stat => {

                            const Icon = stat.icon;

                            return (
                                <div
                                    className="quiz-stat"
                                    key={stat.label}
                                >
                                    <Icon size={24} />

                                    <strong>{stat.value}</strong>

                                    <span>{stat.label}</span>
                                </div>
                            );
                        })}

                    </div>

                    <div className="quiz-tabs">

                        <button
                            className={
                                screen === "setup"
                                    ? "active"
                                    : ""
                            }
                            onClick={() => setScreen("setup")}
                        >
                            <GraduationCap size={18} />
                            New Quiz
                        </button>

                        <button
                            className={
                                screen === "history"
                                    ? "active"
                                    : ""
                            }
                            onClick={() => setScreen("history")}
                        >
                            <History size={18} />
                            Quiz History
                        </button>

                    </div>

                </>

            )}

            {screen === "setup" && (
                <QuizSetup onStart={startQuiz} />
            )}

            {screen === "quiz" && (
                <QuizQuestion
                    questions={questions}
                    currentIndex={currentIndex}
                    answers={answers}
                    remaining={remaining}
                    settings={settings}
                    onAnswer={selectAnswer}
                    onNavigate={setCurrentIndex}
                    onSubmit={submitQuiz}
                    onExit={exitQuiz}
                />
            )}

            {screen === "result" && result && (
                <QuizResult
                    result={result}
                    onRetake={() => startQuiz(settings)}
                    onHome={() => setScreen("setup")}
                />
            )}

            {screen === "history" && (
                <QuizHistory
                    history={history}
                    onDelete={removeHistory}
                    onClear={removeAllHistory}
                />
            )}

        </div>
    );
}
