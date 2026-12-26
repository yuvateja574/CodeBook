
const STORAGE_KEY = "codebook-tutor-sessions-v1";

const MAX_SESSIONS = 30;


// ==========================================
// SESSION VALIDATION
// ==========================================

function isValidSession(session) {

    return session !== null &&

        typeof session === "object" &&

        typeof session.id === "string" &&

        session.id.length > 0 &&

        typeof session.title === "string" &&

        session.configuration !== null &&

        typeof session.configuration === "object" &&

        !Array.isArray(session.configuration) &&

        Array.isArray(session.messages);
}


// ==========================================
// ACCOUNT TUTOR STORAGE SERVICE
// ==========================================

export function createTutorStorageService(storage) {

    if (
        !storage ||
        typeof storage.getItem !== "function" ||
        typeof storage.setJSON !== "function" ||
        typeof storage.removeItem !== "function"
    ) {

        throw new Error(
            "Account storage is required."
        );
    }


    // ======================================
    // GET TUTOR SESSIONS
    // ======================================

    function getTutorSessions() {

        const raw = storage.getItem(STORAGE_KEY);

        if (raw === null) {

            return [];
        }

        const sessions = JSON.parse(raw);

        if (
            !Array.isArray(sessions) ||
            !sessions.every(isValidSession)
        ) {

            throw new Error(
                "Invalid account tutor sessions."
            );
        }

        return sessions;
    }


    // ======================================
    // CREATE TUTOR SESSION
    // ======================================

    function createTutorSession(configuration) {

        if (
            !configuration ||
            typeof configuration.subject !== "string" ||
            typeof configuration.topic !== "string"
        ) {

            throw new Error(
                "Invalid tutor configuration."
            );
        }

        const now = new Date().toISOString();

        return {

            id: crypto.randomUUID(),

            title:
                `${configuration.subject} - ${configuration.topic}`,

            configuration: {
                ...configuration
            },

            messages: [],

            interactions: 0,

            createdAt: now,

            updatedAt: now
        };
    }


    // ======================================
    // SAVE ALL SESSIONS
    // ======================================

    function saveTutorSessions(sessions) {

        if (
            !Array.isArray(sessions) ||
            !sessions.every(isValidSession)
        ) {

            throw new Error(
                "Invalid tutor session records."
            );
        }

        const updated = sessions.slice(
            0,
            MAX_SESSIONS
        );

        storage.setJSON(

            STORAGE_KEY,

            updated
        );

        return updated;
    }


    // ======================================
    // SAVE INDIVIDUAL SESSION
    // ======================================

    function saveTutorSession(session) {

        if (!isValidSession(session)) {

            throw new Error(
                "Invalid tutor session."
            );
        }

        const updated = {

            ...session,

            updatedAt: new Date().toISOString()
        };

        const sessions = [

            updated,

            ...getTutorSessions().filter(

                item => item.id !== updated.id
            )
        ];

        return saveTutorSessions(sessions);
    }


    // ======================================
    // GET SESSION BY ID
    // ======================================

    function getTutorSessionById(id) {

        return getTutorSessions().find(

            item => item.id === id

        ) || null;
    }


    // ======================================
    // DELETE TUTOR SESSION
    // ======================================

    function deleteTutorSession(id) {

        const sessions = getTutorSessions().filter(

            item => item.id !== id
        );

        return saveTutorSessions(sessions);
    }


    // ======================================
    // CLEAR ACCOUNT TUTOR HISTORY
    // ======================================

    function clearTutorSessions() {

        storage.removeItem(STORAGE_KEY);

        return [];
    }


    // ======================================
    // SEARCH TUTOR SESSIONS
    // ======================================

    function searchTutorSessions(query = "") {

        const text = String(query)
            .trim()
            .toLowerCase();

        return getTutorSessions().filter(session =>

            [
                session.title,

                session.configuration.subject,

                session.configuration.topic

            ].some(value =>

                String(value || "")
                    .toLowerCase()
                    .includes(text)
            )
        );
    }


    // ======================================
    // GET TUTOR STATISTICS
    // ======================================

    function getTutorStatistics() {

        const sessions = getTutorSessions();

        const totalMessages = sessions.reduce(

            (total, session) =>

                total + session.messages.length,

            0
        );

        const totalInteractions = sessions.reduce(

            (total, session) => {

                const count = Number(
                    session.interactions
                );

                return total + (

                    Number.isFinite(count)

                        ? Math.max(0, count)

                        : 0
                );
            },

            0
        );

        const subjects = new Set(

            sessions
                .map(session =>
                    session.configuration.subject
                )
                .filter(Boolean)
        );

        return {

            totalSessions: sessions.length,

            totalMessages,

            totalInteractions,

            subjectsStudied: subjects.size
        };
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getTutorSessions,

        createTutorSession,

        saveTutorSessions,

        saveTutorSession,

        getTutorSessionById,

        deleteTutorSession,

        clearTutorSessions,

        searchTutorSessions,

        getTutorStatistics
    });
}
