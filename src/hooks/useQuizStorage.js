
import {
    useMemo
} from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createQuizService
} from "../services/accountQuizStorage.js";


// ==========================================
// ACCOUNT QUIZ STORAGE HOOK
// ==========================================

export function useQuizStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createQuizService(storage),

        [storage]
    );
}
