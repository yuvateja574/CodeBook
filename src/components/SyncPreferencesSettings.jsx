import CloudAIReadinessSettings from "./CloudAIReadinessSettings.jsx";
import { UnifiedAutoSyncSettings } from "../context/UnifiedAutoSyncContext.jsx";
import {
    useEffect,
    useState
} from "react";

import {

    Cloud,

    RefreshCw,

    ShieldCheck,

    Save,

    RotateCcw

} from "lucide-react";

import {
    useAutomaticPreview
} from "../context/AutomaticPreviewContext.jsx";

import "./SyncPreferencesSettings.css";

const INTERVALS = [
    1, 5, 10, 15, 30, 60
];

const formatTime = value =>
    value
        ? new Date(value).toLocaleString()
        : "—";

export default function SyncPreferencesSettings() {

    const {

        available,

        settings,

        status,

        save,

        reset,

        checkNow

    } = useAutomaticPreview();

    const [draft, setDraft] =
        useState(settings.preferences);

    const [message, setMessage] =
        useState("");

    const [error, setError] =
        useState("");

    useEffect(() => {

        setDraft(settings.preferences);

    }, [settings.preferences]);

    function update(key, value) {

        setDraft(old => ({

            ...old,

            [key]: value
        }));

        setMessage("");
        setError("");
    }

    function action(fn, success) {

        setError("");
        setMessage("");

        try {

            fn();

            setMessage(success);

        } catch (err) {

            setError(
                err.message ||
                "Unable to save preferences."
            );
        }
    }

    return (

        <section className="cbsync-panel">

            <header className="cbsync-header">

                <Cloud size={30} />

                <div>

                    <h2>Automatic Cloud Checks</h2>

                    <p>
                        Background comparison of notes,
                        bookmarks and completed lessons.
                    </p>

                </div>

            </header>

            {!available ? (

                <div className="cbsync-notice">
                    Sign in to enable cloud checks.
                </div>

            ) : (

                <>

                    <div className="cbsync-status-grid">

                        <div className="cbsync-status">

                            <RefreshCw size={22} />

                            <span>Scheduler</span>

                            <strong>{status.status}</strong>

                        </div>

                        <div className="cbsync-status">

                            <ShieldCheck size={22} />

                            <span>Mode</span>

                            <strong>Read-only preview</strong>

                        </div>

                        <div className="cbsync-status">

                            <span>Last check</span>

                            <strong>
                                {formatTime(
                                    status.lastCheckedAt
                                )}
                            </strong>

                        </div>

                        <div className="cbsync-status">

                            <span>Next check</span>

                            <strong>
                                {formatTime(
                                    status.nextCheckAt
                                )}
                            </strong>

                        </div>

                    </div>

                    {status.summary && (

                        <div className="cbsync-notice">

                            Local: {status.summary.local} ·{" "}

                            Cloud: {status.summary.cloud} ·{" "}

                            Matching: {status.summary.matching} ·{" "}

                            Conflicts: {status.summary.conflicts}

                        </div>
                    )}

                    {status.status === "error" && (

                        <div
                            className="cbsync-error"
                            role="alert"
                        >

                            Preview failed.
                            Check your connection and account.

                        </div>
                    )}

                    <label className="cbsync-row">

                        <div>

                            <strong>
                                Automatic checks
                            </strong>

                            <p>
                                Preview on startup. Run enabled transfers at the selected interval.
                            </p>

                        </div>

                        <input
                            type="checkbox"
                            checked={draft.automaticPreview}
                            disabled={!settings.ready}
                            onChange={e =>
                                update(
                                    "automaticPreview",
                                    e.target.checked
                                )
                            }
                        />

                    </label>

                    <label className="cbsync-row">

                        <strong>Check interval</strong>

                        <select
                            value={draft.interval}
                            disabled={!settings.ready}
                            onChange={e =>
                                update(
                                    "interval",
                                    Number(e.target.value)
                                )
                            }
                        >

                            {INTERVALS.map(m => (

                                <option
                                    key={m}
                                    value={m * 60000}
                                >

                                    Every {m} min

                                </option>

                            ))}

                        </select>

                    </label>

                    <label className="cbsync-row">

                        <strong>
                            Check when connection returns
                        </strong>

                        <input
                            type="checkbox"
                            checked={draft.checkOnReconnect}
                            disabled={!settings.ready}
                            onChange={e =>
                                update(
                                    "checkOnReconnect",
                                    e.target.checked
                                )
                            }
                        />

                    </label>

                    <div className="cbsync-notice">

                        <ShieldCheck size={20} />

                        <span>
                            The preview is read-only. Enabled transfers below run separately in sequence. Deletions and progress resets require manual review.
                        </span>

                    </div>

                    <div className="cbsync-actions">

                        <button
                            className="cbsync-primary"
                            disabled={!settings.ready}
                            onClick={() =>
                                action(
                                    () => save(draft),
                                    "Preferences saved."
                                )
                            }
                        >

                            <Save size={17} />

                            Save Preferences

                        </button>

                        <button
                            onClick={() =>
                                action(
                                    reset,
                                    "Defaults restored."
                                )
                            }
                        >

                            <RotateCcw size={17} />

                            Reset Defaults

                        </button>

                        <button
                            disabled={
                                !settings.ready ||
                                status.checking
                            }
                            onClick={() =>
                                void checkNow()
                            }
                        >

                            <RefreshCw size={17} />

                            Check Preview Now

                        </button>

                    </div>

                </>
            )}

            {settings.error && (

                <div
                    className="cbsync-error"
                    role="alert"
                >
                    {settings.error}
                </div>
            )}

            {error && (

                <div
                    className="cbsync-error"
                    role="alert"
                >
                    {error}
                </div>
            )}

            {message && (

                <div
                    className="cbsync-success"
                    role="status"
                >
                    {message}
                </div>
            )}

        <UnifiedAutoSyncSettings />
        <CloudAIReadinessSettings />
        </section>
    );
}
