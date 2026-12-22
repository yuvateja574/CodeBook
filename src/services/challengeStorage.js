
import { getLocalDate } from "./challengeService";

const STORAGE_KEY = "codebook-challenges-v1";

const MAX_CHALLENGES = 100;

export function getChallenges() {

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
            typeof item.userCode === "string" &&
            Array.isArray(item.testCases)
        );

    } catch {

        return [];
    }
}

export function saveChallenge(challenge) {

    const updated = {

        ...challenge,

        updatedAt: new Date().toISOString()
    };

    const challenges = [

        updated,

        ...getChallenges().filter(
            item => item.id !== updated.id
        )

    ].slice(0, MAX_CHALLENGES);

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(challenges)
    );

    return challenges;
}

export function deleteChallenge(id) {

    const challenges = getChallenges().filter(
        item => item.id !== id
    );

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(challenges)
    );

    return challenges;
}

export function getDailyChallenge(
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

export function getChallengeStats(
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

    const attempts = challenges.reduce(

        (total, item) =>

            total + (Number(item.attempts) || 0),

        0
    );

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
