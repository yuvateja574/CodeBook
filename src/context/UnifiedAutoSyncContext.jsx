import {
    createContext, useCallback, useContext, useEffect,
    useLayoutEffect, useMemo, useRef, useState
} from "react";

import { supabase } from "../services/supabaseClient.js";
import { createUnifiedAutoSyncService } from "../services/unifiedAutoSyncService.js";
import { useWorkspaceLock } from "./WorkspaceLock.jsx";

const Context = createContext(null);

const FEATURES = [
    ["uploads", "Automatic Uploads", "Upload new local items added after enabling. Existing items remain under manual review."],
    ["downloads", "Automatic Downloads", "Download new cloud items created after enabling. Existing items remain under manual review."],
    ["notes", "Automatic Note Edits", "Synchronize edits to matching notes. Conflicting versions and deletions require review."],
    ["bookmarks", "Automatic Bookmark Edits", "Synchronize bookmark display details. IDs and creation dates are preserved."],
    ["progress", "Automatic Progress Updates", "Synchronize new completions with matching incomplete baselines. Resets require review."]
];

const names = Object.fromEntries(
    FEATURES.map(([id, title]) => [id, title])
);

const editorOpen = () => Boolean(
    document.querySelector(
        ".note-editor-overlay, .bookmark-rename-editor"
    )
);

