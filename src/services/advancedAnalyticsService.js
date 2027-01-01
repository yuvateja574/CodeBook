
import {
    getLearningAnalytics
} from "./analyticsEngine.js";


// ==========================================
// SAFE ACCOUNT STORAGE READER
// ==========================================

function readRecords(reader) {

    if (typeof reader !== "function") {

        return {
            available: false,
            records: []
        };
    }

    try {

        const records = reader();

        if (!Array.isArray(records)) {

            throw new Error("Invalid storage data.");
        }

        return {
            available: true,
            records
        };

    } catch {

        return {
            available: false,
            records: []
        };
    }
}


// ==========================================
// NUMBER VALIDATION
// ==========================================

function number(value) {

    const result = Number(value);

    return Number.isFinite(result)
        ? Math.max(0, result)
        : 0;
}


// ==========================================
// DATE UTILITIES
// ==========================================

function dateKey(value) {

    const date = new Date(value);

    if (!value || Number.isNaN(date.getTime())) {

        return null;
    }

    return [

        date.getFullYear(),

        String(
            date.getMonth() + 1
        ).padStart(2, "0"),

        String(
            date.getDate()
        ).padStart(2, "0")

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

    if (!value) return false;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {

        return false;
    }

    if (date > new Date()) {

        return false;
    }

    if (period === "all") return true;

    return date >= getStartDate(period);
}


// ==========================================
// QUIZ ANALYTICS
// ==========================================

function calculateQuizStats(history, available) {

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

        available,

        total: history.length,

        totalQuestions,

        correctAnswers,

        accuracy: totalQuestions

            ? Math.round(

                correctAnswers /
                totalQuestions * 100
            )

            : null,

        bestScore: history.length

            ? history.reduce(

                (best, item) =>

                    Math.max(

                        best,

                        Math.min(
                            100,
                            number(item.percentage)
                        )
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


// ==========================================
// LEARNING ACTIVITY
// ==========================================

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

                date.getDate() -
                days +
                index +
                1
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


// ==========================================
// SMART LEARNING RECOMMENDATIONS
// ==========================================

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


    // Continue unfinished subjects

    if (unfinished.length) {

        recommendations.push(

            `Continue ${unfinished[0].name}. ` +

            `You have completed ` +

            `${unfinished[0].percentage}% ` +

            `of its lessons.`
        );

    } else if (!data.completedLessons) {

        recommendations.push(

            "Choose a programming subject " +

            "and complete your first lesson."
        );
    }


    // Quiz recommendations

    if (data.quiz.available) {

        if (data.quiz.total === 0) {

            recommendations.push(

                "Try a practice quiz to check " +

                "your understanding."
            );

        } else if (

            data.quiz.accuracy !== null &&

            data.quiz.accuracy < 70

        ) {

            recommendations.push(

                "Review incorrect quiz answers " +

                "before trying another quiz."
            );
        }
    }


    // Coding challenge recommendations

    if (

        data.challenges.available &&

        data.challenges.completed === 0

    ) {

        recommendations.push(

            "Try an easy coding challenge " +

            "to apply what you have learned."
        );
    }


    // Tutor recommendations

    if (

        data.tutor.available &&

        data.tutor.sessions === 0

    ) {

        recommendations.push(

            "Use Programming Tutor when you need help " +

            "understanding a programming concept."
        );
    }


    // Personal notes recommendations

    if (data.totalNotes === 0) {

        recommendations.push(

            "Create personal notes to remember " +

            "important programming concepts."
        );
    }


    // Bookmark recommendations

    if (data.totalBookmarks === 0) {

        recommendations.push(

            "Bookmark useful lessons for " +

            "quick revision."
        );
    }


    // Default recommendation

    if (!recommendations.length) {

        recommendations.push(

            "Continue practicing at a comfortable " +

            "pace and revise topics when needed."
        );
    }

    return recommendations;
}


// ==========================================
// ACCOUNT-BASED ADVANCED ANALYTICS
// ==========================================

export function getAdvancedAnalytics(

    period = "30",

    options = {}

) {

    if (!["7", "30", "all"].includes(period)) {

        throw new Error("Invalid date filter.");
    }


    // Current account storage sources

    const quizSource = readRecords(
        options.getQuizHistory
    );

    const challengeSource = readRecords(
        options.getChallenges
    );

    const tutor = readRecords(
        options.getTutorSessions
    );

    const roadmaps = readRecords(
        options.getRoadmaps
    );

    const reviews = readRecords(
        options.getReviews
    );


    // Core learning analytics

    const base = getLearningAnalytics({

        getProgress: options.getProgress,

        getNotes: options.getNotes,

        getBookmarks: options.getBookmarks,

        getQuizHistory: quizSource.available

            ? () => quizSource.records

            : undefined
    });


    // Filter quizzes

    const quizzes = quizSource.records.filter(

        item => inPeriod(
            item.completedAt,
            period
        )
    );


    // Filter challenges

    const challenges = challengeSource.records;

    const completedChallenges = challenges.filter(

        item =>

            item.completed &&

            inPeriod(
                item.completedAt,
                period
            )
    );


    // Filter tutor sessions

    const filteredTutor = tutor.records.filter(

        item => inPeriod(
            item.createdAt,
            period
        )
    );


    // Filter code reviews

    const filteredReviews = reviews.records.filter(

        item => inPeriod(
            item.createdAt,
            period
        )
    );


    // Build learning activity events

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


    // Available activity sources

    const activityAvailable =

        quizSource.available ||

        challengeSource.available ||

        tutor.available ||

        reviews.available;


    // Complete analytics report

    const data = {

        period,

        generatedAt: new Date().toISOString(),


        // Lesson statistics

        totalLessons: base.totalLessons,

        completedLessons: base.completedLessons,

        remainingLessons: base.remainingLessons,

        overallProgress: base.overallProgress,

        totalSubjects: base.totalSubjects,

        completedSubjects: base.completedSubjects,

        totalNotes: base.totalNotes,

        totalBookmarks: base.totalBookmarks,

        subjectProgress: base.subjectProgress,


        // Achievements

        achievements: base.achievements.filter(

            item => quizSource.available ||

                ![
                    "first-quiz",
                    "ten-quizzes",
                    "perfect-score"
                ].includes(item.id)
        ),


        // Quiz statistics

        quiz: calculateQuizStats(

            quizzes,

            quizSource.available
        ),


        // Challenge statistics

        challenges: {

            available: challengeSource.available,

            total: challenges.length,

            completed: completedChallenges.length,

            pending: challenges.filter(

                item => !item.completed

            ).length,

            easy: completedChallenges.filter(

                item =>

                    item.difficulty === "Easy"

            ).length,

            medium: completedChallenges.filter(

                item =>

                    item.difficulty === "Medium"

            ).length,

            hard: completedChallenges.filter(

                item =>

                    item.difficulty === "Hard"

            ).length
        },


        // AI Tutor statistics

        tutor: {

            available: tutor.available,

            sessions: filteredTutor.length,

            interactions: tutor.records.reduce(

                (sum, item) =>

                    sum + number(item.interactions),

                0
            )
        },


        // Roadmap statistics

        roadmaps: {

            available: roadmaps.available,

            total: roadmaps.records.length
        },


        // Code review statistics

        reviews: {

            available: reviews.available,

            total: filteredReviews.length
        },


        // Learning activity

        activityAvailable,

        activity: calculateActivity(
            events,
            period
        ),


        // Account storage availability

        sources: {

            progress: true,

            notes: true,

            bookmarks: true,

            quizzes: quizSource.available,

            challenges: challengeSource.available,

            tutor: tutor.available,

            roadmaps: roadmaps.available,

            reviews: reviews.available
        }
    };


    return {

        ...data,

        recommendations: getRecommendations(data)
    };
}
