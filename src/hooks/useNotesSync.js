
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
    createNotesSyncService
} from "../services/notesSyncService.js";

export function useNotesSync() {

    const syncService = useSyncStorage();

    const metadataService = useSyncMetadata();

    return useMemo(

        () => createNotesSyncService({

            syncService,

            metadataService,

            supabase

        }),

        [syncService, metadataService]

    );
}
