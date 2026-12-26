
import {
    getRoadmapProgress,
    toggleRoadmapTopic,
    resetRoadmapProgress
} from "./roadmapStorage.js";

const STORAGE_KEY = "codebook-roadmaps-v1";

const MAX_ROADMAPS = 30;


// ==========================================
// ROADMAP VALIDATION
// ==========================================

function isValidRoadmap(roadmap) {

    return roadmap !== null &&

        typeof roadmap === "object" &&

        typeof roadmap.id === "string" &&

        roadmap.id.length > 0 &&

        typeof roadmap.title === "string" &&

        Array.isArray(roadmap.phases) &&

        roadmap.phases.every(phase =>

            phase !== null &&

            typeof phase === "object" &&

            Array.isArray(phase.topics) &&

            phase.topics.every(topic =>

                topic !== null &&

                typeof topic === "object" &&

                !Array.isArray(topic)
            )
        );
}


// ==========================================
// ACCOUNT ROADMAP STORAGE SERVICE
// ==========================================

export function createRoadmapStorageService(storage) {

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
    // GET SAVED ROADMAPS
    // ======================================

    function getRoadmaps() {

        const raw = storage.getItem(STORAGE_KEY);

        if (raw === null) {

            return [];
        }

        const roadmaps = JSON.parse(raw);

        if (
            !Array.isArray(roadmaps) ||
            !roadmaps.every(isValidRoadmap)
        ) {

            throw new Error(
                "Invalid account roadmap data."
            );
        }

        return roadmaps;
    }


    // ======================================
    // SAVE ALL ROADMAPS
    // ======================================

    function saveRoadmaps(roadmaps) {

        if (
            !Array.isArray(roadmaps) ||
            !roadmaps.every(isValidRoadmap)
        ) {

            throw new Error(
                "Invalid roadmap records."
            );
        }

        const updated = roadmaps.slice(
            0,
            MAX_ROADMAPS
        );

        storage.setJSON(

            STORAGE_KEY,

            updated
        );

        return updated;
    }


    // ======================================
    // SAVE INDIVIDUAL ROADMAP
    // ======================================

    function saveRoadmap(roadmap) {

        if (!isValidRoadmap(roadmap)) {

            throw new Error(
                "Invalid learning roadmap."
            );
        }

        const updated = {

            ...roadmap,

            updatedAt: new Date().toISOString()
        };

        const roadmaps = [

            updated,

            ...getRoadmaps().filter(

                item => item.id !== updated.id
            )
        ];

        return saveRoadmaps(roadmaps);
    }


    // ======================================
    // GET ROADMAP BY ID
    // ======================================

    function getRoadmapById(id) {

        return getRoadmaps().find(

            item => item.id === id

        ) || null;
    }


    // ======================================
    // DELETE ROADMAP
    // ======================================

    function deleteRoadmap(id) {

        const roadmaps = getRoadmaps().filter(

            item => item.id !== id
        );

        return saveRoadmaps(roadmaps);
    }


    // ======================================
    // CLEAR ACCOUNT ROADMAPS
    // ======================================

    function clearRoadmaps() {

        storage.removeItem(STORAGE_KEY);

        return [];
    }


    // ======================================
    // SEARCH ROADMAPS
    // ======================================

    function searchRoadmaps(query = "") {

        const text = String(query)
            .trim()
            .toLowerCase();

        return getRoadmaps().filter(roadmap =>

            [
                roadmap.title,

                roadmap.goal,

                roadmap.description,

                roadmap.level

            ].some(value =>

                String(value || "")
                    .toLowerCase()
                    .includes(text)
            )
        );
    }


    // ======================================
    // ROADMAP STATISTICS
    // ======================================

    function getRoadmapStatistics() {

        const roadmaps = getRoadmaps();

        const progress = roadmaps.map(
            getRoadmapProgress
        );

        const totalTopics = progress.reduce(

            (sum, item) => sum + item.total,

            0
        );

        const completedTopics = progress.reduce(

            (sum, item) => sum + item.completed,

            0
        );

        const completedRoadmaps = progress.filter(

            item =>
                item.total > 0 &&
                item.percentage === 100

        ).length;

        return {

            totalRoadmaps: roadmaps.length,

            completedRoadmaps,

            pendingRoadmaps:
                roadmaps.length - completedRoadmaps,

            totalTopics,

            completedTopics,

            remainingTopics:
                totalTopics - completedTopics,

            overallProgress: totalTopics

                ? Math.round(
                    completedTopics /
                    totalTopics * 100
                )

                : 0
        };
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getRoadmaps,

        saveRoadmaps,

        saveRoadmap,

        getRoadmapById,

        deleteRoadmap,

        clearRoadmaps,

        searchRoadmaps,

        getRoadmapProgress,

        toggleRoadmapTopic,

        resetRoadmapProgress,

        getRoadmapStatistics
    });
}
