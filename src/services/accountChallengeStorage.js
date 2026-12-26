
const STORAGE_KEY = "codebook-challenges-v1";

const MAX_CHALLENGES = 100;


// ==========================================
// LOCAL DATE
// ==========================================

function getLocalDate(date = new Date()) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// ==========================================
// CHALLENGE VALIDATION
// ==========================================

function isValidChallenge(item) {

    return item !== null &&

        typeof item === "object" &&

        typeof item.id === "string" &&

        item.id.length > 0 &&

        typeof item.title === "string" &&

        typeof item.userCode === "string" &&

        Array.isArray(item.testCases);
}


// ==========================================
// ACCOUNT CHALLENGE SERVICE
// ==========================================

export function createChallengeStorageService(storage) {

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
    // GET CHALLENGES
    // ======================================

    function getChallenges() {

        const raw = storage.getItem(STORAGE_KEY);

        if (raw === null) {

            return [];
        }

        const challenges = JSON.parse(raw);

        if (
            !Array.isArray(challenges) ||
            !challenges.every(isValidChallenge)
        ) {

            throw new Error(
                "Invalid account challenge data."
            );
        }

        return challenges;
    }


    // ======================================
    // SAVE ALL CHALLENGES
    // ======================================

    function saveChallenges(challenges) {

        if (
            !Array.isArray(challenges) ||
            !challenges.every(isValidChallenge)
        ) {

            throw new Error(
                "Invalid challenge records."
            );
        }

        const updated = challenges.slice(
            0,
            MAX_CHALLENGES
        );

        storage.setJSON(

            STORAGE_KEY,

            updated
        );

        return updated;
    }


    // ======================================
    // SAVE INDIVIDUAL CHALLENGE
    // ======================================

    function saveChallenge(challenge) {

        if (!isValidChallenge(challenge)) {

            throw new Error(
                "Invalid coding challenge."
            );
        }

        const updated = {

            ...challenge,

            updatedAt: new Date().toISOString()
        };

        const challenges = [

            updated,

            ...getChallenges().filter(

                item => item.id !== updated.id
            )
        ];

        return saveChallenges(challenges);
    }


    // ======================================
    // GET CHALLENGE BY ID
    // ======================================

    function getChallengeById(id) {

        return getChallenges().find(

            item => item.id === id

        ) || null;
    }


    // ======================================
    // DELETE CHALLENGE
    // ======================================

    function deleteChallenge(id) {

        const challenges = getChallenges().filter(

            item => item.id !== id
        );

        return saveChallenges(challenges);
    }


    // ======================================
    // CLEAR ACCOUNT CHALLENGES
    // ======================================

    function clearChallenges() {

        storage.removeItem(STORAGE_KEY);

        return [];
    }


    // ======================================
    // DAILY CHALLENGE
    // ======================================

    function getDailyChallenge(
        language,
        difficulty,
        topic
    ) {

        const today = getLocalDate();

        return getChallenges().find(item =>

            item.date === today &&

            item.language === language &&

            item.difficulty === difficulty &&

            item.topic === topic

        ) || null;
    }


    // ======================================
    // SEARCH CHALLENGES
    // ======================================

    function searchChallenges(query = "") {

        const text = String(query)
            .trim()
            .toLowerCase();

        return getChallenges().filter(item =>

            [
                item.title,
                item.language,
                item.topic,
                item.difficulty
            ].some(value =>

                String(value || "")
                    .toLowerCase()
                    .includes(text)
            )
        );
    }


    // ======================================
    // CHALLENGE STATISTICS
    // ======================================

    function getChallengeStats(
        challenges = getChallenges()
    ) {

        const completed = challenges.filter(

            item => item.completed
        );

        const pointsByDifficulty = {

            Easy: 10,

            Medium: 20,

            Hard: 30
        };

        const points = completed.reduce(

            (total, item) =>

                total +
                (pointsByDifficulty[item.difficulty] || 0),

            0
        );


        // ==================================
        // LEARNING STREAK
        // ==================================

        const completedDates = new Set(

            completed
                .map(item => item.completionDate)
                .filter(Boolean)
        );

        const date = new Date();

        date.setHours(12, 0, 0, 0);

        if (!completedDates.has(getLocalDate(date))) {

            date.setDate(date.getDate() - 1);
        }

        let streak = 0;

        while (completedDates.has(getLocalDate(date))) {

            streak++;

            date.setDate(date.getDate() - 1);
        }


        // ==================================
        // TOTAL ATTEMPTS
        // ==================================

        const attempts = challenges.reduce(

            (total, item) => {

                const value = Number(item.attempts);

                return total + (

                    Number.isFinite(value)

                        ? Math.max(0, value)

                        : 0
                );
            },

            0
        );


        // ==================================
        // FINAL STATISTICS
        // ==================================

        return {

            total: challenges.length,

            completed: completed.length,

            pending: challenges.length - completed.length,

            points,

            streak,

            attempts,

            completionRate: challenges.length

                ? Math.round(

                    completed.length /
                    challenges.length * 100
                )

                : 0
        };
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getChallenges,

        saveChallenges,

        saveChallenge,

        getChallengeById,

        deleteChallenge,

        clearChallenges,

        getDailyChallenge,

        searchChallenges,

        getChallengeStats
    });
}
