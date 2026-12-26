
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
    createBookmarksSyncService
} from "../services/bookmarksSyncService.js";

export function useBookmarksSync() {

    const syncService =
        useSyncStorage();

    const metadataService =
        useSyncMetadata();

    return useMemo(

        () => {

            if (!supabase) return null;

            return createBookmarksSyncService({

                syncService,

                metadataService,

                supabase

            });
        },

        [syncService, metadataService]

    );
}
