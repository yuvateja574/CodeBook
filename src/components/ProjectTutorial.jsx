import { useEffect, useState } from "react";

import {
    Code2,
    BookOpen,
    Terminal,
    Copy,
    Check,
    Lightbulb,
    Download
} from "lucide-react";

import "../styles/project-tutorial.css";

const tutorialModules = import.meta.glob(
    "../data/projects/tutorials/*.js"
);

// Validate project file paths

function validateFilePath(name) {

    const parts = name.split("/");

    const valid = parts.every(part =>

        /^[a-zA-Z0-9._-]+$/.test(part) &&
        part !== "." &&
        part !== ".."

    );

    if (!valid) {
        throw new Error("Invalid project file path.");
    }

    return parts.join("/");
}

// Browser download utility

function downloadBlob(blob, filename) {

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = filename;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 30000);
}

export default function ProjectTutorial({
    projectId,
    subjectId
}) {

    const [tutorial, setTutorial] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [copied, setCopied] =
        useState("");

    const [downloaded, setDownloaded] =
        useState("");

    const [downloading, setDownloading] =
        useState(false);

    // Load tutorial dynamically

    useEffect(() => {

        let active = true;

        setLoading(true);
        setTutorial(null);
        setError("");
        setCopied("");
        setDownloaded("");

        const loader = tutorialModules[
            `../data/projects/tutorials/${subjectId}.js`
        ];

        async function loadTutorial() {

            try {

                if (!loader) return;

                const module = await loader();

                if (active) {

                    setTutorial(
                        module.default[projectId] || null
                    );

                }

            } catch {

                if (active) {
                    setError("Unable to load tutorial.");
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        }

        loadTutorial();

        return () => {

            active = false;

        };

    }, [projectId, subjectId]);

    // Copy source code

    async function copyCode(file) {

        try {

            await navigator.clipboard.writeText(
                file.code
            );

            setCopied(file.name);

            setError("");

        } catch {

            setError(
                "Unable to copy automatically. Select and copy the code manually."
            );

        }
    }

    // Download individual source file

    function downloadFile(file) {

        try {

            const safePath = validateFilePath(
                file.name
            );

            const filename = safePath
                .split("/")
                .pop();

            const blob = new Blob(
                [file.code],
                {
                    type: "application/octet-stream"
                }
            );

            downloadBlob(blob, filename);

            setDownloaded(file.name);

            setError("");

        } catch (err) {

            setError(
                err.message ||
                "Unable to download file."
            );

        }
    }

    // Download entire project

    async function downloadProject() {

        if (!tutorial || downloading) return;

        setDownloading(true);

        setError("");

        try {

            // Load JSZip only when required

            const { default: JSZip } =
                await import("jszip");

            const zip = new JSZip();

            for (const file of tutorial.files) {

                const safePath =
                    validateFilePath(file.name);

                zip.file(
                    safePath,
                    file.code
                );
            }

            const readme = [
                "CODEBOOK PROJECT LAB",
                "====================",
                "",
                tutorial.introduction,
                "",
                "REQUIREMENTS",
                ...tutorial.requirements.map(
                    item => "- " + item
                ),
                "",
                "IMPLEMENTATION STEPS",
                ...tutorial.explanation.map(
                    (item, index) =>
                        `${index + 1}. ${item}`
                ),
                "",
                "HOW TO RUN",
                ...tutorial.commands,
                "",
                "EXPECTED OUTPUT",
                tutorial.output,
                "",
                "ADDITIONAL CHALLENGES",
                ...tutorial.challenges.map(
                    item => "- " + item
                )
            ].join("\n");

            zip.file(
                "README-CodeBook.txt",
                readme
            );

            const blob = await zip.generateAsync({

                type: "blob",

                compression: "DEFLATE"

            });

            const safeId = projectId.replace(
                /[^a-zA-Z0-9-]/g,
                "-"
            );

            downloadBlob(
                blob,
                `CodeBook-${safeId}.zip`
            );

            setDownloaded("project-zip");

        } catch (err) {

            setError(
                err.message ||
                "Unable to create project ZIP."
            );

        } finally {

            setDownloading(false);

        }
    }

    // Loading state

    if (loading) {

        return (

            <section className="pt-panel">

                Loading project tutorial...

            </section>

        );
    }

    // Tutorial unavailable

    if (!tutorial) {

        return (

            <section className="pt-panel">

                <h2>

                    <Code2 size={21} />

                    Project Tutorial

                </h2>

                <p>

                    {error ||
                        "The detailed tutorial for this project is coming soon."}

                </p>

            </section>

        );
    }

    return (

        <div className="pt-container">

            {/* Project Tutorial */}

            <section className="pt-panel">

                <h2>

                    <BookOpen size={21} />

                    Project Tutorial

                </h2>

                <p>{tutorial.introduction}</p>

                <h3>Requirements</h3>

                <ul>

                    {tutorial.requirements.map(item => (

                        <li key={item}>
                            {item}
                        </li>

                    ))}

                </ul>

                <h3>Step-by-step explanation</h3>

                <ol>

                    {tutorial.explanation.map(item => (

                        <li key={item}>
                            {item}
                        </li>

                    ))}

                </ol>

            </section>

            {/* Source Code */}

            <section className="pt-panel">

                <div className="pt-source-heading">

                    <div>

                        <h2>

                            <Code2 size={21} />

                            Complete Source Code

                        </h2>

                        <p>

                            {tutorial.files.length} project files

                        </p>

                    </div>

                    <button
                        type="button"
                        className="pt-download-project"
                        disabled={downloading}
                        onClick={downloadProject}
                    >

                        {downloaded === "project-zip"
                            ? <Check size={18} />
                            : <Download size={18} />}

                        {downloading
                            ? "Creating ZIP..."
                            : "Download Project ZIP"}

                    </button>

                </div>

                {error && (

                    <p
                        className="pt-error"
                        role="alert"
                    >

                        {error}

                    </p>

                )}

                {downloaded === "project-zip" && (

                    <p
                        className="pt-success"
                        role="status"
                    >

                        Project ZIP download requested.

                    </p>

                )}

                {tutorial.files.map(file => (

                    <div
                        className="pt-code-container"
                        key={file.name}
                    >

                        <div className="pt-code-header">

                            <span className="pt-filename">

                                {file.name}

                            </span>

                            <div className="pt-code-actions">

                                <button
                                    type="button"
                                    className="pt-copy"
                                    onClick={() =>
                                        copyCode(file)
                                    }
                                >

                                    {copied === file.name
                                        ? <Check size={16} />
                                        : <Copy size={16} />}

                                    {copied === file.name
                                        ? "Copied"
                                        : "Copy Code"}

                                </button>

                                <button
                                    type="button"
                                    className="pt-download-file"
                                    onClick={() =>
                                        downloadFile(file)
                                    }
                                >

                                    {downloaded === file.name
                                        ? <Check size={16} />
                                        : <Download size={16} />}

                                    Download

                                </button>

                            </div>

                        </div>

                        <pre>

                            <code>{file.code}</code>

                        </pre>

                    </div>

                ))}

            </section>

            {/* Execution Instructions */}

            <section className="pt-panel">

                <h2>

                    <Terminal size={21} />

                    How to Run

                </h2>

                <p>

                    Download and extract the project ZIP,

                    then follow these instructions in

                    the extracted project folder.

                </p>

                {tutorial.commands.map(command => (

                    <pre
                        className="pt-terminal"
                        key={command}
                    >

                        <code>{command}</code>

                    </pre>

                ))}

                <h3>Sample Output</h3>

                <pre className="pt-terminal">

                    <code>{tutorial.output}</code>

                </pre>

            </section>

            {/* Practice Challenges */}

            <section className="pt-panel">

                <h2>

                    <Lightbulb size={21} />

                    Additional Challenges

                </h2>

                <ul>

                    {tutorial.challenges.map(item => (

                        <li key={item}>

                            {item}

                        </li>

                    ))}

                </ul>

            </section>

        </div>

    );
}