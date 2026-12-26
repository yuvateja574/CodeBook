
import { useState, useEffect, useMemo } from "react";

import {
    usePreferencesStorage
} from "./usePreferencesStorage.js";

import {
    DEFAULT_PREFERENCES
} from "../services/accountPreferencesStorage.js";


const EDITOR_THEMES = {

    "vs-dark": {
        backgroundColor: "#0f172a",
        color: "#e2e8f0",
        borderColor: "#334155"
    },

    "vs": {
        backgroundColor: "#ffffff",
        color: "#1e293b",
        borderColor: "#cbd5e1"
    },

    "hc-black": {
        backgroundColor: "#000000",
        color: "#ffffff",
        borderColor: "#ffffff"
    }

};


export function useEditorPreferences() {

    const { getPreferences } =
        usePreferencesStorage();

    const [preferences, setPreferences] =
        useState({ ...DEFAULT_PREFERENCES });

    const [error, setError] = useState("");


    // LOAD ACCOUNT PREFERENCES

    useEffect(() => {

        function refreshPreferences() {

            try {

                setPreferences(getPreferences());

                setError("");

            } catch {

                setPreferences({
                    ...DEFAULT_PREFERENCES
                });

                setError(
                    "Unable to load editor preferences."
                );
            }
        }

        refreshPreferences();

        window.addEventListener(
            "storage",
            refreshPreferences
        );

        window.addEventListener(
            "codebook-preferences-changed",
            refreshPreferences
        );

        return () => {

            window.removeEventListener(
                "storage",
                refreshPreferences
            );

            window.removeEventListener(
                "codebook-preferences-changed",
                refreshPreferences
            );
        };

    }, [getPreferences]);


    // GENERATE EDITOR STYLES

    const editorStyle = useMemo(() => {

        const theme =
            EDITOR_THEMES[preferences.editorTheme] ||
            EDITOR_THEMES["vs-dark"];

        return {

            ...theme,

            fontSize: `${preferences.editorFontSize}px`,

            fontFamily: "Consolas, monospace",

            lineHeight: 1.7,

            whiteSpace: preferences.wordWrap
                ? "pre-wrap"
                : "pre",

            overflowWrap: preferences.wordWrap
                ? "anywhere"
                : "normal",

            overflowX: "auto",

            tabSize: 4

        };

    }, [preferences]);


    return {

        preferences,

        editorStyle,

        editorTheme: preferences.editorTheme,

        editorFontSize: preferences.editorFontSize,

        showMinimap: preferences.minimap,

        wordWrap: preferences.wordWrap,

        error

    };

}
