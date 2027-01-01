import {
    generateLocalRoadmap
} from "./localRoadmapService.js";

const SUBJECT_IDS = {
    "python": "python",
    "c": "c",
    "c programming": "c",
    "c++": "cpp",
    "cpp": "cpp",
    "c++ programming": "cpp",
    "java": "java",
    "java programming": "java",
    "html": "html",
    "css": "css",
    "javascript": "javascript",
    "react": "react",
    "react js": "react",
    "sql": "sql",
    "dsa": "dsa",
    "data structures": "dsa",
    "data structures and algorithms": "dsa",
    "aiml": "aiml",
    "ai and ml": "aiml",
    "ai/ml": "aiml",
    "artificial intelligence and machine learning": "aiml",
    "git": "git",
    "git and github": "git"
};

export async function generateLibraryRoadmap({
    subject,
    level,
    duration,
    goal,
    dailyMinutes,
    signal
}) {

    signal?.throwIfAborted();

    const normalized = String(subject)
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/\s+/g, " ")
        .trim();

    const subjectId = SUBJECT_IDS[normalized];

    if (!subjectId) {
        throw new Error(
            `Unsupported roadmap subject: ${subject}`
        );
    }

    const plan = await generateLocalRoadmap({
        subjectId,
        level,
        duration,
        goal,
        dailyMinutes
    });

    signal?.throwIfAborted();

    const phases = [];

    for (
        let offset = 0;
        offset < plan.schedule.length;
        offset += 7
    ) {

        const week = plan.schedule.slice(
            offset,
            offset + 7
        );

        const weekNumber = phases.length + 1;

        const topics = [];

        for (const day of week) {

            if (day.type === "learning") {

                for (const topic of day.topics) {

                    topics.push({
                        id: crypto.randomUUID(),
                        lessonId: topic.id,
                        title: `Day ${day.day}: ${topic.title}`,
                        completed: false
                    });
                }

            } else {

                topics.push({
                    id: crypto.randomUUID(),
                    title: `Day ${day.day}: ${
                        day.type === "revision"
                            ? "Revise completed topics"
                            : "Practice previously learned concepts"
                    }`,
                    completed: false
                });
            }
        }

        phases.push({
            id: crypto.randomUUID(),

            title: `Week ${weekNumber}`,

            description:
                `Study ${subject} using CodeBook lessons.`,

            startDay: week[0].day,

            endDay: week[week.length - 1].day,

            milestone:
                "Complete the scheduled study activities.",

            topics
        });
    }

    const now = new Date().toISOString();

    return {
        id: plan.id,

        title: `${subject} - Learning Roadmap`,

        description:
            `A ${plan.duration}-day study plan using the CodeBook library. ` +
            `Scheduled ${plan.scheduledLessons} of ${plan.totalLessons} lessons. ` +
            `${plan.remainingLessons} lessons remain for future study.`,

        source: "local-library",

        subject,
        level,
        duration: plan.duration,
        goal,
        dailyMinutes: plan.dailyMinutes,

        createdAt: now,
        updatedAt: now,

        phases,

        projects: [
            "Complete practice exercises from studied lessons.",
            "Create a small program using learned concepts.",
            "Review and improve your practice project."
        ]
    };
}