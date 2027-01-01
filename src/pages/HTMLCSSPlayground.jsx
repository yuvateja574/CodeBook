import { useState } from "react";

import {
    Terminal,
    Play,
    RotateCcw,
    Code2,
    Monitor,
    Smartphone,
    Tablet,
    Copy,
    Check
} from "lucide-react";

import "../styles/code-playground.css";

const examples = {

    welcome: {

        title: "Hello CodeBook",

        html: `<main>
    <h1>Hello, CodeBook!</h1>
    <p>Welcome to my first webpage.</p>
    <button>Learn Programming</button>
</main>`,

        css: `body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    text-align: center;
    padding: 40px;
}

h1 {
    color: #7048c8;
}

button {
    background: #7048c8;
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
}`
    },

    profile: {

        title: "Profile Card",

        html: `<article class="card">
    <div class="avatar">A</div>
    <h2>Alex</h2>
    <p>Student Developer</p>
    <p>Python | HTML | CSS</p>
</article>`,

        css: `body {
    font-family: Arial, sans-serif;
    background: #e2e8f0;
    padding: 30px;
}

.card {
    background: white;
    max-width: 300px;
    margin: auto;
    padding: 24px;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 8px 25px #0002;
}

.avatar {
    width: 75px;
    height: 75px;
    margin: auto;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #7048c8;
    color: white;
    font-size: 32px;
}`
    },

    grid: {

        title: "Responsive CSS Grid",

        html: `<h1>Programming Subjects</h1>

<section class="grid">
    <article>Python</article>
    <article>Java</article>
    <article>JavaScript</article>
    <article>React</article>
    <article>SQL</article>
    <article>DSA</article>
</section>`,

        css: `body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background: #f8fafc;
}

.grid {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(120px, 1fr));
    gap: 16px;
}

article {
    padding: 25px;
    background: #7048c8;
    color: white;
    border-radius: 12px;
    text-align: center;
}`
    },

    table: {

        title: "HTML Table",

        html: `<h1>Student Results</h1>

<table>
    <thead>
        <tr>
            <th>Subject</th>
            <th>Marks</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Python</td>
            <td>95</td>
        </tr>
        <tr>
            <td>Java</td>
            <td>85</td>
        </tr>
        <tr>
            <td>SQL</td>
            <td>90</td>
        </tr>
    </tbody>
</table>`,

        css: `body {
    font-family: Arial, sans-serif;
    padding: 25px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th, td {
    border: 1px solid #cbd5e1;
    padding: 14px;
    text-align: left;
}

th {
    background: #7048c8;
    color: white;
}

tr:nth-child(even) {
    background: #f1f5f9;
}`
    }
};

// Restrict preview to supported HTML elements

const allowedTags = new Set([

    "MAIN", "HEADER", "FOOTER", "NAV",
    "SECTION", "ARTICLE", "ASIDE",
    "DIV", "SPAN", "P",
    "H1", "H2", "H3", "H4", "H5", "H6",
    "UL", "OL", "LI",
    "TABLE", "THEAD", "TBODY", "TFOOT",
    "TR", "TH", "TD", "CAPTION",
    "BUTTON", "LABEL", "INPUT",
    "SELECT", "OPTION", "TEXTAREA",
    "STRONG", "B", "EM", "I",
    "PRE", "CODE", "BLOCKQUOTE",
    "BR", "HR", "A", "IMG",
    "FIGURE", "FIGCAPTION"

]);

const allowedAttributes = new Set([

    "id", "class", "title", "style",
    "alt", "width", "height",
    "type", "placeholder", "value",
    "checked", "disabled", "selected",
    "for", "colspan", "rowspan", "scope",
    "role", "lang", "dir"

]);

function prepareHTML(html) {

    const template = document.createElement("template");

    template.innerHTML = html;

    const elements = [
        ...template.content.querySelectorAll("*")
    ];

    for (const element of elements) {

        if (!allowedTags.has(element.tagName)) {

            element.remove();

            continue;
        }

        for (const attribute of [
            ...element.attributes
        ]) {

            const name = attribute.name.toLowerCase();

            const allowed =
                allowedAttributes.has(name) ||
                name.startsWith("aria-") ||
                (
                    name === "href" &&
                    attribute.value.startsWith("#")
                ) ||
                (
                    element.tagName === "IMG" &&
                    name === "src" &&
                    /^data:image\/(png|jpeg|gif|webp);base64,/i
                        .test(attribute.value)
                );

            if (!allowed) {

                element.removeAttribute(
                    attribute.name
                );

            }
        }
    }

    return template.innerHTML;
}

// Build an isolated, script-free preview

