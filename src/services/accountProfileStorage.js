
import {
    DEFAULT_PROFILE,
    AVATAR_COLORS,
    SKILL_LEVELS,
    getInitials
} from "./profileStorage.js";


// ==========================================
// STORAGE CONFIGURATION
// ==========================================

const STORAGE_KEY = "codebook-profile-v1";

export {
    DEFAULT_PROFILE,
    AVATAR_COLORS,
    SKILL_LEVELS,
    getInitials
};


// ==========================================
// DEFAULT ACCOUNT PROFILE
// ==========================================

function createDefaultProfile() {

    return {

        ...DEFAULT_PROFILE,

        preferredLanguages: []
    };
}


// ==========================================
// NORMALIZE PROFILE DATA
// ==========================================

function normalizeProfile(data = {}) {

    return {

        name: String(
            data.name || "Developer"
        )
            .trim()
            .slice(0, 50) || "Developer",


        bio: String(
            data.bio || ""
        ).slice(0, 300),


        skillLevel: SKILL_LEVELS.includes(
            data.skillLevel
        )

            ? data.skillLevel

            : "Beginner",


        learningGoal: String(
            data.learningGoal || ""
        ).slice(0, 150),


        dailyTarget: [
            15, 30, 45, 60, 90, 120
        ].includes(Number(data.dailyTarget))

            ? Number(data.dailyTarget)

            : 60,


        preferredLanguages:

            Array.isArray(data.preferredLanguages)

                ? [...new Set(

                    data.preferredLanguages.filter(

                        item => typeof item === "string"
                    )

                )].slice(0, 12)

                : [],


        avatarColor: AVATAR_COLORS.includes(
            data.avatarColor
        )

            ? data.avatarColor

            : "#8b5cf6",


        createdAt: data.createdAt || null,

        updatedAt: data.updatedAt || null
    };
}


// ==========================================
// CREATE ACCOUNT PROFILE SERVICE
// ==========================================

export function createProfileService(storage) {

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
    // GET PROFILE
    // ======================================

    function getProfile() {

        const raw = storage.getItem(
            STORAGE_KEY
        );

        if (raw === null) {

            return createDefaultProfile();
        }

        const data = JSON.parse(raw);

        if (

            !data ||

            typeof data !== "object" ||

            Array.isArray(data)

        ) {

            throw new Error(
                "Invalid account profile data."
            );
        }

        return normalizeProfile(data);
    }


    // ======================================
    // SAVE PROFILE
    // ======================================

    function saveProfile(profile) {

        if (

            !profile ||

            typeof profile !== "object" ||

            Array.isArray(profile)

        ) {

            throw new Error(
                "Invalid profile."
            );
        }

        const current = getProfile();

        const now = new Date().toISOString();

        const updated = normalizeProfile({

            ...current,

            ...profile,

            createdAt:
                current.createdAt || now,

            updatedAt: now
        });

        storage.setJSON(

            STORAGE_KEY,

            updated
        );

        return updated;
    }


    // ======================================
    // UPDATE PROFILE FIELD
    // ======================================

    function updateProfileField(field, value) {

        const allowedFields = [

            "name",

            "bio",

            "skillLevel",

            "learningGoal",

            "dailyTarget",

            "preferredLanguages",

            "avatarColor"
        ];

        if (!allowedFields.includes(field)) {

            throw new Error(
                "Invalid profile field."
            );
        }

        return saveProfile({

            [field]: value
        });
    }


    // ======================================
    // RESET CURRENT ACCOUNT PROFILE
    // ======================================

    function resetProfile() {

        storage.removeItem(
            STORAGE_KEY
        );

        return createDefaultProfile();
    }


    // ======================================
    // CHECK SAVED PROFILE
    // ======================================

    function hasProfile() {

        return storage.getItem(
            STORAGE_KEY
        ) !== null;
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getProfile,

        saveProfile,

        updateProfileField,

        resetProfile,

        hasProfile,

        getInitials
    });
}
