
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createAIStorageService
} from "../services/accountAIStorage.js";


// ==========================================
// ACCOUNT AI STORAGE HOOK
// ==========================================

export function useAIStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createAIStorageService(storage),

        [storage]
    );
}
