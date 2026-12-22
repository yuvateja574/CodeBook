import {
    BookOpen,
    BookmarkCheck,
    ArrowRight,
    Trash2,
    Clock
} from "lucide-react";

export default function BookmarkCard({
    bookmark,
    onOpen,
    onRemove
}) {
    const date = new Date(
        bookmark.createdAt
    ).toLocaleDateString("en-IN");

    return (
        <article
            className="bm-card"
            style={{
                "--bm-color": bookmark.color
            }}
        >
            <div className="bm-card-icon">
                <BookOpen size={25} />
            </div>

            <div className="bm-card-content">

                <div className="bm-card-subject">
                    {bookmark.subjectName}
                </div>

                <h3>{bookmark.title}</h3>

                <p>{bookmark.chapter}</p>

                <div className="bm-card-date">
                    <Clock size={13} />
                    Saved on {date}
                </div>

            </div>

            <div className="bm-card-actions">

                <BookmarkCheck
                    size={21}
                    className="bm-saved-icon"
                />

                <button
                    className="bm-open-btn"
                    onClick={() => onOpen(bookmark)}
                >
                    Open Lesson
                    <ArrowRight size={16} />
                </button>

                <button
                    className="bm-remove-btn"
                    title="Remove bookmark"
                    aria-label="Remove bookmark"
                    onClick={() => onRemove(bookmark)}
                >
                    <Trash2 size={18} />
                </button>

            </div>

        </article>
    );
}