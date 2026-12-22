import { subjects } from "../data/subjects";
import { getLessonMetadata } from "../data/lessons/metadata.js";
import { getNotes } from "./notesStorage";
import { getBookmarks } from "./bookmarkStorage";
import { getQuizHistory } from "./quizStorage";

// Read completed lessons
export function getCompletedLessons() {
    const data = JSON.parse(
        localStorage.getItem("codebook-progress") || "[]"
    );

    if (!Array.isArray(data)) {
        throw new Error("Invalid learning progress data.");
    }

    return data;
}

// Subject-wise progress
export function getSubjectProgress() {

    const completed = new Set(getCompletedLessons());

    return subjects.map(subject => {

        const lessons = getLessonMetadata(subject.id);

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
                    completedCount / lessons.length * 100
                )
                : 0
        };
    });
}

// Quiz performance
export function getQuizPerformance() {

    const history = getQuizHistory();

    const totalQuestions = history.reduce(
        (sum, quiz) => sum + quiz.totalQuestions,
        0
    );

    const correctAnswers = history.reduce(
        (sum, quiz) => sum + quiz.correctAnswers,
        0
    );

    const averageScore = history.length
        ? Math.round(
            history.reduce(
                (sum, quiz) => sum + quiz.percentage,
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
                correctAnswers / totalQuestions * 100
            )
            : 0,

        bestScore: history.reduce(
            (best, quiz) =>
                Math.max(best, quiz.percentage),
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

// Achievement system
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
            Math.round(item.current / item.target * 100)
        )
    }));
}

// Complete analytics report
export function getLearningAnalytics() {

    const subjectProgress = getSubjectProgress();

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
                completedLessons / totalLessons * 100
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

        totalNotes: getNotes().length,

        totalBookmarks: getBookmarks().length,

        subjectProgress,

        quiz: getQuizPerformance()
    };

    return {
        ...stats,
        achievements: getAchievements(stats)
    };
}