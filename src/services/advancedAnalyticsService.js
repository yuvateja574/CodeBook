
import { getLearningAnalytics } from "./analyticsEngine";
import { getQuizHistory } from "./quizStorage";
import { getChallenges } from "./challengeStorage";

import * as tutorStorage from "./tutorStorage";
import * as roadmapStorage from "./roadmapStorage";
import * as reviewStorage from "./reviewStorage";

function readRecords(module, methods) {

    for (const method of methods) {

        if (typeof module[method] === "function") {

            try {

                const records = module[method]();

                if (Array.isArray(records)) {

                    return {
                        available: true,
                        records
                    };
                }

            } catch {

                continue;
            }
        }
    }

    return {
        available: false,
        records: []
    };
}

function number(value) {

    const result = Number(value);

    return Number.isFinite(result)
        ? Math.max(0, result)
        : 0;
}

function dateKey(value) {

    const date = new Date(value);

    if (!value || Number.isNaN(date.getTime())) {
        return null;
    }

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function getStartDate(period) {

    if (period === "all") return null;

    const date = new Date();

    date.setHours(0, 0, 0, 0);

    date.setDate(
        date.getDate() - Number(period) + 1
    );

    return date;
}

function inPeriod(value, period) {

    if (period === "all") return true;

    if (!value) return false;

    const date = new Date(value);

    return !Number.isNaN(date.getTime()) &&
        date >= getStartDate(period) &&
        date <= new Date();
}

function calculateQuizStats(history) {

    const totalQuestions = history.reduce(
        (sum, item) =>
            sum + number(item.totalQuestions),
        0
    );

    const correctAnswers = history.reduce(
        (sum, item) =>
            sum + Math.min(
                number(item.correctAnswers),
                number(item.totalQuestions)
            ),
        0
    );

    return {

        total: history.length,

        totalQuestions,

        correctAnswers,

        accuracy: totalQuestions
            ? Math.round(
                correctAnswers / totalQuestions * 100
            )
            : null,

        bestScore: history.length
            ? history.reduce(
                (best, item) =>
                    Math.max(
                        best,
                        Math.min(100, number(item.percentage))
                    ),
                0
            )
            : null,

        recent: [...history]
            .sort(
                (a, b) =>
                    new Date(b.completedAt) -
                    new Date(a.completedAt)
            )
            .slice(0, 10)
            .reverse()
    };
}

function calculateActivity(events, period) {

    const days = period === "7" ? 7 : 30;

    const counts = {};

    for (const event of events) {

        const key = dateKey(event.date);

        if (!key) continue;

        counts[key] = (counts[key] || 0) + 1;
    }

    return Array.from(
        { length: days },
        (_, index) => {

            const date = new Date();

            date.setDate(
                date.getDate() - days + index + 1
            );

            const key = dateKey(date);

            return {

                date: key,

                label: date.toLocaleDateString(
                    "en-IN",
                    {
                        day: "numeric",
                        month: "short"
                    }
                ),

                count: counts[key] || 0
            };
        }
    );
}

function getRecommendations(data) {

    const recommendations = [];

    const unfinished = data.subjectProgress
        .filter(item =>
            item.completed > 0 &&
            item.completed < item.total
        )
        .sort(
            (a, b) =>
                b.percentage - a.percentage
        );

    if (unfinished.length) {

        recommendations.push(
            `Continue ${unfinished[0].name}. ` +
            `You have completed ${unfinished[0].percentage}% ` +
            `of its lessons.`
        );

    } else if (!data.completedLessons) {

        recommendations.push(
            "Choose a programming subject and complete your first lesson."
        );
    }

    if (data.quiz.total === 0) {

        recommendations.push(
            "Try a practice quiz to check your understanding."
        );

    } else if (
        data.quiz.accuracy !== null &&
        data.quiz.accuracy < 70
    ) {

        recommendations.push(
            "Review the explanations for incorrect quiz answers before trying another quiz."
        );
    }

    if (data.challenges.completed === 0) {

        recommendations.push(
            "Try an easy coding challenge to apply what you have learned."
        );
    }

    if (
        data.tutor.available &&
        data.tutor.sessions === 0
    ) {

        recommendations.push(
            "Use AI Tutor when you need help understanding a programming concept."
        );
    }

    if (!recommendations.length) {

        recommendations.push(
            "Continue practicing at a comfortable pace and revise topics when needed."
        );
    }

    return recommendations;
}

export function getAdvancedAnalytics(period = "30") {

    if (!["7", "30", "all"].includes(period)) {
        throw new Error("Invalid date filter.");
    }

    const base = getLearningAnalytics();

    const quizzes = getQuizHistory().filter(
        item => inPeriod(item.completedAt, period)
    );

    const challenges = getChallenges();

    const completedChallenges = challenges.filter(
        item =>
            item.completed &&
            inPeriod(item.completedAt, period)
    );

    const tutor = readRecords(
        tutorStorage,
        [
            "getTutorSessions",
            "getSessions",
            "getSavedSessions"
        ]
    );

    const roadmaps = readRecords(
        roadmapStorage,
        [
            "getRoadmaps",
            "getSavedRoadmaps",
            "getLearningRoadmaps"
        ]
    );

    const reviews = readRecords(
        reviewStorage,
        [
            "getReviews",
            "getReviewHistory",
            "getSavedReviews"
        ]
    );

    const filteredTutor = tutor.records.filter(
        item => inPeriod(item.createdAt, period)
    );

    const filteredReviews = reviews.records.filter(
        item => inPeriod(item.createdAt, period)
    );

    const events = [

        ...quizzes.map(item => ({
            date: item.completedAt
        })),

        ...completedChallenges.map(item => ({
            date: item.completedAt
        })),

        ...filteredTutor.map(item => ({
            date: item.createdAt
        })),

        ...filteredReviews.map(item => ({
            date: item.createdAt
        }))
    ];

    const data = {

        period,

        generatedAt: new Date().toISOString(),

        totalLessons: base.totalLessons,

        completedLessons: base.completedLessons,

        remainingLessons: base.remainingLessons,

        overallProgress: base.overallProgress,

        totalSubjects: base.totalSubjects,

        completedSubjects: base.completedSubjects,

        totalNotes: base.totalNotes,

        totalBookmarks: base.totalBookmarks,

        subjectProgress: base.subjectProgress,

        achievements: base.achievements,

        quiz: calculateQuizStats(quizzes),

        challenges: {

            total: challenges.length,

            completed: completedChallenges.length,

            pending: challenges.filter(
                item => !item.completed
            ).length,

            easy: completedChallenges.filter(
                item => item.difficulty === "Easy"
            ).length,

            medium: completedChallenges.filter(
                item => item.difficulty === "Medium"
            ).length,

            hard: completedChallenges.filter(
                item => item.difficulty === "Hard"
            ).length
        },

        tutor: {

            available: tutor.available,

            sessions: filteredTutor.length,

            interactions: tutor.records.reduce(
                (sum, item) =>
                    sum + number(item.interactions),
                0
            )
        },

        roadmaps: {

            available: roadmaps.available,

            total: roadmaps.records.length
        },

        reviews: {

            available: reviews.available,

            total: filteredReviews.length
        },

        activity: calculateActivity(events, period)
    };

    return {

        ...data,

        recommendations: getRecommendations(data)
    };
}
