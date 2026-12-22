import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    Circle,
    Clock,
    Flag
} from "lucide-react";

import {
    formatTime
} from "../../services/quizEngine";

export default function QuizQuestion({
    questions,
    currentIndex,
    answers,
    remaining,
    settings,
    onAnswer,
    onNavigate,
    onSubmit,
    onExit
}) {

    const question = questions[currentIndex];

    const answered = questions.filter(
        q => answers[q.id] !== undefined
    ).length;

    return (
        <div className="quiz-panel">

            <div className="quiz-question-header">

                <div>
                    <h2>{settings.subjectName}</h2>

                    <p className="quiz-muted">
                        Question {currentIndex + 1}
                        {" "}of {questions.length}
                    </p>
                </div>

                <div className={
                    "quiz-timer " +
                    (remaining <= 60 && settings.timed
                        ? "danger"
                        : "")
                }>
                    <Clock size={20} />

                    {settings.timed
                        ? formatTime(remaining)
                        : "Practice"}
                </div>

            </div>

            <div className="quiz-progress">

                <div style={{
                    width:
                        `${answered / questions.length * 100}%`
                }} />

            </div>

            <p className="quiz-muted">
                {answered} of {questions.length} answered
            </p>

            <div className="quiz-question-meta">

                <span>{question.category}</span>

                <span className={
                    `quiz-level ${question.difficulty}`
                }>
                    {question.difficulty}
                </span>

            </div>

            <h2 className="quiz-question-title">
                {question.question}
            </h2>

            <div className="quiz-options">

                {question.options.map((option, index) => {

                    const selected =
                        answers[question.id] === index;

                    return (
                        <button
                            key={index}
                            className={
                                `quiz-option ${selected
                                    ? "selected"
                                    : ""}`
                            }
                            aria-pressed={selected}
                            onClick={() =>
                                onAnswer(question.id, index)
                            }
                        >

                            <span className="quiz-option-letter">
                                {String.fromCharCode(65 + index)}
                            </span>

                            <span className="quiz-option-text">
                                {option}
                            </span>

                            {selected
                                ? <CheckCircle size={21} />
                                : <Circle size={21} />}

                        </button>
                    );
                })}

            </div>

            <div className="quiz-navigation">

                <button
                    className="quiz-secondary"
                    disabled={currentIndex === 0}
                    onClick={() =>
                        onNavigate(currentIndex - 1)
                    }
                >
                    <ArrowLeft size={17} />
                    Previous
                </button>

                {currentIndex < questions.length - 1 ? (

                    <button
                        className="quiz-primary"
                        onClick={() =>
                            onNavigate(currentIndex + 1)
                        }
                    >
                        Next Question
                        <ArrowRight size={17} />
                    </button>

                ) : (

                    <button
                        className="quiz-primary"
                        onClick={onSubmit}
                    >
                        <Flag size={17} />
                        Submit Quiz
                    </button>

                )}

            </div>

            <div className="quiz-question-palette">

                <h3>Question Navigator</h3>

                <div className="quiz-number-grid">

                    {questions.map((q, index) => (
                        <button
                            key={q.id}
                            className={[
                                "quiz-number",

                                answers[q.id] !== undefined
                                    ? "answered"
                                    : "",

                                currentIndex === index
                                    ? "current"
                                    : ""

                            ].join(" ")}

                            onClick={() => onNavigate(index)}
                        >
                            {index + 1}
                        </button>
                    ))}

                </div>

            </div>

            <div className="quiz-navigation">

                <button
                    className="quiz-secondary"
                    onClick={onExit}
                >
                    Exit Quiz
                </button>

                <button
                    className="quiz-primary"
                    onClick={onSubmit}
                >
                    Submit Quiz
                </button>

            </div>

        </div>
    );
}