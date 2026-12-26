
import { useMemo } from "react";

import {
    useSyncStorage
} from "./useSyncStorage.js";

import {
    useSyncMetadata
} from "./useSyncMetadata.js";

import {
    supabase
} from "../services/supabaseClient.js";

import {
    createProgressSyncService
} from "../services/progressSyncService.js";

export function useProgressSync() {

    const syncService =
        useSyncStorage();

    const metadataService =
        useSyncMetadata();

    return useMemo(

        () => {

            if (!supabase) return null;

            return createProgressSyncService({

                syncService,

                metadataService,

                supabase

            });
        },

        [syncService, metadataService]

    );
}
