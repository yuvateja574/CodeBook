
import { useState, useEffect } from "react";

import {
    BarChart3,
    BookOpen,
    CheckCircle,
    Target,
    GraduationCap,
    Code,
    Route,
    FileCode,
    NotebookPen,
    Bookmark,
    Download,
    RefreshCw,
    Sparkles,
    Activity
} from "lucide-react";

import {
    getAdvancedAnalytics
} from "../services/advancedAnalyticsService";

import "../styles/advanced-analytics.css";

function StatCard({
    icon: Icon,
    label,
    value,
    scope
}) {

    return (

        <div className="aa-stat">

            <Icon size={25} />

            <strong>{value}</strong>

            <span>{label}</span>

            <small>{scope}</small>

        </div>
    );
}

function ProgressBar({ value, color }) {

    return (

        <div
            className="aa-track"
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}
        >

            <div
                style={{
                    width: `${value}%`,
                    background: color || "#8b5cf6"
                }}
            />

        </div>
    );
}

export default function AdvancedAnalytics() {

    const [period, setPeriod] = useState("30");

    const [data, setData] = useState(null);

    const [error, setError] = useState("");

    const [exporting, setExporting] =
        useState(false);

    function refreshAnalytics() {

        try {

            setData(
                getAdvancedAnalytics(period)
            );

            setError("");

        } catch (err) {

            setData(null);

            setError(
                err.message ||
                "Unable to load analytics."
            );
        }
    }

    useEffect(() => {

        refreshAnalytics();

        window.addEventListener(
            "storage",
            refreshAnalytics
        );

        return () => {

            window.removeEventListener(
                "storage",
                refreshAnalytics
            );
        };

    }, [period]);

    async function downloadReport() {

        if (!data || exporting) return;

        setExporting(true);

        setError("");

        try {

            const { exportAnalyticsReport } =
                await import(
                    "../services/analyticsReportService"
                );

            exportAnalyticsReport(data);

        } catch (err) {

            setError(
                err.message ||
                "Unable to export report."
            );

        } finally {

            setExporting(false);
        }
    }

    const periodLabel = period === "all"
        ? "All time"
        : `Last ${period} days`;

    if (!data) {

        return (

            <div className="aa-page">

                <h2>Advanced Learning Analytics</h2>

                <p role="status">
                    {error || "Loading analytics..."}
                </p>

                <button
                    className="aa-button"
                    onClick={refreshAnalytics}
                >
                    Retry
                </button>

            </div>
        );
    }

    const maxActivity = Math.max(
        1,
        ...data.activity.map(item => item.count)
    );

    const totalActivity = data.activity.reduce(
        (sum, item) => sum + item.count,
        0
    );

    const cards = [

        {
            icon: BookOpen,
            label: "Total Lessons",
            value: data.totalLessons,
            scope: "All time"
        },

        {
            icon: CheckCircle,
            label: "Completed Lessons",
            value: data.completedLessons,
            scope: "All time"
        },

        {
            icon: Target,
            label: "Quiz Accuracy",
            value: data.quiz.accuracy === null
                ? "N/A"
                : `${data.quiz.accuracy}%`,
            scope: periodLabel
        },

        {
            icon: GraduationCap,
            label: "Quizzes Completed",
            value: data.quiz.total,
            scope: periodLabel
        },

        {
            icon: Code,
            label: "Challenges Completed",
            value: data.challenges.completed,
            scope: periodLabel
        },

        {
            icon: GraduationCap,
            label: "AI Tutor Sessions",
            value: data.tutor.available
                ? data.tutor.sessions
                : "N/A",
            scope: periodLabel
        },

        {
            icon: Route,
            label: "Saved Roadmaps",
            value: data.roadmaps.available
                ? data.roadmaps.total
                : "N/A",
            scope: "Current"
        },

        {
            icon: FileCode,
            label: "AI Code Reviews",
            value: data.reviews.available
                ? data.reviews.total
                : "N/A",
            scope: periodLabel
        },

        {
            icon: NotebookPen,
            label: "Personal Notes",
            value: data.totalNotes,
            scope: "Current"
        },

        {
            icon: Bookmark,
            label: "Bookmarks",
            value: data.totalBookmarks,
            scope: "Current"
        }
    ];

    return (

        <div className="aa-page">

            <header className="aa-header">

                <div>

                    <h1>
                        <BarChart3 />
                        Advanced Learning Analytics
                    </h1>

                    <p>
                        Understand your learning progress
                    </p>

                </div>

                <div className="aa-actions">

                    <button
                        className="aa-button"
                        onClick={refreshAnalytics}
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                    <button
                        className="aa-button aa-primary"
                        disabled={exporting}
                        onClick={downloadReport}
                    >
                        <Download size={17} />

                        {exporting
                            ? "Exporting..."
                            : "Export PDF"}
                    </button>

                </div>

            </header>

            {error && (

                <p className="aa-error" role="alert">
                    {error}
                </p>
            )}

            <div className="aa-filters">

                {[
                    ["7", "Last 7 Days"],
                    ["30", "Last 30 Days"],
                    ["all", "All Time"]
                ].map(([value, label]) => (

                    <button
                        key={value}
                        aria-pressed={period === value}
                        className={
                            period === value
                                ? "selected"
                                : ""
                        }
                        onClick={() => setPeriod(value)}
                    >

                        {label}

                    </button>
                ))}

            </div>

            <p className="aa-muted">

                Date filters apply to timestamped activities.
                Lesson progress and saved item totals
                remain all-time or current statistics.

            </p>

            <div className="aa-stats">

                {cards.map(card => (

                    <StatCard
                        key={card.label}
                        {...card}
                    />
                ))}

            </div>

            <section className="aa-panel">

                <h2>Overall Learning Progress</h2>

                <div className="aa-overall">

                    <div
                        className="aa-ring"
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

                    <div>

                        <p>
                            Total lessons:
                            {" "}{data.totalLessons}
                        </p>

                        <p>
                            Completed:
                            {" "}{data.completedLessons}
                        </p>

                        <p>
                            Remaining:
                            {" "}{data.remainingLessons}
                        </p>

                        <p>
                            Subjects completed:
                            {" "}{data.completedSubjects}
                            /{data.totalSubjects}
                        </p>

                    </div>

                </div>

            </section>

            <section className="aa-panel">

                <h2>
                    <Activity size={21} />
                    Learning Activity
                </h2>

                <p className="aa-muted">

                    {totalActivity} recorded activities
                    in the last {data.activity.length} days.

                </p>

                <div className="aa-chart-scroll">

                    <div
                        className="aa-chart"
                        style={{
                            minWidth:
                                `${data.activity.length * 28}px`
                        }}
                    >

                        {data.activity.map(item => (

                            <div
                                className="aa-chart-column"
                                key={item.date}
                                title={
                                    `${item.label}: ` +
                                    `${item.count} activities`
                                }
                            >

                                <span>{item.count}</span>

                                <div className="aa-bar-area">

                                    <div
                                        className="aa-bar"
                                        style={{
                                            height:
                                                `${item.count /
                                                    maxActivity * 100}%`
                                        }}
                                    />

                                </div>

                                <small>{item.label}</small>

                            </div>
                        ))}

                    </div>

                </div>

                <p className="aa-muted">

                    Includes saved quiz completions,
                    completed challenges, new tutor
                    sessions and code reviews where
                    timestamps are available.

                </p>

            </section>

            <section className="aa-panel">

                <h2>Subject-wise Progress</h2>

                {data.subjectProgress.map(subject => (

                    <div
                        className="aa-subject"
                        key={subject.id}
                    >

                        <div className="aa-subject-info">

                            <strong>{subject.name}</strong>

                            <span>
                                {subject.completed}
                                /{subject.total}
                                {" · "}
                                {subject.percentage}%
                            </span>

                        </div>

                        <ProgressBar
                            value={subject.percentage}
                            color={subject.color}
                        />

                    </div>
                ))}

            </section>

            <div className="aa-two-columns">

                <section className="aa-panel">

                    <h2>Quiz Performance</h2>

                    <div className="aa-metrics">

                        <div>

                            <strong>
                                {data.quiz.totalQuestions}
                            </strong>

                            <span>Questions in quizzes</span>

                        </div>

                        <div>

                            <strong>
                                {data.quiz.correctAnswers}
                            </strong>

                            <span>Correct Answers</span>

                        </div>

                        <div>

                            <strong>

                                {data.quiz.bestScore === null
                                    ? "N/A"
                                    : `${data.quiz.bestScore}%`}

                            </strong>

                            <span>Best Score</span>

                        </div>

                    </div>

                    <h3>Recent Quiz Results</h3>

                    {!data.quiz.recent.length && (

                        <p className="aa-muted">

                            No saved quizzes in this period.

                        </p>
                    )}

                    {data.quiz.recent.map(quiz => (

                        <div
                            className="aa-subject"
                            key={quiz.id}
                        >

                            <div className="aa-subject-info">

                                <strong>

                                    {quiz.subjectName ||
                                     quiz.subjectId ||
                                     "Quiz"}

                                </strong>

                                <span>

                                    {quiz.percentage}%

                                </span>

                            </div>

                            <ProgressBar
                                value={
                                    Math.max(
                                        0,
                                        Math.min(
                                            100,
                                            Number(quiz.percentage) || 0
                                        )
                                    )
                                }
                            />

                        </div>
                    ))}

                </section>

                <section className="aa-panel">

                    <h2>Coding Challenges</h2>

                    <div className="aa-metrics">

                        <div>

                            <strong>
                                {data.challenges.total}
                            </strong>

                            <span>Saved</span>

                        </div>

                        <div>

                            <strong>
                                {data.challenges.completed}
                            </strong>

                            <span>Completed in Period</span>

                        </div>

                        <div>

                            <strong>
                                {data.challenges.pending}
                            </strong>

                            <span>Pending Overall</span>

                        </div>

                    </div>

                    {[
                        ["Easy", data.challenges.easy, "#22c55e"],
                        ["Medium", data.challenges.medium, "#f59e0b"],
                        ["Hard", data.challenges.hard, "#ef4444"]
                    ].map(([label, count, color]) => (

                        <div
                            className="aa-subject"
                            key={label}
                        >

                            <div className="aa-subject-info">

                                <strong>{label}</strong>

                                <span>{count}</span>

                            </div>

                            <ProgressBar
                                color={color}
                                value={
                                    data.challenges.completed
                                        ? count /
                                          data.challenges.completed * 100
                                        : 0
                                }
                            />

                        </div>
                    ))}

                    <p className="aa-muted">

                        Completion is marked by the student,
                        not verified by automatic tests.

                    </p>

                </section>

            </div>

            <section className="aa-panel">

                <h2>AI Learning Tools</h2>

                <div className="aa-metrics">

                    <div>

                        <strong>

                            {data.tutor.available
                                ? data.tutor.interactions
                                : "N/A"}

                        </strong>

                        <span>Tutor Answers · All Time</span>

                    </div>

                    <div>

                        <strong>

                            {data.roadmaps.available
                                ? data.roadmaps.total
                                : "N/A"}

                        </strong>

                        <span>Saved Roadmaps</span>

                    </div>

                    <div>

                        <strong>

                            {data.reviews.available
                                ? data.reviews.total
                                : "N/A"}

                        </strong>

                        <span>Code Reviews · Selected Period</span>

                    </div>

                </div>

            </section>

            <section className="aa-panel">

                <h2>

                    <Sparkles size={22} />

                    Smart Learning Recommendations

                </h2>

                {data.recommendations.map((item, index) => (

                    <div
                        className="aa-recommendation"
                        key={index}
                    >

                        <BookOpen size={20} />

                        <p>{item}</p>

                    </div>
                ))}

            </section>

            {(
                !data.tutor.available ||
                !data.roadmaps.available ||
                !data.reviews.available
            ) && (

                <p className="aa-muted">

                    N/A means that a storage source could
                    not be connected. It does not mean
                    that no learning activity occurred.

                </p>
            )}

            <footer className="aa-footer">

                CodeBook Learning Analytics ·
                Calculated from retained local records

            </footer>

        </div>
    );
}
