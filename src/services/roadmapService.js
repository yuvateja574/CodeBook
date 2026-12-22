
import { streamAI } from "./aiService";

export const roadmapSubjects = [
    "Python",
    "C",
    "C++",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "DSA",
    "AI & ML",
    "Git"
];

export const roadmapLevels = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

export const roadmapDurations = [
    7, 15, 30, 60, 90
];

export const roadmapGoals = [
    "Exam preparation",
    "Placement preparation",
    "Interview preparation",
    "Project development",
    "Complete subject mastery"
];

function parseRoadmap(response, duration) {

    const cleaned = response
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "");

    const data = JSON.parse(cleaned);

    if (
        typeof data.title !== "string" ||
        !data.title.trim() ||
        !Array.isArray(data.phases) ||
        data.phases.length === 0 ||
        data.phases.length > 12
    ) {
        throw new Error("Invalid roadmap format.");
    }

    let expectedDay = 1;

    const phases = data.phases.map(phase => {

        if (
            typeof phase.title !== "string" ||
            !phase.title.trim() ||
            !Number.isInteger(phase.startDay) ||
            !Number.isInteger(phase.endDay) ||
            phase.startDay !== expectedDay ||
            phase.endDay < phase.startDay ||
            phase.endDay > duration ||
            !Array.isArray(phase.topics) ||
            phase.topics.length === 0 ||
            phase.topics.length > 12
        ) {
            throw new Error("Invalid roadmap phase.");
        }

        expectedDay = phase.endDay + 1;

        return {
            id: crypto.randomUUID(),

            title: phase.title.slice(0, 150),

            startDay: phase.startDay,

            endDay: phase.endDay,

            description:
                String(phase.description || "")
                    .slice(0, 500),

            milestone:
                String(phase.milestone || "")
                    .slice(0, 300),

            topics: phase.topics.map(topic => {

                if (
                    typeof topic !== "string" ||
                    !topic.trim()
                ) {
                    throw new Error(
                        "Invalid roadmap topic."
                    );
                }

                return {
                    id: crypto.randomUUID(),
                    title: topic.slice(0, 200),
                    completed: false
                };
            })
        };
    });

    if (expectedDay !== duration + 1) {

        throw new Error(
            "Roadmap does not cover the selected duration."
        );
    }

    return {
        title: data.title.slice(0, 150),

        description:
            String(data.description || "")
                .slice(0, 1000),

        phases,

        projects: Array.isArray(data.projects)
            ? data.projects
                .filter(item =>
                    typeof item === "string"
                )
                .slice(0, 5)
                .map(item => item.slice(0, 300))
            : []
    };
}

export async function generateRoadmap({

    subject,
    level,
    duration,
    goal,
    dailyMinutes,
    signal

}) {

    if (
        !roadmapSubjects.includes(subject) ||
        !roadmapLevels.includes(level) ||
        !roadmapDurations.includes(duration) ||
        !roadmapGoals.includes(goal) ||
        ![30, 60, 90, 120].includes(dailyMinutes)
    ) {
        throw new Error(
            "Invalid roadmap configuration."
        );
    }

    const configuration = {
        subject,
        level,
        duration,
        goal,
        dailyMinutes
    };

    const prompt = `
You are CodeBook AI Learning Roadmap Generator.

Create a realistic programming study roadmap.

Configuration:
${JSON.stringify(configuration)}

Return ONLY valid JSON.

Use this exact structure:

{
    "title": "Roadmap title",
    "description": "Short overview",
    "phases": [
        {
            "title": "Phase name",
            "startDay": 1,
            "endDay": 5,
            "description": "Learning objectives",
            "topics": [
                "Topic one",
                "Topic two"
            ],
            "milestone": "Practical achievement"
        }
    ],
    "projects": [
        "Project recommendation"
    ]
}

Requirements:

- Cover exactly ${duration} days.
- Start on day 1.
- Use consecutive day ranges without gaps.
- Use between 3 and 10 phases.
- Include 3 to 8 topics per phase.
- Arrange topics in prerequisite order.
- Match the selected skill level.
- Respect ${dailyMinutes} minutes of study per day.
- Include practical exercises and revision.
- Include realistic milestones.
- Include 3 suitable project recommendations.
- Keep descriptions and topics concise.
- Do not guarantee mastery or employment.
- Do not include Markdown or extra commentary.
`;

    let lastError;

    for (let attempt = 1; attempt <= 2; attempt++) {

        signal?.throwIfAborted();

        try {

            const response = await streamAI({

                message: prompt,

                mode: "chat",

                subject,

                history: [],

                signal
            });

            signal?.throwIfAborted();

            const roadmap = parseRoadmap(
                response,
                duration
            );

            return {
                ...roadmap,

                ...configuration,

                id: crypto.randomUUID(),

                createdAt: new Date().toISOString()
            };

        } catch (error) {

            signal?.throwIfAborted();

            lastError = error;

            if (attempt < 2) {

                await new Promise(resolve =>
                    setTimeout(resolve, 1500)
                );
            }
        }
    }

    throw lastError;
}
