
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createChallengeStorageService
} from "../services/accountChallengeStorage.js";


// ==========================================
// ACCOUNT CHALLENGE STORAGE HOOK
// ==========================================

export function useChallengeStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createChallengeStorageService(storage),

        [storage]
    );
}
