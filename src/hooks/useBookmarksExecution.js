
import { useMemo } from "react";

import {
    useSyncStorage
} from "./useSyncStorage.js";

import {
    useBookmarksSync
} from "./useBookmarksSync.js";

import {
    createBookmarksExecutionService
} from "../services/bookmarksExecutionService.js";

export function useBookmarksExecution() {

    const syncService =
        useSyncStorage();

    const bookmarksSync =
        useBookmarksSync();

    return useMemo(() => {

        if (
            !syncService ||
            !bookmarksSync
        ) {

            return null;
        }

        return createBookmarksExecutionService({

            syncService,

            bookmarksSync

        });

    }, [syncService, bookmarksSync]);
}
