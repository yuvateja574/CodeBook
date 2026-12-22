const STORAGE_KEY = "codebook-personal-notes-v1";

// Available subject categories
export const NOTE_SUBJECTS = [
    "General",
    "Python",
    "C Programming",
    "C++",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "Data Structures",
    "AI & ML",
    "Git & GitHub"
];

// Available note colors
export const NOTE_COLORS = [
    "#8b5cf6",
    "#3b82f6",
    "#22c55e",
    "#eab308",
    "#f97316",
    "#ec4899",
    "#06b6d4",
    "#64748b"
];

// Retrieve all saved notes
export function getNotes() {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const notes = JSON.parse(stored);

    if (!Array.isArray(notes)) {
        throw new Error("Invalid notes storage.");
    }

    return notes;
}

// Save all notes
export function saveNotes(notes) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notes)
    );

    return notes;
}

// Create a new note
export function createNote(data = {}) {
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

// Retrieve a single note
export function getNoteById(id) {
    return getNotes().find(
        note => note.id === id
    ) || null;
}

// Update an existing note
export function updateNote(id, updates) {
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

// Delete a note
export function deleteNote(id) {
    const notes = getNotes();

    const updatedNotes = notes.filter(
        note => note.id !== id
    );

    saveNotes(updatedNotes);

    return updatedNotes;
}

// Pin or unpin a note
export function togglePin(id) {
    const note = getNoteById(id);

    if (!note) return null;

    return updateNote(id, {
        pinned: !note.pinned
    });
}

// Search notes
export function searchNotes(query = "") {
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

// Filter notes by subject
export function filterNotes(subject) {
    const notes = getNotes();

    if (!subject || subject === "All") {
        return notes;
    }

    return notes.filter(
        note => note.subject === subject
    );
}

// Sort notes with pinned notes first
export function sortNotes(
    notes,
    sortBy = "updated"
) {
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

// Duplicate an existing note
export function duplicateNote(id) {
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

// Calculate note statistics
export function getNotesStatistics() {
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

// Export all notes as a JSON backup
export function exportNotes() {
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