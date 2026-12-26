
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createBookmarkService
} from "../services/accountBookmarkStorage.js";

export function useBookmarksStorage() {

    const storage = useAccountStorage();

    return useMemo(
        () => createBookmarkService(storage),
        [storage]
    );
}
