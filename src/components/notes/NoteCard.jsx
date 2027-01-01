import {
    Pin,
    PinOff,
    Pencil,
    Trash2,
    Copy,
    Code2,
    Clock,
    FileText
} from "lucide-react";

import ExportButton from "../export/ExportButton";

export default function NoteCard({
    note,
    onEdit,
    onDelete,
    onPin,
    onDuplicate
}) {

    const formattedDate = new Date(
        note.updatedAt
    ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    const preview =
        note.content?.trim() || "No content added yet.";

    // Load PDF library only when exporting
    async function handleExportPDF() {

        const { exportNotePDF } =
            await import("../../services/pdfService");

        return exportNotePDF(note);
    }

    return (
        <article
            className={`note-card ${
                note.pinned ? "note-card-pinned" : ""
            }`}
            style={{
                "--note-color": note.color
            }}
        >

            {/* Card Header */}

            <div className="note-card-header">

                <span className="note-subject">
                    <FileText size={14} />
                    {note.subject}
                </span>

                <button
                    type="button"
                    className={`note-icon-btn ${
                        note.pinned ? "note-pin-active" : ""
                    }`}
                    title={
                        note.pinned ? "Unpin note" : "Pin note"
                    }
                    aria-label={
                        note.pinned ? "Unpin note" : "Pin note"
                    }
                    onClick={() => onPin(note.id)}
                >
                    {note.pinned
                        ? <PinOff size={17} />
                        : <Pin size={17} />
                    }
                </button>

            </div>

            {/* Note Content */}

            <button
                type="button"
                className="note-card-body"
                onClick={() => onEdit(note)}
            >

                <h3 className="note-card-title">
                    {note.title || "Untitled Note"}
                </h3>

                <p className="note-card-content">
                    {preview.length > 180
                        ? preview.slice(0, 180) + "..."
                        : preview
                    }
                </p>

            </button>

            {/* Export PDF */}

            <ExportButton
                label="Export PDF"
                onExport={handleExportPDF}
            />

            {/* Code Snippet Indicator */}

            {note.code?.trim() && (
                <div className="note-code-indicator">
                    <Code2 size={15} />
                    Contains code snippet
                </div>
            )}

            {/* Card Footer */}

            <div className="note-card-footer">

                <div className="note-date">
                    <Clock size={13} />
                    {formattedDate}
                </div>

                <div className="note-card-actions">

                    {/* Edit Note */}

                    <button
                        type="button"
                        className="note-icon-btn"
                        title="Edit note"
                        aria-label="Edit note"
                        onClick={() => onEdit(note)}
                    >
                        <Pencil size={16} />
                    </button>

                    {/* Duplicate Note */}

                    <button
                        type="button"
                        className="note-icon-btn"
                        title="Duplicate note"
                        aria-label="Duplicate note"
                        onClick={() => onDuplicate(note.id)}
                    >
                        <Copy size={16} />
                    </button>

                    {/* Delete Note */}

                    <button
                        type="button"
                        className="note-icon-btn note-delete-btn"
                        title="Delete note"
                        aria-label="Delete note"
                        onClick={() => onDelete(note.id)}
                    >
                        <Trash2 size={16} />
                    </button>

                </div>

            </div>

        </article>
    );
}