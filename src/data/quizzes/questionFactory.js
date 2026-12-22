export function createQuestions(
    subject,
    difficulty,
    questions,
    start = 1
) {
    return questions.map((item, index) => {

        const [
            category,
            question,
            options,
            correctAnswer,
            explanation
        ] = item;

        return {
            id: `${subject}-q${String(
                start + index
            ).padStart(3, "0")}`,

            difficulty,
            category,
            question,
            options,
            correctAnswer,
            explanation
        };
    });
}