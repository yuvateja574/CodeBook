const STORAGE_KEY = "codebook-quiz-history-v1";

// Retrieve quiz history
export function getQuizHistory() {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const history = JSON.parse(saved);

    if (!Array.isArray(history)) {
        throw new Error("Invalid quiz history.");
    }

    return history;
}

// Save quiz history
export function saveQuizHistory(history) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(history)
    );

    return history;
}

// Save completed quiz
export function saveQuizResult(result) {

    const history = getQuizHistory();

    const record = {
        ...result,
        id: crypto.randomUUID(),
        completedAt: new Date().toISOString()
    };

    history.unshift(record);

    saveQuizHistory(history);

    return record;
}

// Delete individual quiz record
export function deleteQuizResult(id) {

    const history = getQuizHistory().filter(
        item => item.id !== id
    );

    return saveQuizHistory(history);
}

// Clear all quiz history
export function clearQuizHistory() {

    return saveQuizHistory([]);
}

// Filter quiz history
export function getSubjectHistory(subjectId) {

    return getQuizHistory().filter(
        item => item.subjectId === subjectId
    );
}

// Calculate quiz statistics
export function getQuizStatistics() {

    const history = getQuizHistory();

    const totalQuizzes = history.length;

    const totalQuestions = history.reduce(
        (sum, item) => sum + item.totalQuestions,
        0
    );

    const correctAnswers = history.reduce(
        (sum, item) => sum + item.correctAnswers,
        0
    );

    const averageScore = totalQuizzes
        ? Math.round(
            history.reduce(
                (sum, item) => sum + item.percentage,
                0
            ) / totalQuizzes
        )
        : 0;

    const bestScore = totalQuizzes
        ? Math.max(
            ...history.map(item => item.percentage)
        )
        : 0;

    return {
        totalQuizzes,
        totalQuestions,
        correctAnswers,
        averageScore,
        bestScore,

        accuracy: totalQuestions
            ? Math.round(
                correctAnswers / totalQuestions * 100
            )
            : 0,

        subjectsPracticed: new Set(
            history.map(item => item.subjectId)
        ).size
    };
}