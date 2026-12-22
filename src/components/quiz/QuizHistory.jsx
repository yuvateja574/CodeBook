import {
    History,
    Trash2,
    ClipboardList
} from "lucide-react";

import {
    formatTime
} from "../../services/quizEngine";

export default function QuizHistory({
    history,
    onDelete,
    onClear
}) {

    return (
        <div className="quiz-panel">

            <div className="quiz-question-header">

                <div className="quiz-section-heading">
                    <History size={24} />
                    <h2>Quiz History</h2>
                </div>

                {history.length > 0 && (
                    <button
                        className="quiz-secondary"
                        onClick={onClear}
                    >
                        <Trash2 size={16} />
                        Clear History
                    </button>
                )}

            </div>

            {history.length === 0 ? (

                <div className="quiz-empty">
                    <ClipboardList size={48} />
                    <h3>No quiz attempts yet</h3>
                    <p>Complete a quiz to see your history.</p>
                </div>

            ) : (

                <div className="quiz-table-wrapper">

                    <table className="quiz-table">

                        <thead>
                            <tr>
                                <th>Subject</th>
                                <th>Difficulty</th>
                                <th>Score</th>
                                <th>Grade</th>
                                <th>Time</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {history.map(record => (

                                <tr key={record.id}>

                                    <td>
                                        {record.subjectName}
                                    </td>

                                    <td>
                                        {record.difficulty}
                                    </td>

                                    <td>
                                        <strong>
                                            {record.percentage}%
                                        </strong>

                                        <small>
                                            {record.correctAnswers}
                                            /{record.totalQuestions}
                                        </small>
                                    </td>

                                    <td>{record.grade}</td>

                                    <td>
                                        {formatTime(
                                            record.timeTaken
                                        )}
                                    </td>

                                    <td>
                                        {new Date(
                                            record.completedAt
                                        ).toLocaleDateString("en-IN")}
                                    </td>

                                    <td>
                                        <button
                                            className="quiz-delete"
                                            aria-label="Delete quiz record"
                                            onClick={() =>
                                                onDelete(record.id)
                                            }
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}