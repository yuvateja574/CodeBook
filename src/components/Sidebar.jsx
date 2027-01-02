
import {
    BookOpen,
    User,
    LayoutDashboard,
    Library,
    NotebookPen,
    Bookmark,
    GraduationCap,
    BarChart3,
    Settings,
    Palette,
    PanelLeftClose,
Bot,
FolderCode,
Terminal
} from "lucide-react";

import { subjects } from "../data/subjects";

const pagePreloads = {
    "AI Assistant": () => import("../pages/AIAssistant"),
    "Study Assistant": () => import("../pages/StudyAssistant"),
    "Programming Tutor": () => import("../pages/AITutor"),
    "Code Reviewer": () => import("../pages/AICodeReviewer"),
    "Smart Notes": () => import("../pages/AISmartNotes")
};

const navigationItems = [

    {
        name: "Dashboard",
        icon: LayoutDashboard
    },

    {
        name: "Library",
        icon: Library
    },

    {
        name: "My Notes",
        icon: NotebookPen
    },

    {
        name: "Bookmarks",
        icon: Bookmark
    },

    {
        name: "Quiz & Practice",
        icon: GraduationCap
    },

    {
        name: "Learning Analytics",
        icon: BarChart3
    },

    {
        name: "AI Assistant",
        icon: Bot
    },

    {
        name: "Study Assistant",
        icon: Bot
    },

    {
        name: "Programming Tutor",
        icon: GraduationCap
    },

    {
        name: "Code Reviewer",
        icon: Bot
    },

    {
        name: "Learning Roadmaps",
        icon: GraduationCap
    },
    {
    name: "Project Lab",
    icon: FolderCode
},
{
    name: "Code Playground",
    icon: Terminal
},
    {
        name: "DSA Visualizer",
        icon: BarChart3
    },

    {
        name: "Daily Coding Challenges",
        icon: GraduationCap
    },

    {
        name: "Smart Notes",
        icon: NotebookPen
    },

    {
        name: "My Profile",
        icon: User
    },

    {
        name: "Appearance Settings",
        icon: Palette
    },

    {
        name: "Settings",
        icon: Settings
    }

];

export default function Sidebar({
    activePage,
    setActivePage,
    setSelectedSubject,
    setSidebarOpen
}) {

    function handleNavigation(page) {

        if (
            document.querySelector(".note-editor-overlay")
        ) return;

        setSelectedSubject(null);
        setActivePage(page);

        if (
            window.matchMedia(
                "(max-width: 767px)"
            ).matches
        ) {

            setSidebarOpen(false);
        }
    }

    function handleSubject(subject) {

        if (
            document.querySelector(".note-editor-overlay")
        ) return;

        setSelectedSubject(subject);
        setActivePage("Subject");

        if (
            window.matchMedia(
                "(max-width: 767px)"
            ).matches
        ) {

            setSidebarOpen(false);
        }
    }

    return (

        <aside className="sidebar" id="codebook-sidebar" aria-label="Main navigation">

            <div className="brand">

                <div className="brand-icon">
                    <BookOpen size={25} />
                </div>

                <div>
                    <h2>CodeBook</h2>
                    <p>Programming Notebook</p>
                </div>

                <button
                    className="sidebar-toggle"
                    title="Close Sidebar"
                    aria-label="Close Sidebar"
                    onClick={() => setSidebarOpen(false)}
                >
                    <PanelLeftClose size={20} />
                </button>

            </div>

            <div className="section-label">
                WORKSPACE
            </div>

            <nav className="navigation">

                {navigationItems.map(item => {

                    const Icon = item.icon;

                    return (

                        <button
                            key={item.name}
                            className={`nav-item ${
                                activePage === item.name
                                    ? "active"
                                    : ""
                            }`}
                            onMouseEnter={() =>
                                pagePreloads[item.name]?.()
                            }
                            onFocus={() =>
                                pagePreloads[item.name]?.()
                            }
                            onClick={() =>
                                handleNavigation(item.name)
                            }
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </button>
                    );
                })}

            </nav>

            <div className="section-label">
                PROGRAMMING SUBJECTS
            </div>

            <div className="subject-navigation">

                {subjects.map(subject => (

                    <button
                        key={subject.id}
                        className="nav-item"
                        onClick={() => handleSubject(subject)}
                    >

                        <span
                            className="subject-dot"
                            style={{
                                backgroundColor: subject.color
                            }}
                        />

                        <span>{subject.name}</span>

                    </button>
                ))}

            </div>

            <div className="sidebar-footer">

                <BookOpen size={18} />

                <div>
                    <strong>CodeBook</strong>
                    <p>Version 1.0.0</p>
                </div>

            </div>

        </aside>
    );
}

