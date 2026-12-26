
import {
    useMemo,
    useEffect
} from "react";

import {
    useSyncStorage
} from "./useSyncStorage.js";

import {
    createSyncRecoveryService
} from "../services/syncRecoveryService.js";

export function useSyncRecovery() {

    const syncService = useSyncStorage();

    const recoveryService = useMemo(() => {

        if (!syncService) {
            return null;
        }

        return createSyncRecoveryService({

            syncService
        });

    }, [syncService]);

    useEffect(() => {

        return () => {

            recoveryService?.clearQueue();
        };

    }, [recoveryService]);

    return recoveryService;
}
