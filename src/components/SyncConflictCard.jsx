
import {
    AlertTriangle,
    Laptop,
    Cloud
} from "lucide-react";

function getVersion(conflict, side) {

    if (side === "local") {

        return conflict.local;
    }

    const remote = conflict.remote;

    if (!remote || remote.deleted) {

        return null;
    }

    switch (conflict.category) {

        case "notes":
            return remote.note;

        case "bookmarks":
            return remote.bookmark;

        case "progress":
            return remote.completed;

        default:
            return null;
    }
}

function VersionPreview({ value, category }) {

    if (value === null || value === undefined) {

        return <p>No active record</p>;
    }

    if (category === "progress") {

        return (

            <p>
                {value === true
                    ? "Completed"
                    : "Incomplete"}
            </p>
        );
    }

    return (

        <div className="sync-version-content">

            <strong>
                {value.title || "Untitled"}
            </strong>

            {value.subject && (
                <p>{value.subject}</p>
            )}

            {value.subjectName && (
                <p>{value.subjectName}</p>
            )}

            {value.lessonId && (
                <p>{value.lessonId}</p>
            )}

            {value.content && (

                <pre>{value.content}</pre>

            )}

            {value.code && (

                <pre>{value.code}</pre>

            )}

        </div>
    );
}

export default function SyncConflictCard({

    conflict,

    selection,

    onSelect

}) {

    return (

        <article className="sync-conflict-card">

            <h3>

                <AlertTriangle size={18} />

                {conflict.local?.title ||

                    conflict.remote?.note?.title ||

                    conflict.remote?.bookmark?.title ||

                    conflict.key}

            </h3>

            <p>{conflict.category}</p>

            <p>{conflict.reason}</p>

            {conflict.reviewReasons?.map(
                (reason, index) => (

                    <p key={index}>{reason}</p>

                )
            )}

            <div className="sync-version-grid">

                <div className="sync-version">

                    <h4>
                        <Laptop size={16} />
                        Local Version
                    </h4>

                    <VersionPreview

                        value={getVersion(
                            conflict,
                            "local"
                        )}

                        category={conflict.category}

                    />

                </div>

                <div className="sync-version">

                    <h4>
                        <Cloud size={16} />
                        Cloud Version
                    </h4>

                    <VersionPreview

                        value={getVersion(
                            conflict,
                            "cloud"
                        )}

                        category={conflict.category}

                    />

                    <small>

                        Revision: {
                            conflict.expectedRevision ??
                            "Unavailable"
                        }

                    </small>

                </div>

            </div>

            <div className="sync-choice-buttons">

                {conflict.options.map(option => (

                    <button

                        type="button"

                        key={option.id}

                        aria-pressed={
                            selection === option.id
                        }

                        className={

                            selection === option.id

                                ? "sync-choice selected"

                                : "sync-choice"

                        }

                        onClick={() =>
                            onSelect(option.id)
                        }

                    >

                        {option.label}

                    </button>

                ))}

            </div>

            <small>

                Selection is for review only.
                No records will be changed.

            </small>

        </article>
    );
}
