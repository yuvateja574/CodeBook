import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import { supabase }
    from "../services/supabaseClient.js";

import { createSyncService }
    from "../services/syncService.js";

import {
    createAutoDownloadService,
    AUTO_DOWNLOAD_CONSENT,
    AUTO_DOWNLOAD_BASELINE
} from "../services/autoDownloadService.js";

import { useWorkspaceLock }
    from "./WorkspaceLock.jsx";

const Context = createContext(null);

export function AutoDownloadProvider({
    storage,
    available,
    settings,
    children
}) {

    const locked = useWorkspaceLock();

    const service = useMemo(() =>
        createAutoDownloadService({
            storage,
            supabase,
            syncService: createSyncService({
                storage,
                supabase
            })
        }),
        [storage]
    );

    const [enabled, setEnabled] = useState(false);
    const [status, setStatus] = useState("Disabled");
    const [busy, setBusy] = useState(false);
    const [total, setTotal] = useState(0);

    const epoch = useRef(0);

    const canRun = Boolean(
        locked &&
        available &&
        settings.ready &&
        settings.preferences.automaticPreview
    );

    // Share the automatic upload worker's lock.

    const name =
        "codebook-auto-upload:" + storage.scope;

    useEffect(() => {

        function refresh() {

            try {

                setEnabled(
                    available && service.enabled()
                );

            } catch {

                setEnabled(false);

                setStatus(
                    "Unable to read download preferences"
                );
            }
        }

        refresh();

        function change(event) {

            if (
                event.key === null ||
                event.key === storage.getKey(AUTO_DOWNLOAD_CONSENT) ||
                event.key === storage.getKey(AUTO_DOWNLOAD_BASELINE)
            ) {
                refresh();
            }
        }

        window.addEventListener("storage", change);

        return () => {

            epoch.current++;

            window.removeEventListener("storage", change);
        };

    }, [available, service, storage, locked]);

    async function enable() {

        if (
            !canRun ||
            busy ||
            !navigator.onLine
        ) return;

        setBusy(true);

        setStatus("Recording initial cloud baseline...");

        const token = ++epoch.current;

        try {

            const result = await navigator.locks.request(

                name,

                { ifAvailable: true },

                async lock => {

                    if (!lock) return false;

                    await service.enable(
                        () =>
                            epoch.current === token &&
                            navigator.onLine
                    );

                    return true;
                }
            );

            if (epoch.current === token) {

                setEnabled(service.enabled());

                setStatus(
                    result
                        ? "Enabled; new cloud items only"
                        : "Another transfer is running; try again"
                );
            }

        } catch {

            if (epoch.current === token) {

                setStatus(
                    "Baseline failed; automatic downloads not enabled"
                );
            }

        } finally {

            setBusy(false);
        }
    }

    function disable() {

        epoch.current++;

        service.disable();

        setEnabled(false);
        setStatus("Disabled");
    }

    useEffect(() => {

        if (!enabled || !canRun) return;

        let stopped = false;
        let running = false;
        let queued = false;
        let timer = null;
        let generation = 0;
        let controller = null;

        function cancel() {

            if (timer !== null) {
                clearTimeout(timer);
            }

            timer = null;
        }

        function schedule() {

            cancel();

            if (!stopped && navigator.onLine) {

                timer = setTimeout(
                    run,
                    settings.preferences.interval
                );
            }
        }

        async function run() {

            if (stopped || !navigator.onLine) return;

            if (running) {
                queued = true;
                return;
            }

            cancel();

            running = true;

            const token = generation;

            controller = new AbortController();

            const guard = () => {

                try {

                    return (
                        !stopped &&
                        token === generation &&
                        navigator.onLine &&
                        service.enabled()
                    );

                } catch {

                    return false;
                }
            };

            setStatus("Checking for new cloud items...");

            try {

                const result = await navigator.locks.request(

                    name,

                    { signal: controller.signal },

                    async () =>
                        guard()
                            ? await service.run(guard)
                            : null
                );

                if (guard() && result) {

                    setTotal(
                        old => old + result.downloaded
                    );

                    setStatus(
                        `Downloaded ${result.downloaded} new item(s) in last check`
                    );
                }

            } catch {

                if (guard()) {

                    setStatus(
                        "Download interrupted; review manual transfers"
                    );
                }

            } finally {

                running = false;
                controller = null;

                if (!stopped) {

                    if (queued && navigator.onLine) {

                        queued = false;

                        void run();

                    } else {

                        schedule();
                    }
                }
            }
        }

        function offline() {

            generation++;
            queued = false;

            cancel();

            controller?.abort();

            setStatus("Offline");
        }

        function online() {

            if (settings.preferences.checkOnReconnect) {

                void run();

            } else {

                setStatus("Waiting for next check");

                schedule();
            }
        }

        window.addEventListener("offline", offline);
        window.addEventListener("online", online);

        if (navigator.onLine) {

            void run();

        } else {

            offline();
        }

        return () => {

            stopped = true;

            generation++;

            cancel();

            controller?.abort();

            window.removeEventListener("offline", offline);
            window.removeEventListener("online", online);
        };

    }, [
        service,
        enabled,
        canRun,
        name,
        settings.preferences.interval,
        settings.preferences.checkOnReconnect
    ]);

    return (

        <Context.Provider value={{
            enabled,
            canRun,
            locked,
            busy,
            status,
            total,
            enable,
            disable
        }}>

            {children}

        </Context.Provider>
    );
}

export function AutoDownloadSettings() {

    const value = useContext(Context);

    const [error, setError] = useState("");

    if (!value) return null;

    const {
        enabled,
        canRun,
        locked,
        busy,
        status,
        total,
        enable,
        disable
    } = value;

    return (

        <div className="cbsync-notice">

            <div>

                <h3>Automatic Downloads</h3>

                <p>
                    Download new cloud notes, bookmarks and completed
                    lessons created after enabling. Existing cloud
                    records, edits and known removals stay under
                    manual review.
                </p>

                {!locked && (

                    <p>
                        Automatic downloads require exclusive
                        workspace access in this runtime.
                    </p>
                )}

                <p role="status">

                    {enabled && !canRun
                        ? "Paused — enable automatic checks"
                        : status}

                </p>

                {total > 0 && (

                    <p>
                        {total} item(s) downloaded since opening
                        CodeBook. Reopen the relevant page after
                        saving any ongoing edits.
                    </p>
                )}

                {error && (

                    <p role="alert">{error}</p>
                )}

                <div className="cbsync-actions">

                    {!enabled ? (

                        <button
                            className="cbsync-primary"
                            disabled={!canRun || busy}
                            onClick={() => {
                                setError("");
                                void enable();
                            }}
                        >

                            Enable Automatic Downloads

                        </button>

                    ) : (

                        <button onClick={() => {

                            try {

                                disable();

                            } catch {

                                setError(
                                    "Unable to disable download preference."
                                );
                            }
                        }}>

                            Disable Automatic Downloads

                        </button>
                    )}

                </div>

            </div>

        </div>
    );
}