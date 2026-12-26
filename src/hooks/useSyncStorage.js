
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    supabase
} from "../services/supabaseClient.js";

import {
    createSyncService
} from "../services/syncService.js";

export function useSyncStorage() {

    const storage = useAccountStorage();

    return useMemo(

        () => createSyncService({

            storage,

            supabase

        }),

        [storage]

    );
}
