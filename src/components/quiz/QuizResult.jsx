import {
    Trophy,
    CheckCircle,
    XCircle,
    Circle,
    RotateCcw,
    Home
} from "lucide-react";

import {
    formatTime,
    getPerformanceMessage
} from "../../services/quizEngine";

export default function QuizResult({
    result,
    onRetake,
    onHome
}) {

    const stats = [
        {
            label: "Total Questions",
            value: result.totalQuestions,
            color: "#a78bfa"
        },
        {
            label: "Correct Answers",
            value: result.correctAnswers,
            color: "#4ade80"
        },
        {
            label: "Incorrect Answers",
            value: result.incorrectAnswers,
            color: "#f87171"
        },
        {
            label: "Unanswered",
            value: result.unanswered,
            color: "#94a3b8"
        }
    ];

    return (
        <div className="quiz-result-page">

            <div className="quiz-panel quiz-result-summary">

                <Trophy size={48} color="#eab308" />

                <h1>Quiz Completed!</h1>

                <div
                    className="quiz-score-ring"
                    style={{
                        "--score":
                            `${result.percentage}%`
                    }}
                >
                    <div>
                        <strong>
                            {result.percentage}%
                        </strong>

                        <span>
                            Grade {result.grade}
                        </span>
                    </div>
                </div>

                <h3>
                    {getPerformanceMessage(
                        result.percentage
                    )}
                </h3>

                <p className="quiz-muted">
                    Time taken:
                    {" "}
                    {formatTime(result.timeTaken)}
                </p>

                <div className="quiz-stats-grid">

                    {stats.map(stat => (
                        <div
                            key={stat.label}
                            className="quiz-stat"
                        >
                            <strong style={{
                                color: stat.color
                            }}>
                                {stat.value}
                            </strong>

                            <span>{stat.label}</span>
                        </div>
                    ))}

                </div>

                <div className="quiz-result-actions">

                    <button
                        className="quiz-primary"
                        onClick={onRetake}
                    >
                        <RotateCcw size={18} />
                        Retake Quiz
                    </button>

                    <button
                        className="quiz-secondary"
                        onClick={onHome}
                    >
                        <Home size={18} />
                        Quiz Home
                    </button>

                </div>

            </div>

            <div className="quiz-panel">

                <h2>Answer Review</h2>

                {result.review.map((question, index) => (

                    <div
                        key={question.id}
                        className={
                            `quiz-review ${
                                question.isCorrect
                                    ? "correct"
                                    : question.isAnswered
                                        ? "incorrect"
                                        : "unanswered"
                            }`
                        }
                    >

                        <div className="quiz-review-heading">

                            {question.isCorrect
                                ? <CheckCircle color="#22c55e" />
                                : question.isAnswered
                                    ? <XCircle color="#ef4444" />
                                    : <Circle color="#94a3b8" />}

                            <h3>
                                {index + 1}. {question.question}
                            </h3>

                        </div>

                        <p>
                            Your answer:
                            {" "}
                            <strong>
                                {question.selectedAnswer === null
                                    ? "Not answered"
                                    : question.options[
                                        question.selectedAnswer
                                    ]}
                            </strong>
                        </p>

                        <p className="quiz-correct-text">
                            Correct answer:
                            {" "}
                            {question.options[
                                question.correctAnswer
                            ]}
                        </p>

                        <div className="quiz-explanation">

                            <strong>Explanation</strong>

                            <p>{question.explanation}</p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}