
import { subjects } from "../data/subjects";

import {
    getLessonMetadata
} from "../data/lessons/metadata.js";


// ==========================================
// STORAGE VALIDATION
// ==========================================

function readArray(reader, name) {

    if (typeof reader !== "function") {

        throw new Error(
            `${name} storage is not connected.`
        );
    }

    const data = reader();

    if (!Array.isArray(data)) {

        throw new Error(
            `Invalid ${name} data.`
        );
    }

    return data;
}


// ==========================================
// COMPLETED LESSONS
// ==========================================

export function getCompletedLessons(options = {}) {

    return [...new Set(

        readArray(
            options.getProgress,
            "learning progress"
        )

    )];
}


// ==========================================
// SUBJECT-WISE PROGRESS
// ==========================================

export function getSubjectProgress(options = {}) {

    const completed = new Set(

        getCompletedLessons(options)
    );

    return subjects.map(subject => {

        const lessons = getLessonMetadata(
            subject.id
        );

        const completedCount = lessons.filter(

            lesson => completed.has(lesson.id)

        ).length;

        return {

            id: subject.id,

            name: subject.name,

            color: subject.color,

            total: lessons.length,

            completed: completedCount,

            percentage: lessons.length

                ? Math.round(

                    completedCount /
                    lessons.length * 100

                )

                : 0
        };
    });
}


// ==========================================
// QUIZ PERFORMANCE
// ==========================================

export function getQuizPerformance(options = {}) {

    // Quiz storage is not yet account-specific.
    // Do not read shared quiz data automatically.

    const history =

        typeof options.getQuizHistory === "function"

            ? readArray(
                options.getQuizHistory,
                "quiz history"
            )

            : [];

    const totalQuestions = history.reduce(

        (sum, quiz) =>
            sum + (Number(quiz.totalQuestions) || 0),

        0
    );

    const correctAnswers = history.reduce(

        (sum, quiz) =>
            sum + (Number(quiz.correctAnswers) || 0),

        0
    );

    const averageScore = history.length

        ? Math.round(

            history.reduce(

                (sum, quiz) =>
                    sum + (Number(quiz.percentage) || 0),

                0

            ) / history.length

        )

        : 0;

    return {

        totalQuizzes: history.length,

        totalQuestions,

        correctAnswers,

        averageScore,

        accuracy: totalQuestions

            ? Math.round(

                correctAnswers /
                totalQuestions * 100

            )

            : 0,

        bestScore: history.reduce(

            (best, quiz) =>

                Math.max(
                    best,
                    Number(quiz.percentage) || 0
                ),

            0
        ),

        recentQuizzes: [...history]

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
// ACHIEVEMENT SYSTEM
// ==========================================

export function getAchievements(stats) {

    const achievements = [

        {

            id: "first-lesson",

            icon: "📖",

            title: "First Step",

            description: "Complete your first lesson",

            target: 1,

            current: stats.completedLessons
        },

        {

            id: "ten-lessons",

            icon: "🌱",

            title: "Growing Developer",

            description: "Complete 10 lessons",

            target: 10,

            current: stats.completedLessons
        },

        {

            id: "fifty-lessons",

            icon: "💻",

            title: "Dedicated Learner",

            description: "Complete 50 lessons",

            target: 50,

            current: stats.completedLessons
        },

        {

            id: "hundred-lessons",

            icon: "🏆",

            title: "Code Explorer",

            description: "Complete 100 lessons",

            target: 100,

            current: stats.completedLessons
        },

        {

            id: "first-quiz",

            icon: "🎯",

            title: "Quiz Starter",

            description: "Complete your first quiz",

            target: 1,

            current: stats.quiz.totalQuizzes
        },

        {

            id: "ten-quizzes",

            icon: "🎓",

            title: "Quiz Explorer",

            description: "Complete 10 quizzes",

            target: 10,

            current: stats.quiz.totalQuizzes
        },

        {

            id: "perfect-score",

            icon: "⭐",

            title: "Perfect Score",

            description: "Score 100% in a quiz",

            target: 100,

            current: stats.quiz.bestScore
        },

        {

            id: "notes",

            icon: "📝",

            title: "Notebook Creator",

            description: "Create 5 personal notes",

            target: 5,

            current: stats.totalNotes
        },

        {

            id: "bookmarks",

            icon: "🔖",

            title: "Knowledge Collector",

            description: "Save 10 bookmarks",

            target: 10,

            current: stats.totalBookmarks
        },

        {

            id: "subject-master",

            icon: "🚀",

            title: "Subject Finisher",

            description: "Complete an entire subject",

            target: 1,

            current: stats.completedSubjects
        }
    ];

    return achievements.map(item => ({

        ...item,

        unlocked: item.current >= item.target,

        percentage: Math.min(

            100,

            Math.round(

                item.current /
                item.target * 100
            )
        )
    }));
}


// ==========================================
// COMPLETE ACCOUNT ANALYTICS
// ==========================================

export function getLearningAnalytics(options = {}) {

    const subjectProgress = getSubjectProgress(
        options
    );

    const notes = readArray(

        options.getNotes,

        "personal notes"
    );

    const bookmarks = readArray(

        options.getBookmarks,

        "bookmarks"
    );

    const totalLessons = subjectProgress.reduce(

        (sum, subject) => sum + subject.total,

        0
    );

    const completedLessons = subjectProgress.reduce(

        (sum, subject) => sum + subject.completed,

        0
    );

    const stats = {

        totalSubjects: subjects.length,

        totalLessons,

        completedLessons,

        remainingLessons:

            totalLessons - completedLessons,

        overallProgress: totalLessons

            ? Math.round(

                completedLessons /
                totalLessons * 100

            )

            : 0,

        startedSubjects: subjectProgress.filter(

            subject => subject.completed > 0

        ).length,

        completedSubjects: subjectProgress.filter(

            subject =>

                subject.total > 0 &&

                subject.completed === subject.total

        ).length,

        totalNotes: notes.length,

        totalBookmarks: bookmarks.length,

        subjectProgress,

        quiz: getQuizPerformance(options),

        quizAvailable:

            typeof options.getQuizHistory === "function"
    };

    return {

        ...stats,

        achievements: getAchievements(stats)
    };
}
