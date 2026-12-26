
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createSearchHistoryService
} from "../services/accountSearchHistory.js";

export function useSearchHistory() {

    const storage = useAccountStorage();

    return useMemo(

        () => createSearchHistoryService(storage),

        [storage]
    );
}
