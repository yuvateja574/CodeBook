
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

import {
    createBookmarksSyncService
} from "../services/bookmarksSyncService.js";

import {
    createProgressSyncService
} from "../services/progressSyncService.js";

import {
    createSyncManager
} from "../services/syncManager.js";

export function useSyncManager() {

    const syncService = useSyncStorage();

    const metadataService = useSyncMetadata();

    return useMemo(() => {

        if (!supabase) return null;

        const dependencies = {

            syncService,

            metadataService,

            supabase

        };

        return createSyncManager({

            syncService,

            metadataService,

            notesSync:
                createNotesSyncService(dependencies),

            bookmarksSync:
                createBookmarksSyncService(dependencies),

            progressSync:
                createProgressSyncService(dependencies)

        });

    }, [syncService, metadataService]);
}
