
import {
    DEFAULT_SYNC_INTERVAL,
    validateSyncInterval
} from "./syncSchedulerService.js";

export const SYNC_PREFERENCES_KEY =
    "codebook-sync-preferences-v1";

export const DEFAULT_SYNC_PREFERENCES =
    Object.freeze({

        automaticPreview: false,

        interval: DEFAULT_SYNC_INTERVAL,

        checkOnReconnect: true,

        showNotifications: true
    });

const ALLOWED_KEYS = Object.keys(
    DEFAULT_SYNC_PREFERENCES
);

// Validate and normalize preferences

export function normalizeSyncPreferences(
    preferences = {}
) {

    if (
        !preferences ||
        typeof preferences !== "object" ||
        Array.isArray(preferences)
    ) {
        throw new Error(
            "Invalid synchronization preferences."
        );
    }

    return {

        automaticPreview:

            preferences.automaticPreview === true,

        interval:

            validateSyncInterval(
                preferences.interval
            )

                ? preferences.interval

                : DEFAULT_SYNC_INTERVAL,

        checkOnReconnect:

            typeof preferences.checkOnReconnect
                === "boolean"

                ? preferences.checkOnReconnect

                : true,

        showNotifications:

            typeof preferences.showNotifications
                === "boolean"

                ? preferences.showNotifications

                : true
    };
}

// Account-specific preferences storage

export function createSyncPreferencesService(
    storage
) {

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

    function isAvailable() {

        return typeof storage.scope === "string" &&

            storage.scope.startsWith("user:");
    }

    function requireAccount() {

        if (!isAvailable()) {

            throw new Error(
                "Sign in to manage cloud preferences."
            );
        }
    }

    function getPreferences() {

        requireAccount();

        const raw = storage.getItem(
            SYNC_PREFERENCES_KEY
        );

        if (raw === null) {

            return {
                ...DEFAULT_SYNC_PREFERENCES
            };
        }

        return normalizeSyncPreferences(
            JSON.parse(raw)
        );
    }

    function savePreferences(updates) {

        requireAccount();

        if (
            !updates ||
            typeof updates !== "object" ||
            Array.isArray(updates)
        ) {

            throw new Error(
                "Invalid preference updates."
            );
        }

        for (const key of Object.keys(updates)) {

            if (!ALLOWED_KEYS.includes(key)) {

                throw new Error(
                    "Unsupported preference."
                );
            }

            if (key === "interval") {

                if (!validateSyncInterval(
                    updates[key]
                )) {

                    throw new Error(
                        "Invalid synchronization interval."
                    );
                }

            } else if (
                typeof updates[key] !== "boolean"
            ) {

                throw new Error(
                    "Invalid preference value."
                );
            }
        }

        const preferences =
            normalizeSyncPreferences({

                ...getPreferences(),

                ...updates
            });

        storage.setJSON(

            SYNC_PREFERENCES_KEY,

            preferences
        );

        return preferences;
    }

    function updatePreference(key, value) {

        return savePreferences({

            [key]: value
        });
    }

    function resetPreferences() {

        requireAccount();

        storage.removeItem(
            SYNC_PREFERENCES_KEY
        );

        return {
            ...DEFAULT_SYNC_PREFERENCES
        };
    }

    function getSchedulerConfig() {

        const preferences = getPreferences();

        return {

            // Saving a preference must not unlock
            // automatic synchronization.

            enabled: false,

            interval: preferences.interval,

            checkOnReconnect:
                preferences.checkOnReconnect,

            mode: "read-only"
        };
    }

    return Object.freeze({

        isAvailable,

        getPreferences,

        savePreferences,

        updatePreference,

        resetPreferences,

        getSchedulerConfig
    });
}
