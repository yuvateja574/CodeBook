
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createReviewStorageService
} from "../services/accountReviewStorage.js";


// ==========================================
// ACCOUNT REVIEW STORAGE HOOK
// ==========================================

export function useReviewStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createReviewStorageService(storage),

        [storage]
    );
}
