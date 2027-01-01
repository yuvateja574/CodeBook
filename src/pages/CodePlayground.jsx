import { Component, lazy, memo, Suspense, useCallback, useState } from "react";
import HTMLCSSPlayground from "./HTMLCSSPlayground";
import "../styles/javascript-playground.css";
import "../styles/language-practice-playground.css";
import "../styles/playground-release.css";

const JavaScriptPlayground = lazy(() => import("./JavaScriptPlayground"));
const LanguagePracticePlayground = lazy(() => import("./LanguagePracticePlayground"));
const MyPrograms = lazy(() => import("./MyPrograms"));
const CodeTestingLab = lazy(() => import("./CodeTestingLab"));
const ProgrammingFlashcards = lazy(() => import("./ProgrammingFlashcards"));
const InterviewPreparation = lazy(() => import("./InterviewPreparation"));
const PersonalStudyPlanner = lazy(() => import("./PersonalStudyPlanner"));
const LearningAchievements = lazy(() => import("./LearningAchievements"));

const practiceModes = ["Python", "C", "C++", "Java", "SQL"];
const modes = ["HTML & CSS", "JavaScript", ...practiceModes, "My Programs", "Test Lab", "Flashcards", "Interview Prep", "Study Planner", "Achievements"];
const pages = {
    "HTML & CSS": HTMLCSSPlayground,
    JavaScript: JavaScriptPlayground,
    "My Programs": MyPrograms,
    "Test Lab": CodeTestingLab,
    Flashcards: ProgrammingFlashcards,
    "Interview Prep": InterviewPreparation,
    "Study Planner": PersonalStudyPlanner,
    Achievements: LearningAchievements
};

class TabErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        if (!this.state.failed) return this.props.children;

        return (
            <section className="cb-playground-error" role="alert">
                <h2>Unable to open {this.props.name}</h2>
                <p>This tab encountered an error. Other tabs are still available.
                    Retrying may reset this tab's unsaved work.</p>
                <div className="cb-playground-error-actions">
                    <button type="button" onClick={() => this.setState({ failed: false })}>
                        Retry tab
                    </button>
                    <button type="button" onClick={() => {
                        if (window.confirm("Reload CodeBook? Unsaved work in any tab may be lost.")) {
                            window.location.reload();
                        }
                    }}>
                        Reload CodeBook
                    </button>
                </div>
            </section>
        );
    }
}

// Keep opened panels mounted to preserve editor drafts. Skip parent-driven
// renders when the panel's props have not changed.
const PlaygroundPanel = memo(function PlaygroundPanel({ name, active, loadRequest, onOpen }) {
    let content;
    if (practiceModes.includes(name)) {
        content = <LanguagePracticePlayground language={name} active={active} loadRequest={loadRequest} />;
    } else {
        const Page = pages[name];
        if (name === "My Programs") {
            content = <Page active={active} onOpen={onOpen} />;
        } else if (name === "HTML & CSS" || name === "JavaScript") {
            content = <Page />;
        } else {
            content = <Page active={active} />;
        }
    }

    return (
        <div className="cb-playground-panel" hidden={!active}>
            <TabErrorBoundary name={name}>
                <Suspense fallback={<p className="cb-playground-loading" role="status">Loading {name}...</p>}>
                    {content}
                </Suspense>
            </TabErrorBoundary>
        </div>
    );
});

export default function CodePlayground() {
    const [mode, setMode] = useState("HTML & CSS");
    const [opened, setOpened] = useState(["HTML & CSS"]);
    const [requests, setRequests] = useState({});

    const select = useCallback(name => {
        setMode(name);
        setOpened(previous => previous.includes(name) ? previous : [...previous, name]);
    }, []);

    const openProgram = useCallback(record => {
        if (!practiceModes.includes(record.language)) return;
        if (!window.confirm("Open this saved program in " + record.language + "? Unsaved editor changes may be replaced.")) return;
        setRequests(previous => ({ ...previous, [record.language]: { program: record } }));
        select(record.language);
    }, [select]);

    return (
        <div className="cb-playground-wrapper">
            <nav className="cb-playground-tabs" aria-label="Playground tabs">
                {modes.map(name => (
                    <button type="button" key={name} aria-pressed={mode === name}
                        className={mode === name ? "active" : ""}
                        onClick={() => select(name)}>{name}</button>
                ))}
            </nav>
            {modes.filter(name => opened.includes(name)).map(name => (
                <PlaygroundPanel key={name} name={name}
                    active={mode === name} loadRequest={requests[name]}
                    onOpen={name === "My Programs" ? openProgram : undefined} />
            ))}
        </div>
    );
}
