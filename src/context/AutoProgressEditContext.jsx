import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import { supabase } from "../services/supabaseClient.js";
import { createSyncService } from "../services/syncService.js";
import { createAutoProgressEditService } from "../services/autoProgressEditService.js";
import { useWorkspaceLock } from "./WorkspaceLock.jsx";

const Context = createContext(null);

const editorOpen = () =>
    Boolean(document.querySelector(".note-editor-overlay, .bookmark-rename-editor"));

export function AutoProgressEditProvider({
    storage,
    available,
    settings,
    children
}) {
    const locked = useWorkspaceLock();

    const service = useMemo(
        () => supabase
            ? createAutoProgressEditService({
                storage,
                supabase,
                syncService: createSyncService({
                    storage,
                    supabase
                }),
                onDownload: () =>
                    window.dispatchEvent(
                        new Event("codebook:progress-updated")
                    )
            })
            : null,
        [storage]
    );

    const [enabled, setEnabled] = useState(false);
    const [status, setStatus] = useState("Disabled");
    const [busy, setBusy] = useState(false);

    const epoch = useRef(0);
    const running = useRef(false);

    const canRun = Boolean(
        service &&
        available &&
        locked &&
        settings.ready &&
        settings.preferences.automaticPreview
    );

    const name = "codebook-auto-upload:" + storage.scope;

    useEffect(() => {
        try {
            const active = Boolean(
                available &&
                service &&
                service.enabled()
            );

            setEnabled(active);

            setStatus(active ? "Enabled" : "Disabled");

        } catch {
            setEnabled(false);
            setStatus("Invalid edit sync preferences.");
        }

        return () => {
            epoch.current++;
        };

    }, [available, service]);

    const perform = useCallback(async (enabling = false) => {
        if (
            !canRun ||
            running.current ||
            !navigator.onLine
        ) return;

        if (editorOpen()) {
            setStatus("Paused while an editor is open.");
            return;
        }

        if (!enabling && !enabled) return;

        const token = ++epoch.current;

        const current = () => token === epoch.current;

        const guard = () =>
            current() &&
            navigator.onLine &&
            !editorOpen();

        running.current = true;
        setBusy(true);

        setStatus(
            enabling
                ? "Recording matching lessons..."
                : "Checking progress updates..."
        );

        try {
            await navigator.locks.request(
                name,
                { ifAvailable: true },
                async lock => {
                    if (!lock) {
                        if (current()) {
                            setStatus("Another transfer is running. Try again.");
                        }
                        return;
                    }

                    if (!guard()) return;

                    if (enabling) {
                        const count = await service.enable(guard);

                        if (current()) {
                            setEnabled(true);

                            setStatus(
                                "Recorded " + count +
                                " matching lesson(s). Enabled."
                            );
                        }

                    } else {
                        if (!service.enabled()) {
                            if (current()) {
                                setEnabled(false);
                                setStatus("Stopped. Review learning progress before enabling again.");
                            }
                            return;
                        }

                        const r = await service.run(guard);

                        if (current()) {
                            setStatus(
                                "Uploaded " + r.uploaded +
                                " | Downloaded " + r.downloaded +
                                " | Conflicts/manual review " + r.conflicts
                            );
                        }
                    }
                }
            );

        } catch (e) {
            if (current()) {
                if (e.message === "Sync paused.") {
                    setStatus("Paused - close the editor or reconnect.");

                } else {
                    try {
                        service.disable();
                    } catch {
                        // Disabled for this session.
                    }

                    setEnabled(false);

                    setStatus(
                        "Stopped: " +
                        (e.message || "Edit sync failed.") +
                        " Review learning progress before enabling again."
                    );
                }
            }

        } finally {
            running.current = false;
            setBusy(false);
        }

    }, [canRun, enabled, name, service]);

    function disable() {
        epoch.current++;
        setEnabled(false);

        try {
            service?.disable();
            setStatus("Disabled");

        } catch {
            setStatus("Unable to save disabled preference. Keep automatic checks off.");
        }
    }

    useEffect(() => {
        if (!canRun || !enabled) return;

        const interval = Math.max(
            60000,
            settings.preferences.interval || 300000
        );

        const timer = setInterval(
            () => void perform(),
            interval
        );

        const online = () => {
            if (settings.preferences.checkOnReconnect) {
                void perform();
            }
        };

        const offline = () => {
            epoch.current++;
            setStatus("Offline");
        };

        window.addEventListener("online", online);
        window.addEventListener("offline", offline);

        return () => {
            epoch.current++;

            clearInterval(timer);

            window.removeEventListener("online", online);
            window.removeEventListener("offline", offline);
        };

    }, [
        canRun,
        enabled,
        perform,
        settings.preferences.interval,
        settings.preferences.checkOnReconnect
    ]);

    return (
        <Context.Provider value={{
            enabled,
            canRun,
            status,
            busy,
            perform,
            disable
        }}>
            {children}
        </Context.Provider>
    );
}

export function AutoProgressEditSettings() {
    const value = useContext(Context);

    if (!value) return null;

    const {
        enabled,
        canRun,
        status,
        busy,
        perform,
        disable
    } = value;

    return (
        <div className="cbsync-notice">
            <div>
                <h3>Automatic Progress Updates</h3>

                <p>Synchronize newly completed lessons with matching incomplete baselines. Progress resets and uncertain changes require manual review. Reopen the lesson after downloading.</p>

                <p role="status">
                    {enabled && !canRun
                        ? "Paused - enable automatic checks"
                        : status}
                </p>

                <div className="cbsync-actions">
                    {!enabled ? (
                        <button
                            className="cbsync-primary"
                            disabled={!canRun || busy}
                            onClick={() => {
                                if (window.confirm(
                                    "Enable automatic progress updates on this device? Matching versions will be recorded first."
                                )) {
                                    void perform(true);
                                }
                            }}
                        >
                            Enable Automatic Progress Updates
                        </button>
                    ) : (
                        <>
                            <button
                                className="cbsync-primary"
                                disabled={!canRun || busy}
                                onClick={() => void perform()}
                            >
                                Check Progress Updates Now
                            </button>

                            <button onClick={disable}>
                                Disable Automatic Progress Updates
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
