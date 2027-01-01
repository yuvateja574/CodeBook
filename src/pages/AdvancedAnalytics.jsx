import { useChallengeStorage } from "../hooks/useChallengeStorage.js";
import { useTutorStorage } from "../hooks/useTutorStorage.js";
import { useRoadmapStorage } from "../hooks/useRoadmapStorage.js";
import { useReviewStorage } from "../hooks/useReviewStorage.js";


import {
    useState,
    useEffect,
    useCallback
} from "react";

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
} from "../services/advancedAnalyticsService.js";
import {
    useQuizStorage
} from "../hooks/useQuizStorage.js";

import {
    useProgressStorage
} from "../hooks/useProgressStorage.js";

import {
    useNotesStorage
} from "../hooks/useNotesStorage.js";

import {
    useBookmarksStorage
} from "../hooks/useBookmarksStorage.js";

import "../styles/advanced-analytics.css";


// ==========================================
// STATISTICS CARD
// ==========================================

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


// ==========================================
// PROGRESS BAR
// ==========================================

function ProgressBar({ value, color }) {

    const percentage = Math.max(
        0,
        Math.min(100, Number(value) || 0)
    );

    return (

        <div
            className="aa-track"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
        >

            <div
                style={{
                    width: `${percentage}%`,
                    background: color || "#8b5cf6"
                }}
            />

        </div>
    );
}


// ==========================================
// ADVANCED ACCOUNT ANALYTICS
// ==========================================