function createPreview(html, css) {

    if (
        html.length > 50000 ||
        css.length > 50000
    ) {

        throw new Error(
            "HTML and CSS must be under 50,000 characters each."
        );
    }

    const safeHTML = prepareHTML(html);

    const safeCSS = css.replace(
        /</g,
        "\\3C "
    );

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
    >

    <meta
        http-equiv="Content-Security-Policy"
        content="default-src 'none';
            script-src 'none';
            style-src 'unsafe-inline';
            img-src data:;
            form-action 'none';
            base-uri 'none';
            object-src 'none';"
    >

    <style>${safeCSS}</style>

</head>

<body>

    ${safeHTML}

</body>

</html>`;
}

export default function CodePlayground() {

    const [example, setExample] =
        useState("welcome");

    const [html, setHTML] =
        useState(examples.welcome.html);

    const [css, setCSS] =
        useState(examples.welcome.css);

    const [preview, setPreview] =
        useState(() =>
            createPreview(
                examples.welcome.html,
                examples.welcome.css
            )
        );

    const [device, setDevice] =
        useState("desktop");

    const [copied, setCopied] =
        useState("");

    const [error, setError] =
        useState("");

    const [status, setStatus] =
        useState("Preview ready");

    const [renderId, setRenderId] =
        useState(0);

    function runCode() {

        try {

            const result = createPreview(
                html,
                css
            );

            setPreview(result);

            setRenderId(id => id + 1);

            setError("");

            setStatus("Preview updated");

        } catch (err) {

            setError(
                err.message ||
                "Unable to create preview."
            );

        }
    }

    function loadExample(id) {

        const current = examples[example];

        const changed =
            html !== current.html ||
            css !== current.css;

        if (
            changed &&
            !window.confirm(
                "Replace your current playground code?"
            )
        ) {
            return;
        }

        const selected = examples[id];

        setExample(id);

        setHTML(selected.html);

        setCSS(selected.css);

        setPreview(
            createPreview(
                selected.html,
                selected.css
            )
        );

        setRenderId(value => value + 1);

        setError("");

        setStatus("Example loaded");
    }

    function resetCode() {

        loadExample(example);
    }

    async function copyCode(language) {

        try {

            await navigator.clipboard.writeText(
                language === "HTML"
                    ? html
                    : css
            );

            setCopied(language);

            setError("");

        } catch {

            setError(
                "Unable to copy code automatically."
            );

        }
    }

    return (

        <div className="cp-page">

            <header className="cp-header">

                <div className="cp-header-icon">

                    <Terminal size={32} />

                </div>

                <div>

                    <h1>Code Playground</h1>

                    <p>
                        Write, edit and preview your
                        programming examples.
                    </p>

                </div>

            </header>

            {/* Toolbar */}

            <section className="cp-toolbar">

                <select
                    aria-label="Starter example"
                    value={example}
                    onChange={event =>
                        loadExample(event.target.value)
                    }
                >

                    {Object.entries(examples).map(
                        ([id, item]) => (

                            <option key={id} value={id}>

                                {item.title}

                            </option>

                        )
                    )}

                </select>

                <div className="cp-actions">

                    <button
                        className="cp-button"
                        onClick={resetCode}
                    >

                        <RotateCcw size={17} />

                        Reset

                    </button>

                    <button
                        className="cp-button cp-run"
                        onClick={runCode}
                    >

                        <Play size={18} />

                        Run Code

                    </button>

                </div>

            </section>

            {error && (

                <p className="cp-error" role="alert">

                    {error}

                </p>

            )}

            <div className="cp-workspace">

                {/* Editors */}

                <div className="cp-editors">

                    <section className="cp-panel">

                        <div className="cp-editor-header">

                            <div className="cp-editor-title">

                                <Code2 size={19} />

                                <strong>HTML</strong>

                            </div>

                            <button
                                className="cp-button"
                                onClick={() =>
                                    copyCode("HTML")
                                }
                            >

                                {copied === "HTML"
                                    ? <Check size={15} />
                                    : <Copy size={15} />}

                                {copied === "HTML"
                                    ? "Copied"
                                    : "Copy"}

                            </button>

                        </div>

                        <textarea
                            className="cp-editor"
                            aria-label="HTML source code"
                            value={html}
                            spellCheck={false}
                            maxLength={50000}
                            onChange={event => {

                                setHTML(event.target.value);

                                setStatus("Unsaved preview changes");

                            }}
                        />

                    </section>

                    <section className="cp-panel">

                        <div className="cp-editor-header">

                            <div className="cp-editor-title">

                                <Code2 size={19} />

                                <strong>CSS</strong>

                            </div>

                            <button
                                className="cp-button"
                                onClick={() =>
                                    copyCode("CSS")
                                }
                            >

                                {copied === "CSS"
                                    ? <Check size={15} />
                                    : <Copy size={15} />}

                                {copied === "CSS"
                                    ? "Copied"
                                    : "Copy"}

                            </button>

                        </div>

                        <textarea
                            className="cp-editor"
                            aria-label="CSS source code"
                            value={css}
                            spellCheck={false}
                            maxLength={50000}
                            onChange={event => {

                                setCSS(event.target.value);

                                setStatus("Unsaved preview changes");

                            }}
                        />

                    </section>

                </div>

                {/* Preview */}

                <section className="cp-panel cp-result">

                    <div className="cp-editor-header">

                        <strong>

                            Live Preview

                        </strong>

                        <div className="cp-device-buttons">

                            <button
                                title="Desktop preview"
                                aria-label="Desktop preview"
                                aria-pressed={device === "desktop"}
                                className={
                                    device === "desktop"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setDevice("desktop")
                                }
                            >

                                <Monitor size={19} />

                            </button>

                            <button
                                title="Tablet preview"
                                aria-label="Tablet preview"
                                aria-pressed={device === "tablet"}
                                className={
                                    device === "tablet"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setDevice("tablet")
                                }
                            >

                                <Tablet size={19} />

                            </button>

                            <button
                                title="Mobile preview"
                                aria-label="Mobile preview"
                                aria-pressed={device === "mobile"}
                                className={
                                    device === "mobile"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setDevice("mobile")
                                }
                            >

                                <Smartphone size={19} />

                            </button>

                        </div>

                    </div>

                    <div className="cp-preview-wrapper">

                        <iframe
                            key={renderId}
                            title="HTML and CSS playground preview"
                            className={`cp-preview ${device}`}
                            srcDoc={preview}
                            sandbox=""
                            referrerPolicy="no-referrer"
                        />

                    </div>

                    <footer
                        className="cp-status"
                        role="status"
                    >

                        {status}

                    </footer>

                </section>

            </div>

            <p className="cp-information">

                HTML and CSS preview supports basic local web
                layouts. Scripts, external websites and network
                resources are disabled. Editor changes are not
                saved permanently yet.

            </p>

        </div>

    );
}