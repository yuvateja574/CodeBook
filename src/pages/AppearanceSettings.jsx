
import { useState, useEffect } from "react";

import {
    Palette,
    Save,
    RefreshCw,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import {
    usePreferencesStorage
} from "../hooks/usePreferencesStorage.js";

import {
    DEFAULT_PREFERENCES
} from "../services/accountPreferencesStorage.js";

import "../styles/appearance-settings.css";


const themes = [
    {
        id: "vs-dark",
        name: "Dark",
        background: "#111827",
        color: "#e2e8f0"
    },
    {
        id: "vs",
        name: "Light",
        background: "#ffffff",
        color: "#1e293b"
    },
    {
        id: "hc-black",
        name: "High Contrast",
        background: "#000000",
        color: "#ffffff"
    }
];

const sampleCode = `# Welcome to CodeBook

def greet(name):
    print("Hello, " + name)

greet("Developer")

# Keep learning and coding!`;


export default function AppearanceSettings() {

    const {
        getPreferences,
        savePreferences,
        resetPreferences
    } = usePreferencesStorage();

    const [preferences, setPreferences] = useState({
        ...DEFAULT_PREFERENCES
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [ready, setReady] = useState(false);

    useEffect(() => {

        try {

            setPreferences(getPreferences());
            setReady(true);
            setError("");

        } catch {

            setError(
                "Unable to load saved preferences. You can restore defaults."
            );
        }

    }, [getPreferences]);


    function update(key, value) {

        setPreferences(previous => ({
            ...previous,
            [key]: value
        }));

        setMessage("");
    }


    function handleSave() {

        try {

            const saved = savePreferences(preferences);

            window.dispatchEvent(
    new Event("codebook-preferences-changed")
);

            setPreferences(saved);
            setMessage("Preferences saved successfully.");
            setError("");

        } catch {

            setError("Unable to save preferences.");
            setMessage("");
        }
    }


    function handleReset() {

        try {

            setPreferences(resetPreferences());
            window.dispatchEvent(
    new Event("codebook-preferences-changed")
);
            setReady(true);
            setMessage("Default preferences restored.");
            setError("");

        } catch {

            setError("Unable to restore defaults.");
            setMessage("");
        }
    }


    const selectedTheme = themes.find(
        theme => theme.id === preferences.editorTheme
    ) || themes[0];


    return (

        <div className="appearance-page">

            <header className="appearance-header">

                <div className="appearance-icon">
                    <Palette size={28} />
                </div>

                <div>
                    <h1>Appearance Settings</h1>
                    <p>
                        Personalize your CodeBook editor.
                    </p>
                </div>

            </header>


            <section className="appearance-panel">

                <h2>Editor Theme</h2>

                <p>Choose your preferred editor appearance.</p>

                <div className="appearance-themes">

                    {themes.map(theme => (

                        <button
                            key={theme.id}
                            type="button"
                            aria-pressed={
                                preferences.editorTheme === theme.id
                            }
                            className={
                                "appearance-theme " +
                                (
                                    preferences.editorTheme === theme.id
                                        ? "selected"
                                        : ""
                                )
                            }
                            onClick={() =>
                                update("editorTheme", theme.id)
                            }
                        >

                            <div
                                className="appearance-theme-preview"
                                style={{
                                    background: theme.background,
                                    color: theme.color
                                }}
                            >
                                <span>def hello():</span>
                                <span>    print("Hello")</span>
                                <span>hello()</span>
                            </div>

                            <strong>{theme.name}</strong>

                        </button>

                    ))}

                </div>

            </section>


            <section className="appearance-panel">

                <div className="appearance-setting-row">

                    <div>
                        <h2>Editor Font Size</h2>
                        <p>Adjust the size of your code text.</p>
                    </div>

                    <strong className="appearance-value">
                        {preferences.editorFontSize}px
                    </strong>

                </div>

                <input
                    aria-label="Editor font size"
                    className="appearance-range"
                    type="range"
                    min="12"
                    max="28"
                    step="1"
                    value={preferences.editorFontSize}
                    onChange={event =>
                        update(
                            "editorFontSize",
                            Number(event.target.value)
                        )
                    }
                />

                <div className="appearance-range-labels">
                    <span>12px</span>
                    <span>20px</span>
                    <span>28px</span>
                </div>

            </section>


            <section className="appearance-panel">

                <h2>Editor Options</h2>

                <label className="appearance-setting-row">

                    <div>
                        <h3>Minimap</h3>
                        <p>Display a small overview of your code.</p>
                    </div>

                    <input
                        type="checkbox"
                        checked={preferences.minimap}
                        onChange={event =>
                            update("minimap", event.target.checked)
                        }
                    />

                </label>

                <label className="appearance-setting-row">

                    <div>
                        <h3>Word Wrap</h3>
                        <p>Wrap long lines inside the editor.</p>
                    </div>

                    <input
                        type="checkbox"
                        checked={preferences.wordWrap}
                        onChange={event =>
                            update("wordWrap", event.target.checked)
                        }
                    />

                </label>

            </section>


            <section className="appearance-panel">

                <h2>Live Editor Preview</h2>

                <div
                    className="appearance-code-preview"
                    style={{
                        background: selectedTheme.background,
                        color: selectedTheme.color
                    }}
                >

                    <pre
                        style={{
                            fontSize: preferences.editorFontSize,
                            whiteSpace: preferences.wordWrap
                                ? "pre-wrap"
                                : "pre",
                            overflowWrap: preferences.wordWrap
                                ? "anywhere"
                                : "normal"
                        }}
                    >
                        {sampleCode}
                    </pre>

                    {preferences.minimap && (

                        <pre
                            aria-hidden="true"
                            className="appearance-minimap"
                        >
                            {sampleCode}
                        </pre>

                    )}

                </div>

            </section>


            {message && (

                <div
                    className="appearance-message"
                    role="status"
                >
                    <CheckCircle size={18} />
                    {message}
                </div>

            )}

            {error && (

                <div
                    className="appearance-error"
                    role="alert"
                >
                    <AlertCircle size={18} />
                    {error}
                </div>

            )}


            <div className="appearance-actions">

                <button
                    className="appearance-save"
                    onClick={handleSave}
                    disabled={!ready}
                >
                    <Save size={18} />
                    Save Preferences
                </button>

                <button
                    className="appearance-reset"
                    onClick={handleReset}
                >
                    <RefreshCw size={18} />
                    Restore Defaults
                </button>

            </div>

        </div>
    );
}
