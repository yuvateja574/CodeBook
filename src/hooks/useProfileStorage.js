
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createProfileService
} from "../services/accountProfileStorage.js";


// ==========================================
// ACCOUNT PROFILE STORAGE HOOK
// ==========================================

export function useProfileStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createProfileService(storage),

        [storage]
    );
}
