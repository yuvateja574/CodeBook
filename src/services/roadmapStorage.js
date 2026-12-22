
const STORAGE_KEY = "codebook-roadmaps-v1";

const MAX_ROADMAPS = 30;

export function getRoadmaps() {

    try {

        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(data)) {

            return [];
        }

        return data.filter(item =>
            item?.id &&
            typeof item.title === "string" &&
            Array.isArray(item.phases) &&
            item.phases.every(phase =>
                Array.isArray(phase.topics)
            )
        );

    } catch {

        return [];
    }
}

export function saveRoadmap(roadmap) {

    const updated = {
        ...roadmap,
        updatedAt: new Date().toISOString()
    };

    const roadmaps = [

        updated,

        ...getRoadmaps().filter(
            item => item.id !== updated.id
        )

    ].slice(0, MAX_ROADMAPS);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(roadmaps)
    );

    return roadmaps;
}

export function deleteRoadmap(id) {

    const roadmaps = getRoadmaps().filter(
        item => item.id !== id
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(roadmaps)
    );

    return roadmaps;
}

export function getRoadmapProgress(roadmap) {

    const topics = roadmap?.phases?.flatMap(
        phase => phase.topics
    ) || [];

    const completed = topics.filter(
        topic => topic.completed
    ).length;

    return {
        total: topics.length,

        completed,

        remaining: topics.length - completed,

        percentage: topics.length
            ? Math.round(
                completed / topics.length * 100
            )
            : 0
    };
}

export function toggleRoadmapTopic(
    roadmap,
    phaseId,
    topicId
) {

    return {

        ...roadmap,

        phases: roadmap.phases.map(phase => {

            if (phase.id !== phaseId) {

                return phase;
            }

            return {

                ...phase,

                topics: phase.topics.map(topic => {

                    if (topic.id !== topicId) {

                        return topic;
                    }

                    return {

                        ...topic,

                        completed: !topic.completed
                    };
                })
            };
        })
    };
}

export function resetRoadmapProgress(roadmap) {

    return {

        ...roadmap,

        phases: roadmap.phases.map(phase => ({

            ...phase,

            topics: phase.topics.map(topic => ({

                ...topic,

                completed: false
            }))
        }))
    };
}
