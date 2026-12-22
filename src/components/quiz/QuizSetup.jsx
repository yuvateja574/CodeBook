import { useState } from "react";

import {
    GraduationCap,
    Play,
    BookOpen,
    Clock
} from "lucide-react";

import { subjects } from "../../data/subjects";

import {
    getQuestionsByDifficulty
} from "../../data/quizzes";

export default function QuizSetup({ onStart }) {

    const [subjectId, setSubjectId] =
        useState("python");

    const [difficulty, setDifficulty] =
        useState("all");

    const [count, setCount] =
        useState(10);

    const [timed, setTimed] =
        useState(true);

    const available = getQuestionsByDifficulty(
        subjectId,
        difficulty
    ).length;

    const questionCount = Math.min(count, available);

    function handleStart() {

        onStart({
            subjectId,

            subjectName:
                subjectId === "all"
                    ? "All Subjects"
                    : subjects.find(
                        s => s.id === subjectId
                    )?.name || subjectId,

            difficulty,
            count: questionCount,
            timed,
            duration: questionCount * 60
        });
    }

    return (
        <div className="quiz-panel">

            <div className="quiz-section-heading">
                <GraduationCap size={28} />
                <h2>Configure Your Quiz</h2>
            </div>

            <div className="quiz-form-grid">

                <label>
                    Programming Subject

                    <select
                        value={subjectId}
                        onChange={e =>
                            setSubjectId(e.target.value)
                        }
                    >
                        <option value="all">
                            All Subjects
                        </option>

                        {subjects.map(subject => (
                            <option
                                key={subject.id}
                                value={subject.id}
                            >
                                {subject.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Difficulty Level

                    <select
                        value={difficulty}
                        onChange={e =>
                            setDifficulty(e.target.value)
                        }
                    >
                        <option value="all">
                            All Levels
                        </option>

                        <option value="beginner">
                            Beginner
                        </option>

                        <option value="intermediate">
                            Intermediate
                        </option>

                        <option value="advanced">
                            Advanced
                        </option>
                    </select>
                </label>

                <label>
                    Number of Questions

                    <select
                        value={count}
                        onChange={e =>
                            setCount(Number(e.target.value))
                        }
                    >
                        {[5, 10, 15, 20, 25, 50].map(n => (
                            <option key={n} value={n}>
                                {n} Questions
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Quiz Mode

                    <select
                        value={String(timed)}
                        onChange={e =>
                            setTimed(e.target.value === "true")
                        }
                    >
                        <option value="true">
                            Timed Quiz
                        </option>

                        <option value="false">
                            Practice Mode
                        </option>
                    </select>
                </label>

            </div>

            <div className="quiz-info">

                <span>
                    <BookOpen size={18} />
                    {available} questions available
                </span>

                <span>
                    <Clock size={18} />
                    {timed
                        ? `${questionCount} minutes`
                        : "No time limit"}
                </span>

            </div>

            {count > available && (
                <p className="quiz-muted">
                    This quiz will contain {questionCount}
                    {" "}available questions.
                </p>
            )}

            <button
                className="quiz-primary"
                disabled={questionCount === 0}
                onClick={handleStart}
            >
                <Play size={18} />
                Start Quiz
            </button>

        </div>
    );
}