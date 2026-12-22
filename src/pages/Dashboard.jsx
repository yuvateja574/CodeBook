
import {
    BookOpen,
    CheckCircle,
    Bookmark,
    ArrowRight
} from "lucide-react";

import { subjects } from "../data/subjects";

function readStoredArray(key) {
    try {
        const value = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

export default function Dashboard({
    search = "",
    openSubject,
    libraryOnly = false
}) {

    const completedTopics = new Set(
        readStoredArray("codebook-progress")
    ).size;

    const savedBookmarks = readStoredArray(
        "codebook-bookmarks-v1"
    ).length;

    const filteredSubjects = subjects.filter(subject =>
        `${subject.name} ${subject.description}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="dashboard">

            {!libraryOnly && (
                <>
                    <section className="hero">

                        <span className="hero-label">
                            YOUR LEARNING WORKSPACE
                        </span>

                        <h1>Welcome to CodeBook</h1>

                        <p>
                            Learn programming, explore examples
                            and master new skills.
                        </p>

                        <span className="hero-tag">
                            Learn. Practice. Master.
                        </span>

                    </section>

                    <div className="stats-grid">

                        <div className="stat-card">
                            <BookOpen color="#a78bfa" />
                            <h2>{subjects.length}</h2>
                            <p>Programming Subjects</p>
                        </div>

                        <div className="stat-card">
                            <CheckCircle color="#4ade80" />
                            <h2>{completedTopics}</h2>
                            <p>Completed Topics</p>
                        </div>

                        <div className="stat-card">
                            <Bookmark color="#facc15" />
                            <h2>{savedBookmarks}</h2>
                            <p>Saved Bookmarks</p>
                        </div>

                    </div>
                </>
            )}

            <div className="section-heading">

                <h2>Programming Library</h2>

                <span>
                    {filteredSubjects.length} subjects
                </span>

            </div>

            <div className="subjects-grid">

                {filteredSubjects.map(subject => (

                    <button
                        type="button"
                        className="subject-card"
                        key={subject.id}
                        onClick={() => openSubject(subject)}
                    >

                        <div
                            className="subject-symbol"
                            style={{
                                color: subject.color,
                                background: `${subject.color}15`
                            }}
                        >
                            {subject.symbol}
                        </div>

                        <h3>{subject.name}</h3>

                        <p>{subject.description}</p>

                        <div className="explore">
                            Explore topics
                            <ArrowRight size={17} />
                        </div>

                    </button>

                ))}

            </div>

            {filteredSubjects.length === 0 && (
                <div className="empty-state">
                    No matching subjects found.
                </div>
            )}

        </div>
    );
}
