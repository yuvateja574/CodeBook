// Randomize an array
export function shuffleArray(items) {

    const array = [...items];

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [array[i], array[j]] =
            [array[j], array[i]];
    }

    return array;
}

// Validate question
export function validateQuestion(question) {

    return Boolean(
        question &&
        typeof question.id === "string" &&
        typeof question.question === "string" &&
        Array.isArray(question.options) &&
        question.options.length === 4 &&
        question.options.every(
            option => typeof option === "string"
        ) &&
        new Set(question.options).size === 4 &&
        Number.isInteger(question.correctAnswer) &&
        question.correctAnswer >= 0 &&
        question.correctAnswer < 4 &&
        ["beginner", "intermediate", "advanced"]
            .includes(question.difficulty) &&
        typeof question.explanation === "string"
    );
}

// Randomize options without losing correct answer
export function shuffleQuestionOptions(question) {

    const options = question.options.map(
        (text, index) => ({
            text,
            isCorrect:
                index === question.correctAnswer
        })
    );

    const shuffled = shuffleArray(options);

    return {
        ...question,

        options: shuffled.map(
            item => item.text
        ),

        correctAnswer: shuffled.findIndex(
            item => item.isCorrect
        )
    };
}

// Generate a new quiz
export function generateQuiz(
    questions,
    settings = {}
) {

    const {
        difficulty = "all",
        count = 10,
        randomizeOptions = true
    } = settings;

    if (!Number.isInteger(count) || count < 1) {
        throw new Error("Invalid question count.");
    }

    if (!Array.isArray(questions)) {
        throw new Error("Invalid question bank.");
    }

    const validQuestions = questions.filter(
        validateQuestion
    );

    const filtered = validQuestions.filter(
        question =>
            difficulty === "all" ||
            question.difficulty === difficulty
    );

    // Remove duplicate question IDs
    const uniqueQuestions = [
        ...new Map(
            filtered.map(item => [item.id, item])
        ).values()
    ];

    if (uniqueQuestions.length === 0) {
        throw new Error(
            "No questions available for this difficulty."
        );
    }

    const selected = shuffleArray(
        uniqueQuestions
    ).slice(0, count);

    return selected.map(question =>
        randomizeOptions
            ? shuffleQuestionOptions(question)
            : { ...question }
    );
}

// Evaluate completed quiz
export function evaluateQuiz(
    questions,
    answers
) {

    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let unanswered = 0;

    const review = questions.map(question => {

        const selectedAnswer =
            answers[question.id];

        const isAnswered =
            Number.isInteger(selectedAnswer) &&
            selectedAnswer >= 0 &&
            selectedAnswer < question.options.length;

        const isCorrect =
            isAnswered &&
            selectedAnswer === question.correctAnswer;

        if (!isAnswered) {
            unanswered++;
        } else if (isCorrect) {
            correctAnswers++;
        } else {
            incorrectAnswers++;
        }

        return {
            ...question,

            selectedAnswer: isAnswered
                ? selectedAnswer
                : null,

            isCorrect,
            isAnswered
        };
    });

    const totalQuestions = questions.length;

    const percentage = totalQuestions
        ? Math.round(
            correctAnswers / totalQuestions * 100
        )
        : 0;

    return {
        totalQuestions,
        correctAnswers,
        incorrectAnswers,
        unanswered,
        percentage,
        grade: getGrade(percentage),
        review
    };
}

// Calculate grade
export function getGrade(percentage) {

    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";

    return "F";
}

// Performance feedback
export function getPerformanceMessage(percentage) {

    if (percentage >= 90) {
        return "Excellent understanding!";
    }

    if (percentage >= 80) {
        return "Great work! Keep practicing.";
    }

    if (percentage >= 60) {
        return "Good progress. Review missed concepts.";
    }

    if (percentage >= 40) {
        return "More practice will help.";
    }

    return "Review the lessons and try again.";
}

// Format quiz timer
export function formatTime(seconds) {

    const total = Math.max(
        0,
        Math.floor(Number(seconds) || 0)
    );

    const minutes = Math.floor(total / 60);

    const remainingSeconds = total % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );
}

// Question bank statistics
export function getQuestionStatistics(questions) {

    const valid = questions.filter(
        validateQuestion
    );

    return {
        total: valid.length,

        beginner: valid.filter(
            q => q.difficulty === "beginner"
        ).length,

        intermediate: valid.filter(
            q => q.difficulty === "intermediate"
        ).length,

        advanced: valid.filter(
            q => q.difficulty === "advanced"
        ).length
    };
}