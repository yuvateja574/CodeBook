
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createBackupService
} from "../services/accountBackupService.js";


// ==========================================
// ACCOUNT BACKUP STORAGE HOOK
// ==========================================

export function useBackupStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createBackupService(storage),

        [storage]
    );
}
