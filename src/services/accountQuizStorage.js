
const STORAGE_KEY = "codebook-quiz-history-v1";


// ==========================================
// NUMBER VALIDATION
// ==========================================

function number(value) {

    const result = Number(value);

    return Number.isFinite(result)

        ? Math.max(0, result)

        : 0;
}


// ==========================================
// ACCOUNT QUIZ STORAGE SERVICE
// ==========================================

export function createQuizService(storage) {

    if (
        !storage ||
        typeof storage.getItem !== "function" ||
        typeof storage.setJSON !== "function"
    ) {

        throw new Error(
            "Account storage is required."
        );
    }


    // ======================================
    // GET QUIZ HISTORY
    // ======================================

    function getQuizHistory() {

        const raw = storage.getItem(
            STORAGE_KEY
        );

        if (raw === null) {

            return [];
        }

        const history = JSON.parse(raw);

        if (!Array.isArray(history)) {

            throw new Error(
                "Invalid account quiz history."
            );
        }

        if (history.some(item =>
            !item ||
            typeof item !== "object" ||
            Array.isArray(item)
        )) {

            throw new Error(
                "Invalid quiz history record."
            );
        }

        return history;
    }


    // ======================================
    // SAVE QUIZ HISTORY
    // ======================================

    function saveQuizHistory(history) {

        if (
            !Array.isArray(history) ||
            history.some(item =>
                !item ||
                typeof item !== "object" ||
                Array.isArray(item)
            )
        ) {

            throw new Error(
                "Invalid quiz history."
            );
        }

        storage.setJSON(

            STORAGE_KEY,

            history
        );

        return history;
    }


    // ======================================
    // SAVE COMPLETED QUIZ
    // ======================================

    function saveQuizResult(result) {

        if (

            !result ||

            typeof result !== "object" ||

            Array.isArray(result)

        ) {

            throw new Error(
                "Invalid quiz result."
            );
        }

        const totalQuestions = Number(
            result.totalQuestions
        );

        const correctAnswers = Number(
            result.correctAnswers
        );

        if (
            !Number.isInteger(totalQuestions) ||
            totalQuestions <= 0 ||
            !Number.isInteger(correctAnswers) ||
            correctAnswers < 0 ||
            correctAnswers > totalQuestions
        ) {

            throw new Error(
                "Invalid quiz score."
            );
        }

        const percentage = Math.round(

            correctAnswers /
            totalQuestions * 100
        );

        const history = getQuizHistory();

        const record = {

            ...result,

            id: crypto.randomUUID(),

            totalQuestions,

            correctAnswers,

            percentage,

            completedAt:
                new Date().toISOString()
        };

        history.unshift(record);

        saveQuizHistory(history);

        return record;
    }


    // ======================================
    // GET INDIVIDUAL QUIZ RESULT
    // ======================================

    function getQuizResult(id) {

        return getQuizHistory().find(

            item => item.id === id

        ) || null;
    }


    // ======================================
    // DELETE INDIVIDUAL QUIZ RESULT
    // ======================================

    function deleteQuizResult(id) {

        const history = getQuizHistory().filter(

            item => item.id !== id
        );

        return saveQuizHistory(history);
    }


    // ======================================
    // CLEAR CURRENT ACCOUNT QUIZ HISTORY
    // ======================================

    function clearQuizHistory() {

        return saveQuizHistory([]);
    }


    // ======================================
    // SUBJECT-WISE QUIZ HISTORY
    // ======================================

    function getSubjectHistory(subjectId) {

        return getQuizHistory().filter(

            item => item.subjectId === subjectId
        );
    }


    // ======================================
    // RECENT QUIZ RESULTS
    // ======================================

    function getRecentQuizzes(limit = 10) {

        const safeLimit = Math.max(

            1,

            Math.min(
                100,
                Math.floor(number(limit))
            )
        );

        return [...getQuizHistory()]

            .sort(

                (a, b) =>

                    new Date(b.completedAt) -
                    new Date(a.completedAt)
            )

            .slice(0, safeLimit);
    }


    // ======================================
    // CALCULATE QUIZ STATISTICS
    // ======================================

    function getQuizStatistics() {

        const history = getQuizHistory();

        const totalQuizzes = history.length;

        const totalQuestions = history.reduce(

            (sum, item) =>

                sum + number(item.totalQuestions),

            0
        );

        const correctAnswers = history.reduce(

            (sum, item) =>

                sum + Math.min(

                    number(item.correctAnswers),

                    number(item.totalQuestions)
                ),

            0
        );

        const averageScore = totalQuizzes

            ? Math.round(

                history.reduce(

                    (sum, item) =>

                        sum + Math.min(
                            100,
                            number(item.percentage)
                        ),

                    0

                ) / totalQuizzes
            )

            : 0;

        const bestScore = history.reduce(

            (best, item) =>

                Math.max(

                    best,

                    Math.min(
                        100,
                        number(item.percentage)
                    )
                ),

            0
        );

        const accuracy = totalQuestions

            ? Math.round(

                correctAnswers /
                totalQuestions * 100
            )

            : 0;

        const subjectsPracticed = new Set(

            history

                .map(item => item.subjectId)

                .filter(Boolean)

        ).size;

        return {

            totalQuizzes,

            totalQuestions,

            correctAnswers,

            averageScore,

            bestScore,

            accuracy,

            subjectsPracticed,

            recentQuizzes: getRecentQuizzes()
        };
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getQuizHistory,

        saveQuizHistory,

        saveQuizResult,

        getQuizResult,

        deleteQuizResult,

        clearQuizHistory,

        getSubjectHistory,

        getRecentQuizzes,

        getQuizStatistics
    });
}
