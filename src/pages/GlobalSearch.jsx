import {
    useState,
    useEffect,
    useMemo
} from "react";

import {
    Search,
    SearchX,
    BookOpen,
    Layers,
    X,
    Sparkles
} from "lucide-react";

import { NOTE_SUBJECTS } from "../services/notesStorage";
import { subjects } from "../data/subjects";

import {
    globalSearch,
    getSearchStatistics,
    SEARCH_SUGGESTIONS
} from "../services/searchEngine";

import SearchResult from
    "../components/search/SearchResult";

import "../styles/search.css";

export default function GlobalSearch({
    initialQuery = "",
    onOpenResult
}) {

    const [query, setQuery] =
        useState(initialQuery);

    const [debouncedQuery, setDebouncedQuery] =
        useState(initialQuery);

    const [subject, setSubject] =
        useState("All");

    const [type, setType] =
        useState("all");

    const [limit, setLimit] =
        useState(50);

    const [error, setError] =
        useState("");

    const statistics = useMemo(
        () => getSearchStatistics(),
        []
    );

    const subjectOptions = [
        ...new Set([
            ...subjects.map(item => item.name),
            ...NOTE_SUBJECTS
        ])
    ];

    // Reduce unnecessary searches while typing
    useEffect(() => {

        const timer = setTimeout(() => {
            setDebouncedQuery(query);
            setLimit(50);
        }, 250);

        return () => clearTimeout(timer);

    }, [query]);

    // Search results
    const searchData = useMemo(() => {

        try {

            return globalSearch(
                debouncedQuery,
                {
                    subject,
                    type,
                    limit
                }
            );

        } catch (err) {

            return {
                results: [],
                total: 0,
                warnings: [
                    err.message || "Search failed."
                ]
            };

        }

    }, [
        debouncedQuery,
        subject,
        type,
        limit
    ]);

    function handleOpen(result) {

        try {
            setError("");
            onOpenResult(result);
        } catch (err) {
            setError(err.message);
        }

    }

    const tabs = [
        { id: "all", label: "All Results" },
        { id: "lesson", label: "Lessons" },
        { id: "note", label: "My Notes" },
        { id: "bookmark", label: "Bookmarks" }
    ];

    return (
        <div className="gs-page">

            {/* Header */}

            <div className="gs-heading">

                <div className="gs-heading-icon">
                    <Search size={30} />
                </div>

                <div>
                    <h1>Global Search</h1>
                    <p>
                        Find anything in your programming
                        knowledge base
                    </p>
                </div>

            </div>

            {/* Statistics */}

            <div className="gs-statistics">

                <div className="gs-stat">
                    <BookOpen size={25} />

                    <div>
                        <strong>
                            {statistics.lessons}
                        </strong>
                        <span>Searchable Lessons</span>
                    </div>
                </div>

                <div className="gs-stat">
                    <Layers size={25} />

                    <div>
                        <strong>
                            {statistics.subjects}
                        </strong>
                        <span>Programming Subjects</span>
                    </div>
                </div>

                <div className="gs-stat">
                    <Search size={25} />

                    <div>
                        <strong>
                            {searchData.total}
                        </strong>
                        <span>Matching Results</span>
                    </div>
                </div>

            </div>

            {/* Search Box */}

            <div className="gs-search-panel">

                <div className="gs-search-input">

                    <Search size={24} />

                    <input
                        autoFocus
                        value={query}
                        aria-label="Global search"
                        placeholder="Search lessons, notes, code..."
                        onChange={e =>
                            setQuery(e.target.value)
                        }
                    />

                    {query && (
                        <button
                            type="button"
                            aria-label="Clear search"
                            onClick={() => setQuery("")}
                        >
                            <X size={20} />
                        </button>
                    )}

                    <kbd>Ctrl + K</kbd>

                </div>

                {/* Filters */}

                <div className="gs-filters">

                    <div className="gs-tabs">

                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                type="button"
                                className={
                                    type === tab.id
                                        ? "active"
                                        : ""
                                }
                                aria-pressed={type === tab.id}
                                onClick={() => {
                                    setType(tab.id);
                                    setLimit(50);
                                }}
                            >
                                {tab.label}
                            </button>
                        ))}

                    </div>

                    <select
                        value={subject}
                        aria-label="Filter by subject"
                        onChange={e => {
                            setSubject(e.target.value);
                            setLimit(50);
                        }}
                    >

                        <option value="All">
                            All Subjects
                        </option>

                        {subjectOptions.map(item => (
                            <option
                                key={item}
                                value={item}
                            >
                                {item}
                            </option>
                        ))}

                    </select>

                </div>

            </div>

            {/* Errors */}

            {error && (
                <div className="gs-error" role="alert">
                    {error}
                </div>
            )}

            {searchData.warnings.map((warning, i) => (
                <div
                    className="gs-error"
                    key={i}
                    role="alert"
                >
                    {warning}
                </div>
            ))}

            {/* Search Suggestions */}

            {!query.trim() ? (

                <div className="gs-suggestions">

                    <h2>
                        <Sparkles size={20} />
                        Popular Topics
                    </h2>

                    <p>
                        Explore programming concepts
                        across your library.
                    </p>

                    <div className="gs-suggestion-list">

                        {SEARCH_SUGGESTIONS.map(item => (
                            <button
                                key={item}
                                onClick={() => setQuery(item)}
                            >
                                <Search size={15} />
                                {item}
                            </button>
                        ))}

                    </div>

                </div>

            ) : query !== debouncedQuery ? (

                <div className="gs-empty">
                    <Search size={40} />
                    <h2>Searching...</h2>
                </div>

            ) : searchData.results.length > 0 ? (

                <>

                    <div className="gs-result-count">

                        Showing {searchData.results.length}
                        {" "}of {searchData.total} results

                    </div>

                    <div className="gs-results">

                        {searchData.results.map(result => (
                            <SearchResult
                                key={result.id}
                                result={result}
                                onOpen={handleOpen}
                            />
                        ))}

                    </div>

                    {searchData.results.length <
                        searchData.total && (

                        <button
                            className="gs-load-more"
                            onClick={() =>
                                setLimit(previous =>
                                    previous + 50
                                )
                            }
                        >
                            Load More Results
                        </button>

                    )}

                </>

            ) : (

                <div className="gs-empty">

                    <SearchX size={60} />

                    <h2>No matching results</h2>

                    <p>
                        Try another keyword or change
                        your filters.
                    </p>

                </div>

            )}

        </div>
    );
}