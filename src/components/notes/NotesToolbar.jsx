import { Search, Download, Pin, Plus } from "lucide-react";
import { NOTE_SUBJECTS } from "../../services/notesStorage";

export default function NotesToolbar({
    search,
    setSearch,
    subject,
    setSubject,
    sortBy,
    setSortBy,
    pinnedOnly,
    setPinnedOnly,
    onCreate,
    onExport
}) {
    return (
        <div className="notes-toolbar">

            <div className="notes-search">
                <Search size={19} />
                <input
                    value={search}
                    placeholder="Search your notes..."
                    aria-label="Search notes"
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <select
                value={subject}
                aria-label="Filter by subject"
                onChange={e => setSubject(e.target.value)}
            >
                <option value="All">All Subjects</option>

                {NOTE_SUBJECTS.map(item => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <select
                value={sortBy}
                aria-label="Sort notes"
                onChange={e => setSortBy(e.target.value)}
            >
                <option value="updated">Last Modified</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title A-Z</option>
            </select>

            <button
                className={`note-secondary-btn ${
                    pinnedOnly ? "notes-filter-active" : ""
                }`}
                aria-pressed={pinnedOnly}
                onClick={() => setPinnedOnly(!pinnedOnly)}
            >
                <Pin size={16} />
                Pinned
            </button>

            <button
                className="note-secondary-btn"
                onClick={onExport}
            >
                <Download size={16} />
                Backup
            </button>

            <button
                className="note-primary-btn"
                onClick={onCreate}
            >
                <Plus size={18} />
                New Note
            </button>

        </div>
    );
}