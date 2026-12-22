import {
    BookOpen,
    Bookmark,
    FileText,
    ArrowRight
} from "lucide-react";

export default function SearchResult({
    result,
    onOpen
}) {
    const Icon =
        result.type === "note"
            ? FileText
            : result.type === "bookmark"
                ? Bookmark
                : BookOpen;

    const typeLabel =
        result.type === "note"
            ? "Personal Note"
            : result.type === "bookmark"
                ? "Bookmark"
                : "Lesson";

    const description =
        String(result.description || "");

    return (
        <button
            type="button"
            className="gs-result"
            onClick={() => onOpen(result)}
            style={{
                "--result-color":
                    result.color || "#8b5cf6"
            }}
        >

            <div className="gs-result-icon">
                <Icon size={24} />
            </div>

            <div className="gs-result-content">

                <div className="gs-result-meta">

                    <span>{result.subjectName}</span>

                    <span className="gs-result-type">
                        {typeLabel}
                    </span>

                </div>

                <h3>{result.title}</h3>

                <div className="gs-result-category">
                    {result.category}
                </div>

                <p>
                    {description.length > 180
                        ? description.slice(0, 180) + "..."
                        : description}
                </p>

            </div>

            <ArrowRight
                size={20}
                className="gs-result-arrow"
            />

        </button>
    );
}