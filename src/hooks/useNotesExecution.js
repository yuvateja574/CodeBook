
import { useMemo } from "react";

import {
    useSyncStorage
} from "./useSyncStorage.js";

import {
    useNotesSync
} from "./useNotesSync.js";

import {
    createNotesExecutionService
} from "../services/notesExecutionService.js";

export function useNotesExecution() {

    const syncService = useSyncStorage();

    const notesSync = useNotesSync();

    return useMemo(() => {

        if (!syncService || !notesSync) {
            return null;
        }

        return createNotesExecutionService({

            syncService,

            notesSync
        });

    }, [syncService, notesSync]);
}
