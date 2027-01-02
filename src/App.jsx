
import {
  useState,
  useEffect,
  lazy,
  Suspense,
} from "react";


import ConnectionStatus from "./components/ConnectionStatus";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

import { subjects } from "./data/subjects";
import { useNotesStorage } from "./hooks/useNotesStorage.js";
import { useAuth } from "./context/AuthContext.jsx";

import "./styles/dashboard.css";

// Existing pages

const Settings = lazy(() => import("./pages/Settings"));

const Profile = lazy(() => import("./pages/Profile"));

const ProjectLab = lazy(() => import("./pages/ProjectLab"));

const AppearanceSettings = lazy(() =>
  import("./pages/AppearanceSettings")
);

const CodePlayground = lazy(() =>
    import("./pages/CodePlayground")
);

const DSAVisualizer = lazy(() => import("./pages/DSAVisualizer"));

const Notebook = lazy(() => import("./pages/Notebook"));

const MyNotes = lazy(() => import("./pages/MyNotes"));

const Bookmarks = lazy(() => import("./pages/Bookmarks"));

const GlobalSearch = lazy(() => import("./pages/GlobalSearch"));

const Quiz = lazy(() => import("./pages/Quiz"));

const Analytics = lazy(() => import("./pages/Analytics"));

const StudyAssistant = lazy(() => import("./pages/StudyAssistant"));

const AIAssistant = lazy(() => import("./pages/AIAssistant"));

const AITutor = lazy(() => import("./pages/AITutor"));

const AISmartNotes = lazy(() => import("./pages/AISmartNotes"));

const DailyChallenges = lazy(() =>
  import("./pages/DailyChallenges")
);

const LearningRoadmaps = lazy(() =>
  import("./pages/LearningRoadmaps")
);

const AICodeReviewer = lazy(() =>
  import("./pages/AICodeReviewer")
);

// Authentication pages

const Login = lazy(() => import("./pages/Login"));

const Register = lazy(() => import("./pages/Register"));

const ForgotPassword = lazy(() =>
  import("./pages/ForgotPassword")
);

const ResetPassword = lazy(() =>
  import("./pages/ResetPassword")
);

// Loading component

function PageLoader({ title }) {
  return (
    <div className="notebook-loading">
      <div className="loading-spinner" />

      <h2>Loading {title}</h2>

      <p>Preparing your workspace...</p>
    </div>
  );
}

// Main application

