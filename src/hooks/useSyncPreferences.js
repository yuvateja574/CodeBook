
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createSyncPreferencesService
} from "../services/syncPreferencesStorage.js";

export function useSyncPreferences() {

    const storage = useAccountStorage();

    return useMemo(() => {

        return createSyncPreferencesService(
            storage
        );

    }, [storage]);
}
