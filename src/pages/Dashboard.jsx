
import {
    BookOpen,
    CheckCircle,
    Bookmark,
    NotebookPen,
    ArrowRight
} from "lucide-react";

import { subjects } from "../data/subjects";

import {
    useProgressStorage
} from "../hooks/useProgressStorage.js";

import {
    useBookmarksStorage
} from "../hooks/useBookmarksStorage.js";

import {
    useNotesStorage
} from "../hooks/useNotesStorage.js";

export default function Dashboard({
    search = "",
    openSubject,
    libraryOnly = false
}) {

    // Current account storage

    const { getProgress } = useProgressStorage();

    const { getBookmarks } = useBookmarksStorage();

    const { getNotes } = useNotesStorage();

    let completedTopics = 0;

    let savedBookmarks = 0;

    let personalNotes = 0;

    let storageError = "";

    try {

        completedTopics = new Set(
            getProgress()
        ).size;

        savedBookmarks = getBookmarks().length;

        personalNotes = getNotes().length;

    } catch {

        storageError =
            "Unable to load some learning statistics.";
    }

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

                    {storageError && (

                        <p role="alert">

                            {storageError}

                        </p>

                    )}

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

                        <div className="stat-card">

                            <NotebookPen color="#38bdf8" />

                            <h2>{personalNotes}</h2>

                            <p>Personal Notes</p>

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
