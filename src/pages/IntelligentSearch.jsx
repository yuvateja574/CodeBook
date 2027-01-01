import { useChallengeStorage } from "../hooks/useChallengeStorage.js";
import { useRoadmapStorage } from "../hooks/useRoadmapStorage.js";

import { useBookmarksStorage } from "../hooks/useBookmarksStorage.js";

import {
    useState,
    useEffect,
    useMemo,
    useRef
} from "react";

import {
    Search,
    SearchX,
    BookOpen,
    Code,
    NotebookPen,
    Bookmark,
    Route,
    Terminal,
    Sparkles,
    History,
    Trash2,
    X,
    Square,
    ArrowRight
} from "lucide-react";

import { subjects } from "../data/subjects";

import { NOTE_SUBJECTS } from "../services/notesStorage";

import {
    getSearchStatistics,
    SEARCH_SUGGESTIONS
} from "../services/searchEngine";

import {
    intelligentSearch,
    getSmartSuggestions
} from "../services/intelligentSearchService";

import {
    useSearchHistory
} from "../hooks/useSearchHistory.js";

import {
    useNotesStorage
} from "../hooks/useNotesStorage.js";



import ChatMessage from "../components/ai/ChatMessage";

import "../styles/intelligent-search.css";

const filters = [

    { id: "all", label: "All Results" },

    { id: "lesson", label: "Lessons" },

    { id: "code", label: "Code Examples" },

    { id: "note", label: "My Notes" },

    { id: "bookmark", label: "Bookmarks" },

    { id: "challenge", label: "Challenges" },

    { id: "roadmap", label: "Roadmaps" }
];

const typeIcons = {

    lesson: BookOpen,

    note: NotebookPen,

    bookmark: Bookmark,

    challenge: Terminal,

    roadmap: Route
};

