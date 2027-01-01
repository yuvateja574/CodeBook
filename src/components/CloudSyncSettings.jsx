
import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    Cloud,
    RefreshCw,
    ShieldCheck,
    AlertCircle,
    CheckCircle,
    NotebookPen,
    Bookmark,
    GraduationCap
} from "lucide-react";

import ManualNotesSync from "./ManualNotesSync.jsx";
import ManualBookmarksSync from "./ManualBookmarksSync.jsx";
import ManualProgressSync from "./ManualProgressSync.jsx";

import {
    useAuth
} from "../context/AuthContext.jsx";

import {
    useSyncStorage
} from "../hooks/useSyncStorage.js";

import {
    createAdvancedSyncPreview
} from "../services/syncPreviewService.js";

const categories = [

    {
        key: "notes",
        label: "Personal Notes",
        icon: NotebookPen
    },

    {
        key: "bookmarks",
        label: "Bookmarks",
        icon: Bookmark
    },

    {
        key: "progress",
        label: "Learning Progress",
        icon: GraduationCap
    }
];

export default function CloudSyncSettings({
    disabled = false
}) {

    const {

        isAuthenticated,


        configured,

        passwordRecovery

    } = useAuth();

    const syncService = useSyncStorage();

    const [online, setOnline] =
        useState(navigator.onLine);

    const [loading, setLoading] =
        useState(false);

    const [preview, setPreview] =
        useState(null);

    const [error, setError] =
        useState("");

    const active = useRef(false);

    const running = useRef(false);

    const requestId = useRef(0);

    useEffect(() => {

        active.current = true;

        return () => {

            active.current = false;

            requestId.current += 1;

        };

    }, []);

    useEffect(() => {

        function updateConnection() {

            setOnline(navigator.onLine);

            requestId.current += 1;

            running.current = false;

            setLoading(false);

            setPreview(null);

            setError("");
        }

        window.addEventListener(
            "online",
            updateConnection
        );

        window.addEventListener(
            "offline",
            updateConnection
        );

        window.addEventListener(
            "storage",
            updateConnection
        );

        return () => {

            window.removeEventListener(
                "online",
                updateConnection
            );

            window.removeEventListener(
                "offline",
                updateConnection
            );

            window.removeEventListener(
                "storage",
                updateConnection
            );
        };

    }, []);

    useEffect(() => {

        requestId.current += 1;

        running.current = false;

        setLoading(false);

        setPreview(null);

        setError("");

    }, [

        syncService,

        isAuthenticated,

        passwordRecovery,

        disabled

    ]);

    const available =

        configured &&
        isAuthenticated &&
        !passwordRecovery &&
        syncService.isSyncAvailable();

    async function handlePreview() {

        if (
            running.current ||
            !available ||
            !online ||
            disabled
        ) return;

        running.current = true;

        const currentRequest =
            ++requestId.current;

        setLoading(true);

        setError("");

        setPreview(null);

        try {

            const result =
                await createAdvancedSyncPreview(
                    syncService
                );

            if (
                !active.current ||
                currentRequest !== requestId.current
            ) return;

            setPreview(result);

        } catch {

            if (
                active.current &&
                currentRequest === requestId.current
            ) {

                setError(
                    "Unable to generate cloud preview. " +
                    "Check your account and connection, " +
                    "then refresh."
                );
            }

        } finally {

            if (
                active.current &&
                currentRequest === requestId.current
            ) {

                running.current = false;

                setLoading(false);
            }
        }
    }

    function renderRow(label, value) {

        return (

            <div className="cb-settings-row">

                <span>{label}</span>

                <strong>{value}</strong>

            </div>
        );
    }

    return (

        <section className="cb-settings-card">

            <h2>

                <Cloud size={22} />

                Cloud Synchronization

            </h2>

            <p>

                Compare learning records between
                your local workspace and cloud account.

            </p>

            {renderRow(
                "Cloud Account",
                available
                    ? "Signed In"
                    : "Unavailable"
            )}

            {renderRow(
                "Internet Connection",
                online ? "Online" : "Offline"
            )}

            {renderRow(
                "Synchronization Mode",
                "Manual notes, bookmarks & progress / read-only preview"
            )}

            {!available && (

                <div className="cb-settings-notice">

                    {!configured

                            ? "Cloud authentication is not configured."

                            : passwordRecovery

                                ? "Complete password recovery first."

                                : "Sign in to check cloud records."}

                </div>
            )}

            {!online && (

                <div className="cb-settings-notice">

                    Internet connection is required.

                </div>
            )}

            {error && (

                <div
                    className="cb-settings-error"
                    role="alert"
                >

                    <AlertCircle size={18} />

                    {error}

                </div>
            )}

            <button

                className="cb-settings-primary"

                onClick={handlePreview}

                disabled={
                    loading ||
                    !available ||
                    !online ||
                    disabled
                }

            >

                <RefreshCw size={18} />

                {loading

                    ? "Comparing Records..."

                    : "Refresh Sync Preview"}

            </button>

            {preview &&
                available &&
                online &&
                !disabled && (

                <>

                    <div
                        className="cb-settings-success"
                        role="status"
                    >

                        <CheckCircle size={18} />

                        Synchronization preview completed.

                    </div>

                    <div className="cb-storage-summary">

                        <div>

                            <strong>
                                {preview.totals.local}
                            </strong>

                            <span>Local Records</span>

                        </div>

                        <div>

                            <strong>
                                {preview.totals.cloud}
                            </strong>

                            <span>Cloud Records</span>

                        </div>

                    </div>

                    <div className="cb-storage-summary">

                        <div>

                            <strong>
                                {preview.totals.matching}
                            </strong>

                            <span>Matching Records</span>

                        </div>

                        <div>

                            <strong>
                                {preview.totals.conflicts}
                            </strong>

                            <span>Review Required</span>

                        </div>

                    </div>

                    {categories.map(category => {

                        const Icon = category.icon;

                        const data =
                            preview.categories[
                                category.key
                            ];

                        return (

                            <div

                                key={category.key}

                                className="cb-settings-notice"

                            >

                                <h3>

                                    <Icon size={18} />

                                    {" "}

                                    {category.label}

                                </h3>

                                {renderRow(
                                    "Local Records",
                                    data.local
                                )}

                                {renderRow(
                                    "Cloud Records",
                                    data.cloud
                                )}

                                {renderRow(
                                    "Matching",
                                    data.matching
                                )}

                                {renderRow(
                                    "Local Only",
                                    data.localOnly
                                )}

                                {renderRow(
                                    "Cloud Only",
                                    data.cloudOnly
                                )}

                                {renderRow(
                                    "Conflicts",
                                    data.conflicts
                                )}

                            </div>
                        );
                    })}

                    {preview.totals.conflicts > 0 && (

                        <div className="cb-settings-notice">

                            <AlertCircle size={18} />

                            Some records require conflict
                            review before synchronization.

                        </div>
                    )}

                    {renderRow(

                        "Last Checked",

                        new Date(
                            preview.checkedAt
                        ).toLocaleString()

                    )}

                </>
            )}

            <ManualNotesSync
                syncService={syncService}
                available={available}
                online={online}
                disabled={disabled}
                onChanged={() => {
                    requestId.current += 1;
                    running.current = false;
                    setLoading(false);
                    setPreview(null);
                }}
            />

            <ManualBookmarksSync
                syncService={syncService}
                available={available}
                online={online}
                disabled={disabled}
                onChanged={() => {
                    requestId.current += 1;
                    running.current = false;
                    setLoading(false);
                    setPreview(null);
                }}
            />

            <ManualProgressSync
                syncService={syncService}
                available={available}
                online={online}
                disabled={disabled}
                onChanged={() => {
                    requestId.current += 1;
                    running.current = false;
                    setLoading(false);
                    setPreview(null);
                }}
            />

            <div className="cb-settings-notice">

                <ShieldCheck size={18} />

                Refresh Sync Preview does not change records.
                Manual transfer controls sync only reviewed missing notes, bookmarks and completed lessons.

                <p>

                    Results are a point-in-time preview.
                    Refresh after changing learning data.

                </p>

                <p>

                    AI conversations and other unsupported
                    categories remain local.

                </p>

            </div>

        </section>
    );
}
