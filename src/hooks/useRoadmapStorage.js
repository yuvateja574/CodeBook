
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createRoadmapStorageService
} from "../services/accountRoadmapStorage.js";


// ==========================================
// ACCOUNT ROADMAP STORAGE HOOK
// ==========================================

export function useRoadmapStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createRoadmapStorageService(storage),

        [storage]
    );
}
