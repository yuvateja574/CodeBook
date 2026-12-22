import { useState } from "react";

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

import { getLessons } from "../data/lessons";

import ExportButton from "../components/export/ExportButton";
import { exportLessonPDF } from "../services/pdfService";

import ExampleViewer, {
    CodeBlock
} from "../components/ExampleViewer";

import {
    getBookmarks,
    toggleBookmark
} from "../services/bookmarkStorage";

import "../styles/notebook.css";
import "../styles/bookmarks.css";

export default function Notebook({
    subject,
    onBack,
    initialLessonId = null
}) {

    const lessons = getLessons(subject.id);

    // Open selected or bookmarked lesson
    const [activeIndex, setActiveIndex] =
        useState(() => {

            const index = lessons.findIndex(
                item => item.id === initialLessonId
            );

            return index >= 0 ? index : 0;
        });

    const [search, setSearch] =
        useState("");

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

    // Check current lesson bookmark status
    const bookmarked = lesson
        ? bookmarks.some(
            item =>
                item.subjectId === subject.id &&
                item.lessonId === lesson.id
        )
        : false;

    const categories = [
        ...new Set(
            lessons.map(item => item.category)
        )
    ];

    const completedCount = lessons.filter(
        item => completed.includes(item.id)
    ).length;

    const progress = lessons.length
        ? Math.round(
            completedCount / lessons.length * 100
        )
        : 0;

    const totalExamples = lessons.reduce(
        (total, item) => {

            return total + (
                item.examples?.length || 1
            );

        },
        0
    );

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

        const updated = completed.includes(lesson.id)

            ? completed.filter(
                id => id !== lesson.id
            )

            : [...completed, lesson.id];

        try {

            localStorage.setItem(
                "codebook-progress",
                JSON.stringify(updated)
            );

            setCompleted(updated);

        } catch {

            alert(
                "Unable to save progress permanently."
            );

        }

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

                    <p>
                        {lessons.length} lessons
                    </p>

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

                        {completedCount} of
                        {" "}{lessons.length}
                        {" "}lessons completed

                    </small>

                </div>

                {/* CHAPTER SEARCH */}

                <div className="chapter-search">

                    <Search size={17} />

                    <input
                        placeholder="Search chapters..."
                        value={search}
                        onChange={e =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                {/* CHAPTER GROUPS */}

                {categories.map(category => {

                    const filtered = lessons.filter(
                        item =>

                            item.category === category &&

                            item.title
                                .toLowerCase()
                                .includes(
                                    search.toLowerCase()
                                )
                    );

                    if (!filtered.length) {

                        return null;

                    }

                    return (

                        <div
                            className="chapter-group"
                            key={category}
                        >

                            <h4>{category}</h4>

                            {filtered.map(item => {

                                const index =
                                    lessons.findIndex(
                                        l => l.id === item.id
                                    );

                                const isCompleted =
                                    completed.includes(
                                        item.id
                                    );

                                const isSaved =
                                    bookmarks.some(
                                        bookmark =>
                                            bookmark.subjectId ===
                                                subject.id &&
                                            bookmark.lessonId ===
                                                item.id
                                    );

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

                                        <span>
                                            {item.title}
                                        </span>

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

                    );

                })}

                {!lessons.some(item =>

                    item.title
                        .toLowerCase()
                        .includes(
                            search.toLowerCase()
                        )

                ) && (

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

                <h1 className="lesson-title">

                    {lesson.title}
                    <h1>{lesson.title}</h1>

<ExportButton
    label="Download Lesson PDF"
    onExport={() => exportLessonPDF(subject, lesson)}
/>

                </h1>

                {/* NEW BOOKMARK BUTTON */}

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

                        {lesson.points.map((point, i) => (

                            <li key={i}>

                                {point}

                            </li>

                        ))}

                    </ul>

                </section>

                {/* MULTIPLE EXAMPLE SYSTEM */}

                {hasMultipleExamples ? (

                    <ExampleViewer
                        key={lesson.id}
                        examples={lesson.examples}
                        language={subject.name}
                    />

                ) : (

                    <>

                        {/* ORIGINAL LESSON SYNTAX */}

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

                        {/* ORIGINAL EXAMPLE PROGRAM */}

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

                        {/* ORIGINAL OUTPUT */}

                        <section className="lesson-section">

                            <h2>

                                <Terminal size={21} />

                                Expected Output

                            </h2>

                            <div className="output-container">

                                <pre>{lesson.output}</pre>

                            </div>

                        </section>

                        {/* ORIGINAL PRACTICE */}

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
                        completed.includes(lesson.id)
                            ? "is-completed"
                            : ""
                    }`}
                    onClick={toggleCompleted}
                >

                    <CheckCircle size={20} />

                    {completed.includes(lesson.id)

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
                            activeIndex ===
                            lessons.length - 1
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