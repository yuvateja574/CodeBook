import { generateLibraryRoadmap } from "../services/libraryRoadmapAdapter.js";

import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    Route,
    Sparkles,
    BookOpen,
    Clock,
    Target,
    Trophy,
    CheckCircle,
    Circle,
    Plus,
    Trash2,
    RefreshCw,
    Square,
    ArrowLeft,
    GraduationCap,
    FolderCode
} from "lucide-react";

import {
    generateRoadmap,
    roadmapSubjects,
    roadmapLevels,
    roadmapDurations,
    roadmapGoals
} from "../services/roadmapService";

import { useRoadmapStorage } from "../hooks/useRoadmapStorage.js";

import "../styles/learning-roadmaps.css";

export default function LearningRoadmaps() {

    const {
        getRoadmaps,
        saveRoadmap,
        deleteRoadmap,
        getRoadmapProgress,
        toggleRoadmapTopic,
        resetRoadmapProgress
    } = useRoadmapStorage();

    const [subject, setSubject] =
        useState("Python");

    const [level, setLevel] =
        useState("Beginner");

    const [duration, setDuration] =
        useState(30);

    const [goal, setGoal] =
        useState("Placement preparation");

    const [dailyMinutes, setDailyMinutes] =
        useState(60);

    const [roadmaps, setRoadmaps] =
        useState(getRoadmaps);

    const [activeRoadmap, setActiveRoadmap] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [elapsed, setElapsed] =
        useState(0);

    const controller = useRef(null);

    const mounted = useRef(false);

    useEffect(() => {

        mounted.current = true;

        return () => {

            mounted.current = false;

            controller.current?.abort();
        };

    }, []);

    useEffect(() => {

        if (!loading) return;

        const start = Date.now();

        const timer = setInterval(() => {

            setElapsed(
                Math.floor(
                    (Date.now() - start) / 1000
                )
            );

        }, 1000);

        return () => clearInterval(timer);

    }, [loading]);


function createSampleRoadmap() {

    if (loading || controller.current) return;

    const now = new Date().toISOString();

    const phaseTemplates = [

        {
            title: "Programming Fundamentals",

            description:
                "Understand the basic programming concepts.",

            topics: [
                "Introduction to " + subject,
                "Basic Syntax",
                "Variables and Data Types",
                "Operators"
            ],

            milestone:
                "Understand basic programming concepts."
        },

        {
            title: "Core Programming",

            description:
                "Develop logical thinking and problem-solving skills.",

            topics: [
                "Conditional Statements",
                "Loops and Iteration",
                "Functions",
                "Problem Solving"
            ],

            milestone:
                "Complete basic programming exercises."
        },

        {
            title: "Practical Learning",

            description:
                "Apply your knowledge through practical exercises.",

            topics: [
                "Subject-Specific Concepts",
                "Debugging Techniques",
                "Practice Exercises",
                "Mini Project"
            ],

            milestone:
                "Complete a small practical project."
        }
    ];

    const roadmap = {

        id: crypto.randomUUID(),

        title: `${subject} - Sample Learning Roadmap`,

        description:
            "An offline sample learning plan for practicing roadmap progress tracking.",

        source: "offline-sample",

        subject,

        level,

        duration,

        goal,

        dailyMinutes,

        createdAt: now,

        updatedAt: now,

        phases: phaseTemplates.map((phase, index) => ({

            id: crypto.randomUUID(),

            title: phase.title,

            description: phase.description,

            startDay:
                Math.floor(index * duration / 3) + 1,

            endDay:
                Math.floor((index + 1) * duration / 3),

            milestone: phase.milestone,

            topics: phase.topics.map(title => ({

                id: crypto.randomUUID(),

                title,

                completed: false
            }))
        })),

        projects: [

            "Basic practice exercises",

            "Problem-solving project",

            `${subject} mini project`
        ]
    };

    try {

        const updated = saveRoadmap(roadmap);

        setRoadmaps(updated);

        setActiveRoadmap(roadmap);

        setError("");

    } catch (err) {

        setError(
            err.message ||
            "Unable to save sample roadmap."
        );
    }
}


    async function createRoadmap() {

        if (controller.current) return;

        const request = new AbortController();

        controller.current = request;

        setLoading(true);

        setError("");

        setElapsed(0);

        const timeout = setTimeout(
            () => request.abort(),
            120000
        );

        try {

            const roadmap = await generateLibraryRoadmap({

                subject,

                level,

                duration,

                goal,

                dailyMinutes,

                signal: request.signal
            });

            request.signal.throwIfAborted();

            if (!mounted.current) return;

            setActiveRoadmap(roadmap);

            try {

                setRoadmaps(
                    saveRoadmap(roadmap)
                );

            } catch {

                setError(
                    "Roadmap generated, but local storage is unavailable."
                );
            }

        } catch (err) {

            if (!mounted.current) return;

            setError(
                request.signal.aborted
                    ? "Roadmap generation stopped or timed out."
                    : err.message ||
                      "Unable to generate roadmap."
            );

        } finally {

            clearTimeout(timeout);

            if (controller.current === request) {

                controller.current = null;

                if (mounted.current) {

                    setLoading(false);
                }
            }
        }
    }

    function updateRoadmap(updated) {

        setActiveRoadmap(updated);

        try {

            setRoadmaps(
                saveRoadmap(updated)
            );

            setError("");

        } catch {

            setError(
                "Progress changed, but could not be saved."
            );
        }
    }

    function toggleTopic(phaseId, topicId) {

        if (!activeRoadmap) return;

        const updated = toggleRoadmapTopic(

            activeRoadmap,

            phaseId,

            topicId
        );

        updateRoadmap(updated);
    }

    function resetProgress() {

        if (!activeRoadmap) return;

        if (!window.confirm(
            "Reset all progress for this roadmap?"
        )) return;

        updateRoadmap(
            resetRoadmapProgress(activeRoadmap)
        );
    }

    function removeRoadmap(id) {

        if (loading) return;

        if (!window.confirm(
            "Delete this saved roadmap?"
        )) return;

        try {

            setRoadmaps(deleteRoadmap(id));

            if (activeRoadmap?.id === id) {

                setActiveRoadmap(null);
            }

            setError("");

        } catch {

            setError(
                "Unable to delete roadmap."
            );
        }
    }

    function openRoadmap(roadmap) {

        if (loading) return;

        setActiveRoadmap(roadmap);

        setError("");
    }

    function newRoadmap() {

        if (loading) return;

        setActiveRoadmap(null);

        setError("");
    }

    const progress = getRoadmapProgress(
        activeRoadmap
    );

    const completedPhases =
        activeRoadmap?.phases.filter(phase =>
            phase.topics.every(
                topic => topic.completed
            )
        ).length || 0;

    return (

        <div className="roadmap-page">

            <header className="roadmap-header">

                <div className="roadmap-logo">

                    <Route size={30} />

                </div>

                <div>

                    <h1>Learning Roadmaps</h1>

                    <p>
                        Your personalized programming journey
                    </p>

                </div>

                <button
                    className="roadmap-secondary"
                    disabled={loading}
                    onClick={newRoadmap}
                >

                    <Plus size={17} />

                    New Roadmap

                </button>

            </header>

            {error && (

                <div
                    className="roadmap-error"
                    role="alert"
                >
                    {error}
                </div>
            )}

            <div className="roadmap-layout">

                <aside className="roadmap-sidebar">

                    <h3>

                        <BookOpen size={19} />

                        Saved Roadmaps

                    </h3>

                    <p className="roadmap-muted">
                        {roadmaps.length} saved learning plans
                    </p>

                    {roadmaps.length === 0 && (

                        <div className="roadmap-empty">

                            No roadmaps created yet.

                        </div>
                    )}

                    {roadmaps.map(item => {

                        const stats =
                            getRoadmapProgress(item);

                        return (

                            <div
                                key={item.id}
                                className={
                                    "roadmap-saved-item " +
                                    (
                                        activeRoadmap?.id === item.id
                                            ? "selected"
                                            : ""
                                    )
                                }
                            >

                                <button
                                    className="roadmap-saved-open"
                                    disabled={loading}
                                    onClick={() =>
                                        openRoadmap(item)
                                    }
                                >

                                    <strong>
                                        {item.subject}
                                    </strong>

                                    <span>
                                        {item.level} · {item.duration} days
                                    </span>

                                    <div className="roadmap-progress-track">

                                        <div
                                            style={{
                                                width:
                                                    `${stats.percentage}%`
                                            }}
                                        />

                                    </div>

                                    <small>
                                        {stats.percentage}% completed
                                    </small>

                                </button>

                                <button
                                    className="roadmap-delete"
                                    disabled={loading}
                                    aria-label="Delete roadmap"
                                    onClick={() =>
                                        removeRoadmap(item.id)
                                    }
                                >

                                    <Trash2 size={16} />

                                </button>

                            </div>
                        );
                    })}

                </aside>

                <main className="roadmap-content">

                    {!activeRoadmap && !loading && (

                        <section className="roadmap-setup">

                            <div className="roadmap-intro">

                                <GraduationCap size={44} />

                                <h2>
                                    Create Your Learning Path
                                </h2>

                                <p>
                                    Generate a personalized study
                                    plan based on your goals.
                                </p>

                            </div>

                            <div className="roadmap-form">

                                <label>

                                    Programming Subject

                                    <select
                                        value={subject}
                                        onChange={e =>
                                            setSubject(e.target.value)
                                        }
                                    >

                                        {roadmapSubjects.map(item => (

                                            <option key={item}>
                                                {item}
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <label>

                                    Current Skill Level

                                    <select
                                        value={level}
                                        onChange={e =>
                                            setLevel(e.target.value)
                                        }
                                    >

                                        {roadmapLevels.map(item => (

                                            <option key={item}>
                                                {item}
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <label>

                                    Study Duration

                                    <select
                                        value={duration}
                                        onChange={e =>
                                            setDuration(
                                                Number(e.target.value)
                                            )
                                        }
                                    >

                                        {roadmapDurations.map(item => (

                                            <option
                                                key={item}
                                                value={item}
                                            >
                                                {item} Days
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <label>

                                    Daily Study Time

                                    <select
                                        value={dailyMinutes}
                                        onChange={e =>
                                            setDailyMinutes(
                                                Number(e.target.value)
                                            )
                                        }
                                    >

                                        {[30, 60, 90, 120].map(item => (

                                            <option
                                                key={item}
                                                value={item}
                                            >
                                                {item} Minutes
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <label className="roadmap-full">

                                    Learning Goal

                                    <select
                                        value={goal}
                                        onChange={e =>
                                            setGoal(e.target.value)
                                        }
                                    >

                                        {roadmapGoals.map(item => (

                                            <option key={item}>
                                                {item}
                                            </option>
                                        ))}

                                    </select>

                                </label>

                            </div>

                            <div className="roadmap-study-summary">

                                <Clock size={19} />

                                Estimated study time:

                                <strong>

                                    {
                                        Number(
                                            (
                                                duration *
                                                dailyMinutes / 60
                                            ).toFixed(1)
                                        )
                                    } hours

                                </strong>

                            </div>

                            <button
                                className="roadmap-primary"
                                onClick={createRoadmap}
                            >

                                <Sparkles size={20} />

                                Generate Learning Roadmap

                            </button>


<button
    className="roadmap-secondary"
    onClick={createSampleRoadmap}
    disabled={loading}
    style={{ marginTop: "12px" }}
>
    <BookOpen size={20} />

    Create Sample Roadmap

</button>

<p className="roadmap-muted">
    Create an offline sample plan without AI.
</p>


                        </section>
                    )}

                    {loading && (

                        <section
                            className="roadmap-loading"
                            role="status"
                        >

                            <div className="roadmap-spinner" />

                            <h2>
                                Creating Your Roadmap
                            </h2>

                            <p>
                                Organizing topics, milestones
                                and practical projects.
                            </p>

                            <p>
                                Elapsed time: {elapsed}s
                            </p>

                            <button
                                className="roadmap-stop"
                                onClick={() =>
                                    controller.current?.abort()
                                }
                            >

                                <Square size={16} />

                                Stop Generation

                            </button>

                        </section>
                    )}

                    {activeRoadmap && !loading && (

                        <>

                            <section className="roadmap-overview">

                                <button
                                    className="roadmap-back"
                                    onClick={newRoadmap}
                                >

                                    <ArrowLeft size={16} />

                                    Back to Setup

                                </button>

                                <h2>
                                    {activeRoadmap.title}
                                </h2>

                                <p>
                                    {activeRoadmap.description}
                                </p>

                                <div className="roadmap-tags">

                                    <span>
                                        {activeRoadmap.subject}
                                    </span>

                                    <span>
                                        {activeRoadmap.level}
                                    </span>

                                    <span>
                                        {activeRoadmap.duration} Days
                                    </span>

                                    <span>
                                        {activeRoadmap.dailyMinutes} min/day
                                    </span>

                                </div>

                                <div className="roadmap-stats">

                                    <div>

                                        <BookOpen size={22} />

                                        <strong>
                                            {progress.total}
                                        </strong>

                                        <span>Total Topics</span>

                                    </div>

                                    <div>

                                        <CheckCircle size={22} />

                                        <strong>
                                            {progress.completed}
                                        </strong>

                                        <span>Completed</span>

                                    </div>

                                    <div>

                                        <Target size={22} />

                                        <strong>
                                            {progress.remaining}
                                        </strong>

                                        <span>Remaining</span>

                                    </div>

                                    <div>

                                        <Trophy size={22} />

                                        <strong>
                                            {completedPhases}/
                                            {activeRoadmap.phases.length}
                                        </strong>

                                        <span>Milestones</span>

                                    </div>

                                </div>

                                <div className="roadmap-progress-heading">

                                    <strong>
                                        Overall Progress
                                    </strong>

                                    <strong>
                                        {progress.percentage}%
                                    </strong>

                                </div>

                                <div className="roadmap-progress-track large">

                                    <div
                                        style={{
                                            width:
                                                `${progress.percentage}%`
                                        }}
                                    />

                                </div>

                                <button
                                    className="roadmap-secondary"
                                    onClick={resetProgress}
                                >

                                    <RefreshCw size={15} />

                                    Reset Progress

                                </button>

                            </section>

                            {progress.percentage === 100 && (

                                <div className="roadmap-achievement">

                                    <Trophy size={35} />

                                    <div>

                                        <h3>
                                            Roadmap Completed!
                                        </h3>

                                        <p>
                                            You have marked all topics
                                            as completed. Keep practicing
                                            to strengthen your skills.
                                        </p>

                                    </div>

                                </div>
                            )}

                            <div className="roadmap-timeline">

                                {activeRoadmap.phases.map(
                                    (phase, index) => {

                                        const complete =
                                            phase.topics.every(
                                                topic => topic.completed
                                            );

                                        const count =
                                            phase.topics.filter(
                                                topic => topic.completed
                                            ).length;

                                        return (

                                            <section
                                                key={phase.id}
                                                className={
                                                    "roadmap-phase " +
                                                    (
                                                        complete
                                                            ? "completed"
                                                            : ""
                                                    )
                                                }
                                            >

                                                <div className="roadmap-phase-number">

                                                    {complete
                                                        ? <CheckCircle size={23} />
                                                        : index + 1
                                                    }

                                                </div>

                                                <div className="roadmap-phase-content">

                                                    <div className="roadmap-phase-heading">

                                                        <div>

                                                            <small>

                                                                Day {phase.startDay}
                                                                {" - "}
                                                                {phase.endDay}

                                                            </small>

                                                            <h3>
                                                                {phase.title}
                                                            </h3>

                                                        </div>

                                                        <span>

                                                            {count}/
                                                            {phase.topics.length}

                                                        </span>

                                                    </div>

                                                    <p>
                                                        {phase.description}
                                                    </p>

                                                    <div className="roadmap-topic-list">

                                                        {phase.topics.map(topic => (

                                                            <button
                                                                key={topic.id}
                                                                aria-pressed={topic.completed}
                                                                className={
                                                                    "roadmap-topic " +
                                                                    (
                                                                        topic.completed
                                                                            ? "done"
                                                                            : ""
                                                                    )
                                                                }
                                                                onClick={() =>
                                                                    toggleTopic(
                                                                        phase.id,
                                                                        topic.id
                                                                    )
                                                                }
                                                            >

                                                                {topic.completed
                                                                    ? <CheckCircle size={20} />
                                                                    : <Circle size={20} />
                                                                }

                                                                <span>
                                                                    {topic.title}
                                                                </span>

                                                            </button>
                                                        ))}

                                                    </div>

                                                    {phase.milestone && (

                                                        <div className="roadmap-milestone">

                                                            <Trophy size={20} />

                                                            <div>

                                                                <strong>
                                                                    Milestone
                                                                </strong>

                                                                <p>
                                                                    {phase.milestone}
                                                                </p>

                                                            </div>

                                                        </div>
                                                    )}

                                                </div>

                                            </section>
                                        );
                                    }
                                )}

                            </div>

                            <section className="roadmap-projects">

                                <h2>

                                    <FolderCode size={24} />

                                    Recommended Projects

                                </h2>

                                {activeRoadmap.projects?.map(
                                    (project, index) => (

                                        <div
                                            key={index}
                                            className="roadmap-project"
                                        >

                                            <span>
                                                {index + 1}
                                            </span>

                                            {project}

                                        </div>
                                    )
                                )}

                            </section>

                        </>
                    )}

                </main>

            </div>

            <footer className="roadmap-footer">

                Learning plans are suggestions based on the CodeBook lesson library.
                Adjust your study pace as needed.

            </footer>

        </div>
    );
}

