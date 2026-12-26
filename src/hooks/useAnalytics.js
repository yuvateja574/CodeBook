
import {
    useCallback
} from "react";

import {
    useProgressStorage
} from "./useProgressStorage.js";

import {
    useNotesStorage
} from "./useNotesStorage.js";

import {
    useBookmarksStorage
} from "./useBookmarksStorage.js";

import {
    useQuizStorage
} from "./useQuizStorage.js";

import {
    getLearningAnalytics,
    getSubjectProgress,
    getCompletedLessons,
    getQuizPerformance
} from "../services/analyticsEngine.js";


// ==========================================
// ACCOUNT ANALYTICS HOOK
// ==========================================

export function useAnalytics() {

    const {
        getProgress
    } = useProgressStorage();

    const {
        getNotes
    } = useNotesStorage();

    const {
        getBookmarks
    } = useBookmarksStorage();

    const {
        getQuizHistory
    } = useQuizStorage();


    // ======================================
    // COMPLETE LEARNING ANALYTICS
    // ======================================

    const getAnalytics = useCallback(() => {

        return getLearningAnalytics({

            getProgress,

            getNotes,

            getBookmarks,

            getQuizHistory
        });

    }, [

        getProgress,

        getNotes,

        getBookmarks,

        getQuizHistory
    ]);


    // ======================================
    // SUBJECT PROGRESS
    // ======================================

    const getSubjects = useCallback(() => {

        return getSubjectProgress({

            getProgress
        });

    }, [getProgress]);


    // ======================================
    // COMPLETED LESSONS
    // ======================================

    const getCompleted = useCallback(() => {

        return getCompletedLessons({

            getProgress
        });

    }, [getProgress]);


    // ======================================
    // ACCOUNT QUIZ PERFORMANCE
    // ======================================

    const getQuizStats = useCallback(() => {

        return getQuizPerformance({

            getQuizHistory
        });

    }, [getQuizHistory]);


    // ======================================
    // PUBLIC ANALYTICS METHODS
    // ======================================

    return {

        getAnalytics,

        getSubjects,

        getCompleted,

        getQuizStats,

        quizAvailable: true
    };
}
