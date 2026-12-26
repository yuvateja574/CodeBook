
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createSyncMetadataService
} from "../services/syncMetadataStorage.js";

export function useSyncMetadata() {

    const storage = useAccountStorage();

    return useMemo(

        () => createSyncMetadataService(storage),

        [storage]

    );
}
