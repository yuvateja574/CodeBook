
import {
    useState,
    useEffect,
    lazy,
    Suspense
} from "react";

import Settings from "./pages/Settings";
import ConnectionStatus from "./components/ConnectionStatus";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

import { subjects } from "./data/subjects";
import { getNoteById } from "./services/notesStorage";

import "./styles/dashboard.css";

// Lazy-loaded pages

const Profile = lazy(() => import("./pages/Profile"));

const Notebook = lazy(() => import("./pages/Notebook"));

const MyNotes = lazy(() => import("./pages/MyNotes"));

const Bookmarks = lazy(() => import("./pages/Bookmarks"));

const GlobalSearch = lazy(() => import("./pages/GlobalSearch"));

const Quiz = lazy(() => import("./pages/Quiz"));

const Analytics = lazy(() => import("./pages/Analytics"));

const AIAssistant = lazy(() => import("./pages/AIAssistant"));

const AITutor = lazy(() => import("./pages/AITutor"));

const AISmartNotes = lazy(() => import("./pages/AISmartNotes"));

const DailyChallenges = lazy(() => import("./pages/DailyChallenges"));

const LearningRoadmaps = lazy(() => import("./pages/LearningRoadmaps"));

const AICodeReviewer = lazy(() => import("./pages/AICodeReviewer"));

function PageLoader({ title }) {

    return (

        <div className="notebook-loading">

            <div className="loading-spinner" />

            <h2>Loading {title}</h2>

            <p>Preparing your workspace...</p>

        </div>
    );
}

