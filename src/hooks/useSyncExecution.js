
import { useMemo } from "react";

import {
    useSyncStorage
} from "./useSyncStorage.js";

import {
    createSyncExecutionEngine
} from "../services/syncExecutionEngine.js";

export function useSyncExecution() {

    const syncService = useSyncStorage();

    return useMemo(() => {

        if (!syncService) {
            return null;
        }

        return createSyncExecutionEngine({
            syncService
        });

    }, [syncService]);
}