export default function IntelligentSearch({

    initialQuery = "",

    onOpenResult

}) {

    const { getNotes } = useNotesStorage();

    const { getBookmarks } = useBookmarksStorage();

    const { getChallenges } = useChallengeStorage();
    const { getRoadmaps } = useRoadmapStorage();

    const {
        getSearchHistory,
        saveSearchHistory,
        clearSearchHistory
    } = useSearchHistory();


    

    

    const [query, setQuery] =
        useState(initialQuery);

    const [debouncedQuery, setDebouncedQuery] =
        useState(initialQuery);

    const [subject, setSubject] =
        useState("All");

    const [type, setType] =
        useState("all");

    const [limit, setLimit] =
        useState(30);

    const [selected, setSelected] =
        useState(0);

    const [history, setHistory] =
        useState(getSearchHistory);

    const [activeResult, setActiveResult] =
        useState(null);

    const [answer, setAnswer] =
        useState("");

    const [loading, setLoading] =
        useState(false);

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

    useEffect(() => {

        const timer = setTimeout(() => {

            setDebouncedQuery(query);

            setSelected(0);

            setLimit(30);

        }, 200);

        return () => clearTimeout(timer);

    }, [query]);

    const statistics = useMemo(

        () => getSearchStatistics(),

        []
    );

    const subjectOptions = [

        ...new Set([

            ...subjects.map(item => item.name),

            ...NOTE_SUBJECTS,

            "C",

            "DSA",

            "AI & ML"

        ])
    ];

    const searchData = useMemo(() => {

        try {

           return intelligentSearch(
    debouncedQuery,
    {
                    subject,
                    type,
                    limit,
                    getNotes,
        getBookmarks,
        getChallenges,
        getRoadmaps
                }
);

        } catch (err) {

            return {

                results: [],

                total: 0,

                duration: 0,

                warnings: [
                    err.message || "Search failed."
                ]
            };
        }

    }, [
        debouncedQuery,
        subject,
        type,
        limit,
        getNotes,
        getBookmarks,
        getChallenges,
        getRoadmaps
    ]);

    const suggestions = useMemo(() => {

        try {

            return getSmartSuggestions(
                debouncedQuery
            );

        } catch {

            return [];
        }

    }, [debouncedQuery]);

    function rememberSearch() {

        try {

            setHistory(
                saveSearchHistory(query)
            );

        } catch {

            setError("Unable to save search history.");
        }
    }

    function openResult(result) {

        if (!result) return;

        rememberSearch();

        setError("");

        if (

            result.type === "challenge" ||

            result.type === "roadmap"

        ) {

            controller.current?.abort();

            setAnswer("");

            setActiveResult(result);

            return;
        }

        try {

            onOpenResult(result);

        } catch (err) {

            setError(
                err.message || "Unable to open result."
            );
        }
    }

    function handleKeyboard(event) {

        if (query !== debouncedQuery) return;

        const count = searchData.results.length;

        if (!count) return;

        if (event.key === "ArrowDown") {

            event.preventDefault();

            setSelected(value =>
                Math.min(value + 1, count - 1)
            );
        }

        if (event.key === "ArrowUp") {

            event.preventDefault();

            setSelected(value =>
                Math.max(value - 1, 0)
            );
        }

        if (event.key === "Enter") {

            event.preventDefault();

            openResult(
                searchData.results[selected]
            );
        }
    }

    function explainResult(result) {

        if (controller.current) return;

        rememberSearch();

        setActiveResult(result);

        setAnswer("");

        setError("");

        setLoading(false);

        function escapeText(value) {

            return String(value ?? "")

                .replace(/&/g, "&amp;")

                .replace(/</g, "&lt;")

                .replace(/>/g, "&gt;")

                .replace(/([\\`*_{}\[\]])/g, "\\$1");
        }

        function codeBlock(value) {

            const text = String(value ?? "");

            const runs = text.match(/`+/g) || [];

            const length = Math.max(
                3,
                ...runs.map(run => run.length + 1)
            );

            const fence = "`".repeat(length);

            return `${fence}\n${text}\n${fence}`;
        }

        try {

            const title = result.title ||
                "Selected search result";

            const description = String(
                result.description || ""
            ).trim();

            const code =
                result.code ||
                result.example?.code ||
                "";

            const output =
                result.output ??
                result.example?.output ??
                "";

            const sections = [

                `# ${escapeText(title)}`,

                `**Subject:** ${escapeText(
                    result.subjectName || "General"
                )}`,

                "## Stored Reference",

                description

                    ? escapeText(
                        description.slice(0, 6000)
                    )

                    : "No description is available. Open the original item for more information."
            ];

            if (description.length > 6000) {

                sections.push(
                    "This is a shortened preview. Open the original item to read the complete content."
                );
            }

            if (typeof code === "string" && code.trim()) {

                sections.push(

                    "## Stored Code Example",

                    codeBlock(code)
                );
            }

            if (String(output).trim()) {

                sections.push(

                    "## Expected Output from Reference",

                    codeBlock(output)
                );
            }

            sections.push(

                "---",

                "*This reference comes from existing CodeBook content. No external AI request was made.*"
            );

            if (mounted.current) {

                setAnswer(
                    sections.join("\n\n")
                );
            }

        } catch (err) {

            if (mounted.current) {

                setError(

                    err.message ||
                    "Unable to display the reference."
                );
            }
        }
    }

    function closePreview() {

        controller.current?.abort();

        setActiveResult(null);

        setAnswer("");
    }

    return (

        <div className="is-page">

            <header className="is-header">

                <div className="is-logo">

                    <Search size={30} />

                </div>

                <div>

                    <h1>Intelligent Search</h1>

                    <p>
                        Find anything in your programming library.
                    </p>

                </div>

            </header>

            <div className="is-statistics">

                <div>

                    <BookOpen />

                    <strong>{statistics.lessons}</strong>

                    <span>Searchable Lessons</span>

                </div>

                <div>

                    <Code />

                    <strong>{statistics.subjects}</strong>

                    <span>Programming Subjects</span>

                </div>

                <div>

                    <Search />

                    <strong>{searchData.total}</strong>

                    <span>Matching Results</span>

                </div>

            </div>

            <section className="is-panel">

                <div className="is-input">

                    <Search size={24} />

                    <input

                        autoFocus

                        value={query}

                        maxLength={200}

                        aria-label="Search programming library"

                        placeholder="Search topics, code, notes..."

                        onChange={event =>
                            setQuery(event.target.value)
                        }

                        onKeyDown={handleKeyboard}

                    />

                    {query && (

                        <button

                            aria-label="Clear search"

                            onClick={() => setQuery("")}

                        >

                            <X size={20} />

                        </button>
                    )}

                    <kbd>Ctrl + K</kbd>

                </div>

                <div className="is-filters">

                    {filters.map(filter => (

                        <button

                            key={filter.id}

                            aria-pressed={type === filter.id}

                            className={
                                type === filter.id
                                    ? "active"
                                    : ""
                            }

                            onClick={() => {

                                setType(filter.id);

                                setSelected(0);

                                setLimit(30);
                            }}

                        >

                            {filter.label}

                        </button>
                    ))}

                </div>

                <select

                    aria-label="Filter by subject"

                    value={subject}

                    onChange={event => {

                        setSubject(event.target.value);

                        setSelected(0);

                        setLimit(30);
                    }}

                >

                    <option value="All">

                        All Subjects

                    </option>

                    {subjectOptions.map(item => (

                        <option key={item}>

                            {item}

                        </option>
                    ))}

                </select>

            </section>

            {error && (

                <div className="is-error" role="alert">

                    {error}

                </div>
            )}

            {searchData.warnings.map(warning => (

                <div

                    key={warning}

                    className="is-error"

                    role="alert"

                >

                    {warning}

                </div>
            ))}

            {!query.trim() && (

                <>

                    {history.length > 0 && (

                        <section className="is-panel">

                            <div className="is-section-header">

                                <h2>

                                    <History size={20} />

                                    Recent Searches

                                </h2>

                                <button

                                    onClick={() => {

                                        try {

                                            setHistory(
                                                clearSearchHistory()
                                            );

                                        } catch {

                                            setError(
                                                "Unable to clear history."
                                            );
                                        }
                                    }}

                                >

                                    <Trash2 size={16} />

                                    Clear

                                </button>

                            </div>

                            <div className="is-suggestions">

                                {history.map(item => (

                                    <button

                                        key={item}

                                        onClick={() =>
                                            setQuery(item)
                                        }

                                    >

                                        <History size={15} />

                                        {item}

                                    </button>
                                ))}

                            </div>

                        </section>
                    )}

                    <section className="is-panel">

                        <h2>

                            <Sparkles size={20} />

                            Popular Topics

                        </h2>

                        <div className="is-suggestions">

                            {SEARCH_SUGGESTIONS.map(item => (

                                <button

                                    key={item}

                                    onClick={() =>
                                        setQuery(item)
                                    }

                                >

                                    <Search size={15} />

                                    {item}

                                </button>
                            ))}

                        </div>

                    </section>

                </>
            )}

            {query.trim() && query !== debouncedQuery && (

                <div className="is-empty">

                    <Search size={40} />

                    <h2>Searching...</h2>

                </div>
            )}

            {query.trim() && query === debouncedQuery && (

                <>

                    {suggestions.length > 0 && (

                        <section className="is-panel">

                            <h2>

                                <Sparkles size={18} />

                                Suggested Topics

                            </h2>

                            <div className="is-suggestions">

                                {suggestions.map(item => (

                                    <button

                                        key={item}

                                        onClick={() =>
                                            setQuery(item)
                                        }

                                    >

                                        {item}

                                    </button>
                                ))}

                            </div>

                        </section>
                    )}

                    <div className="is-result-count">

                        <span>

                            {searchData.total} results found

                        </span>

                        <span>

                            {searchData.duration} ms

                        </span>

                    </div>

                    <div className="is-results">

                        {searchData.results.map((result, index) => {

                            const Icon =

                                type === "code"

                                    ? Code

                                    : typeIcons[result.type] ||
                                      BookOpen;

                            return (

                                <article

                                    key={result.id}

                                    className={
                                        "is-result " +
                                        (selected === index
                                            ? "selected"
                                            : "")
                                    }

                                >

                                    <div className="is-result-icon">

                                        <Icon size={24} />

                                    </div>

                                    <div className="is-result-body">

                                        <h3>{result.title}</h3>

                                        <div className="is-meta">

                                            <span>

                                                {result.subjectName}

                                            </span>

                                            <span>

                                                {result.type}

                                            </span>

                                            {result.category && (

                                                <span>

                                                    {result.category}

                                                </span>
                                            )}

                                        </div>

                                        <p>

                                            {String(
                                                result.description || ""
                                            ).slice(0, 220)}

                                        </p>

                                        <div className="is-actions">

                                            <button

                                                onClick={() =>
                                                    openResult(result)
                                                }

                                            >

                                                Open

                                                <ArrowRight size={15} />

                                            </button>

                                            <button

                                                disabled={loading}

                                                onClick={() =>
                                                    explainResult(result)
                                                }

                                            >

                                                <Sparkles size={15} />

                                                View Reference

                                            </button>

                                        </div>

                                    </div>

                                </article>
                            );
                        })}

                    </div>

                    {!searchData.results.length && (

                        <div className="is-empty">

                            <SearchX size={60} />

                            <h2>No matching results</h2>

                            <p>

                                Try another keyword or filter.

                            </p>

                        </div>
                    )}

                    {searchData.results.length <
                        searchData.total && (

                        <button

                            className="is-load-more"

                            onClick={() =>
                                setLimit(value => value + 30)
                            }

                        >

                            Load More Results

                        </button>
                    )}

                </>
            )}

            {activeResult && (

                <section className="is-panel is-preview">

                    <div className="is-section-header">

                        <h2>

                            <Sparkles size={20} />

                            {activeResult.title}

                        </h2>

                        <button

                            aria-label="Close preview"

                            onClick={closePreview}

                        >

                            <X size={20} />

                        </button>

                    </div>

                    <p>

                        {activeResult.description}

                    </p>

                    {activeResult.type === "roadmap" && (

                        <p>

                            Status: {

                                activeResult.resource?.completed

                                    ? "Completed"

                                    : "Pending"
                            }

                        </p>
                    )}

                    {loading && (

                        <div className="is-generating">

                            Generating explanation...

                            <button

                                onClick={() =>
                                    controller.current?.abort()
                                }

                            >

                                <Square size={15} />

                                Stop

                            </button>

                        </div>
                    )}

                    {answer && (

                        <ChatMessage

                            message={{

                                role: "assistant",

                                content: answer
                            }}

                        />
                    )}

                </section>
            )}

        </div>
    );
}


