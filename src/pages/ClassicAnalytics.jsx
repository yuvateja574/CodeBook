
import {
    useState,
    useEffect,
    useCallback
} from "react";

import {
    BarChart3,
    BookOpen,
    CheckCircle,
    GraduationCap,
    Target,
    NotebookPen,
    Bookmark,
    Trophy,
    RefreshCw
} from "lucide-react";

import {
    useAnalytics
} from "../hooks/useAnalytics.js";

import "../styles/analytics.css";

export default function ClassicAnalytics() {

    const { getAnalytics } = useAnalytics();

    const [data, setData] = useState(null);

    const [error, setError] = useState("");

    const refreshAnalytics = useCallback(() => {

        try {

            setData(getAnalytics());

            setError("");

        } catch (err) {

            setData(null);

            setError(
                err.message ||
                "Unable to load learning analytics."
            );
        }

    }, [getAnalytics]);

    useEffect(() => {

        refreshAnalytics();

        window.addEventListener(
            "storage",
            refreshAnalytics
        );

        return () => window.removeEventListener(
            "storage",
            refreshAnalytics
        );

    }, [refreshAnalytics]);

    if (!data) {

        return (

            <div className="analytics-page">

                <h2>Learning Analytics</h2>

                <p role="status">
                    {error || "Loading analytics..."}
                </p>

                <button onClick={refreshAnalytics}>
                    Retry
                </button>

            </div>
        );
    }

    const quizAvailable = data.quizAvailable;

    const cards = [

        {
            label: "Total Lessons",
            value: data.totalLessons,
            icon: BookOpen,
            color: "#8b5cf6"
        },

        {
            label: "Completed Lessons",
            value: data.completedLessons,
            icon: CheckCircle,
            color: "#22c55e"
        },

        {
            label: "Quizzes Completed",
            value: quizAvailable
                ? data.quiz.totalQuizzes
                : "N/A",
            icon: GraduationCap,
            color: "#3b82f6"
        },

        {
            label: "Quiz Accuracy",
            value: quizAvailable
                ? `${data.quiz.accuracy}%`
                : "N/A",
            icon: Target,
            color: "#f97316"
        },

        {
            label: "Personal Notes",
            value: data.totalNotes,
            icon: NotebookPen,
            color: "#ec4899"
        },

        {
            label: "Bookmarks",
            value: data.totalBookmarks,
            icon: Bookmark,
            color: "#06b6d4"
        }
    ];

    const achievements = data.achievements.filter(
        item => quizAvailable ||
            ![
                "first-quiz",
                "ten-quizzes",
                "perfect-score"
            ].includes(item.id)
    );

    const unlocked = achievements.filter(
        item => item.unlocked
    ).length;

    return (

        <div className="analytics-page">

            <div className="analytics-header">

                <div>

                    <h1>
                        <BarChart3 />
                        Learning Analytics
                    </h1>

                    <p>
                        Track your programming learning journey.
                    </p>

                </div>

                <button
                    className="analytics-refresh"
                    onClick={refreshAnalytics}
                >

                    <RefreshCw size={17} />
                    Refresh

                </button>

            </div>

            {error && (
                <p role="alert">{error}</p>
            )}

            <div className="analytics-stats">

                {cards.map(card => {

                    const Icon = card.icon;

                    return (

                        <div
                            className="analytics-card"
                            key={card.label}
                        >

                            <Icon
                                size={25}
                                color={card.color}
                            />

                            <h2>{card.value}</h2>

                            <p>{card.label}</p>

                        </div>
                    );
                })}

            </div>

            <div className="analytics-panel">

                <h2>Overall Learning Progress</h2>

                <div className="analytics-overall">

                    <div
                        className="analytics-ring"
                        style={{
                            "--progress":
                                `${data.overallProgress}%`
                        }}
                    >

                        <div>

                            <strong>
                                {data.overallProgress}%
                            </strong>

                            <span>Completed</span>

                        </div>

                    </div>

                    <div className="analytics-summary">

                        <p>
                            Completed:
                            {" "}{data.completedLessons}
                            /{data.totalLessons} lessons
                        </p>

                        <p>
                            Remaining:
                            {" "}{data.remainingLessons} lessons
                        </p>

                        <p>
                            Subjects started:
                            {" "}{data.startedSubjects}
                            /{data.totalSubjects}
                        </p>

                        <p>
                            Subjects completed:
                            {" "}{data.completedSubjects}
                        </p>

                    </div>

                </div>

            </div>

            <div className="analytics-panel">

                <h2>Subject-wise Progress</h2>

                {data.subjectProgress.map(subject => (

                    <div
                        className="analytics-subject"
                        key={subject.id}
                    >

                        <div className="analytics-subject-info">

                            <strong>
                                {subject.name}
                            </strong>

                            <span>
                                {subject.completed}/{subject.total}
                                {" "}· {subject.percentage}%
                            </span>

                        </div>

                        <div className="analytics-track">

                            <div
                                style={{
                                    width:
                                        `${subject.percentage}%`,
                                    background: subject.color
                                }}
                            />

                        </div>

                    </div>

                ))}

            </div>

            <div className="analytics-panel">

                <h2>Quiz Performance</h2>

                {!quizAvailable ? (

                    <p className="analytics-muted">

                        Account-based quiz history is not
                        connected yet. Quiz statistics will
                        become available after integration.

                    </p>

                ) : (

                    <>

                        <div className="analytics-quiz-stats">

                            <div>

                                <strong>
                                    {data.quiz.averageScore}%
                                </strong>

                                <p>Average Score</p>

                            </div>

                            <div>

                                <strong>
                                    {data.quiz.bestScore}%
                                </strong>

                                <p>Best Score</p>

                            </div>

                            <div>

                                <strong>
                                    {data.quiz.correctAnswers}
                                </strong>

                                <p>Correct Answers</p>

                            </div>

                            <div>

                                <strong>
                                    {data.quiz.totalQuestions}
                                </strong>

                                <p>Questions Attempted</p>

                            </div>

                        </div>

                        <h3>Recent Quiz Scores</h3>

                        {data.quiz.recentQuizzes.length === 0 ? (

                            <p className="analytics-muted">

                                Complete a quiz to see
                                your performance.

                            </p>

                        ) : (

                            <div className="analytics-chart">

                                {data.quiz.recentQuizzes.map(
                                    (quiz, index) => (

                                        <div
                                            className="analytics-chart-column"
                                            key={quiz.id}
                                            title={quiz.subjectName}
                                        >

                                            <span>
                                                {quiz.percentage}%
                                            </span>

                                            <div className="analytics-bar-area">

                                                <div
                                                    className="analytics-bar"
                                                    style={{
                                                        height:
                                                            `${quiz.percentage}%`
                                                    }}
                                                />

                                            </div>

                                            <small>
                                                Q{index + 1}
                                            </small>

                                        </div>
                                    )
                                )}

                            </div>

                        )}

                    </>

                )}

            </div>

            <div className="analytics-panel">

                <h2>
                    <Trophy size={23} />
                    Achievements
                </h2>

                <p className="analytics-muted">

                    {unlocked} of {achievements.length}
                    {" "}available achievements unlocked

                </p>

                <div className="analytics-achievements">

                    {achievements.map(item => (

                        <div
                            key={item.id}
                            className={
                                `analytics-achievement ${
                                    item.unlocked
                                        ? "unlocked"
                                        : "locked"
                                }`
                            }
                        >

                            <div className="achievement-icon">

                                {item.icon}

                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                            <div className="analytics-track">

                                <div
                                    style={{
                                        width:
                                            `${item.percentage}%`
                                    }}
                                />

                            </div>

                            <small>

                                {item.unlocked
                                    ? "Unlocked"
                                    : `${item.current}/${item.target}`}

                            </small>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}