export default function App() {

  const { getNoteById } = useNotesStorage();

  const {
    isDesktop,
    passwordRecovery,
  } = useAuth();

  const [authPage, setAuthPage] = useState(() => {

    if (window.codebookDesktop?.isDesktop) {
      return null;
    }

    const params = new URLSearchParams(
      window.location.search
    );

    return params.get("auth") === "reset-password"
      ? "reset-password"
      : null;
  });

  const [activePage, setActivePage] =
    useState("Dashboard");

  const [search, setSearch] = useState("");

  const [sidebarOpen, setSidebarOpen] =
    useState(() =>
        !window.matchMedia("(max-width: 767px)").matches
    );

  useEffect(() => {

    const media = window.matchMedia(
        "(max-width: 767px)"
    );

    function handleResize(event) {

        setSidebarOpen(!event.matches);
    }

    function handleKeyDown(event) {

        if (
            event.key === "Escape" &&
            media.matches
        ) {

            setSidebarOpen(false);
        }
    }

    media.addEventListener(
        "change",
        handleResize
    );

    window.addEventListener(
        "keydown",
        handleKeyDown
    );

    return () => {

        media.removeEventListener(
            "change",
            handleResize
        );

        window.removeEventListener(
            "keydown",
            handleKeyDown
        );
    };

  }, []);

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

  // Password recovery navigation

  useEffect(() => {

    if (!isDesktop && passwordRecovery) {
      setAuthPage("reset-password");
    }

  }, [isDesktop, passwordRecovery]);

  // Global search shortcut

  useEffect(() => {

    function handleShortcut(event) {

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {

        if (authPage || passwordRecovery) return;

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

  }, [search, authPage, passwordRecovery]);

  // Authentication navigation
  // Supports both desktop and web

  function navigateAuth(page) {

    if (
      document.querySelector(".note-editor-overlay")
    ) return;

    const allowedPages = [
      "login",
      "register",
      "forgot-password",
      "reset-password",
    ];

    if (!allowedPages.includes(page)) return;

    if (
      passwordRecovery &&
      page !== "reset-password"
    ) return;

    // Password reset links are handled on the website.

    if (
      isDesktop &&
      page === "reset-password" &&
      !passwordRecovery
    ) return;

    setAuthPage(page);
  }

  // Return to learning workspace

  function continueAsGuest() {

    if (passwordRecovery) return;

    if (!isDesktop) {

      const url = new URL(window.location.href);

      url.searchParams.delete("auth");

      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash
      );
    }

    setAuthPage(null);

    setActivePage("Dashboard");
  }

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

  // Authentication screen

  const currentAuthPage = passwordRecovery
    ? "reset-password"
    : authPage;

  if (currentAuthPage) {

    return (

      <Suspense
        fallback={
          <PageLoader title="Authentication" />
        }
      >

        {currentAuthPage === "login" && (

          <Login
            onNavigate={navigateAuth}
            onGuest={continueAsGuest}
          />

        )}

        {currentAuthPage === "register" && (

          <Register
            onNavigate={navigateAuth}
            onGuest={continueAsGuest}
          />

        )}

        {currentAuthPage === "forgot-password" && (

          <ForgotPassword
            onNavigate={navigateAuth}
          />

        )}

        {currentAuthPage === "reset-password" && (

          <ResetPassword
            onNavigate={navigateAuth}
          />

        )}

      </Suspense>
    );
  }

  // Main CodeBook application

  return (

    <div className="app-layout">

      {sidebarOpen && (

        <button
          type="button"
          className="cb-mobile-sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />

      )}

      {sidebarOpen && (

        <Sidebar
          activePage={activePage}
          setActivePage={navigatePage}
          setSelectedSubject={setSelectedSubject}
          setSidebarOpen={setSidebarOpen}
        />

      )}

      <main className="main-content">



        {/* Web Beta Banner */}

        {import.meta.env.VITE_CODEBOOK_WEB_BETA === "true" &&
          !isDesktop && (

          <div
            className="codebook-web-beta-banner"
            style={{
              padding: "12px 18px",
              background: "#312e81",
              color: "#ffffff",
              fontSize: "14px",
              lineHeight: 1.6,
            }}
          >

            CodeBook Web v1.0 Beta -
            Programming lessons and practice are available.
            Account-based cloud synchronization is available.
            Learning data can be stored locally and synchronized with your account.

          </div>

        )}

        {/* Connection Status */}

        <div className="cb-connection-container">

          <ConnectionStatus />

        </div>

        {/* Header */}

        <Header
          search={search}
          setSearch={setSearch}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          setActivePage={navigatePage}
          setSelectedSubject={setSelectedSubject}
          onAuthNavigate={navigateAuth}
        />

        {/* Global Search Button */}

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
            fallback={<PageLoader title="Notebook" />}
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
            fallback={<PageLoader title="My Notes" />}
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
            fallback={<PageLoader title="Bookmarks" />}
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
            fallback={<PageLoader title="Global Search" />}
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
            fallback={<PageLoader title="Quiz & Practice" />}
          >

            <Quiz />

          </Suspense>

        )}

        {/* Learning Analytics */}

        {activePage === "Learning Analytics" && (

          <Suspense
            fallback={<PageLoader title="Learning Analytics" />}
          >

            <Analytics />

          </Suspense>

        )}

        {/* AI Assistant */}

        {activePage === "AI Assistant" && (

          <Suspense
            fallback={<PageLoader title="AI Assistant" />}
          >

            <AIAssistant />

          </Suspense>

        )}

        {/* Study Assistant */}

        {["Study Assistant"].includes(activePage) && (

          <Suspense
            fallback={<PageLoader title="Study Assistant" />}
          >

            <StudyAssistant />

          </Suspense>

        )}

        {/* AI Tutor */}

        {["AI Tutor", "Programming Tutor"].includes(activePage) && (

          <Suspense
            fallback={<PageLoader title="Programming Tutor" />}
          >

            <AITutor />

          </Suspense>

        )}

        {/* AI Code Reviewer */}

        {["AI Code Reviewer", "Code Reviewer"].includes(activePage) && (

          <Suspense
            fallback={<PageLoader title="Code Reviewer" />}
          >

            <AICodeReviewer />

          </Suspense>

        )}

        {/* Learning Roadmaps */}

        {activePage === "Learning Roadmaps" && (

          <Suspense
            fallback={<PageLoader title="Learning Roadmaps" />}
          >

            <LearningRoadmaps />

          </Suspense>

        )}

        {/* Project Lab */}

{activePage === "Project Lab" && (

    <Suspense
        fallback={
            <PageLoader title="Project Lab" />
        }
    >

        <ProjectLab />

    </Suspense>

)}
{/* DSA Visualizer */}
{activePage === "DSA Visualizer" && (
  <Suspense fallback={<PageLoader title="DSA Visualizer" />}>
    <DSAVisualizer />
  </Suspense>
)}

{/* Code Playground */}

{activePage === "Code Playground" && (

    <Suspense
        fallback={
            <PageLoader title="Code Playground" />
        }
    >

        <CodePlayground />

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

        {["AI Smart Notes", "Smart Notes"].includes(activePage) && (

          <Suspense
            fallback={<PageLoader title="Smart Notes" />}
          >

            <AISmartNotes />

          </Suspense>

        )}

        {/* My Profile */}

        {activePage === "My Profile" && (

          <Suspense
            fallback={<PageLoader title="My Profile" />}
          >

            <Profile />

          </Suspense>

        )}

        {/* Settings */}

        {activePage === "Settings" && (

          <Settings />

        )}

        {/* Appearance Settings */}

        {activePage === "Appearance Settings" && (

          <Suspense
            fallback={<PageLoader title="Appearance Settings" />}
          >

            <AppearanceSettings />

          </Suspense>

        )}

        {/* Upcoming Features */}

        {![
          "DSA Visualizer",
          "Dashboard",
          "Library",
          "Subject",
          "My Notes",
          "Bookmarks",
          "Global Search",
          "Quiz & Practice",
          "Learning Analytics",
          "Study Assistant", "AI Assistant",
          "Programming Tutor",
          "Smart Notes",
          "Daily Coding Challenges",
          "Learning Roadmaps",
          "Code Reviewer",
          "My Profile",
          "Appearance Settings",
          "Settings",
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
