import { useState, useEffect } from "react";
import { recordsEqual } from "../services/conflictResolutionService.js";

import {
    NotebookPen,
    FileText,
    Pin,
    BookOpen,
    Code2,
    Plus,
    SearchX
} from "lucide-react";

import NoteCard from "../components/notes/NoteCard";
import NoteEditor from "../components/notes/NoteEditor";
import NotesToolbar from "../components/notes/NotesToolbar";

import {
    useNotesStorage
} from "../hooks/useNotesStorage.js";

import "../styles/notes.css";

export default function MyNotes({
    initialNoteId = null
}) {

    const {
        getNotes,
        createNote,
        updateNote,
        deleteNote,
        togglePin,
        duplicateNote,
        sortNotes,
        exportNotes
    } = useNotesStorage();

    const [initial] = useState(() => {
        try {
            return { notes: getNotes(), error: "" };
        } catch (err) {
            return { notes: [], error: err.message };
        }
    });

    const [notes, setNotes] = useState(initial.notes);
    const [search, setSearch] = useState("");
    const [subject, setSubject] = useState("All");
    const [sortBy, setSortBy] = useState("updated");
    const [pinnedOnly, setPinnedOnly] = useState(false);
    const [editingNote, setEditingNote] =
    useState(() =>
        initial.notes.find(
            note => note.id === initialNoteId
        ) || null
    );
    const [error, setError] = useState(initial.error);

    function refreshNotes() {
        setNotes(getNotes());
    }

    useEffect(() => {
        function onNotesUpdated() {
            try {
                setNotes(getNotes());
            } catch (err) {
                setError(err.message || "Unable to refresh notes.");
            }
        }

        window.addEventListener("codebook:notes-updated", onNotesUpdated);

        return () => window.removeEventListener(
            "codebook:notes-updated",
            onNotesUpdated
        );
    }, [getNotes]);

    function handleEdit(note) {
        performAction(() => {
            const latest = getNotes().find(n => n.id === note.id);

            if (!latest) {
                throw new Error("Note no longer exists.");
            }

            setEditingNote(latest);
        });
    }

    function performAction(action) {
        try {
            setError("");
            action();
            refreshNotes();
        } catch (err) {
            setError(err.message || "Unable to complete action.");
        }
    }

    // Create Note
    function handleCreate() {
        performAction(() => {
            const note = createNote({
                title: "Untitled Note",
                subject: subject === "All"
                    ? "General"
                    : subject
            });

            setEditingNote(note);
        });
    }

    // Save Note
    function handleSave(id, updates) {
        const current = getNotes().find(note => note.id === id);

        if (
            !current ||
            !editingNote ||
            !recordsEqual(current, editingNote)
        ) {
            throw new Error("Note changed since opening. Copy your draft before reopening.");
        }

        if (
            Object.entries(updates).every(
                ([key, value]) => recordsEqual(current[key], value)
            )
        ) return;

        const updated = updateNote(id, updates);

        if (!updated) {
            throw new Error("Note could not be found.");
        }

        refreshNotes();
        setEditingNote(updated);
    }

    // Delete Note
    function handleDelete(id) {
        const confirmed = window.confirm(
            "Delete this note permanently?"
        );

        if (!confirmed) return;

        performAction(() => deleteNote(id));
    }

    // Pin Note
    function handlePin(id) {
        performAction(() => togglePin(id));
    }

    // Duplicate Note
    function handleDuplicate(id) {
        performAction(() => duplicateNote(id));
    }

    // Export Notes
    function handleExport() {
        performAction(() => exportNotes());
    }

    // Filter and search
    const query = search.trim().toLowerCase();

    const filteredNotes = sortNotes(
        notes.filter(note => {

            const matchesSearch = [
                note.title,
                note.content,
                note.code,
                note.subject
            ].some(value =>
                String(value || "")
                    .toLowerCase()
                    .includes(query)
            );

            const matchesSubject =
                subject === "All" ||
                note.subject === subject;

            const matchesPinned =
                !pinnedOnly || note.pinned;

            return (
                matchesSearch &&
                matchesSubject &&
                matchesPinned
            );

        }),
        sortBy
    );

    // Statistics
    const statistics = [
        {
            label: "Total Notes",
            value: notes.length,
            icon: FileText,
            color: "#8b5cf6"
        },
        {
            label: "Pinned Notes",
            value: notes.filter(n => n.pinned).length,
            icon: Pin,
            color: "#eab308"
        },
        {
            label: "Subjects",
            value: new Set(
                notes.map(n => n.subject)
            ).size,
            icon: BookOpen,
            color: "#3b82f6"
        },
        {
            label: "Code Snippets",
            value: notes.filter(
                n => n.code?.trim()
            ).length,
            icon: Code2,
            color: "#22c55e"
        }
    ];

    return (
        <div className="notes-page">

            <div className="notes-page-heading">
                <div className="notes-heading-icon">
                    <NotebookPen size={30} />
                </div>

                <div>
                    <h1>My Notes</h1>
                    <p>
                        Your personal programming knowledge base
                    </p>
                </div>
            </div>

            {/* Statistics */}

            <div className="notes-stats-grid">

                {statistics.map(item => {
                    const Icon = item.icon;

                    return (
                        <div
                            className="notes-stat-card"
                            key={item.label}
                        >
                            <div
                                className="notes-stat-icon"
                                style={{ color: item.color }}
                            >
                                <Icon size={24} />
                            </div>

                            <div>
                                <p>{item.label}</p>
                                <h2>{item.value}</h2>
                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Toolbar */}

            <NotesToolbar
                search={search}
                setSearch={setSearch}
                subject={subject}
                setSubject={setSubject}
                sortBy={sortBy}
                setSortBy={setSortBy}
                pinnedOnly={pinnedOnly}
                setPinnedOnly={setPinnedOnly}
                onCreate={handleCreate}
                onExport={handleExport}
            />

            {error && (
                <div className="notes-error" role="alert">
                    {error}
                </div>
            )}

            <div className="notes-result-count">
                {filteredNotes.length} notes found
            </div>

            {/* Notes Grid */}

            {filteredNotes.length > 0 ? (

                <div className="notes-grid">

                    {filteredNotes.map(note => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onPin={handlePin}
                            onDuplicate={handleDuplicate}
                        />
                    ))}

                </div>

            ) : (

                <div className="notes-empty">

                    {notes.length === 0
                        ? <NotebookPen size={60} />
                        : <SearchX size={60} />
                    }

                    <h2>
                        {notes.length === 0
                            ? "Create your first note"
                            : "No matching notes"}
                    </h2>

                    <p>
                        {notes.length === 0
                            ? "Start building your programming knowledge base."
                            : "Try changing your search or filters."}
                    </p>

                    <button
                        className="note-primary-btn"
                        onClick={handleCreate}
                    >
                        <Plus size={18} />
                        Create Note
                    </button>

                </div>

            )}

            {/* Note Editor */}

            {editingNote && (
                <NoteEditor
                    key={editingNote.id}
                    note={editingNote}
                    onSave={handleSave}
                    onClose={() => setEditingNote(null)}
                />
            )}

        </div>
    );
}