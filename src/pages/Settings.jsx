
import {
    useState,
    useEffect,
    useRef
} from "react";

import UnifiedSyncSettings from "../components/UnifiedSyncSettings.jsx";
import SyncPreferencesSettings from "../components/SyncPreferencesSettings.jsx";

import {
    Settings as SettingsIcon,
    Database,
    Download,
    Upload,
    ShieldCheck,
    Wifi,
    WifiOff,
    Info,
    RefreshCw,
    BookOpen,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import {
    useBackupStorage
} from "../hooks/useBackupStorage.js";

import {
    getConnectionStatus,
    subscribeToConnection,
    offlineFeatures
} from "../services/offlineService";

import CloudSyncSettings from "../components/CloudSyncSettings.jsx";

import "../styles/settings.css";


// ==========================================
// STORAGE CATEGORY LABELS
// ==========================================

const labels = {

    "codebook-personal-notes-v1": "Personal Notes",

    "codebook-bookmarks-v1": "Bookmarks",

    "codebook-progress": "Completed Lessons",

    "codebook-quiz-history-v1": "Quiz History",

    "codebook-profile-v1": "Personal Profile",
    "codebook-ai-history-v1": "AI Conversations",
    "codebook-tutor-sessions-v1": "Programming Tutor Sessions",
    "codebook-challenges-v1": "Daily Challenges",
    "codebook-roadmaps-v1": "Learning Roadmaps",
    "codebook-ai-reviews-v1": "AI Code Reviews",
    "codebook-search-history-v1": "Search History",
    "codebook-preferences-v1": "Editor Preferences"
};


// ==========================================
// SETTINGS COMPONENT
// ==========================================

export default function Settings() {

    const {

        getStorageStats,

        downloadBackup,

        readBackupFile,

        getBackupPreview,

        restoreBackup

    } = useBackupStorage();


    const [stats, setStats] = useState(null);

    const [connection, setConnection] = useState(
        getConnectionStatus
    );

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [busy, setBusy] = useState(false);

    const [restored, setRestored] = useState(false);

    const fileInput = useRef(null);

    const active = useRef(false);


    // ======================================
    // COMPONENT LIFECYCLE
    // ======================================

    useEffect(() => {

        active.current = true;

        return () => {

            active.current = false;
        };

    }, []);


    // ======================================
    // CONNECTION STATUS
    // ======================================

    useEffect(() => {

        return subscribeToConnection(
            setConnection
        );

    }, []);


    // ======================================
    // LOAD ACCOUNT STORAGE STATISTICS
    // ======================================

    useEffect(() => {

        try {

            setStats(getStorageStats());

        } catch (err) {

            setError(err.message);
        }

    }, [getStorageStats]);


    // ======================================
    // REFRESH STORAGE
    // ======================================

    function refresh() {

        try {

            setStats(getStorageStats());

            setError("");

        } catch (err) {

            setError(err.message);
        }
    }


    // ======================================
    // DOWNLOAD ACCOUNT BACKUP
    // ======================================

    function handleBackup() {

        setMessage("");

        setError("");

        try {

            if (!window.confirm(
                "Export your personal learning data?\n\n" +
                "This includes saved AI conversations and code.\n" +
                "The backup is not encrypted. Keep it private."
            )) return;

            downloadBackup();

            setMessage(
                "Account backup download started."
            );

        } catch (err) {

            setError(err.message);
        }
    }


    // ======================================
    // RESTORE ACCOUNT BACKUP
    // ======================================

    async function handleRestore(event) {

        const file = event.target.files?.[0];

        event.target.value = "";

        if (!file || busy || restored) return;

        setBusy(true);

        setMessage("");

        setError("");

        try {

            const backup = await readBackupFile(file);

            if (!active.current) return;

            const preview = getBackupPreview(backup);

            const summary = preview.map(item =>

                `${labels[item.key] || item.key}: ${item.count}`

            ).join("\n");


            const confirmed = window.confirm(

                "Restore backup into your current workspace?\n\n" +

                summary +

                "\n\nMatching categories will be replaced." +

                "\nDownload your current backup first." +

                "\nOnly restore files that you trust."
            );

            if (!confirmed || !active.current) return;


            const count = restoreBackup(backup);

            setRestored(true);

            refresh();

            setMessage(

                `Successfully restored ${count} data categories. ` +

                "Reload CodeBook before continuing."
            );

        } catch (err) {

            if (active.current) {

                setError(err.message);
            }

        } finally {

            if (active.current) {

                setBusy(false);
            }
        }
    }


    // ======================================
    // SETTINGS INTERFACE
    // ======================================

    return (

        <div className="cb-settings">

            <header className="cb-settings-header">

                <SettingsIcon size={32} />

                <div>

                    <h1>Settings</h1>

                    <p>
                        Manage your CodeBook workspace.
                    </p>

                </div>

            </header>


            {/* SUCCESS MESSAGE */}

            {message && (

                <div
                    className="cb-settings-success"
                    role="status"
                >

                    <CheckCircle size={18} />

                    {message}

                </div>
            )}


            {/* ERROR MESSAGE */}

            {error && (

                <div
                    className="cb-settings-error"
                    role="alert"
                >

                    <AlertCircle size={18} />

                    {error}

                </div>
            )}


            <div className="cb-settings-grid">


                {/* ACCOUNT STORAGE */}

                <section className="cb-settings-card">

                    <h2>

                        <Database size={22} />

                        Account Storage

                    </h2>

                    <p>
                        Learning data stored in your
                        current local workspace.
                    </p>

                    <div className="cb-storage-summary">

                        <div>

                            <strong>
                                {stats
                                    ? `${stats.kilobytes} KB`
                                    : "N/A"}
                            </strong>

                            <span>Learning Data</span>

                        </div>

                        <div>

                            <strong>
                                {stats?.records ?? "N/A"}
                            </strong>

                            <span>Total Records</span>

                        </div>

                    </div>


                    {stats?.details.map(item => (

                        <div
                            className="cb-settings-row"
                            key={item.key}
                        >

                            <span>
                                {labels[item.key] || item.key}
                            </span>

                            <strong>

                                {item.valid
                                    ? item.count
                                    : "Invalid data"}

                            </strong>

                        </div>

                    ))}


                    <button
                        className="cb-settings-secondary"
                        onClick={refresh}
                        disabled={busy}
                    >

                        <RefreshCw size={16} />

                        Refresh Storage

                    </button>

                </section>


                <CloudSyncSettings disabled={busy || restored} />

<UnifiedSyncSettings disabled={busy || restored} />

{!busy && !restored && (
    <SyncPreferencesSettings />
)}

                {/* BACKUP AND RESTORE */}

                <section className="cb-settings-card">

                    <h2>

                        <ShieldCheck size={22} />

                        Backup and Restore

                    </h2>

                    <p>

                        Protect all 12 supported learning data categories in your current workspace.

                    </p>


                    <button
                        className="cb-settings-primary"
                        onClick={handleBackup}
                        disabled={busy || restored}
                    >

                        <Download size={18} />

                        Download Account Backup

                    </button>


                    <input
                        type="file"
                        accept=".json,application/json"
                        ref={fileInput}
                        onChange={handleRestore}
                        hidden
                    />


                    <button
                        className="cb-settings-secondary"
                        onClick={() =>
                            fileInput.current?.click()
                        }
                        disabled={busy || restored}
                    >

                        <Upload size={18} />

                        {busy
                            ? "Checking Backup..."
                            : "Restore Account Backup"}

                    </button>


                    {restored && (

                        <button
                            className="cb-settings-primary"
                            onClick={() =>
                                window.location.reload()
                            }
                        >

                            <RefreshCw size={18} />

                            Reload CodeBook Now

                        </button>

                    )}


                    <div className="cb-settings-notice">

                        Backup files contain personal
                        learning data. Store them privately.

                        <p>

                            Restore replaces matching
                            categories in the current
                            workspace.

                        </p>

                        <p>

                            Supported format:
                            CodeBook Account Backup v3 (v2 restore supported).

                        </p>

                        <p>

                            Maximum file size: 5 MB.

                        </p>

                        <p>

                            Backups include saved AI conversations and code. Files are not encrypted. Authentication storage is excluded, but saved content may contain secrets.

                        </p>

                        <p>

                            Cloud synchronization is
                            not yet enabled.

                        </p>

                    </div>

                </section>


                {/* OFFLINE LEARNING */}

                <section className="cb-settings-card">

                    <h2>

                        {connection.online

                            ? <Wifi size={22} />

                            : <WifiOff size={22} />
                        }

                        Offline Learning

                    </h2>

                    <p>

                        Network status: {connection.status}

                    </p>


                    {offlineFeatures.map(feature => (

                        <div
                            className="cb-settings-row"
                            key={feature.name}
                        >

                            <span>
                                {feature.name}
                            </span>

                            <span className={

                                feature.available

                                    ? "cb-feature-ready"

                                    : "cb-feature-internet"
                            }>

                                {feature.available

                                    ? "Local"

                                    : "Internet Required"
                                }

                            </span>

                        </div>

                    ))}

                </section>


                {/* ABOUT CODEBOOK */}

                <section className="cb-settings-card">

                    <h2>

                        <Info size={22} />

                        About CodeBook

                    </h2>


                    <div className="cb-about-logo">

                        <BookOpen size={42} />

                        <h2>CodeBook</h2>

                        <p>Programming Notebook</p>

                    </div>


                    <div className="cb-settings-row">

                        <span>Version</span>

                        <strong>1.0.0</strong>

                    </div>


                    <div className="cb-settings-row">

                        <span>Programming Subjects</span>

                        <strong>12</strong>

                    </div>


                    <div className="cb-settings-row">

                        <span>Frontend</span>

                        <strong>React</strong>

                    </div>


                    <div className="cb-settings-row">

                        <span>AI Backend</span>

                        <strong>Python + FastAPI</strong>

                    </div>


                    <div className="cb-settings-row">

                        <span>AI Provider</span>

                        <strong>Google Gemini</strong>

                    </div>


                    <button
                        className="cb-settings-secondary"
                        onClick={() =>
                            window.location.reload()
                        }
                        disabled={busy}
                    >

                        <RefreshCw size={16} />

                        Reload CodeBook

                    </button>

                </section>

            </div>

        </div>
    );
}


