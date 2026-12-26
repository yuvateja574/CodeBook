
import { useMemo } from "react";

import {
    useSyncStorage
} from "./useSyncStorage.js";

import {
    useProgressSync
} from "./useProgressSync.js";

import {
    createProgressExecutionService
} from "../services/progressExecutionService.js";

export function useProgressExecution() {

    const syncService =
        useSyncStorage();

    const progressSync =
        useProgressSync();

    return useMemo(() => {

        if (
            !syncService ||
            !progressSync
        ) {
            return null;
        }

        return createProgressExecutionService({

            syncService,

            progressSync
        });

    }, [syncService, progressSync]);
}
