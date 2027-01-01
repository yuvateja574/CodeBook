import ProjectTutorial from "../components/ProjectTutorial.jsx";
import { useState } from "react";

import {
    FolderCode,
    Code2,
    Search,
    BookOpen,
    Layers,
    ArrowLeft,
    ArrowRight,
    Target,
    CheckCircle2,
    Clock,
    Play
} from "lucide-react";

import {
    projectCatalog,
    projectLevels,
    getProjects
} from "../data/projects/index.js";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createProjectProgressService,
    getProjectStatus
} from "../services/projectProgressService.js";

import "../styles/project-lab.css";

const subjects = {
    python: "Python",
    c: "C Programming",
    cpp: "C++",
    java: "Java",
    html: "HTML",
    css: "CSS",
    javascript: "JavaScript",
    react: "React",
    sql: "SQL",
    dsa: "DSA",
    aiml: "AI & ML",
    git: "Git"
};

const progressFilters = [
    "All",
    "Not Started",
    "In Progress",
    "Completed"
];

function ProgressBar({ status, title }) {

    return (

        <div className="pl-card-progress">

            <div className="pl-progress-heading">

                <span>{status.status}</span>

                <strong>
                    {status.percentage}%
                </strong>

            </div>

            <progress
                className="pl-progress-bar"
                value={status.percentage}
                max={100}
                aria-label={`${title} progress`}
            />

            <small>
                {status.completed} of {status.total} tasks completed
            </small>

        </div>

    );
}

