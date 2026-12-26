
const STORAGE_KEY = "codebook-progress";

export function createProgressService(storage) {

    if (!storage) {
        throw new Error("Account storage is required.");
    }

    // Get completed lessons

    function getProgress() {

        const progress = storage.getJSON(
            STORAGE_KEY,
            []
        );

        if (
            !Array.isArray(progress) ||
            !progress.every(id => typeof id === "string")
        ) {
            throw new Error("Invalid learning progress.");
        }

        return [...new Set(progress)];
    }

    // Save completed lessons

    function saveProgress(progress) {

        if (
            !Array.isArray(progress) ||
            !progress.every(id => typeof id === "string")
        ) {
            throw new Error("Invalid learning progress.");
        }

        const updated = [...new Set(progress)];

        storage.setJSON(STORAGE_KEY, updated);

        return updated;
    }

    // Check lesson completion

    function isCompleted(lessonId) {

        return getProgress().includes(lessonId);
    }

    // Mark lesson as completed

    function markCompleted(lessonId) {

        const progress = getProgress();

        return saveProgress([
            ...progress,
            lessonId
        ]);
    }

    // Mark lesson as incomplete

    function markIncomplete(lessonId) {

        return saveProgress(
            getProgress().filter(
                id => id !== lessonId
            )
        );
    }

    // Toggle lesson completion

    function toggleCompleted(lessonId) {

        const progress = getProgress();

        if (progress.includes(lessonId)) {

            return saveProgress(
                progress.filter(id => id !== lessonId)
            );
        }

        return saveProgress([
            ...progress,
            lessonId
        ]);
    }

    // Calculate subject progress

    function getSubjectProgress(lessons = []) {

        const completed = new Set(getProgress());

        const total = lessons.length;

        const completedCount = lessons.filter(
            lesson => completed.has(lesson.id)
        ).length;

        return {

            total,

            completed: completedCount,

            remaining: total - completedCount,

            percentage: total
                ? Math.round(completedCount / total * 100)
                : 0
        };
    }

    // Total completed lessons

    function getCompletedCount() {

        return getProgress().length;
    }

    return Object.freeze({

        getProgress,

        saveProgress,

        isCompleted,

        markCompleted,

        markIncomplete,

        toggleCompleted,

        getSubjectProgress,

        getCompletedCount
    });
}
