import { useState, useEffect, useRef } from "react";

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
    getStorageStats,
    downloadBackup,
    readBackupFile,
    restoreBackup
} from "../services/backupService";

import {
    getConnectionStatus,
    subscribeToConnection,
    offlineFeatures
} from "../services/offlineService";

import "../styles/settings.css";

const labels = {
    "codebook-personal-notes-v1": "Personal Notes",
    "codebook-bookmarks-v1": "Bookmarks",
    "codebook-progress": "Completed Lessons",
    "codebook-quiz-history-v1": "Quiz History",
    "codebook-ai-history-v1": "AI Conversations"
};

export default function Settings() {

    const [stats, setStats] = useState(getStorageStats);
    const [connection, setConnection] = useState(
        getConnectionStatus
    );

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const fileInput = useRef(null);

    useEffect(() => {
        return subscribeToConnection(setConnection);
    }, []);

    function refresh() {
        setStats(getStorageStats());
    }

    function handleBackup() {
        setMessage("");
        setError("");

        try {
            downloadBackup();
            setMessage("Backup download started.");
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleRestore(event) {

        const file = event.target.files?.[0];

        event.target.value = "";

        if (!file) return;

        setBusy(true);
        setMessage("");
        setError("");

        try {
            const backup = await readBackupFile(file);

            const confirmed = window.confirm(
                "Restore this backup? Matching data categories " +
                "will replace your current records. " +
                "Download a backup of your current data first."
            );

            if (!confirmed) return;

            const count = restoreBackup(backup);

            refresh();

            setMessage(
                `Restored ${count} data categories. ` +
                "Reload CodeBook before continuing."
            );

        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="cb-settings">

            <header className="cb-settings-header">
                <SettingsIcon size={32} />
                <div>
                    <h1>Settings</h1>
                    <p>Manage your CodeBook workspace.</p>
                </div>
            </header>

            {message && (
                <div className="cb-settings-success" role="status">
                    <CheckCircle size={18} />
                    {message}
                </div>
            )}

            {error && (
                <div className="cb-settings-error" role="alert">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <div className="cb-settings-grid">

                <section className="cb-settings-card">

                    <h2><Database size={22} /> Local Storage</h2>

                    <div className="cb-storage-summary">

                        <div>
                            <strong>{stats.kilobytes} KB</strong>
                            <span>Learning Data</span>
                        </div>

                        <div>
                            <strong>{stats.records}</strong>
                            <span>Total Records</span>
                        </div>

                    </div>

                    {stats.details.map(item => (
                        <div
                            className="cb-settings-row"
                            key={item.key}
                        >
                            <span>{labels[item.key]}</span>
                            <strong>{item.count}</strong>
                        </div>
                    ))}

                    <button
                        className="cb-settings-secondary"
                        onClick={refresh}
                    >
                        <RefreshCw size={16} />
                        Refresh Storage
                    </button>

                </section>

                <section className="cb-settings-card">

                    <h2><ShieldCheck size={22} /> Backup and Restore</h2>

                    <p>
                        Protect your notes, bookmarks, progress,
                        quiz history and AI conversations.
                    </p>

                    <button
                        className="cb-settings-primary"
                        onClick={handleBackup}
                        disabled={busy}
                    >
                        <Download size={18} />
                        Download Backup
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
                        onClick={() => fileInput.current.click()}
                        disabled={busy}
                    >
                        <Upload size={18} />
                        {busy ? "Checking Backup..." : "Restore Backup"}
                    </button>

                    <div className="cb-settings-notice">
                        Backup files contain personal learning data.
                        Store them privately. Restore replaces
                        matching data categories.
                    </div>

                </section>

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
                            <span>{feature.name}</span>

                            <span className={
                                feature.available
                                    ? "cb-feature-ready"
                                    : "cb-feature-internet"
                            }>
                                {feature.available
                                    ? "Local"
                                    : "Internet Required"}
                            </span>
                        </div>
                    ))}

                </section>

                <section className="cb-settings-card">

                    <h2><Info size={22} /> About CodeBook</h2>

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
                        onClick={() => window.location.reload()}
                    >
                        <RefreshCw size={16} />
                        Reload CodeBook
                    </button>

                </section>

            </div>
        </div>
    );
}