export default function ProjectLab() {

    const storage = useAccountStorage();

    const service =
        createProjectProgressService(storage);

    const [initial] = useState(() => {

        try {

            return {
                records: service.getAllProgress(),
                error: ""
            };

        } catch (err) {

            return {
                records: [],
                error: err.message
            };
        }
    });

    const [progress, setProgress] =
        useState(initial.records);

    const [error, setError] =
        useState(initial.error);

    const [search, setSearch] =
        useState("");

    const [subject, setSubject] =
        useState("all");

    const [level, setLevel] =
        useState("all");

    const [statusFilter, setStatusFilter] =
        useState("All");

    const [selectedProject, setSelectedProject] =
        useState(null);

    // Filter projects

    const projects = getProjects({
        subjectId: subject,
        level,
        search
    }).filter(project => {

        const status = getProjectStatus(
            project,
            progress
        );

        return (
            statusFilter === "All" ||
            status.status === statusFilter
        );
    });

    // Calculate statistics

    const completedProjects = projectCatalog.filter(
        project =>
            getProjectStatus(project, progress).status
            === "Completed"
    ).length;

    const activeProjects = projectCatalog.filter(
        project =>
            getProjectStatus(project, progress).status
            === "In Progress"
    ).length;

    // Start project

    function handleStart(project) {

        try {

            setProgress(
                service.startProject(project)
            );

            setError("");

        } catch (err) {

            setError(
                err.message || "Unable to start project."
            );
        }
    }

    // Update project task

    function handleTask(project, taskId, completed) {

        try {

            setProgress(
                service.toggleTask(
                    project,
                    taskId,
                    completed
                )
            );

            setError("");

        } catch (err) {

            setError(
                err.message || "Unable to save progress."
            );
        }
    }

    // Reset filters

    function resetFilters() {

        setSearch("");
        setSubject("all");
        setLevel("all");
        setStatusFilter("All");
    }

    // =================================
    // Individual Project Details
    // =================================

    if (selectedProject) {

        const project = selectedProject;

        const status = getProjectStatus(
            project,
            progress
        );

        return (

            <div className="pl-page">

                <button
                    className="pl-secondary-button"
                    onClick={() => setSelectedProject(null)}
                >
                    <ArrowLeft size={18} />
                    Back to Projects
                </button>

                <section className="pl-detail-header">

                    <div className="pl-icon">
                        <FolderCode size={32} />
                    </div>

                    <div>

                        <span className="pl-subject">
                            {subjects[project.subjectId]}
                        </span>

                        <h1>{project.title}</h1>

                        <p>{project.description}</p>

                        <span className={
                            `pl-level ${project.level.toLowerCase()}`
                        }>
                            {project.level}
                        </span>

                    </div>

                </section>

                {error && (

                    <div className="pl-error" role="alert">
                        {error}
                    </div>

                )}

                {/* Project progress */}

                <section className="pl-panel">

                    <h2>
                        <Clock size={21} />
                        Project Progress
                    </h2>

                    <ProgressBar
                        status={status}
                        title={project.title}
                    />

                    {!status.started && (

                        <button
                            className="pl-primary-button pl-start-button"
                            onClick={() => handleStart(project)}
                        >

                            <Play size={18} />

                            Start Project

                        </button>

                    )}

                    {status.status === "Completed" && (

                        <div className="pl-success">

                            <CheckCircle2 size={22} />

                            <div>

                                <strong>
                                    Project Completed!
                                </strong>

                                <p>
                                    All implementation tasks
                                    are marked complete.
                                </p>

                            </div>

                        </div>

                    )}

                </section>

                <div className="pl-detail-grid">

                    <section className="pl-panel">

                        <h2>

                            <Target size={21} />

                            Project Objective

                        </h2>

                        <p>{project.description}</p>

                    </section>

                    <section className="pl-panel">

                        <h2>

                            <BookOpen size={21} />

                            Required Knowledge

                        </h2>

                        <div className="pl-skills">

                            {project.skills.map(skill => (

                                <span key={skill}>

                                    {skill}

                                </span>

                            ))}

                        </div>

                    </section>

                </div>

                {/* Implementation checklist */}

                <section className="pl-panel">

                    <h2>

                        <Layers size={21} />

                        Implementation Steps

                    </h2>

                    <div className="pl-task-list">

                        {project.tasks.map((task, index) => {

                            const checked =
                                status.completedTasks.includes(
                                    task.id
                                );

                            return (

                                <label
                                    className={
                                        `pl-task ${
                                            checked
                                                ? "pl-task-done"
                                                : ""
                                        }`
                                    }
                                    key={task.id}
                                >

                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        disabled={!status.started}
                                        onChange={event =>
                                            handleTask(
                                                project,
                                                task.id,
                                                event.target.checked
                                            )
                                        }
                                    />

                                    <div>

                                        <strong>
                                            Step {index + 1}
                                        </strong>

                                        <p className={
                                            checked
                                                ? "pl-task-completed"
                                                : ""
                                        }>
                                            {task.text}
                                        </p>

                                    </div>

                                </label>

                            );
                        })}

                    </div>

                </section>

                <ProjectTutorial
                    key={project.id}
                    projectId={project.id}
                    subjectId={project.subjectId}
                />

                {/* Expected result */}

                <section className="pl-panel">

                    <h2>

                        <CheckCircle2 size={21} />

                        Expected Result

                    </h2>

                    <p>{project.expectedResult}</p>

                </section>

            </div>

        );
    }

    // =================================
    // Main Project Lab Dashboard
    // =================================

    return (

        <div className="pl-page">

            <header className="pl-header">

                <div className="pl-icon">
                    <FolderCode size={32} />
                </div>

                <div>

                    <h1>Project Lab</h1>

                    <p>
                        Build practical projects and improve
                        your programming skills.
                    </p>

                </div>

            </header>

            {/* Project statistics */}

            <div className="pl-stat-grid">

                <div className="pl-stat">

                    <FolderCode size={24} />

                    <strong>
                        {projectCatalog.length}
                    </strong>

                    <span>Total Projects</span>

                </div>

                <div className="pl-stat">

                    <Clock size={24} />

                    <strong>
                        {activeProjects}
                    </strong>

                    <span>In Progress</span>

                </div>

                <div className="pl-stat">

                    <CheckCircle2 size={24} />

                    <strong>
                        {completedProjects}
                    </strong>

                    <span>Completed</span>

                </div>

            </div>

            {error && (

                <div className="pl-error" role="alert">
                    {error}
                </div>

            )}

            {/* Search and filters */}

            <section
                className="pl-filters"
                aria-label="Project filters"
            >

                <div className="pl-search">

                    <Search size={20} />

                    <input
                        value={search}
                        onChange={event =>
                            setSearch(event.target.value)
                        }
                        placeholder="Search projects or skills..."
                        aria-label="Search projects"
                    />

                </div>

                <select
                    value={subject}
                    onChange={event =>
                        setSubject(event.target.value)
                    }
                    aria-label="Programming subject"
                >

                    <option value="all">
                        All Subjects
                    </option>

                    {Object.entries(subjects).map(
                        ([id, name]) => (

                            <option
                                key={id}
                                value={id}
                            >
                                {name}
                            </option>

                        )
                    )}

                </select>

                <select
                    value={level}
                    onChange={event =>
                        setLevel(event.target.value)
                    }
                    aria-label="Difficulty level"
                >

                    <option value="all">
                        All Levels
                    </option>

                    {projectLevels.map(item => (

                        <option
                            key={item}
                            value={item}
                        >
                            {item}
                        </option>

                    ))}

                </select>

                <select
                    value={statusFilter}
                    onChange={event =>
                        setStatusFilter(event.target.value)
                    }
                    aria-label="Project status"
                >

                    {progressFilters.map(item => (

                        <option
                            key={item}
                            value={item}
                        >
                            {item === "All"
                                ? "All Statuses"
                                : item}
                        </option>

                    ))}

                </select>

            </section>

            <div className="pl-results-header">

                <h2>Explore Projects</h2>

                <span>

                    {projects.length} projects found

                </span>

            </div>

            {/* Project cards */}

            <div className="pl-project-grid">

                {projects.map(project => {

                    const status = getProjectStatus(
                        project,
                        progress
                    );

                    return (

                        <article
                            className="pl-project-card"
                            key={project.id}
                        >

                            <div className="pl-card-top">

                                <div className="pl-small-icon">

                                    <Code2 size={23} />

                                </div>

                                <span className={
                                    `pl-level ${project.level.toLowerCase()}`
                                }>

                                    {project.level}

                                </span>

                            </div>

                            <span className="pl-subject">

                                {subjects[project.subjectId]}

                            </span>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <div className="pl-skills">

                                {project.skills.map(skill => (

                                    <span key={skill}>

                                        {skill}

                                    </span>

                                ))}

                            </div>

                            <ProgressBar
                                status={status}
                                title={project.title}
                            />

                            <div className="pl-card-footer">

                                <small>

                                    {project.tasks.length} tasks

                                </small>

                                <button
                                    className="pl-primary-button"
                                    onClick={() =>
                                        setSelectedProject(project)
                                    }
                                >

                                    {status.status === "Completed"
                                        ? "View Project"
                                        : status.started
                                            ? "Continue Project"
                                            : "Open Project"}

                                    <ArrowRight size={16} />

                                </button>

                            </div>

                        </article>

                    );

                })}

            </div>

            {/* Empty results */}

            {projects.length === 0 && (

                <div className="pl-empty">

                    <Search size={38} />

                    <h2>No projects found</h2>

                    <p>
                        Try changing your search or filters.
                    </p>

                    <button
                        className="pl-primary-button"
                        onClick={resetFilters}
                    >

                        Reset Filters

                    </button>

                </div>

            )}

        </div>

    );
}