export default function AdvancedAnalytics() {

    const { getChallenges } = useChallengeStorage();

    const { getTutorSessions } = useTutorStorage();

    const { getRoadmaps } = useRoadmapStorage();

    const { getReviews } = useReviewStorage();


    const { getProgress } = useProgressStorage();

    const { getNotes } = useNotesStorage();

    const {
    getBookmarks
} = useBookmarksStorage();

// NEW CODE
const {
    getQuizHistory
} = useQuizStorage();

    const [period, setPeriod] = useState("30");

    const [data, setData] = useState(null);

    const [error, setError] = useState("");

    const [exporting, setExporting] = useState(false);


    // ======================================
    // LOAD CURRENT ACCOUNT ANALYTICS
    // ======================================

   
const refreshAnalytics = useCallback(() => {

    try {

        const analytics = getAdvancedAnalytics(
            period,
            {
                getProgress,
                getNotes,
                getBookmarks,
                getQuizHistory,
                getChallenges,
                getTutorSessions,
                getRoadmaps,
                getReviews
            }
        );

        setData(analytics);

        setError("");

    } catch {

        setData(null);

        setError(
            "Unable to load account learning analytics."
        );
    }

}, [
    period,
    getProgress,
    getNotes,
    getBookmarks,
    getQuizHistory,
    getChallenges,
    getTutorSessions,
    getRoadmaps,
    getReviews
]);


    // ======================================
    // AUTOMATIC REFRESH
    // ======================================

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

    }, [refreshAnalytics]);


    // ======================================
    // EXPORT PDF REPORT
    // ======================================

    async function downloadReport() {

        if (!data || exporting) return;

        // Prevent misleading PDF statistics
        // until the report generator supports
        // unavailable account storage sources.

        if (
            !data.quiz.available ||
            !data.challenges.available ||
            !data.tutor.available ||
            !data.roadmaps.available ||
            !data.reviews.available
        ) {

            setError(
                "Analytics PDF export is temporarily " +
                "unavailable while account storage " +
                "integration is in progress."
            );

            return;
        }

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


    // ======================================
    // LOADING STATE
    // ======================================

    if (!data) {

        return (

            <div className="aa-page">

                <h2>
                    Advanced Learning Analytics
                </h2>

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


    // ======================================
    // DISPLAY VALUES
    // ======================================

    const periodLabel = period === "all"

        ? "All time"

        : `Last ${period} days`;

    const maxActivity = Math.max(

        1,

        ...data.activity.map(item => item.count)
    );

    const totalActivity = data.activity.reduce(

        (sum, item) => sum + item.count,

        0
    );


    // ======================================
    // STATISTICS CARDS
    // ======================================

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

            value:
                !data.quiz.available ||
                data.quiz.accuracy === null

                    ? "N/A"

                    : `${data.quiz.accuracy}%`,

            scope: periodLabel
        },

        {
            icon: GraduationCap,
            label: "Quizzes Completed",

            value: data.quiz.available

                ? data.quiz.total

                : "N/A",

            scope: periodLabel
        },

        {
            icon: Code,
            label: "Challenges Completed",

            value: data.challenges.available

                ? data.challenges.completed

                : "N/A",

            scope: periodLabel
        },

        {
            icon: GraduationCap,
            label: "Programming Tutor Sessions",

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


    // ======================================
    // MAIN USER INTERFACE
    // ======================================

    return (

        <div className="aa-page">

            <header className="aa-header">

                <div>

                    <h1>

                        <BarChart3 />

                        Advanced Learning Analytics

                    </h1>

                    <p>

                        Understand your personal
                        learning progress.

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

                <p
                    className="aa-error"
                    role="alert"
                >

                    {error}

                </p>

            )}


            {/* DATE FILTERS */}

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

                Date filters apply to timestamped
                activities. Lesson progress and saved
                item totals remain current or all-time
                statistics.

            </p>


            {/* STATISTICS CARDS */}

            <div className="aa-stats">

                {cards.map(card => (

                    <StatCard
                        key={card.label}
                        {...card}
                    />

                ))}

            </div>


            {/* OVERALL PROGRESS */}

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


            {/* LEARNING ACTIVITY */}

            <section className="aa-panel">

                <h2>

                    <Activity size={21} />

                    Learning Activity

                </h2>

                {!data.activityAvailable ? (

                    <p className="aa-muted">

                        Account-based activity history
                        is not connected yet.

                    </p>

                ) : (

                    <>

                        <p className="aa-muted">

                            {totalActivity} recorded
                            activities in the last
                            {" "}{data.activity.length}
                            {" "}days.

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

                                        <span>
                                            {item.count}
                                        </span>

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

                                        <small>
                                            {item.label}
                                        </small>

                                    </div>

                                ))}

                            </div>

                        </div>

                        <p className="aa-muted">

                            Includes activity from
                            connected account storage
                            sources only.

                        </p>

                    </>

                )}

            </section>


            {/* SUBJECT PROGRESS */}

            <section className="aa-panel">

                <h2>Subject-wise Progress</h2>

                {data.subjectProgress.map(subject => (

                    <div
                        className="aa-subject"
                        key={subject.id}
                    >

                        <div className="aa-subject-info">

                            <strong>

                                {subject.name}

                            </strong>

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


            {/* QUIZZES AND CHALLENGES */}

            <div className="aa-two-columns">

                <section className="aa-panel">

                    <h2>Quiz Performance</h2>

                    {!data.quiz.available ? (

                        <p className="aa-muted">

                            Account-based quiz history
                            is not connected yet.

                        </p>

                    ) : (

                        <>

                            <div className="aa-metrics">

                                <div>

                                    <strong>

                                        {data.quiz.totalQuestions}

                                    </strong>

                                    <span>
                                        Questions in quizzes
                                    </span>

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

                                    No saved quizzes
                                    in this period.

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
                                        value={quiz.percentage}
                                    />

                                </div>

                            ))}

                        </>

                    )}

                </section>


                {/* CODING CHALLENGES */}

                <section className="aa-panel">

                    <h2>Coding Challenges</h2>

                    {!data.challenges.available ? (

                        <p className="aa-muted">

                            Account-based coding challenge
                            storage is not connected yet.

                        </p>

                    ) : (

                        <>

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

                                [
                                    "Easy",
                                    data.challenges.easy,
                                    "#22c55e"
                                ],

                                [
                                    "Medium",
                                    data.challenges.medium,
                                    "#f59e0b"
                                ],

                                [
                                    "Hard",
                                    data.challenges.hard,
                                    "#ef4444"
                                ]

                            ].map(([label, count, color]) => (

                                <div
                                    className="aa-subject"
                                    key={label}
                                >

                                    <div className="aa-subject-info">

                                        <strong>
                                            {label}
                                        </strong>

                                        <span>
                                            {count}
                                        </span>

                                    </div>

                                    <ProgressBar
                                        color={color}
                                        value={
                                            data.challenges.completed

                                                ? count /
                                                  data.challenges.completed *
                                                  100

                                                : 0
                                        }
                                    />

                                </div>

                            ))}

                            <p className="aa-muted">

                                Completion is marked by
                                the student, not verified
                                by automatic tests.

                            </p>

                        </>

                    )}

                </section>

            </div>


            {/* AI LEARNING TOOLS */}

            <section className="aa-panel">

                <h2>AI Learning Tools</h2>

                <div className="aa-metrics">

                    <div>

                        <strong>

                            {data.tutor.available

                                ? data.tutor.interactions

                                : "N/A"}

                        </strong>

                        <span>
                            Tutor Answers · All Time
                        </span>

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

                        <span>
                            Code Reviews · Selected Period
                        </span>

                    </div>

                </div>

            </section>


            {/* SMART RECOMMENDATIONS */}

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


            {/* STORAGE AVAILABILITY */}

            {Object.values(data.sources).some(
                available => !available
            ) && (

                <p className="aa-muted">

                    N/A means that an account storage
                    source is not connected yet.
                    Existing learning records have
                    not been deleted.

                </p>

            )}

            <footer className="aa-footer">

                CodeBook Learning Analytics ·
                Calculated from current account records

            </footer>

        </div>
    );
}

