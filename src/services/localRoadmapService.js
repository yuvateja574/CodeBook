export async function generateLocalRoadmap({
    subjectId,
    level = "Beginner",
    duration = 30,
    dailyMinutes = 60,
    goal = "Programming fundamentals"
}) {

    const { getLessons } = await import(
        "../data/lessons/index.js"
    );

    const days = Number(duration);
    const minutes = Number(dailyMinutes);

    if (
        !Number.isInteger(days) ||
        days < 1 ||
        days > 365 ||
        !Number.isFinite(minutes) ||
        minutes < 15 ||
        minutes > 180
    ) {
        throw new Error("Invalid study schedule.");
    }

    const originalLessons = getLessons(subjectId);

    if (!originalLessons.length) {
        throw new Error(
            "No lessons found for this subject."
        );
    }

    // Remove duplicate lessons by identifier.
    const seen = new Set();

    const lessons = originalLessons.filter(
        (lesson, index) => {

            const key = lesson.id || `${index}-${lesson.title}`;

            if (seen.has(key)) {
                return false;
            }

            seen.add(key);
            return true;
        }
    );

    const topicsPerDay = Math.max(
        1,
        Math.floor(minutes / 30)
    );

    const schedule = [];

    let lessonIndex = 0;

    for (let day = 1; day <= days; day++) {

        // Reserve every seventh day for revision.
        if (day % 7 === 0) {

            schedule.push({
                day,
                type: "revision",
                title: "Revision and practice",
                topics: [],
                duration: minutes,
                completed: false
            });

            continue;
        }

        const selectedLessons = lessons.slice(
            lessonIndex,
            lessonIndex + topicsPerDay
        );

        if (selectedLessons.length === 0) {

            schedule.push({
                day,
                type: "practice",
                title: "Practice and review",
                topics: [],
                duration: minutes,
                completed: false
            });

            continue;
        }

        schedule.push({
            day,
            type: "learning",
            title: `Day ${day} - Learning`,
            topics: selectedLessons.map(lesson => ({
                id: lesson.id || null,
                title: lesson.title || "Untitled lesson"
            })),
            duration: minutes,
            completed: false
        });

        lessonIndex += selectedLessons.length;
    }

    return {
        id: crypto.randomUUID(),
        subjectId,
        level,
        goal,

        duration: days,
        dailyMinutes: minutes,

        totalStudyHours: Math.round(
            (days * minutes / 60) * 10
        ) / 10,

        totalLessons: lessons.length,
        scheduledLessons: lessonIndex,

        remainingLessons:
            lessons.length - lessonIndex,

        schedule,

        createdAt: new Date().toISOString()
    };
}