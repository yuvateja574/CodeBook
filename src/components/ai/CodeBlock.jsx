
import { useState, useMemo } from "react";

import {
    Copy,
    Check,
    Download,
    ChevronDown,
    ChevronUp,
    Code2
} from "lucide-react";

import hljs from "highlight.js/lib/core";

// Import only required programming languages
import python from "highlight.js/lib/languages/python";
import c from "highlight.js/lib/languages/c";
import cpp from "highlight.js/lib/languages/cpp";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";
import sql from "highlight.js/lib/languages/sql";
import bash from "highlight.js/lib/languages/bash";
import powershell from "highlight.js/lib/languages/powershell";
import json from "highlight.js/lib/languages/json";
import plaintext from "highlight.js/lib/languages/plaintext";

import "highlight.js/styles/github-dark.css";
import "../../styles/ai-code.css";

// Register supported languages
hljs.registerLanguage("python", python);
hljs.registerLanguage("c", c);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("java", java);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("css", css);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("powershell", powershell);
hljs.registerLanguage("json", json);
hljs.registerLanguage("plaintext", plaintext);

const languages = {
    python: {
        name: "Python",
        extension: "py",
        syntax: "python"
    },

    c: {
        name: "C",
        extension: "c",
        syntax: "c"
    },

    cpp: {
        name: "C++",
        extension: "cpp",
        syntax: "cpp"
    },

    java: {
        name: "Java",
        extension: "java",
        syntax: "java"
    },

    javascript: {
        name: "JavaScript",
        extension: "js",
        syntax: "javascript"
    },

    typescript: {
        name: "TypeScript",
        extension: "ts",
        syntax: "typescript"
    },

    jsx: {
        name: "React JSX",
        extension: "jsx",
        syntax: "javascript"
    },

    tsx: {
        name: "React TSX",
        extension: "tsx",
        syntax: "typescript"
    },

    html: {
        name: "HTML",
        extension: "html",
        syntax: "xml"
    },

    xml: {
        name: "XML",
        extension: "xml",
        syntax: "xml"
    },

    css: {
        name: "CSS",
        extension: "css",
        syntax: "css"
    },

    sql: {
        name: "SQL",
        extension: "sql",
        syntax: "sql"
    },

    bash: {
        name: "Shell",
        extension: "sh",
        syntax: "bash"
    },

    powershell: {
        name: "PowerShell",
        extension: "ps1",
        syntax: "powershell"
    },

    json: {
        name: "JSON",
        extension: "json",
        syntax: "json"
    },

    git: {
        name: "Git",
        extension: "txt",
        syntax: "bash"
    },

    plaintext: {
        name: "Plain Text",
        extension: "txt",
        syntax: "plaintext"
    }
};

const aliases = {
    py: "python",
    "c++": "cpp",
    cc: "cpp",
    cxx: "cpp",
    js: "javascript",
    ts: "typescript",
    react: "jsx",
    sh: "bash",
    shell: "bash",
    zsh: "bash",
    ps1: "powershell",
    ps: "powershell",
    text: "plaintext",
    txt: "plaintext",
    plain: "plaintext"
};

function getLanguage(language) {

    const key = String(language || "plaintext")
        .toLowerCase()
        .trim();

    const normalized = aliases[key] || key;

    return Object.hasOwn(languages, normalized)
        ? languages[normalized]
        : languages.plaintext;
}

export default function CodeBlock({ children }) {

    const [copied, setCopied] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [notice, setNotice] = useState("");

    const code = String(
        children?.props?.children ?? ""
    ).replace(/\n$/, "");

    const className =
        children?.props?.className || "";

    const language =
        className.match(/language-([^\s]+)/)?.[1]
        || "plaintext";

    const info = getLanguage(language);

    const lineCount = code.split("\n").length;

    const filename = `codebook-example.${info.extension}`;

    // Highlight only when code or language changes
    const highlighted = useMemo(() => {

        // Avoid expensive highlighting for very large blocks
        if (code.length > 30000) {
            return null;
        }

        try {

            return hljs.highlight(code, {
                language: info.syntax,
                ignoreIllegals: true
            }).value;

        } catch {
            return null;
        }

    }, [code, info.syntax]);

    async function copyCode() {

        try {

            await navigator.clipboard.writeText(code);

            setCopied(true);
            setNotice("");

        } catch {

            setCopied(false);
            setNotice("Unable to copy code.");
        }
    }

    function downloadCode() {

        try {

            const blob = new Blob(
                [code],
                {
                    type: "text/plain;charset=utf-8"
                }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = filename;

            document.body.appendChild(link);

            link.click();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

            setNotice("");

        } catch {
            setNotice("Unable to download code.");
        }
    }

    return (

        <div className="cb-code-block">

            <div className="cb-code-header">

                <div className="cb-code-language">

                    <Code2 size={17} />

                    <span>{info.name}</span>

                </div>

                <div className="cb-code-actions">

                    <button
                        type="button"
                        title="Copy code"
                        onClick={copyCode}
                    >

                        {copied
                            ? <Check size={15} />
                            : <Copy size={15} />}

                        {copied ? "Copied" : "Copy"}

                    </button>

                    <button
                        type="button"
                        title="Download source file"
                        onClick={downloadCode}
                    >

                        <Download size={15} />

                        Download

                    </button>

                    <button
                        type="button"
                        aria-expanded={!collapsed}
                        title={
                            collapsed
                                ? "Expand code"
                                : "Collapse code"
                        }
                        onClick={() =>
                            setCollapsed(value => !value)
                        }
                    >

                        {collapsed
                            ? <ChevronDown size={16} />
                            : <ChevronUp size={16} />}

                        {collapsed ? "Expand" : "Collapse"}

                    </button>

                </div>

            </div>

            {!collapsed && (

                <div className="cb-code-scroll">

                    <div
                        className="cb-line-numbers"
                        aria-hidden="true"
                    >

                        {Array.from(
                            { length: lineCount },
                            (_, index) => (

                                <span key={index}>
                                    {index + 1}
                                </span>
                            )
                        )}

                    </div>

                    <pre className="cb-code-content">

                        {highlighted !== null ? (

                            <code
                                className="hljs"
                                dangerouslySetInnerHTML={{
                                    __html: highlighted
                                }}
                            />

                        ) : (

                            <code className="hljs">
                                {code}
                            </code>
                        )}

                    </pre>

                </div>
            )}

            {collapsed && (

                <div className="cb-code-collapsed">

                    {lineCount} lines of {info.name} code

                </div>
            )}

            <div className="cb-code-footer">

                <span>{filename}</span>

                <span>
                    {lineCount} {lineCount === 1 ? "line" : "lines"}
                </span>

            </div>

            {notice && (
                <div className="cb-code-notice" role="alert">
                    {notice}
                </div>
            )}

        </div>
    );
}
