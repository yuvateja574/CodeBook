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

import { createAutoUploadService }
    from "../services/autoUploadService.js";

import {
    AUTO_UPLOAD_CONSENT,
    AUTO_UPLOAD_BASELINE
} from "../services/autoUploadJournal.js";

const Context = createContext(null);

export function AutoUploadProvider({
    storage,
    available,
    settings,
    children
}) {

    const service = useMemo(() =>
        createAutoUploadService({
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

    const epoch = useRef(0);

    const supported =
        Boolean(globalThis.navigator?.locks);

    const canRun = Boolean(
        available &&
        settings.ready &&
        settings.preferences.automaticPreview &&
        supported
    );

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
                setStatus("Unable to read upload preferences");
            }
        }

        refresh();

        function change(event) {

            if (
                event.key === null ||
                event.key === storage.getKey(AUTO_UPLOAD_CONSENT) ||
                event.key === storage.getKey(AUTO_UPLOAD_BASELINE)
            ) {
                refresh();
            }
        }

        window.addEventListener("storage", change);

        return () => {

            epoch.current++;

            window.removeEventListener(
                "storage",
                change
            );
        };

    }, [available, service, storage]);

    async function enable() {

        if (
            !canRun ||
            busy ||
            !navigator.onLine
        ) return;

        setBusy(true);

        setStatus("Recording initial baseline...");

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
                        ? "Enabled; new items only"
                        : "Another window is busy"
                );
            }

        } catch {

            if (epoch.current === token) {

                setStatus(
                    "Baseline failed; automatic uploads not enabled"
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

            const guard = () => {

                try {

                    return !stopped &&
                        token === generation &&
                        navigator.onLine &&
                        service.enabled();

                } catch {

                    return false;
                }
            };

            setStatus("Checking for new local items...");

            try {

                const result =
                    await navigator.locks.request(

                        name,

                        { ifAvailable: true },

                        async lock =>
                            lock && guard()
                                ? await service.run(guard)
                                : null
                    );

                if (guard()) {

                    setStatus(
                        result
                            ? `Uploaded ${result.uploaded} new item(s) in last check`
                            : "Another window is busy"
                    );
                }

            } catch {

                if (guard()) {

                    setStatus(
                        "Upload interrupted; review manual transfers"
                    );
                }

            } finally {

                running = false;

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

            setStatus("Offline");
        }

        function online() {

            if (settings.preferences.checkOnReconnect) {

                void run();

            } else {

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
            supported,
            busy,
            status,
            enable,
            disable
        }}>

            {children}

        </Context.Provider>
    );
}

export function AutoUploadSettings() {

    const value = useContext(Context);
    const [error, setError] = useState("");

    if (!value) return null;

    const {
        enabled,
        canRun,
        supported,
        busy,
        status,
        enable,
        disable
    } = value;

    return (

        <div className="cbsync-notice">

            <div>

                <h3>Automatic Uploads</h3>

                <p>
                    Upload only new notes, bookmarks and completed
                    lessons added after enabling. Existing items,
                    edits, deletions and downloads still require
                    manual review.
                </p>

                <p>
                    Test with one CodeBook window or tab per device.
                    A request already sent may finish after stopping.
                </p>

                <p role="status">

                    {enabled && !canRun
                        ? "Paused — enable automatic checks"
                        : status}

                </p>

                {!supported && (
                    <p>
                        Automatic uploads are unavailable
                        in this browser or desktop runtime.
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
                            Enable Automatic Uploads
                        </button>

                    ) : (

                        <button onClick={() => {

                            try {

                                disable();

                            } catch {

                                setError(
                                    "Unable to disable upload preference."
                                );
                            }
                        }}>

                            Disable Automatic Uploads

                        </button>
                    )}

                </div>

            </div>

        </div>
    );
}