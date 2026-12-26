import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createNotesService
} from "../services/accountNotesStorage.js";

export function useNotesStorage() {

    const storage = useAccountStorage();

    return useMemo(() => {

        return createNotesService(storage);

    }, [storage]);
}