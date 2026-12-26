
import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    NotebookPen,
    Sparkles,
    BookOpen,
    GraduationCap,
    Code,
    Layers,
    MessageSquare,
    AlignLeft,
    Save,
    Copy,
    Download,
    Square,
    Plus,
    Pencil,
    Eye,
    Check,
    RefreshCw
} from "lucide-react";

import ChatMessage from "../components/ai/ChatMessage";

import {
    useNotesStorage
} from "../hooks/useNotesStorage.js";

import {
    smartNoteSubjects,
    smartNoteLevels,
    smartNoteTypes,
    smartNoteActions,
    generateSmartNotes
} from "../services/aiNotesService";

import "../styles/ai-smart-notes.css";

const typeIcons = {

    "Detailed Notes": BookOpen,

    "Quick Summary": AlignLeft,

    "Exam Preparation": GraduationCap,

    "Code Examples": Code,

    "Flashcards": Layers,

    "Interview Questions": MessageSquare
};

export default function AISmartNotes() {

    const {
        getNotes,
        createNote
    } = useNotesStorage();

    const [subject, setSubject] =
        useState("Python");

    const [topic, setTopic] =
        useState("Object-Oriented Programming");

    const [level, setLevel] =
        useState("Beginner");

    const [type, setType] =
        useState("Detailed Notes");

    const [title, setTitle] =
        useState("");

    const [content, setContent] =
        useState("");

    const [source, setSource] =
        useState("");

    const [sourceId, setSourceId] =
        useState("");

    const [savedNotes, setSavedNotes] =
        useState([]);

    const [view, setView] =
        useState("preview");

    const [loading, setLoading] =
        useState(false);

    const [exporting, setExporting] =
        useState(false);

    const [status, setStatus] =
        useState("");

    const [error, setError] =
        useState("");

    const [elapsed, setElapsed] =
        useState(0);

    const [responseTime, setResponseTime] =
        useState(null);

    const [saved, setSaved] =
        useState(false);

    const [resultSubject, setResultSubject] =
        useState("Python");

    const controller = useRef(null);

    const mounted = useRef(false);

    useEffect(() => {

        mounted.current = true;

        refreshNotes();

        return () => {

            mounted.current = false;

            controller.current?.abort();
        };

    }, []);

    useEffect(() => {

        if (!loading) return;

        const started = Date.now();

        const timer = setInterval(() => {

            setElapsed(
                (Date.now() - started) / 1000
            );

        }, 100);

        return () => clearInterval(timer);

    }, [loading]);

    function refreshNotes() {

        try {

            setSavedNotes(getNotes());

        } catch (err) {

            setError(
                err.message ||
                "Unable to load saved notes."
            );
        }
    }

    function loadSource(id) {

        setSourceId(id);

        if (!id) {

            setSource("");

            return;
        }

        const note = savedNotes.find(
            item => item.id === id
        );

        if (!note) return;

        const text = [

            note.content || "",

            note.code
                ? "\n```\n" + note.code + "\n```"
                : ""

        ].join("\n");

        if (text.length > 12000) {

            setError(
                "This note exceeds 12000 characters. " +
                "Copy a smaller section into Source Notes."
            );

            setSourceId("");

            return;
        }

        setTopic(note.title.slice(0, 200));

        setSource(text);

        if (
            smartNoteSubjects.includes(note.subject)
        ) {

            setSubject(note.subject);
        }

        setError("");

        setStatus("Existing note loaded as source.");
    }

    async function runGeneration(
        selectedType,
        sourceText = source
    ) {

        if (controller.current) return;

        if (!topic.trim()) {

            setError("Please enter a topic.");

            return;
        }

        const previous = {

            title,

            content,

            resultSubject,

            saved,

            responseTime
        };

        const request = new AbortController();

        controller.current = request;

        setLoading(true);

        setError("");

        setStatus("");

        setElapsed(0);

        setResponseTime(null);

        setSaved(false);

        setView("preview");

        setContent("");

        setTitle(
            `${topic.trim()} - ${selectedType}`
        );

        setResultSubject(subject);

        const timeout = setTimeout(

            () => request.abort(),

            120000
        );

        try {

            const result =
                await generateSmartNotes({

                    subject,

                    topic,

                    level,

                    type: selectedType,

                    source: sourceText,

                    signal: request.signal,

                    onChunk: text => {

                        if (
                            mounted.current &&
                            !request.signal.aborted
                        ) {

                            setContent(text);
                        }
                    },

                    onDone: time => {

                        if (mounted.current) {

                            setResponseTime(time);
                        }
                    }
                });

            request.signal.throwIfAborted();

            if (!mounted.current) return;

            setContent(result);

            setStatus(
                "Notes generated successfully."
            );

        } catch (err) {

            if (!mounted.current) return;

            setTitle(previous.title);

            setContent(previous.content);

            setResultSubject(previous.resultSubject);

            setSaved(previous.saved);

            setResponseTime(previous.responseTime);

            setError(

                request.signal.aborted

                    ? "Generation stopped or timed out."

                    : err.message ||
                      "Unable to generate notes."
            );

        } finally {

            clearTimeout(timeout);

            if (controller.current === request) {

                controller.current = null;

                if (mounted.current) {

                    setLoading(false);
                }
            }
        }
    }

    function transformNotes(action) {

        if (!content.trim() || loading) return;

        if (content.length > 12000) {

            setError(
                "Edit the notes to fewer than " +
                "12000 characters before transforming."
            );

            return;
        }

        runGeneration(action, content);
    }

    function saveToMyNotes() {

        if (
            !content.trim() ||
            loading ||
            saved
        ) return;

        try {

            const note = createNote({

                title: title.trim() ||
                    "AI Generated Notes",

                content,

                code: "",

                subject: resultSubject,

                color: "#8b5cf6"
            });

            setSaved(true);

            setError("");

            setStatus(
                `"${note.title}" saved to My Notes.`
            );

            refreshNotes();

        } catch (err) {

            setError(
                err.message ||
                "Unable to save notes."
            );
        }
    }

    async function copyNotes() {

        if (!content.trim() || loading) return;

        try {

            await navigator.clipboard.writeText(

                `${title}\n\n${content}`
            );

            setStatus("Notes copied successfully.");

            setError("");

        } catch {

            setError(
                "Clipboard unavailable. " +
                "Use Edit mode to copy manually."
            );
        }
    }

    async function downloadPDF() {

        if (
            !content.trim() ||
            loading ||
            exporting
        ) return;

        setExporting(true);

        setError("");

        try {

            const { exportSmartNotesPDF } =
                await import(
                    "../services/aiNotesExportService"
                );

            exportSmartNotesPDF({

                title: title.trim() || "Smart Notes",

                subject: resultSubject,

                content
            });

            setStatus("PDF export requested.");

        } catch (err) {

            setError(
                err.message ||
                "Unable to export PDF."
            );

        } finally {

            if (mounted.current) {

                setExporting(false);
            }
        }
    }

    function newNotes() {

        if (loading) return;

        if (
            content.trim() &&
            !saved &&
            !window.confirm(
                "Clear the current unsaved notes?"
            )
        ) return;

        setTitle("");

        setContent("");

        setSource("");

        setSourceId("");

        setStatus("");

        setError("");

        setSaved(false);

        setResponseTime(null);
    }

    const wordCount = content.trim()

        ? content.trim().split(/\s+/).length

        : 0;

    return (

        <div className="sn-page">

            <header className="sn-header">

                <div className="sn-logo">

                    <NotebookPen size={30} />

                </div>

                <div>

                    <h1>AI Smart Notes</h1>

                    <p>
                        Generate, understand and organize
                        programming knowledge.
                    </p>

                </div>

                <button
                    className="sn-button"
                    disabled={loading}
                    onClick={newNotes}
                >

                    <Plus size={17} />

                    New Notes

                </button>

            </header>

            {error && (

                <div
                    className="sn-error"
                    role="alert"
                >

                    {error}

                </div>
            )}

            {status && (

                <div
                    className="sn-status"
                    role="status"
                >

                    <Check size={18} />

                    {status}

                </div>
            )}

            <div className="sn-layout">

                <aside className="sn-settings">

                    <h2>

                        <Sparkles size={20} />

                        Generate Notes

                    </h2>

                    <label>

                        Programming Subject

                        <select
                            value={subject}
                            disabled={loading}
                            onChange={e =>
                                setSubject(e.target.value)
                            }
                        >

                            {smartNoteSubjects.map(item => (

                                <option key={item}>

                                    {item}

                                </option>
                            ))}

                        </select>

                    </label>

                    <label>

                        Topic

                        <input
                            value={topic}
                            maxLength={200}
                            disabled={loading}
                            placeholder="Enter a topic"
                            onChange={e =>
                                setTopic(e.target.value)
                            }
                        />

                    </label>

                    <label>

                        Learning Level

                        <select
                            value={level}
                            disabled={loading}
                            onChange={e =>
                                setLevel(e.target.value)
                            }
                        >

                            {smartNoteLevels.map(item => (

                                <option key={item}>

                                    {item}

                                </option>
                            ))}

                        </select>

                    </label>

                    <h3>Note Type</h3>

                    <div className="sn-types">

                        {smartNoteTypes.map(item => {

                            const Icon = typeIcons[item];

                            return (

                                <button
                                    key={item}
                                    disabled={loading}
                                    aria-pressed={type === item}
                                    className={
                                        "sn-type " +
                                        (
                                            type === item
                                                ? "selected"
                                                : ""
                                        )
                                    }
                                    onClick={() =>
                                        setType(item)
                                    }
                                >

                                    <Icon size={22} />

                                    <span>{item}</span>

                                </button>
                            );
                        })}

                    </div>

                    <div className="sn-divider" />

                    <h3>Use Existing Notes</h3>

                    <div className="sn-source-select">

                        <select
                            aria-label="Select saved note"
                            disabled={loading}
                            value={sourceId}
                            onChange={e =>
                                loadSource(e.target.value)
                            }
                        >

                            <option value="">

                                Select saved note

                            </option>

                            {savedNotes.map(note => (

                                <option
                                    key={note.id}
                                    value={note.id}
                                >

                                    {note.title}

                                </option>
                            ))}

                        </select>

                        <button
                            className="sn-button"
                            disabled={loading}
                            title="Refresh saved notes"
                            aria-label="Refresh saved notes"
                            onClick={refreshNotes}
                        >

                            <RefreshCw size={16} />

                        </button>

                    </div>

                    <label>

                        Source Notes (Optional)

                        <textarea
                            value={source}
                            disabled={loading}
                            maxLength={12000}
                            rows={6}
                            placeholder="Paste notes to summarize or improve..."
                            onChange={e =>
                                setSource(e.target.value)
                            }
                        />

                    </label>

                    <p className="sn-muted">

                        {source.length}/12000 characters

                    </p>

                    <p className="sn-muted">

                        Content submitted for generation
                        is sent to the configured AI service.
                        Remove passwords, API keys and
                        private information.

                    </p>

                    <button
                        className="sn-primary"
                        disabled={
                            loading ||
                            !topic.trim()
                        }
                        onClick={() =>
                            runGeneration(type)
                        }
                    >

                        <Sparkles size={18} />

                        {loading
                            ? "Generating..."
                            : "Generate Notes"}

                    </button>

                    {loading && (

                        <button
                            className="sn-stop"
                            onClick={() =>
                                controller.current?.abort()
                            }
                        >

                            <Square size={16} />

                            Stop Generation

                        </button>
                    )}

                </aside>

                <main className="sn-workspace">

                    <section className="sn-panel">

                        <div className="sn-result-header">

                            <h2>

                                <BookOpen size={21} />

                                Generated Notes

                            </h2>

                            <div className="sn-toolbar">

                                <button
                                    className="sn-button"
                                    disabled={
                                        loading ||
                                        !content.trim()
                                    }
                                    onClick={copyNotes}
                                >

                                    <Copy size={16} />

                                    Copy

                                </button>

                                <button
                                    className="sn-button"
                                    disabled={
                                        loading ||
                                        saved ||
                                        !content.trim()
                                    }
                                    onClick={saveToMyNotes}
                                >

                                    {saved
                                        ? <Check size={16} />
                                        : <Save size={16} />}

                                    {saved
                                        ? "Saved"
                                        : "Save to My Notes"}

                                </button>

                                <button
                                    className="sn-button"
                                    disabled={
                                        loading ||
                                        exporting ||
                                        !content.trim()
                                    }
                                    onClick={downloadPDF}
                                >

                                    <Download size={16} />

                                    {exporting
                                        ? "Exporting..."
                                        : "PDF"}

                                </button>

                            </div>

                        </div>

                        {loading && (

                            <div
                                className="sn-loading"
                                role="status"
                            >

                                <div className="sn-spinner" />

                                Generating notes...

                                <strong>

                                    {elapsed.toFixed(1)}s

                                </strong>

                            </div>
                        )}

                        {(content || loading) && (

                            <>

                                <input
                                    className="sn-title-input"
                                    aria-label="Note title"
                                    disabled={loading}
                                    value={title}
                                    maxLength={250}
                                    onChange={e => {

                                        setTitle(e.target.value);

                                        setSaved(false);
                                    }}
                                />

                                <div className="sn-meta">

                                    <span>{resultSubject}</span>

                                    <span>{wordCount} words</span>

                                    {responseTime !== null && (

                                        <span>

                                            {responseTime}s response

                                        </span>
                                    )}

                                </div>

                                <div className="sn-view-tabs">

                                    <button
                                        className={
                                            view === "preview"
                                                ? "selected"
                                                : ""
                                        }
                                        onClick={() =>
                                            setView("preview")
                                        }
                                    >

                                        <Eye size={16} />

                                        Preview

                                    </button>

                                    <button
                                        disabled={loading}
                                        className={
                                            view === "edit"
                                                ? "selected"
                                                : ""
                                        }
                                        onClick={() =>
                                            setView("edit")
                                        }
                                    >

                                        <Pencil size={16} />

                                        Edit Notes

                                    </button>

                                </div>

                                {view === "preview" ? (

                                    <div className="sn-preview">

                                        {content ? (

                                            <ChatMessage
                                                message={{
                                                    role: "assistant",
                                                    content
                                                }}
                                            />

                                        ) : (

                                            <p className="sn-muted">

                                                Preparing notes...

                                            </p>
                                        )}

                                    </div>

                                ) : (

                                    <textarea
                                        className="sn-editor"
                                        aria-label="Edit generated notes"
                                        value={content}
                                        spellCheck={false}
                                        onChange={e => {

                                            setContent(e.target.value);

                                            setSaved(false);
                                        }}
                                    />
                                )}

                            </>
                        )}

                        {!content && !loading && (

                            <div className="sn-empty">

                                <NotebookPen size={65} />

                                <h2>Your Smart Notebook</h2>

                                <p>

                                    Select a programming topic
                                    and generate your notes.

                                </p>

                            </div>
                        )}

                    </section>

                    <section className="sn-panel">

                        <h2>

                            <Sparkles size={21} />

                            Improve Your Notes

                        </h2>

                        <p className="sn-muted">

                            Transform the current generated
                            notes using AI.

                        </p>

                        <div className="sn-transformations">

                            {smartNoteActions.map(action => (

                                <button
                                    className="sn-button"
                                    key={action}
                                    disabled={
                                        loading ||
                                        !content.trim()
                                    }
                                    onClick={() =>
                                        transformNotes(action)
                                    }
                                >

                                    <Sparkles size={15} />

                                    {action}

                                </button>
                            ))}

                        </div>

                    </section>

                    <p className="sn-muted">

                        AI-generated notes may contain mistakes.
                        Review important concepts and code
                        examples before studying or saving.

                    </p>

                </main>

            </div>

        </div>
    );
}
