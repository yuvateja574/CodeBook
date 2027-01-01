import BookmarkTitleEditor from "../components/BookmarkTitleEditor.jsx";

import { useState, useEffect } from "react";

import {
    Bookmark,
    BookOpen,
    Search,
    BookmarkX,
    Library
} from "lucide-react";

import BookmarkCard from
    "../components/bookmarks/BookmarkCard";

import {
    useBookmarksStorage
} from "../hooks/useBookmarksStorage.js";

import "../styles/bookmarks.css";

export default function Bookmarks({
    onOpenLesson,
    onOpenLibrary
}) {

    // Account-based bookmark storage

    const {
        getBookmarks,
        removeBookmark
    } = useBookmarksStorage();

    // Load current account bookmarks

    const [initial] = useState(() => {
        try {
            return {
                bookmarks: getBookmarks(),
                error: ""
            };

        } catch (err) {
            return {
                bookmarks: [],
                error: err.message
            };
        }
    });

    const [bookmarks, setBookmarks] =
        useState(initial.bookmarks);

    const [search, setSearch] = useState("");

    const [subject, setSubject] = useState("All");

    const [sortBy, setSortBy] = useState("newest");

    const [error, setError] = useState(initial.error);

    useEffect(() => {
        function refresh() {
            try {
                setBookmarks(getBookmarks());
            } catch (e) {
                setError(e.message || "Unable to refresh bookmarks.");
            }
        }

        window.addEventListener("codebook:bookmarks-updated", refresh);

        return () =>
            window.removeEventListener("codebook:bookmarks-updated", refresh);
    }, [getBookmarks]);

    // Get bookmarked subjects

    const subjects = [
        ...new Set(
            bookmarks.map(item => item.subjectName)
        )
    ].sort();

    // Remove bookmark from current account

    function handleRemove(bookmark) {

        if (!window.confirm("Remove this bookmark?")) {
            return;
        }

        try {

            const updated = removeBookmark(
                bookmark.subjectId,
                bookmark.lessonId
            );

            setBookmarks(updated);

            setError("");

        } catch (err) {

            setError(
                err.message || "Unable to remove bookmark."
            );
        }
    }

    // Open bookmarked lesson

    function handleOpen(bookmark) {

        try {

            onOpenLesson(bookmark);

        } catch (err) {

            setError(
                err.message || "Unable to open lesson."
            );
        }
    }

    // Search and filter bookmarks

    const query = search.trim().toLowerCase();

    const filteredBookmarks = bookmarks

        .filter(item => {

            const matchesSearch = [
                item.title,
                item.subjectName,
                item.chapter
            ].some(value =>

                String(value || "")
                    .toLowerCase()
                    .includes(query)
            );

            const matchesSubject =
                subject === "All" ||
                item.subjectName === subject;

            return matchesSearch && matchesSubject;

        })

        .sort((a, b) => {

            if (sortBy === "title") {

                return a.title.localeCompare(b.title);
            }

            if (sortBy === "oldest") {

                return new Date(a.createdAt) -
                       new Date(b.createdAt);
            }

            return new Date(b.createdAt) -
                   new Date(a.createdAt);
        });

    return (

        <div className="bm-page">

            {/* HEADER */}

            <div className="bm-heading">

                <div className="bm-heading-icon">

                    <Bookmark size={30} />

                </div>

                <div>

                    <h1>Bookmarks</h1>

                    <p>Your saved programming lessons</p>

                </div>

            </div>

            {/* BOOKMARK STATISTICS */}

            <div className="bm-stats">

                <div className="bm-stat">

                    <Bookmark
                        size={28}
                        color="#a78bfa"
                    />

                    <div>

                        <p>Total Bookmarks</p>

                        <h2>{bookmarks.length}</h2>

                    </div>

                </div>

                <div className="bm-stat">

                    <BookOpen
                        size={28}
                        color="#60a5fa"
                    />

                    <div>

                        <p>Subjects</p>

                        <h2>{subjects.length}</h2>

                    </div>

                </div>

                <div className="bm-stat">

                    <Search
                        size={28}
                        color="#22c55e"
                    />

                    <div>

                        <p>Search Results</p>

                        <h2>
                            {filteredBookmarks.length}
                        </h2>

                    </div>

                </div>

            </div>

            {/* SEARCH AND FILTER TOOLBAR */}

            <div className="bm-toolbar">

                <div className="bm-search">

                    <Search size={19} />

                    <input
                        value={search}
                        aria-label="Search bookmarks"
                        placeholder="Search bookmarks..."
                        onChange={e =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                {/* SUBJECT FILTER */}

                <select
                    value={subject}
                    aria-label="Filter bookmarks"
                    onChange={e =>
                        setSubject(e.target.value)
                    }
                >

                    <option value="All">

                        All Subjects

                    </option>

                    {subjects.map(item => (

                        <option
                            key={item}
                            value={item}
                        >

                            {item}

                        </option>

                    ))}

                </select>

                {/* SORT BOOKMARKS */}

                <select
                    value={sortBy}
                    aria-label="Sort bookmarks"
                    onChange={e =>
                        setSortBy(e.target.value)
                    }
                >

                    <option value="newest">

                        Newest First

                    </option>

                    <option value="oldest">

                        Oldest First

                    </option>

                    <option value="title">

                        Title A-Z

                    </option>

                </select>

            </div>

            {/* ERROR MESSAGE */}

            {error && (

                <div
                    className="bm-error"
                    role="alert"
                >

                    {error}

                </div>

            )}

            {/* RESULT COUNT */}

            <div className="bm-result-count">

                {filteredBookmarks.length} bookmarks found

            </div>

            {/* BOOKMARK LIST */}

            {filteredBookmarks.length > 0 ? (

                <div className="bm-list">

                    {filteredBookmarks.map(item => (

                        <div key={item.id} style={{ minWidth: 0 }}>
                            <BookmarkCard
                                bookmark={item}
                                onOpen={handleOpen}
                                onRemove={handleRemove}
                            />

                            <BookmarkTitleEditor
                                bookmark={item}
                                onSaved={setBookmarks}
                            />
                        </div>

                    ))}

                </div>

            ) : (

                <div className="bm-empty">

                    <BookmarkX size={60} />

                    <h2>

                        {bookmarks.length === 0

                            ? "No bookmarks yet"

                            : "No matching bookmarks"}

                    </h2>

                    <p>

                        {bookmarks.length === 0

                            ? "Bookmark important lessons from your programming library."

                            : "Try changing your search or filters."}

                    </p>

                    <button

                        className="bm-primary-btn"

                        onClick={onOpenLibrary}

                    >

                        <Library size={18} />

                        Explore Library

                    </button>

                </div>

            )}

        </div>
    );
}
