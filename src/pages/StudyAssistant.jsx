import { useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { searchStudyLibrary } from "../services/studyService";

import "./StudyAssistant.css";

const subjects = [
    ["", "All Subjects"],
    ["python", "Python"],
    ["c", "C Programming"],
    ["cpp", "C++"],
    ["java", "Java"],
    ["html", "HTML"],
    ["css", "CSS"],
    ["javascript", "JavaScript"],
    ["react", "React"],
    ["sql", "SQL"],
    ["dsa", "Data Structures"],
    ["aiml", "AI & ML"],
    ["git", "Git & GitHub"]
];

export default function StudyAssistant() {

    const [question, setQuestion] = useState("");
    const [subject, setSubject] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");

    async function handleSearch(event) {

        event.preventDefault();

        if (!question.trim() || loading) {
            return;
        }

        setLoading(true);
        setSearched(false);
        setResults([]);
        setError("");

        try {

            const matches = await searchStudyLibrary(
                question,
                {
                    subjectId: subject || null,
                    limit: 5
                }
            );

            setResults(matches);
            setSearched(true);

        } catch {

            setError(
                "Unable to search the lesson library."
            );

        } finally {

            setLoading(false);
        }
    }

    return (
        <section className="study-assistant">

            <header className="study-header">

                <BookOpen size={32} />

                <div>
                    <h1>CodeBook Study Assistant</h1>
                    <p>Find answers in your programming library.</p>
                </div>

            </header>

            <form
                className="study-search"
                onSubmit={handleSearch}
            >

                <label htmlFor="study-subject">
                    Programming Subject
                </label>

                <select
                    id="study-subject"
                    value={subject}
                    onChange={event =>
                        setSubject(event.target.value)
                    }
                >
                    {subjects.map(([id, name]) => (
                        <option key={id} value={id}>
                            {name}
                        </option>
                    ))}
                </select>

                <label htmlFor="study-question">
                    Your Question
                </label>

                <textarea
                    id="study-question"
                    value={question}
                    onChange={event =>
                        setQuestion(event.target.value)
                    }
                    placeholder="Example: Explain Python lists"
                    rows={4}
                />

                <button
                    type="submit"
                    disabled={loading || !question.trim()}
                >
                    <Search size={18} />

                    {loading
                        ? "Searching lessons..."
                        : "Find Answer"
                    }
                </button>

            </form>

            <div aria-live="polite">

                {error && (
                    <p className="study-error">
                        {error}
                    </p>
                )}

                {searched && results.length === 0 && (
                    <p>No matching lessons found.</p>
                )}

                {results.map((result, index) => {

                    const lesson = result.lesson;

                    const explanation = [
                        lesson.explanation,
                        lesson.description,
                        lesson.definition,
                        lesson.content
                    ].find(value =>
                        typeof value === "string" &&
                        value.trim()
                    );

                    return (
                        <article
                            className="study-result"
                            key={`${result.subjectId}-${lesson.id || index}-${index}`}
                        >

                            <span className="study-subject">
                                {result.subject}
                            </span>

                            <h2>{result.title}</h2>

                            {explanation && (
                                <p>{explanation}</p>
                            )}

                            {Array.isArray(lesson.examples) &&
                                lesson.examples
                                    .slice(0, 3)
                                    .map((example, i) => (

                                        <div key={i}>

                                            <h3>
                                                {example.title ||
                                                    `Example ${i + 1}`}
                                            </h3>

                                            {example.code && (
                                                <pre>
                                                    <code>
                                                        {example.code}
                                                    </code>
                                                </pre>
                                            )}

                                        </div>
                                    ))
                            }

                            <small>
                                Source: CodeBook lesson library
                            </small>

                        </article>
                    );
                })}

            </div>

        </section>
    );
}