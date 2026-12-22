import {
    useState,
    useEffect,
    useMemo
} from "react";

import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CheckCircle,
    Circle,
    Search,
    Code2,
    Terminal,
    Lightbulb,
    GraduationCap,
    Bookmark,
    BookmarkCheck
} from "lucide-react";

import {
    loadLessons
} from "../data/lessons/lazyLoader";

import ExportButton from "../components/export/ExportButton";

import ExampleViewer, {
    CodeBlock
} from "../components/ExampleViewer";

import {
    getBookmarks,
    toggleBookmark
} from "../services/bookmarkStorage";

import "../styles/notebook.css";
import "../styles/bookmarks.css";

// Optimized notebook loader

export default function Notebook({
    subject,
    onBack,
    initialLessonId = null
}) {
    return (
        <NotebookLoader
            key={`${subject.id}-${initialLessonId ?? "default"}`}
            subject={subject}
            onBack={onBack}
            initialLessonId={initialLessonId}
        />
    );
}

function NotebookLoader({
    subject,
    onBack,
    initialLessonId
}) {
    const [lessons, setLessons] = useState(null);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let cancelled = false;

        setLessons(null);
        setError("");

        loadLessons(subject.id)
            .then(items => {
                if (!cancelled) {
                    setLessons(items);
                }
            })
            .catch(err => {
                if (!cancelled) {
                    setError(
                        err.message || "Unable to load lessons."
                    );
                }
            });

        return () => {
            cancelled = true;
        };

    }, [subject.id, attempt]);

    if (error) {
        return (
            <div className="page-content">
                <button
                    className="back-btn"
                    onClick={onBack}
                >
                    <ArrowLeft size={18} />
                    Back to Library
                </button>

                <div className="empty-state" role="alert">
                    <h2>Unable to load {subject.name}</h2>
                    <p>{error}</p>

                    <button
                        className="back-btn"
                        onClick={() => {
                            setError("");
                            setAttempt(value => value + 1);
                        }}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (lessons === null) {
        return (
            <div className="notebook-loading">
                <div className="loading-spinner" />

                <h2>Loading {subject.name}</h2>

                <p>Preparing lessons and examples...</p>

                <button
                    className="back-btn"
                    onClick={onBack}
                >
                    <ArrowLeft size={18} />
                    Back to Library
                </button>
            </div>
        );
    }

    return (
        <NotebookContent
            subject={subject}
            lessons={lessons}
            onBack={onBack}
            initialLessonId={initialLessonId}
        />
    );
}

// Main notebook content

function NotebookContent({
    subject,
    lessons,
    onBack,
    initialLessonId
}) {
    const [activeIndex, setActiveIndex] =
        useState(() => {
            const index = lessons.findIndex(
                item => item.id === initialLessonId
            );

            return index >= 0 ? index : 0;
        });

    const [search, setSearch] = useState("");

    // Learning progress

    const [completed, setCompleted] =
        useState(() => {
            try {
                const saved = JSON.parse(
                    localStorage.getItem(
                        "codebook-progress"
                    ) || "[]"
                );

                return Array.isArray(saved)
                    ? saved
                    : [];
            } catch {
                return [];
            }
        });

    // Bookmark storage

    const [initialBookmarks] = useState(() => {
        try {
            return {
                items: getBookmarks(),
                error: ""
            };
        } catch (err) {
            return {
                items: [],
                error: err.message
            };
        }
    });

    const [bookmarks, setBookmarks] =
        useState(initialBookmarks.items);

    const [bookmarkError, setBookmarkError] =
        useState(initialBookmarks.error);

    const lesson = lessons[activeIndex];

    // Fast completed lesson lookup

    const completedSet = useMemo(
        () => new Set(completed),
        [completed]
    );

    // Fast bookmark lookup

    const bookmarkedIds = useMemo(() => {
        return new Set(
            bookmarks
                .filter(
                    item => item.subjectId === subject.id
                )
                .map(item => item.lessonId)
        );
    }, [bookmarks, subject.id]);

    const bookmarked = lesson
        ? bookmarkedIds.has(lesson.id)
        : false;

    // Prepare chapter groups only when lessons change

    const chapterGroups = useMemo(() => {
        const groups = new Map();

        lessons.forEach((item, index) => {
            const category = item.category;

            if (!groups.has(category)) {
                groups.set(category, []);
            }

            groups.get(category).push({
                item,
                index,
                searchTitle: item.title.toLowerCase()
            });
        });

        return Array.from(
            groups,
            ([category, items]) => ({
                category,
                items
            })
        );
    }, [lessons]);

    // Optimized chapter filtering

    const filteredGroups = useMemo(() => {
        const query = search.toLowerCase();

        if (!query) {
            return chapterGroups;
        }

        return chapterGroups
            .map(group => ({
                category: group.category,
                items: group.items.filter(
                    entry =>
                        entry.searchTitle.includes(query)
                )
            }))
            .filter(group => group.items.length > 0);

    }, [chapterGroups, search]);

    // Learning statistics

    const completedCount = useMemo(() => {
        return lessons.filter(
            item => completedSet.has(item.id)
        ).length;
    }, [lessons, completedSet]);

    const progress = lessons.length
        ? Math.round(
            completedCount / lessons.length * 100
        )
        : 0;

    const totalExamples = useMemo(() => {
        return lessons.reduce(
            (total, item) =>
                total + (item.examples?.length || 1),
            0
        );
    }, [lessons]);

    // Select lesson

    function selectLesson(index) {
        if (index < 0 || index >= lessons.length) {
            return;
        }

        setActiveIndex(index);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Add or remove bookmark

    function handleToggleBookmark() {
        if (!lesson) return;

        try {
            toggleBookmark(subject, lesson);

            setBookmarks(getBookmarks());

            setBookmarkError("");
        } catch (err) {
            setBookmarkError(
                err.message || "Unable to save bookmark."
            );
        }
    }

    // Mark lesson as completed

    function toggleCompleted() {
        if (!lesson) return;

        const updated = completedSet.has(lesson.id)
            ? completed.filter(id => id !== lesson.id)
            : [...completed, lesson.id];

        try {
            localStorage.setItem(
                "codebook-progress",
                JSON.stringify(updated)
            );

            setCompleted(updated);
        } catch {
            alert("Unable to save progress permanently.");
        }
    }

    // Load PDF generator only when requested

    async function handleExportPDF() {
        if (!lesson) return;

        const { exportLessonPDF } =
            await import("../services/pdfService");

        return exportLessonPDF(subject, lesson);
    }

    // Subjects without lessons

    if (!lesson) {
        return (
            <div className="page-content">
                <button
                    className="back-btn"
                    onClick={onBack}
                >
                    <ArrowLeft size={18} />
                    Back to Library
                </button>

                <div className="empty-state">
                    <BookOpen
                        size={55}
                        color={subject.color}
                    />

                    <h1>{subject.name}</h1>

                    <p>{subject.description}</p>

                    <p>
                        Lessons for this subject
                        will be added soon.
                    </p>
                </div>
            </div>
        );
    }

    const hasMultipleExamples =
        Array.isArray(lesson.examples) &&
        lesson.examples.length > 0;

    return (
        <div className="notebook-layout">

            {/* CHAPTER SIDEBAR */}

            <aside className="chapter-sidebar">

                <button
                    className="back-btn"
                    onClick={onBack}
                >
                    <ArrowLeft size={16} />
                    Library
                </button>

                <div className="notebook-subject">

                    <div
                        className="notebook-symbol"
                        style={{
                            color: subject.color
                        }}
                    >
                        {subject.symbol}
                    </div>

                    <h2>{subject.name}</h2>

                    <p>{lessons.length} lessons</p>

                    <p>
                        {totalExamples} example programs
                    </p>

                </div>

                {/* LEARNING PROGRESS */}

                <div className="learning-progress">

                    <div className="progress-label">
                        <span>Learning Progress</span>
                        <strong>{progress}%</strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${progress}%`
                            }}
                        />
                    </div>

                    <small>
                        {completedCount} of{" "}
                        {lessons.length} lessons completed
                    </small>

                </div>

                {/* CHAPTER SEARCH */}

                <div className="chapter-search">

                    <Search size={17} />

                    <input
                        placeholder="Search chapters..."
                        value={search}
                        onChange={event =>
                            setSearch(event.target.value)
                        }
                    />

                </div>

                {/* OPTIMIZED CHAPTER GROUPS */}

                {filteredGroups.map(group => (

                    <div
                        className="chapter-group"
                        key={group.category}
                    >

                        <h4>{group.category}</h4>

                        {group.items.map(({ item, index }) => {

                            const isCompleted =
                                completedSet.has(item.id);

                            const isSaved =
                                bookmarkedIds.has(item.id);

                            return (
                                <button
                                    key={item.id}
                                    className={
                                        `chapter-item ${
                                            activeIndex === index
                                                ? "selected"
                                                : ""
                                        }`
                                    }
                                    onClick={() =>
                                        selectLesson(index)
                                    }
                                >

                                    {isCompleted ? (
                                        <CheckCircle
                                            size={17}
                                            color="#4ade80"
                                        />
                                    ) : (
                                        <Circle size={16} />
                                    )}

                                    <span>{item.title}</span>

                                    {isSaved && (
                                        <Bookmark
                                            size={14}
                                            color="#a78bfa"
                                            fill="#a78bfa"
                                            style={{
                                                marginLeft: "auto",
                                                flexShrink: 0
                                            }}
                                        />
                                    )}

                                </button>
                            );
                        })}

                    </div>
                ))}

                {filteredGroups.length === 0 && (
                    <p className="no-chapters">
                        No matching chapters.
                    </p>
                )}

            </aside>

            {/* MAIN LESSON CONTENT */}

            <article className="lesson-content">

                <div className="lesson-breadcrumb">
                    {subject.name}
                    {" / "}
                    {lesson.category}
                </div>

                <div className="lesson-meta">

                    <span className="lesson-level">
                        {lesson.level}
                    </span>

                    <span>
                        Lesson {activeIndex + 1}
                        {" "}of {lessons.length}
                    </span>

                </div>

                {/* CORRECTED LESSON TITLE */}

                <h1 className="lesson-title">
                    {lesson.title}
                </h1>

                {/* LAZY PDF EXPORT */}

                <div style={{ marginBottom: "20px" }}>

                    <ExportButton
                        label="Download Lesson PDF"
                        onExport={handleExportPDF}
                    />

                </div>

                {/* BOOKMARK BUTTON */}

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "12px",
                        marginBottom: "24px"
                    }}
                >

                    <button
                        type="button"
                        className={`lesson-bookmark-btn ${
                            bookmarked ? "active" : ""
                        }`}
                        onClick={handleToggleBookmark}
                        aria-pressed={bookmarked}
                    >

                        {bookmarked ? (
                            <BookmarkCheck size={19} />
                        ) : (
                            <Bookmark size={19} />
                        )}

                        {bookmarked
                            ? "Bookmarked"
                            : "Bookmark Lesson"
                        }

                    </button>

                    {bookmarked && (
                        <span
                            style={{
                                color: "#a78bfa",
                                fontSize: "13px"
                            }}
                        >
                            Saved to your bookmarks
                        </span>
                    )}

                </div>

                {bookmarkError && (
                    <div
                        className="bm-error"
                        role="alert"
                    >
                        {bookmarkError}
                    </div>
                )}

                {/* EXPLANATION */}

                <section className="lesson-section">

                    <h2>
                        <BookOpen size={21} />
                        Explanation
                    </h2>

                    <p>{lesson.explanation}</p>

                </section>

                {/* KEY POINTS */}

                <section className="lesson-section">

                    <h2>Key Points</h2>

                    <ul className="lesson-points">

                        {(lesson.points || []).map(
                            (point, index) => (
                                <li key={index}>
                                    {point}
                                </li>
                            )
                        )}

                    </ul>

                </section>

                {/* MULTIPLE EXAMPLES */}

                {hasMultipleExamples ? (

                    <ExampleViewer
                        key={lesson.id}
                        examples={lesson.examples}
                        language={subject.name}
                    />

                ) : (

                    <>

                        {/* SYNTAX */}

                        <section className="lesson-section">

                            <h2>
                                <Code2 size={21} />
                                Syntax
                            </h2>

                            <CodeBlock
                                key={`${lesson.id}-syntax`}
                                code={lesson.syntax}
                                label={subject.name}
                            />

                        </section>

                        {/* EXAMPLE PROGRAM */}

                        <section className="lesson-section">

                            <h2>
                                <Code2 size={21} />
                                Example Program
                            </h2>

                            <CodeBlock
                                key={`${lesson.id}-code`}
                                code={lesson.code}
                                label={subject.name}
                            />

                        </section>

                        {/* EXPECTED OUTPUT */}

                        <section className="lesson-section">

                            <h2>
                                <Terminal size={21} />
                                Expected Output
                            </h2>

                            <div className="output-container">
                                <pre>{lesson.output}</pre>
                            </div>

                        </section>

                        {/* PRACTICE */}

                        <section className="practice-box">

                            <h2>
                                <Lightbulb size={21} />
                                Practice Yourself
                            </h2>

                            <p>{lesson.practice}</p>

                        </section>

                    </>
                )}

                {/* INTERVIEW QUESTION */}

                {lesson.interview && (

                    <section className="interview-box">

                        <h3>
                            <GraduationCap size={22} />
                            Interview Question
                        </h3>

                        <p>{lesson.interview}</p>

                    </section>
                )}

                {/* MARK LESSON COMPLETE */}

                <button
                    className={`complete-btn ${
                        completedSet.has(lesson.id)
                            ? "is-completed"
                            : ""
                    }`}
                    onClick={toggleCompleted}
                >

                    <CheckCircle size={20} />

                    {completedSet.has(lesson.id)
                        ? "Completed"
                        : "Mark as Completed"
                    }

                </button>

                {/* LESSON NAVIGATION */}

                <div className="lesson-navigation">

                    <button
                        disabled={activeIndex === 0}
                        onClick={() =>
                            selectLesson(activeIndex - 1)
                        }
                    >

                        <ArrowLeft size={18} />
                        Previous Lesson

                    </button>

                    <button
                        disabled={
                            activeIndex === lessons.length - 1
                        }
                        onClick={() =>
                            selectLesson(activeIndex + 1)
                        }
                    >

                        Next Lesson
                        <ArrowRight size={18} />

                    </button>

                </div>

            </article>

        </div>
    );
}