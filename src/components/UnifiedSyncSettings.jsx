
import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    Cloud,
    Upload,
    Download,
    CheckCircle,
    AlertTriangle,
    RefreshCw,
    ShieldCheck
} from "lucide-react";

import {
    useSyncManager
} from "../hooks/useSyncManager.js";

import SyncConflictCard from "./SyncConflictCard.jsx";
import ManualNoteRevisionSync from "./ManualNoteRevisionSync.jsx";
import ManualBookmarkRevisionSync from "./ManualBookmarkRevisionSync.jsx";
import ManualProgressRevisionSync from "./ManualProgressRevisionSync.jsx";
import ManualDeletionSync from "./ManualDeletionSync.jsx";

import "./UnifiedSyncSettings.css";

export default function UnifiedSyncSettings({

    disabled = false

}) {

    const manager = useSyncManager();

    const [plan, setPlan] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [choices, setChoices] = useState({});

    const [online, setOnline] =
        useState(navigator.onLine);

    const [visibleCount, setVisibleCount] =
        useState(20);

    const requestId = useRef(0);

    const running = useRef(false);

    useEffect(() => {

        function invalidate() {

            requestId.current++;

            running.current = false;

            setOnline(navigator.onLine);

            setPlan(null);

            setChoices({});

            setError("");

            setLoading(false);

            setVisibleCount(20);
        }

        invalidate();

        window.addEventListener("online", invalidate);

        window.addEventListener("offline", invalidate);

        window.addEventListener("storage", invalidate);

        return () => {

            requestId.current++;

            running.current = false;

            window.removeEventListener(
                "online", invalidate
            );

            window.removeEventListener(
                "offline", invalidate
            );

            window.removeEventListener(
                "storage", invalidate
            );
        };

    }, [manager, disabled]);

    const available = Boolean(

        manager?.isAvailable() &&

        online &&

        !disabled

    );

    async function generatePlan() {

        if (!available || running.current) return;

        running.current = true;

        const current = ++requestId.current;

        setLoading(true);

        setPlan(null);

        setChoices({});

        setError("");

        setVisibleCount(20);

        try {

            const result =
                await manager.generateSyncPlan();

            if (current !== requestId.current) return;

            setPlan(result);

        } catch {

            if (current === requestId.current) {

                setError(

                    "Unable to generate synchronization plan. " +
                    "Check your account and connection."

                );
            }

        } finally {

            if (current === requestId.current) {

                running.current = false;

                setLoading(false);
            }
        }
    }

    function selectResolution(conflict, option) {

        if (!available) return;

        if (!conflict.options.some(
            item => item.id === option
        )) return;

        setChoices(previous => ({

            ...previous,

            [conflict.conflictId]: option

        }));
    }

    const reviewed = Object.values(choices)

        .filter(choice => choice !== "skip")

        .length;

    const statistics = plan ? [

        {
            label: "Ready to Upload",
            value: plan.totals.uploads,
            icon: Upload
        },

        {
            label: "Ready to Download",
            value: plan.totals.downloads,
            icon: Download
        },

        {
            label: "Matching Records",
            value: plan.totals.matching,
            icon: CheckCircle
        },

        {
            label: "Review Required",
            value: plan.totals.reviewRequired,
            icon: AlertTriangle
        }

    ] : [];

    return (

        <section className="unified-sync">

            <h2>

                <Cloud size={24} />

                Unified Cloud Synchronization

            </h2>

            <p>

                Review notes, bookmarks and learning
                progress before synchronization.

            </p>

            <div className="sync-protection">

                <ShieldCheck size={18} />

                Unified plan is read-only. Note, bookmark and progress reviews support manual updates.

            </div>

            {!available && (

                <p>

                    A configured, signed-in web account
                    and internet connection are required.

                </p>

            )}

            {error && (

                <p role="alert" className="sync-error">

                    {error}

                </p>

            )}

            <button

                type="button"

                className="sync-primary"

                disabled={!available || loading}

                onClick={generatePlan}

            >

                <RefreshCw size={18} />

                {loading

                    ? "Generating Plan..."

                    : "Generate Sync Plan"}

            </button>

            {plan && available && (

                <>

                    <div className="sync-stat-grid">

                        {statistics.map(stat => {

                            const Icon = stat.icon;

                            return (

                                <div

                                    key={stat.label}

                                    className="sync-stat"

                                >

                                    <Icon size={20} />

                                    <strong>{stat.value}</strong>

                                    <span>{stat.label}</span>

                                </div>
                            );
                        })}

                    </div>

                    <h3>Synchronization Categories</h3>

                    {Object.entries(plan.categories)

                        .map(([category, stats]) => (

                            <div

                                key={category}

                                className="sync-category"

                            >

                                <strong>{category}</strong>

                                <span>

                                    {stats.uploads} uploads Â· {" "}

                                    {stats.downloads} downloads Â· {" "}

                                    {stats.reviewRequired} reviews

                                </span>

                            </div>

                        ))}

                    <h3>Conflict Resolution</h3>

                    {plan.conflicts.length === 0 ? (

                        <p>No conflicts detected.</p>

                    ) : (

                        <>

                            <p>

                                {reviewed} of {" "}

                                {plan.conflicts.length} {" "}

                                conflicts have a proposed choice.

                            </p>

                            {plan.conflicts

                                .slice(0, visibleCount)

                                .map(conflict => (

                                    <SyncConflictCard

                                        key={conflict.conflictId}

                                        conflict={conflict}

                                        selection={
                                            choices[conflict.conflictId]
                                        }

                                        onSelect={option =>

                                            selectResolution(
                                                conflict,
                                                option
                                            )

                                        }

                                    />

                                ))}

                            {visibleCount < plan.conflicts.length && (

                                <button

                                    type="button"

                                    className="sync-primary"

                                    onClick={() =>
                                        setVisibleCount(n => n + 20)
                                    }

                                >

                                    Show More Conflicts

                                </button>

                            )}

                        </>

                    )}

                    <p>

                        Last checked: {

                            new Date(
                                plan.checkedAt
                            ).toLocaleString()

                        }

                    </p>

                    <small>

                        Choices are temporary. Refreshing
                        the preview clears them.

                    </small>

                </>

            )}

            <ManualNoteRevisionSync disabled={disabled} />
            <ManualBookmarkRevisionSync disabled={disabled} />
            <ManualProgressRevisionSync disabled={disabled} />
            <ManualDeletionSync disabled={disabled} />
        </section>
    );
}