export default function App() {

    const [activePage, setActivePage] =
        useState("Dashboard");

    const [search, setSearch] = useState("");

    const [sidebarOpen, setSidebarOpen] =
        useState(true);

    const [selectedSubject, setSelectedSubject] =
        useState(null);

    const [selectedLessonId, setSelectedLessonId] =
        useState(null);

    const [selectedNoteId, setSelectedNoteId] =
        useState(null);

    const [globalQuery, setGlobalQuery] =
        useState("");

    const [searchVersion, setSearchVersion] =
        useState(0);

    // Global search shortcut

    useEffect(() => {

        function handleShortcut(event) {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                if (
                    document.querySelector(".note-editor-overlay")
                ) return;

                setGlobalQuery(search);

                setSearchVersion(
                    version => version + 1
                );

                setActivePage("Global Search");
            }
        }

        window.addEventListener(
            "keydown",
            handleShortcut
        );

        return () => {

            window.removeEventListener(
                "keydown",
                handleShortcut
            );
        };

    }, [search]);

    // Open programming subject

    function openSubject(subject) {

        setSelectedLessonId(null);

        setSelectedSubject(subject);

        setActivePage("Subject");
    }

    // Return to library

    function backToLibrary() {

        setSelectedSubject(null);

        setSelectedLessonId(null);

        setSearch("");

        setActivePage("Library");
    }

    // Page navigation

    function navigatePage(page) {

        if (
            document.querySelector(".note-editor-overlay")
        ) return;

        setSelectedLessonId(null);

        setSelectedNoteId(null);

        setActivePage(page);
    }

    // Open bookmarked lesson

    function openBookmarkedLesson(bookmark) {

        const subject = subjects.find(
            item => item.id === bookmark.subjectId
        );

        if (!subject) {

            throw new Error(
                "Subject could not be found."
            );
        }

        setSelectedSubject(subject);

        setSelectedLessonId(bookmark.lessonId);

        setSearch("");

        setActivePage("Subject");
    }

    // Open global search result

    function openSearchResult(result) {

        if (result.type === "note") {

            const note = getNoteById(result.noteId);

            if (!note) {

                throw new Error(
                    "Note could not be found."
                );
            }

            setSelectedNoteId(note.id);

            setActivePage("My Notes");

            return;
        }

        openBookmarkedLesson(result);
    }

    // Global search

    function openGlobalSearch() {

        if (
            document.querySelector(".note-editor-overlay")
        ) return;

        setGlobalQuery(search);

        setSearchVersion(
            version => version + 1
        );

        setActivePage("Global Search");
    }

    return (

        <div className="app-layout">

            {sidebarOpen && (

                <Sidebar
                    activePage={activePage}
                    setActivePage={navigatePage}
                    setSelectedSubject={setSelectedSubject}
                    setSidebarOpen={setSidebarOpen}
                />
            )}

            <main className="main-content">

    {import.meta.env.VITE_CODEBOOK_WEB_BETA === "true" &&
        !window.codebookDesktop?.isDesktop && (

        <div
            className="codebook-web-beta-banner"
            style={{
                padding: "12px 18px",
                background: "#312e81",
                color: "#ffffff",
                fontSize: "14px",
                lineHeight: 1.6
            }}
        >
            CodeBook Web v1.0 Beta —
            Programming lessons and practice are available.
            Online AI features are coming soon.
            Your learning data is stored in this browser.
        </div>

    )}


                <div className="cb-connection-container">

                    <ConnectionStatus />

                </div>

                <Header
                    search={search}
                    setSearch={setSearch}
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    setActivePage={navigatePage}
                    setSelectedSubject={setSelectedSubject}
                />

                <div className="global-search-launcher">

                    <button
                        type="button"
                        onClick={openGlobalSearch}
                    >
                        Global Search
                        <kbd>Ctrl + K</kbd>
                    </button>

                </div>

                {/* Dashboard */}

                {activePage === "Dashboard" && (

                    <Dashboard
                        search=""
                        openSubject={openSubject}
                    />
                )}

                {/* Programming Library */}

                {activePage === "Library" && (

                    <Dashboard
                        search={search}
                        openSubject={openSubject}
                        libraryOnly
                    />
                )}

                {/* Programming Notebook */}

                {activePage === "Subject" &&
                    selectedSubject && (

                    <Suspense
                        fallback={
                            <PageLoader title="Notebook" />
                        }
                    >

                        <Notebook
                            key={`${selectedSubject.id}-${selectedLessonId ?? "default"}`}
                            subject={selectedSubject}
                            initialLessonId={selectedLessonId}
                            onBack={backToLibrary}
                        />

                    </Suspense>
                )}

                {/* Personal Notes */}

                {activePage === "My Notes" && (

                    <Suspense
                        fallback={
                            <PageLoader title="My Notes" />
                        }
                    >

                        <MyNotes
                            key={selectedNoteId ?? "notes"}
                            initialNoteId={selectedNoteId}
                        />

                    </Suspense>
                )}

                {/* Bookmarks */}

                {activePage === "Bookmarks" && (

                    <Suspense
                        fallback={
                            <PageLoader title="Bookmarks" />
                        }
                    >

                        <Bookmarks
                            onOpenLesson={openBookmarkedLesson}
                            onOpenLibrary={backToLibrary}
                        />

                    </Suspense>
                )}

                {/* Global Search */}

                {activePage === "Global Search" && (

                    <Suspense
                        fallback={
                            <PageLoader title="Global Search" />
                        }
                    >

                        <GlobalSearch
                            key={searchVersion}
                            initialQuery={globalQuery}
                            onOpenResult={openSearchResult}
                        />

                    </Suspense>
                )}

                {/* Quiz and Practice */}

                {activePage === "Quiz & Practice" && (

                    <Suspense
                        fallback={
                            <PageLoader title="Quiz & Practice" />
                        }
                    >

                        <Quiz />

                    </Suspense>
                )}

                {/* Learning Analytics */}

                {activePage === "Learning Analytics" && (

                    <Suspense
                        fallback={
                            <PageLoader title="Learning Analytics" />
                        }
                    >

                        <Analytics />

                    </Suspense>
                )}

                {/* AI Assistant */}

                {activePage === "AI Assistant" && (

                    <Suspense
                        fallback={
                            <PageLoader title="AI Assistant" />
                        }
                    >

                        <AIAssistant />

                    </Suspense>
                )}

                {/* NEW: Personalized AI Tutor */}

                {activePage === "AI Tutor" && (

                    <Suspense
                        fallback={
                            <PageLoader title="AI Tutor" />
                        }
                    >

                        <AITutor />

                    </Suspense>
                )}

                                {/* AI Code Reviewer */}

                {activePage === "AI Code Reviewer" && (

                    <Suspense
                        fallback={
                            <PageLoader title="AI Code Reviewer" />
                        }
                    >
                        <AICodeReviewer />
                    </Suspense>
                )}

                                {/* Learning Roadmaps */}

                {activePage === "Learning Roadmaps" && (

                    <Suspense
                        fallback={
                            <PageLoader title="Learning Roadmaps" />
                        }
                    >
                        <LearningRoadmaps />
                    </Suspense>
                )}

                                {/* Daily Coding Challenges */}

                {activePage === "Daily Coding Challenges" && (

                    <Suspense
                        fallback={
                            <PageLoader title="Daily Coding Challenges" />
                        }
                    >
                        <DailyChallenges />
                    </Suspense>
                )}

                                {/* AI Smart Notes */}

                {activePage === "AI Smart Notes" && (

                    <Suspense
                        fallback={
                            <PageLoader title="AI Smart Notes" />
                        }
                    >
                        <AISmartNotes />
                    </Suspense>
                )}

                {/* My Profile */}

                {activePage === "My Profile" && (
                    <Suspense
                        fallback={
                            <PageLoader title="My Profile" />
                        }
                    >
                        <Profile />
                    </Suspense>
                )}

                {/* Settings */}

                {activePage === "Settings" && (

                    <Settings />
                )}

                {/* Upcoming Features */}

                {![
                    "Dashboard",
                    "Library",
                    "Subject",
                    "My Notes",
                    "Bookmarks",
                    "Global Search",
                    "Quiz & Practice",
                    "Learning Analytics",
                    "AI Assistant",
                    "AI Tutor",
                    "AI Smart Notes",
                    "Daily Coding Challenges",
                    "Learning Roadmaps",
                    "AI Code Reviewer",
                    "My Profile",
                    "Settings"
                ].includes(activePage) && (

                    <div className="page-content">

                        <h1>{activePage}</h1>

                        <div className="empty-state">

                            This feature will be added
                            in upcoming development stages.

                        </div>

                    </div>
                )}

            </main>

        </div>
    );
}
