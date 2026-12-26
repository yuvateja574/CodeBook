import { useEditorPreferences } from "../hooks/useEditorPreferences.js";
import { useState } from "react";

import {
    ArrowLeft,
    ArrowRight,
    Copy,
    Check,
    Code2,
    Terminal,
    Lightbulb,
    AlertCircle,
    BookOpen
} from "lucide-react";

import "../styles/examples.css";

export function CodeBlock({ code, label }) {
    const { editorStyle } = useEditorPreferences();

    const [copied, setCopied] = useState(false);

    async function copyCode() {

        try {

            await navigator.clipboard.writeText(code);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch {

            alert(
                "Copy failed. Please select and copy manually."
            );

        }

    }

    return (

        <div className="code-container">

            <div className="code-header">

                <span>{label}</span>

                <button onClick={copyCode}>

                    {copied
                        ? <Check size={16} />
                        : <Copy size={16} />
                    }

                    {copied ? "Copied" : "Copy"}

                </button>

            </div>

            <pre style={editorStyle}>
                <code style={{ color: "inherit", fontSize: "inherit", fontFamily: "inherit", whiteSpace: "inherit" }}>{code}</code>
            </pre>

        </div>

    );

}

export default function ExampleViewer({
    examples,
    language
}) {

    const [activeExample, setActiveExample] =
        useState(0);

    if (!examples || examples.length === 0) {

        return null;

    }

    const current = examples[activeExample];

    return (

        <section className="example-viewer">

            <div className="example-heading">

                <h2>
                    <Code2 size={23} />
                    Individual Examples
                </h2>

                <span>
                    {examples.length} examples
                </span>

            </div>

            <p className="example-description">

                Select an operator or concept to explore
                its individual explanation and program.

            </p>

            <div className="operator-buttons">

                {examples.map((item, index) => (

                    <button
                        key={index}
                        title={item.title}
                        aria-label={item.title}
                        aria-pressed={
                            activeExample === index
                        }
                        className={`operator-btn ${
                            activeExample === index
                                ? "active"
                                : ""
                        }`}
                        onClick={() =>
                            setActiveExample(index)
                        }
                    >

                        {item.operator || index + 1}

                    </button>

                ))}

            </div>

            <div className="individual-example">

                <div className="example-number">

                    EXAMPLE {activeExample + 1}
                    {" "}OF {examples.length}

                </div>

                <h2 className="individual-title">

                    {current.title}

                    {current.operator && (

                        <span className="operator-symbol">
                            {current.operator}
                        </span>

                    )}

                </h2>

                <div className="example-section">

                    <h3>Explanation</h3>

                    <p>{current.explanation}</p>

                </div>

                <div className="example-section">

                    <h3>
                        <Code2 size={19} />
                        Syntax
                    </h3>

                    <CodeBlock
                        key={`syntax-${activeExample}`}
                        code={current.syntax}
                        label={language}
                    />

                </div>

                <div className="example-section">

                    <h3>
                        <Code2 size={19} />
                        Example Program
                    </h3>

                    <CodeBlock
                        key={`code-${activeExample}`}
                        code={current.code}
                        label={language}
                    />

                </div>

                <div className="example-section">

                    <h3>
                        <Terminal size={19} />
                        Expected Output
                    </h3>

                    <div className="output-container">

                        <pre>{current.output}</pre>

                    </div>

                </div>

                {current.working && (

                    <div className="working-box">

                        <h3>
                            <BookOpen size={19} />
                            How It Works
                        </h3>

                        <p>{current.working}</p>

                    </div>

                )}

                {current.mistake && (

                    <div className="mistake-box">

                        <h3>
                            <AlertCircle size={19} />
                            Common Mistake
                        </h3>

                        <p>{current.mistake}</p>

                    </div>

                )}

                {current.practice && (

                    <div className="practice-box">

                        <h2>
                            <Lightbulb size={20} />
                            Practice Yourself
                        </h2>

                        <p>{current.practice}</p>

                    </div>

                )}

                <div className="example-navigation">

                    <button
                        disabled={activeExample === 0}
                        onClick={() =>
                            setActiveExample(
                                activeExample - 1
                            )
                        }
                    >

                        <ArrowLeft size={17} />
                        Previous Example

                    </button>

                    <span>
                        {activeExample + 1}
                        {" / "}
                        {examples.length}
                    </span>

                    <button
                        disabled={
                            activeExample ===
                            examples.length - 1
                        }
                        onClick={() =>
                            setActiveExample(
                                activeExample + 1
                            )
                        }
                    >

                        Next Example
                        <ArrowRight size={17} />

                    </button>

                </div>

            </div>

        </section>

    );

}