export function UnifiedAutoSyncProvider({
    storage, available, settings, children
}) {
    const locked = useWorkspaceLock();

    const service = useMemo(() => supabase
        ? createUnifiedAutoSyncService({
            storage,
            supabase,
            withLock: task => navigator.locks.request(
                "codebook-auto-upload:" + storage.scope,
                { ifAvailable: true },
                lock => lock
                    ? task()
                    : { status: "lock-busy" }
            ),
            onDownload: category => {
                const list = category === "all"
                    ? ["notes", "bookmarks", "progress"]
                    : [category];

                list.forEach(id =>
                    window.dispatchEvent(
                        new Event("codebook:" + id + "-updated")
                    )
                );
            }
        })
        : null, [storage]
    );

    const [snapshot, setSnapshot] = useState({});
    const [failure, setFailure] = useState(null);
    const [results, setResults] = useState({});
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState("Ready");
    const [safetyStop, setSafetyStop] = useState(false);

    const gate = useRef(false);
    const inFlight = useRef(false);

    const master =
        settings.ready &&
        settings.preferences.automaticPreview;

    const canRun = Boolean(
        service && available && locked &&
        master && navigator.locks && !safetyStop
    );

    useLayoutEffect(() => {
        gate.current = canRun;

        return () => {
            gate.current = false;
            service?.cancel();
        };
    }, [canRun, service]);

    const refresh = useCallback(() => {
        setSnapshot(
            available && service
                ? service.snapshot()
                : {}
        );

        setFailure(
            available && service
                ? service.failure()
                : null
        );
    }, [service, available]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    const guard = useCallback(() => {
        try {
            return gate.current &&
                navigator.onLine &&
                !editorOpen() &&
                storage.getJSON(
                    "codebook-auto-preview-consent-v1",
                    false
                ) === true;
        } catch {
            return false;
        }
    }, [storage]);

    const perform = useCallback(
        async (mode = "run", id = null) => {

        if (
            !service ||
            !gate.current ||
            inFlight.current
        ) return;

        if (!guard()) {
            setStatus(
                !navigator.onLine
                    ? "Offline"
                    : "Paused - close any editor and check preferences."
            );
            return;
        }

        const pending = service.failure();

        if (pending) {
            refresh();
            setStatus(
                "Manual review required before another transfer."
            );
            return;
        }

        if (mode === "run") {
            const states = Object.values(
                service.snapshot()
            );

            if (!states.some(s => s.enabled || s.error)) {
                setStatus("No automatic transfers enabled.");
                return;
            }
        }

        inFlight.current = true;
        setBusy(true);

        setStatus(
            mode === "enable"
                ? "Recording matching baselines..."
                : "Checking enabled transfers..."
        );

        try {
            const r = mode === "enable"
                ? await service.enable(id, guard)
                : await service.run({
                    guard,
                    only: id,
                    onProgress: worker =>
                        setStatus(
                            "Checking " + names[worker] + "..."
                        )
                });

            if (r.results?.length) {
                setResults(old => ({
                    ...old,
                    ...Object.fromEntries(
                        r.results.map(item => [item.id, item])
                    )
                }));
            }

            if (r.status === "complete") {
                setStatus(
                    "Check finished. " +
                    r.results.length +
                    " feature(s) checked."
                );

            } else if (r.status === "enabled") {
                setStatus(names[id] + " enabled.");
                setResults(old => ({ ...old, [id]: null }));

            } else if (r.status === "review") {
                setStatus("Stopped - manual review required.");

            } else if (
                r.status === "lock-busy" ||
                r.status === "busy"
            ) {
                setStatus(
                    "Another transfer is running. Try again."
                );

            } else {
                setStatus(
                    "Paused. A request already sent may finish."
                );
            }

        } catch (error) {
            setStatus(
                error.message || "Transfer could not start."
            );

        } finally {
            inFlight.current = false;
            setBusy(false);
            refresh();
        }

    }, [service, guard, refresh]);

    useEffect(() => {
        if (!canRun) return;

        const timer = setInterval(
            () => void perform(),
            Math.max(
                60000,
                settings.preferences.interval || 300000
            )
        );

        const online = () => {
            if (settings.preferences.checkOnReconnect) {
                void perform();
            } else {
                setStatus("Online - waiting for next check.");
            }
        };

        const offline = () => {
            service.cancel();
            setStatus("Offline");
        };

        window.addEventListener("online", online);
        window.addEventListener("offline", offline);

        return () => {
            clearInterval(timer);
            window.removeEventListener("online", online);
            window.removeEventListener("offline", offline);
        };

    }, [
        canRun,
        service,
        perform,
        settings.preferences.interval,
        settings.preferences.checkOnReconnect
    ]);

    function disable(id) {
        if (
            !available ||
            !locked ||
            !service ||
            inFlight.current
        ) return;

        try {
            service.disable(id);

            setResults(old => ({
                ...old,
                [id]: null
            }));

            setStatus(names[id] + " disabled.");

        } catch {
            gate.current = false;
            service.cancel();
            setSafetyStop(true);

            setStatus(
                "Unable to save disabled preference. Turn off Automatic checks and restart CodeBook."
            );

        } finally {
            refresh();
        }
    }

    function resume() {
        if (
            !available ||
            !locked ||
            master ||
            !settings.ready ||
            !service ||
            inFlight.current ||
            safetyStop
        ) return;

        if (!window.confirm(
            "Have you reviewed the affected local and cloud records? Clearing this warning does not resolve conflicts or enable transfers."
        )) return;

        try {
            service.clearFailure();

            setStatus(
                "Review warning cleared. Automatic checks remain off."
            );

        } catch {
            setStatus("Unable to clear review warning.");

        } finally {
            refresh();
        }
    }

    return (
        <Context.Provider value={{
            available,
            locked,
            master,
            canRun,
            snapshot,
            failure,
            results,
            busy,
            status,
            safetyStop,
            perform,
            disable,
            resume
        }}>
            {children}
        </Context.Provider>
    );
}

export function UnifiedAutoSyncSettings() {
    const value = useContext(Context);

    if (!value || !value.available) return null;

    const {
        locked, master, canRun, snapshot, failure,
        results, busy, status, safetyStop,
        perform, disable, resume
    } = value;

    return <>
        <div className="cbsync-notice">
            <div>
                <h3>Unified Automatic Sync</h3>

                <p>
                    Enabled transfers run one at a time.
                    Close note and bookmark editors before checking.
                    Deletions and progress resets stay under manual review.
                </p>

                <p role="status">{status}</p>

                {!locked && (
                    <p>Exclusive workspace access is required.</p>
                )}

                {!master && (
                    <p>Paused - enable Automatic checks and save preferences.</p>
                )}

                {failure && (
                    <div role="alert">
                        <p>
                            {names[failure.id] || failure.id}:
                            {" "}{failure.message}
                        </p>

                        <p>
                            Turn off Automatic checks, save preferences,
                            and review the affected records before
                            clearing this warning.
                        </p>

                        <button
                            disabled={
                                busy || master ||
                                !locked || safetyStop
                            }
                            onClick={resume}
                        >
                            Clear Warning After Review
                        </button>
                    </div>
                )}

                <div className="cbsync-actions">
                    <button
                        className="cbsync-primary"
                        disabled={
                            !canRun || busy ||
                            Boolean(failure) ||
                            !Object.values(snapshot)
                                .some(s => s.enabled)
                        }
                        onClick={() => void perform()}
                    >
                        Check All Enabled Transfers
                    </button>
                </div>
            </div>
        </div>

        {FEATURES.map(([id, title, description]) => {
            const state = snapshot[id] || {};
            const r = results[id];

            return (
                <div className="cbsync-notice" key={id}>
                    <div>
                        <h3>{title}</h3>
                        <p>{description}</p>

                        <p>{state.error || (state.enabled
                            ? (canRun && !failure
                                ? "Enabled"
                                : "Enabled - paused")
                            : "Disabled"
                        )}</p>

                        {r && (
                            <p role="status">
                                Last check: {[
                                    typeof r.uploaded === "number"
                                        ? "Uploaded " + r.uploaded : null,
                                    typeof r.downloaded === "number"
                                        ? "Downloaded " + r.downloaded : null,
                                    typeof r.conflicts === "number"
                                        ? "Conflicts/manual review " + r.conflicts : null
                                ].filter(Boolean).join(" | ")}
                            </p>
                        )}

                        <div className="cbsync-actions">
                            {state.enabled ? <>
                                <button
                                    className="cbsync-primary"
                                    disabled={
                                        !canRun || busy ||
                                        Boolean(failure)
                                    }
                                    onClick={() =>
                                        void perform("run", id)
                                    }
                                >
                                    Check Now
                                </button>

                                <button
                                    disabled={!locked || busy}
                                    onClick={() => disable(id)}
                                >
                                    Disable
                                </button>
                            </> : (
                                <button
                                    className="cbsync-primary"
                                    disabled={
                                        !canRun || busy ||
                                        Boolean(failure) ||
                                        Boolean(state.error)
                                    }
                                    onClick={() => {
                                        if (window.confirm(
                                            "Enable " + title +
                                            " on this device? Record matching baselines first."
                                        )) {
                                            void perform("enable", id);
                                        }
                                    }}
                                >
                                    Enable {title}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            );
        })}
    </>;
}
