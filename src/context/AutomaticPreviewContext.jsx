import { UnifiedAutoSyncProvider } from "./UnifiedAutoSyncContext.jsx";
import {

    createContext,

    useContext,

    useEffect,

    useMemo,

    useState,

    useCallback

} from "react";

import {
    useAuth
} from "./AuthContext.jsx";

import {
    supabase
} from "../services/supabaseClient.js";

import {
    createSyncService
} from "../services/syncService.js";

import {
    createAdvancedSyncPreview
} from "../services/syncPreviewService.js";

import {

    createSyncPreferencesService,

    DEFAULT_SYNC_PREFERENCES,

    SYNC_PREFERENCES_KEY

} from "../services/syncPreferencesStorage.js";

import {
    createAutomaticPreviewService
} from "../services/automaticPreviewService.js";

const Context = createContext(null);

const CONSENT_KEY =
    "codebook-auto-preview-consent-v1";

export function AutomaticPreviewProvider({
    storage,
    children
}) {

    const {

        configured,

        isAuthenticated,

        passwordRecovery

    } = useAuth();

    const available = Boolean(

        configured &&

        isAuthenticated &&

        !passwordRecovery &&

        storage.scope.startsWith("user:") &&

        supabase
    );

    const preferencesService = useMemo(

        () => createSyncPreferencesService(storage),

        [storage]
    );

    const service = useMemo(() => {

        const sync = createSyncService({
            storage,
            supabase
        });

        return createAutomaticPreviewService({

            verifyAccount: () =>
                sync.verifyAccount(),

            getPreview: () =>
                createAdvancedSyncPreview(sync)
        });

    }, [storage]);

    const [settings, setSettings] = useState({

        ready: false,

        preferences: DEFAULT_SYNC_PREFERENCES,

        error: ""
    });

    const [status, setStatus] = useState(
        () => service.getStatus()
    );

    const refresh = useCallback(() => {

        if (!available) {

            setSettings({

                ready: false,

                preferences: DEFAULT_SYNC_PREFERENCES,

                error: ""
            });

            return;
        }

        try {

            const preferences =
                preferencesService.getPreferences();

            setSettings({

                ready: true,

                preferences: {

                    ...preferences,

                    automaticPreview:

                        preferences.automaticPreview &&

                        storage.getJSON(
                            CONSENT_KEY,
                            false
                        ) === true
                },

                error: ""
            });

        } catch {

            setSettings({

                ready: false,

                preferences: DEFAULT_SYNC_PREFERENCES,

                error:
                    "Unable to read preferences. Reset defaults to recover."
            });
        }

    }, [
        available,
        preferencesService,
        storage
    ]);

    useEffect(() => {

        refresh();

        function onStorage(event) {

            if (

                event.key === null ||

                event.key === storage.getKey(
                    CONSENT_KEY
                ) ||

                event.key === storage.getKey(
                    SYNC_PREFERENCES_KEY
                )

            ) {

                refresh();
            }
        }

        window.addEventListener(
            "storage",
            onStorage
        );

        return () =>
            window.removeEventListener(
                "storage",
                onStorage
            );

    }, [refresh, storage]);

    useEffect(() => {

        setStatus(service.getStatus());

        return service.subscribe(setStatus);

    }, [service]);

    const {
        ready,
        preferences
    } = settings;

    useEffect(() => {

        service.configure({

            enabled:

                available &&

                ready &&

                preferences.automaticPreview,

            interval:
                preferences.interval,

            checkOnReconnect:
                preferences.checkOnReconnect
        });

        return () => service.stop();

    }, [

        service,

        available,

        ready,

        preferences.automaticPreview,

        preferences.interval,

        preferences.checkOnReconnect
    ]);

    useEffect(() => {

        if (!available) return;

        window.addEventListener(
            "online",
            service.online
        );

        window.addEventListener(
            "offline",
            service.offline
        );

        return () => {

            window.removeEventListener(
                "online",
                service.online
            );

            window.removeEventListener(
                "offline",
                service.offline
            );
        };

    }, [service, available]);

    function save(next) {

        if (!available) {
            throw new Error("Sign in first.");
        }

        try {

            if (!next.automaticPreview) {

                storage.removeItem(CONSENT_KEY);
            }

            preferencesService.savePreferences(next);

            if (next.automaticPreview) {

                storage.setJSON(
                    CONSENT_KEY,
                    true
                );
            }

        } finally {

            refresh();
        }
    }

    function reset() {

        if (!available) {
            throw new Error("Sign in first.");
        }

        try {

            storage.removeItem(CONSENT_KEY);

            preferencesService.resetPreferences();

        } finally {

            refresh();
        }
    }

    function checkNow() {

        if (!available || !ready) {

            return Promise.resolve(false);
        }

        return service.checkNow();
    }

    return (

        <Context.Provider value={{

            available,

            settings,

            status,

            save,

            reset,

            checkNow

        }}>

            <UnifiedAutoSyncProvider storage={storage} available={available} settings={settings}>
                {children}
            </UnifiedAutoSyncProvider>

        </Context.Provider>
    );
}

export function useAutomaticPreview() {

    const value = useContext(Context);

    if (!value) {

        throw new Error(
            "AutomaticPreviewProvider missing."
        );
    }

    return value;
}
