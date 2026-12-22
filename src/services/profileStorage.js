const STORAGE_KEY = "codebook-profile-v1";

export const AVATAR_COLORS = [
    "#8b5cf6",
    "#3b82f6",
    "#16a34a",
    "#ea580c",
    "#db2777",
    "#0d9488"
];

export const SKILL_LEVELS = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

export const DEFAULT_PROFILE = {
    name: "Developer",
    bio: "",
    skillLevel: "Beginner",
    learningGoal: "Full Stack Development",
    dailyTarget: 60,
    preferredLanguages: [],
    avatarColor: "#8b5cf6",
    createdAt: null,
    updatedAt: null
};

function normalizeProfile(data = {}) {
    return {
        name: String(data.name || "Developer")
            .trim().slice(0, 50) || "Developer",

        bio: String(data.bio || "").slice(0, 300),

        skillLevel: SKILL_LEVELS.includes(data.skillLevel)
            ? data.skillLevel
            : "Beginner",

        learningGoal: String(data.learningGoal || "")
            .slice(0, 150),

        dailyTarget: [15, 30, 45, 60, 90, 120]
            .includes(Number(data.dailyTarget))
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

        avatarColor: AVATAR_COLORS.includes(data.avatarColor)
            ? data.avatarColor
            : "#8b5cf6",

        createdAt: data.createdAt || null,
        updatedAt: data.updatedAt || null
    };
}

export function getProfile() {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
        return {
            ...DEFAULT_PROFILE,
            preferredLanguages: []
        };
    }

    const data = JSON.parse(raw);

    if (!data || typeof data !== "object" ||
        Array.isArray(data)) {
        throw new Error("Invalid profile data.");
    }

    return normalizeProfile(data);
}

export function saveProfile(profile) {
    const now = new Date().toISOString();

    const updated = normalizeProfile({
        ...profile,
        createdAt: profile.createdAt || now,
        updatedAt: now
    });

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
    );

    return updated;
}

export function resetProfile() {
    localStorage.removeItem(STORAGE_KEY);

    return getProfile();
}

export function getInitials(name) {
    return String(name || "Developer")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join("") || "D";
}