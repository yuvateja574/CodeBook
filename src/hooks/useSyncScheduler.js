
import {

    useMemo,

    useEffect,

    useState

} from "react";

import {

    useSyncStorage

} from "./useSyncStorage.js";

import {

    createSyncSchedulerService

} from "../services/syncSchedulerService.js";

export function useSyncScheduler() {

    const syncService =
        useSyncStorage();

    const scheduler = useMemo(() => {

        if (!syncService) {
            return null;
        }

        return createSyncSchedulerService({

            syncService,

            getPreview: () =>
                syncService.getSyncPreview()

        });

    }, [syncService]);

    const [status, setStatus] =
        useState(null);

    useEffect(() => {

        if (!scheduler) {

            setStatus(null);

            return;
        }

        setStatus(scheduler.getStatus());

        const unsubscribe =
            scheduler.subscribe(setStatus);

        const handleOnline = () => {

            scheduler.handleOnline()
                .catch(() => {});
        };

        const handleOffline = () => {

            scheduler.handleOffline();
        };

        window.addEventListener(

            "online",

            handleOnline
        );

        window.addEventListener(

            "offline",

            handleOffline
        );

        return () => {

            unsubscribe();

            scheduler.stop();

            window.removeEventListener(

                "online",

                handleOnline
            );

            window.removeEventListener(

                "offline",

                handleOffline
            );
        };

    }, [scheduler]);

    return {

        scheduler,

        status
    };
}
