
const STORAGE_KEY = "codebook-tutor-sessions-v1";

const MAX_SESSIONS = 30;

export function getTutorSessions() {

    try {

        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(data)
            ? data.filter(session =>
                session?.id &&
                session?.configuration &&
                Array.isArray(session.messages)
            )
            : [];

    } catch {

        return [];
    }
}

export function createTutorSession(configuration) {

    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),

        title:
            `${configuration.subject} - ${configuration.topic}`,

        configuration: { ...configuration },

        messages: [],

        interactions: 0,

        createdAt: now,

        updatedAt: now
    };
}

export function saveTutorSession(session) {

    const updated = {
        ...session,
        updatedAt: new Date().toISOString()
    };

    const sessions = [
        updated,

        ...getTutorSessions().filter(
            item => item.id !== updated.id
        )
    ].slice(0, MAX_SESSIONS);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(sessions)
    );

    return sessions;
}

export function deleteTutorSession(id) {

    const sessions = getTutorSessions().filter(
        item => item.id !== id
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(sessions)
    );

    return sessions;
}
