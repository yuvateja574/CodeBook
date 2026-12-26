
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createPreferencesStorageService
} from "../services/accountPreferencesStorage.js";

export function usePreferencesStorage() {

    const storage = useAccountStorage();

    return useMemo(() => {

        return createPreferencesStorageService(
            storage
        );

    }, [storage]);

}
