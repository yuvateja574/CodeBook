import { useEditorPreferences } from "../../hooks/useEditorPreferences.js";
import { useState, useEffect } from "react";

import {
    X,
    Save,
    FileText,
    Code2,
    Palette,
    BookOpen,
    CheckCircle2
} from "lucide-react";

import {
    NOTE_SUBJECTS,
    NOTE_COLORS
} from "../../services/notesStorage";

export default function NoteEditor({
    note,
    onSave,
    onClose
}) {
    const { editorStyle, wordWrap } = useEditorPreferences();

    const [title, setTitle] = useState(
        note.title || ""
    );

    const [content, setContent] = useState(
        note.content || ""
    );

    const [code, setCode] = useState(
        note.code || ""
    );

    const [subject, setSubject] = useState(
        note.subject || "General"
    );

    const [color, setColor] = useState(
        note.color || "#8b5cf6"
    );

    const [saveStatus, setSaveStatus] =
        useState("Saved");

    const [error, setError] = useState("");

    const [activeTab, setActiveTab] =
        useState("notes");

    const wordCount = content.trim()
        ? content.trim().split(/\s+/).length
        : 0;

    const characterCount = content.length;

    const codeLines = code.trim()
        ? code.split("\n").length
        : 0;

    // Save note changes
    function saveNote() {
        try {
            onSave(note.id, {
                title: title.trim() || "Untitled Note",
                content,
                code,
                subject,
                color
            });

            setSaveStatus("Saved");
            setError("");

            return true;

        } catch (err) {
            setSaveStatus("Save failed");

            setError(
                err.message || "Unable to save note."
            );

            return false;
        }
    }

    // Automatic saving
    useEffect(() => {
        const unchanged =
            (title.trim() || "Untitled Note") ===
                note.title &&
            content === note.content &&
            code === note.code &&
            subject === note.subject &&
            color === note.color;

        if (unchanged) return;

        setSaveStatus("Saving...");

        const timer = setTimeout(() => {
            saveNote();
        }, 800);

        return () => clearTimeout(timer);

    }, [title, content, code, subject, color]);

    // Save before closing
    function handleClose() {
        if (saveNote()) {
            onClose();
        }
    }

    return (
        <div className="note-editor-overlay">

            <section
                className="note-editor"
                role="dialog"
                aria-modal="true"
                aria-labelledby="note-editor-heading"
                style={{
                    "--editor-color": color
                }}
            >

                {/* Editor Header */}

                <div className="note-editor-header">

                    <div className="note-editor-heading">

                        <FileText size={23} />

                        <div>
                            <h2 id="note-editor-heading">
                                Note Editor
                            </h2>

                            <p>
                                Your personal knowledge space
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="note-icon-btn"
                        title="Save and close"
                        aria-label="Save and close"
                        onClick={handleClose}
                    >
                        <X size={23} />
                    </button>

                </div>

                {/* Editor Content */}

                <div className="note-editor-body">

                    {/* Note Title */}

                    <div className="note-field">

                        <label htmlFor="note-title">
                            Note Title
                        </label>

                        <input
                            id="note-title"
                            type="text"
                            value={title}
                            maxLength={150}
                            placeholder="Enter note title..."
                            onChange={event =>
                                setTitle(event.target.value)
                            }
                            className="note-title-input"
                            autoFocus
                        />

                    </div>

                    {/* Subject Selection */}

                    <div className="note-field">

                        <label htmlFor="note-subject">
                            <BookOpen size={16} />
                            Subject
                        </label>

                        <select
                            id="note-subject"
                            value={subject}
                            onChange={event =>
                                setSubject(event.target.value)
                            }
                            className="note-select"
                        >
                            {NOTE_SUBJECTS.map(item => (
                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>
                            ))}
                        </select>

                    </div>

                    {/* Note Colors */}

                    <div className="note-field">

                        <label>
                            <Palette size={16} />
                            Note Color
                        </label>

                        <div className="note-color-picker">

                            {NOTE_COLORS.map(item => (
                                <button
                                    type="button"
                                    key={item}
                                    title={item}
                                    aria-label={`Select color ${item}`}
                                    aria-pressed={color === item}
                                    className={`note-color-option ${
                                        color === item
                                            ? "selected"
                                            : ""
                                    }`}
                                    style={{
                                        background: item
                                    }}
                                    onClick={() => setColor(item)}
                                >
                                    {color === item && (
                                        <CheckCircle2 size={18} />
                                    )}
                                </button>
                            ))}

                        </div>

                    </div>

                    {/* Editor Tabs */}

                    <div className="note-editor-tabs">

                        <button
                            type="button"
                            className={
                                activeTab === "notes"
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveTab("notes")
                            }
                        >
                            <FileText size={17} />
                            Notes
                        </button>

                        <button
                            type="button"
                            className={
                                activeTab === "code"
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveTab("code")
                            }
                        >
                            <Code2 size={17} />
                            Code Snippet
                        </button>

                    </div>

                    {/* Notes Text Area */}

                    {activeTab === "notes" && (

                        <textarea
                            className="note-content-input"
                            aria-label="Note content"
                            value={content}
                            maxLength={100000}
                            placeholder={
                                "Start writing your programming notes..."
                            }
                            onChange={event =>
                                setContent(event.target.value)
                            }
                        />

                    )}

                    {/* Code Text Area */}

                    {activeTab === "code" && (

                        <textarea
                            className="note-code-input"
                            style={editorStyle}
                            wrap={wordWrap ? "soft" : "off"}
                            aria-label="Code snippet"
                            value={code}
                            maxLength={50000}
                            spellCheck={false}
                            placeholder={
                                "// Write your code snippet here..."
                            }
                            onChange={event =>
                                setCode(event.target.value)
                            }
                        />

                    )}

                    {/* Statistics */}

                    <div className="note-editor-statistics">

                        <span>
                            Words: {wordCount}
                        </span>

                        <span>
                            Characters: {characterCount}
                        </span>

                        <span>
                            Code lines: {codeLines}
                        </span>

                    </div>

                    {error && (
                        <p
                            className="note-editor-error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                </div>

                {/* Editor Footer */}

                <div className="note-editor-footer">

                    <div
                        className="note-save-status"
                        aria-live="polite"
                    >
                        {saveStatus === "Saved" && (
                            <CheckCircle2 size={16} />
                        )}

                        {saveStatus}
                    </div>

                    <div className="note-editor-actions">

                        <button
                            type="button"
                            className="note-secondary-btn"
                            onClick={handleClose}
                        >
                            Close
                        </button>

                        <button
                            type="button"
                            className="note-primary-btn"
                            onClick={saveNote}
                        >
                            <Save size={17} />
                            Save Note
                        </button>

                    </div>

                </div>

            </section>

        </div>
    );
}
