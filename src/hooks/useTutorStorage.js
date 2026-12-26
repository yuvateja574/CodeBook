
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createTutorStorageService
} from "../services/accountTutorStorage.js";


// ==========================================
// ACCOUNT TUTOR STORAGE HOOK
// ==========================================

export function useTutorStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createTutorStorageService(storage),

        [storage]
    );
}
