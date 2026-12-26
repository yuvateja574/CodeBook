const STORAGE_KEY = "codebook-personal-notes-v1";

export {
    NOTE_SUBJECTS,
    NOTE_COLORS
} from "./notesStorage.js";

export function createNotesService(storage) {

    if (!storage) {
        throw new Error("Account storage is required.");
    }

    // Retrieve notes
    function getNotes() {

        const notes = storage.getJSON(
            STORAGE_KEY,
            []
        );

        if (!Array.isArray(notes)) {
            throw new Error("Invalid notes storage.");
        }

        return notes;
    }

    // Save notes
    function saveNotes(notes) {

        if (!Array.isArray(notes)) {
            throw new Error("Notes must be an array.");
        }

        return storage.setJSON(
            STORAGE_KEY,
            notes
        );
    }

    // Create note
    function createNote(data = {}) {

        const now = new Date().toISOString();

        const note = {
            id: crypto.randomUUID(),
            title: data.title || "Untitled Note",
            content: data.content || "",
            code: data.code || "",
            subject: data.subject || "General",
            color: data.color || "#8b5cf6",
            pinned: false,
            createdAt: now,
            updatedAt: now
        };

        const notes = getNotes();

        notes.unshift(note);

        saveNotes(notes);

        return note;
    }

    // Retrieve single note
    function getNoteById(id) {

        return getNotes().find(
            note => note.id === id
        ) || null;
    }

    // Update note
    function updateNote(id, updates) {

        const notes = getNotes();

        const index = notes.findIndex(
            note => note.id === id
        );

        if (index === -1) {
            return null;
        }

        const original = notes[index];

        notes[index] = {
            ...original,
            ...updates,
            id: original.id,
            createdAt: original.createdAt,
            updatedAt: new Date().toISOString()
        };

        saveNotes(notes);

        return notes[index];
    }

    // Delete note
    function deleteNote(id) {

        const notes = getNotes().filter(
            note => note.id !== id
        );

        return saveNotes(notes);
    }

    // Pin or unpin
    function togglePin(id) {

        const note = getNoteById(id);

        if (!note) return null;

        return updateNote(id, {
            pinned: !note.pinned
        });
    }

    // Search notes
    function searchNotes(query = "") {

        const text = query.trim().toLowerCase();

        return getNotes().filter(note =>
            [
                note.title,
                note.content,
                note.code,
                note.subject
            ].some(value =>
                String(value || "")
                    .toLowerCase()
                    .includes(text)
            )
        );
    }

    // Filter notes
    function filterNotes(subject) {

        const notes = getNotes();

        if (!subject || subject === "All") {
            return notes;
        }

        return notes.filter(
            note => note.subject === subject
        );
    }

    // Sort notes
    function sortNotes(notes, sortBy = "updated") {

        return [...notes].sort((a, b) => {

            if (a.pinned !== b.pinned) {
                return Number(b.pinned) -
                       Number(a.pinned);
            }

            if (sortBy === "title") {
                return a.title.localeCompare(b.title);
            }

            if (sortBy === "oldest") {
                return new Date(a.createdAt) -
                       new Date(b.createdAt);
            }

            if (sortBy === "newest") {
                return new Date(b.createdAt) -
                       new Date(a.createdAt);
            }

            return new Date(b.updatedAt) -
                   new Date(a.updatedAt);
        });
    }

    // Duplicate note
    function duplicateNote(id) {

        const note = getNoteById(id);

        if (!note) return null;

        return createNote({
            title: `${note.title} (Copy)`,
            content: note.content,
            code: note.code,
            subject: note.subject,
            color: note.color
        });
    }

    // Notes statistics
    function getNotesStatistics() {

        const notes = getNotes();

        return {
            total: notes.length,

            pinned: notes.filter(
                note => note.pinned
            ).length,

            subjects: new Set(
                notes.map(note => note.subject)
            ).size,

            codeSnippets: notes.filter(
                note => note.code?.trim()
            ).length
        };
    }

    // Export notes
    function exportNotes() {

        const backup = {
            application: "CodeBook",
            version: 1,
            exportedAt: new Date().toISOString(),
            notes: getNotes()
        };

        const blob = new Blob(
            [JSON.stringify(backup, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "codebook-notes-backup.json";

        document.body.appendChild(link);

        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);
    }

    return Object.freeze({
        getNotes,
        saveNotes,
        createNote,
        getNoteById,
        updateNote,
        deleteNote,
        togglePin,
        searchNotes,
        filterNotes,
        sortNotes,
        duplicateNote,
        getNotesStatistics,
        exportNotes
    });
}