
import { useMemo } from "react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    createChangeTrackingService
} from "../services/changeTrackingService.js";

export function useChangeTracking() {

    const storage = useAccountStorage();

    return useMemo(

        () => createChangeTrackingService(
            storage
        ),

        [storage]

    );
}
