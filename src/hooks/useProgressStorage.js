
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createProgressService
} from "../services/accountProgressStorage.js";

export function useProgressStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createProgressService(storage),

        [storage]
    );
}
