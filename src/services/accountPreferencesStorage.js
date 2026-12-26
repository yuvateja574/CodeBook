
export const PREFERENCES_KEY =
    "codebook-preferences-v1";

export const DEFAULT_PREFERENCES = Object.freeze({

    editorTheme: "vs-dark",

    editorFontSize: 16,

    minimap: true,

    wordWrap: false

});


// ==========================================
// VALIDATE PREFERENCES
// ==========================================

export function normalizePreferences(value = {}) {

    if (
        !value ||
        typeof value !== "object" ||
        Array.isArray(value)
    ) {
        throw new Error("Invalid preferences.");
    }

    return {

        editorTheme: [
            "vs-dark",
            "vs",
            "hc-black"
        ].includes(value.editorTheme)

            ? value.editorTheme

            : DEFAULT_PREFERENCES.editorTheme,


        editorFontSize:

            Number.isInteger(value.editorFontSize) &&
            value.editorFontSize >= 12 &&
            value.editorFontSize <= 28

                ? value.editorFontSize

                : DEFAULT_PREFERENCES.editorFontSize,


        minimap:

            typeof value.minimap === "boolean"

                ? value.minimap

                : DEFAULT_PREFERENCES.minimap,


        wordWrap:

            typeof value.wordWrap === "boolean"

                ? value.wordWrap

                : DEFAULT_PREFERENCES.wordWrap

    };

}


// ==========================================
// ACCOUNT STORAGE SERVICE
// ==========================================

export function createPreferencesStorageService(storage) {

    if (
        !storage ||
        typeof storage.getItem !== "function" ||
        typeof storage.setJSON !== "function" ||
        typeof storage.removeItem !== "function"
    ) {
        throw new Error("Invalid account storage.");
    }


    // ======================================
    // GET PREFERENCES
    // ======================================

    function getPreferences() {

        const raw = storage.getItem(PREFERENCES_KEY);

        if (raw === null) {

            return { ...DEFAULT_PREFERENCES };

        }

        return normalizePreferences(
            JSON.parse(raw)
        );

    }


    // ======================================
    // SAVE PREFERENCES
    // ======================================

    function savePreferences(preferences) {

        if (
            !preferences ||
            typeof preferences !== "object" ||
            Array.isArray(preferences)
        ) {
            throw new Error("Invalid preferences.");
        }

        const updated = normalizePreferences({

            ...getPreferences(),

            ...preferences

        });

        storage.setJSON(
            PREFERENCES_KEY,
            updated
        );

        return updated;

    }


    // ======================================
    // UPDATE SINGLE PREFERENCE
    // ======================================

    function updatePreference(key, value) {

        if (!Object.hasOwn(DEFAULT_PREFERENCES, key)) {

            throw new Error("Unknown preference.");

        }

        return savePreferences({

            [key]: value

        });

    }


    // ======================================
    // RESET PREFERENCES
    // ======================================

    function resetPreferences() {

        storage.removeItem(PREFERENCES_KEY);

        return { ...DEFAULT_PREFERENCES };

    }


    // ======================================
    // CHECK SAVED PREFERENCES
    // ======================================

    function hasPreferences() {

        return storage.getItem(
            PREFERENCES_KEY
        ) !== null;

    }


    return Object.freeze({

        getPreferences,

        savePreferences,

        updatePreference,

        resetPreferences,

        hasPreferences

    });

}
