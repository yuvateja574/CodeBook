import { rememberRemovals } from "./autoUploadJournal.js";
const PREFIX = "codebook-account-v1";

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Create a storage namespace
export function createAccountStorage({
    userId = null,
    isDesktop = false
} = {}) {

    if (
        userId !== null &&
        !UUID_PATTERN.test(userId)
    ) {
        throw new Error("Invalid account ID.");
    }

    const scope = userId
    ? `user:${userId.toLowerCase()}`
    : isDesktop
        ? "desktop"
        : "guest";

    function getKey(key) {

        if (
            typeof key !== "string" ||
            !key.startsWith("codebook-")
        ) {
            throw new Error("Invalid storage key.");
        }

        // Preserve existing desktop and guest data
        if (scope === "desktop" || scope === "guest") {
            return key;
        }

        return `${PREFIX}:${scope}:${key}`;
    }

    function track(key, next) {
        if (!scope.startsWith("user:")) return;

        rememberRemovals(
            key,
            localStorage.getItem(getKey(key)),
            next,
            (marker, value) =>
                localStorage.setItem(getKey(marker), value)
        );
    }

    return Object.freeze({

        scope,

        getKey,

        getItem(key) {
            return localStorage.getItem(
                getKey(key)
            );
        },

        setItem(key, value) {
            track(key, String(value));
            localStorage.setItem(
                getKey(key),
                value
            );
        },

        removeItem(key) {
            track(key, null);
            localStorage.removeItem(
                getKey(key)
            );
        },

        getJSON(key, fallback = null) {

            const stored = localStorage.getItem(
                getKey(key)
            );

            if (stored === null) {
                return fallback;
            }

            return JSON.parse(stored);
        },

        setJSON(key, value) {
            track(key, JSON.stringify(value));

            localStorage.setItem(
                getKey(key),
                JSON.stringify(value)
            );

            return value;
        }

    });
}