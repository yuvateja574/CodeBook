
import {
    useState,
    useEffect
} from "react";

import {
    Cloud,
    Wifi,
    WifiOff,
    RefreshCw,
    ShieldCheck,
    Clock,
    Save,
    RotateCcw,
    Lock
} from "lucide-react";

import {
    useSyncPreferences
} from "../hooks/useSyncPreferences.js";

import {
    useSyncScheduler
} from "../hooks/useSyncScheduler.js";

import {
    DEFAULT_SYNC_PREFERENCES
} from "../services/syncPreferencesStorage.js";

import "./SyncPreferencesSettings.css";

const INTERVALS = [
    1, 5, 10, 15, 30, 60
];

export default function SyncPreferencesSettings() {

    const service = useSyncPreferences();

    const {
        scheduler,
        status
    } = useSyncScheduler();

    const [preferences, setPreferences] =
        useState({
            ...DEFAULT_SYNC_PREFERENCES
        });

    const [online, setOnline] =
        useState(navigator.onLine);

    const [message, setMessage] =
        useState("");

    const [error, setError] =
        useState("");

    const [ready, setReady] =
        useState(false);

    const [checking, setChecking] =
        useState(false);

    const available =
        service.isAvailable();

    useEffect(() => {

        setReady(false);

        setMessage("");

        setError("");

        if (!available) {
            return;
        }

        try {

            setPreferences(
                service.getPreferences()
            );

            setReady(true);

        } catch {

            setError(
                "Unable to load sync preferences. " +
                "Reset preferences to recover."
            );
        }

    }, [service, available]);

    useEffect(() => {

        const handleOnline = () =>
            setOnline(true);

        const handleOffline = () =>
            setOnline(false);

        window.addEventListener(
            "online",
            handleOnline
        );

        window.addEventListener(
            "offline",
            handleOffline
        );

        return () => {

            window.removeEventListener(
                "online",
                handleOnline
            );

            window.removeEventListener(
                "offline",
                handleOffline
            );
        };

    }, []);

    function updatePreference(key, value) {

        setPreferences(previous => ({

            ...previous,

            [key]: value
        }));

        setMessage("");

        setError("");
    }

    function handleSave() {

        setMessage("");

        setError("");

        try {

            const saved =
                service.savePreferences(
                    preferences
                );

            setPreferences(saved);

            setMessage(
                "Synchronization preferences saved."
            );

        } catch {

            setError(
                "Unable to save preferences."
            );
        }
    }

    function handleReset() {

        setMessage("");

        setError("");

        try {

            setPreferences(
                service.resetPreferences()
            );

            setReady(true);

            setMessage(
                "Default preferences restored."
            );

        } catch {

            setError(
                "Unable to reset preferences."
            );
        }
    }

    async function handleCheck() {

        if (
            !scheduler ||
            checking ||
            !online ||
            !ready
        ) {
            return;
        }

        setChecking(true);

        setMessage("");

        setError("");

        try {

            const result =
                await scheduler.checkNow();

            if (result.success) {

                setMessage(
                    "Read-only cloud check completed."
                );

            } else {

                setError(
                    `Cloud check: ${result.status}`
                );
            }

        } catch {

            setError(
                "Unable to check cloud status."
            );

        } finally {

            setChecking(false);
        }
    }

    const lastCheck =
        status?.lastCheckedAt

            ? new Date(
                status.lastCheckedAt
            ).toLocaleString()

            : "Not checked";

    return (

        <section className="cbsync-panel">

            <header className="cbsync-header">

                <Cloud size={30} />

                <div>

                    <h2>
                        Synchronization Preferences
                    </h2>

                    <p>
                        Manage cloud preview settings
                    </p>

                </div>

            </header>

            <div className="cbsync-status-grid">

                <div className="cbsync-status">

                    {online

                        ? <Wifi size={22} />

                        : <WifiOff size={22} />
                    }

                    <span>Connection</span>

                    <strong>
                        {online ? "Online" : "Offline"}
                    </strong>

                </div>

                <div className="cbsync-status">

                    <ShieldCheck size={22} />

                    <span>Cloud mode</span>

                    <strong>Read-only</strong>

                </div>

                <div className="cbsync-status">

                    <RefreshCw size={22} />

                    <span>Scheduler</span>

                    <strong>
                        {status?.status ?? "Unavailable"}
                    </strong>

                </div>

                <div className="cbsync-status">

                    <Clock size={22} />

                    <span>Last check</span>

                    <strong>{lastCheck}</strong>

                </div>

            </div>

            {!available ? (

                <div className="cbsync-notice">

                    Sign in to your CodeBook web
                    account to manage cloud preferences.

                </div>

            ) : (

                <>

                    <label className="cbsync-row">

                        <div>

                            <strong>
                                Automatic preview preference
                            </strong>

                            <p>
                                Save your preference for
                                future automatic checks.
                            </p>

                        </div>

                        <input

                            type="checkbox"

                            disabled={!ready}

                            checked={
                                preferences.automaticPreview
                            }

                            onChange={event =>
                                updatePreference(
                                    "automaticPreview",
                                    event.target.checked
                                )
                            }

                        />

                    </label>

                    <label className="cbsync-row">

                        <div>

                            <strong>
                                Synchronization interval
                            </strong>

                            <p>
                                Preferred time between checks
                            </p>

                        </div>

                        <select

                            disabled={!ready}

                            value={
                                preferences.interval
                            }

                            onChange={event =>
                                updatePreference(
                                    "interval",
                                    Number(event.target.value)
                                )
                            }

                        >

                            {INTERVALS.map(minutes => (

                                <option

                                    key={minutes}

                                    value={minutes * 60000}

                                >

                                    Every {minutes} min

                                </option>

                            ))}

                        </select>

                    </label>

                    <label className="cbsync-row">

                        <div>

                            <strong>
                                Check on reconnection
                            </strong>

                            <p>
                                Preferred behavior when
                                internet reconnects
                            </p>

                        </div>

                        <input

                            type="checkbox"

                            disabled={!ready}

                            checked={
                                preferences.checkOnReconnect
                            }

                            onChange={event =>
                                updatePreference(
                                    "checkOnReconnect",
                                    event.target.checked
                                )
                            }

                        />

                    </label>

                    <label className="cbsync-row">

                        <div>

                            <strong>
                                Sync notifications
                            </strong>

                            <p>
                                Preference for future
                                status notifications
                            </p>

                        </div>

                        <input

                            type="checkbox"

                            disabled={!ready}

                            checked={
                                preferences.showNotifications
                            }

                            onChange={event =>
                                updatePreference(
                                    "showNotifications",
                                    event.target.checked
                                )
                            }

                        />

                    </label>

                    <div className="cbsync-notice">

                        <Lock size={20} />

                        <span>

                            Automatic synchronization
                            remains disabled. Saving these
                            preferences will not activate
                            cloud writes or background checks.

                        </span>

                    </div>

                    <div className="cbsync-actions">

                        <button

                            className="cbsync-primary"

                            disabled={!ready || checking}

                            onClick={handleSave}

                        >

                            <Save size={17} />

                            Save Preferences

                        </button>

                        <button

                            disabled={checking}

                            onClick={handleReset}

                        >

                            <RotateCcw size={17} />

                            Reset Defaults

                        </button>

                        <button

                            disabled={
                                !ready ||
                                !online ||
                                !scheduler ||
                                checking ||
                                status?.checking
                            }

                            onClick={handleCheck}

                        >

                            <RefreshCw

                                size={17}

                                className={
                                    checking
                                        ? "cbsync-spin"
                                        : ""
                                }

                            />

                            {checking

                                ? "Checking..."

                                : "Check Cloud Status"
                            }

                        </button>

                    </div>

                </>

            )}

            {message && (

                <div

                    className="cbsync-success"

                    role="status"

                >

                    {message}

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

        </section>
    );
}
