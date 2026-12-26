
export const AUTOMATIC_SYNC_ENABLED = false;

export const DEFAULT_SYNC_INTERVAL = 300000;

export const MIN_SYNC_INTERVAL = 60000;

export const MAX_SYNC_INTERVAL = 3600000;

export const SCHEDULER_STATUS = Object.freeze({

    STOPPED: "stopped",

    IDLE: "idle",

    CHECKING: "checking",

    OFFLINE: "offline",

    SUCCESS: "success",

    ERROR: "error"

});

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Validate synchronization interval

export function validateSyncInterval(interval) {

    return Number.isSafeInteger(interval) &&

        interval >= MIN_SYNC_INTERVAL &&

        interval <= MAX_SYNC_INTERVAL;
}

// Normalize scheduler configuration

export function normalizeSchedulerConfig(
    config = {}
) {

    if (
        !config ||
        typeof config !== "object" ||
        Array.isArray(config)
    ) {
        throw new Error("Invalid scheduler configuration.");
    }

    const interval =
        config.interval ?? DEFAULT_SYNC_INTERVAL;

    if (!validateSyncInterval(interval)) {

        throw new Error(
            "Invalid synchronization interval."
        );
    }

    return {

        enabled: config.enabled === true,

        interval,

        checkOnReconnect:
            config.checkOnReconnect !== false,

        mode: "read-only"
    };
}

// Calculate next scheduled check

export function calculateNextSyncTime(

    interval,

    now = Date.now()

) {

    if (!validateSyncInterval(interval)) {

        throw new Error("Invalid interval.");
    }

    if (
        !Number.isSafeInteger(now) ||
        now < 0 ||
        now > Number.MAX_SAFE_INTEGER - interval
    ) {

        throw new Error("Invalid timestamp.");
    }

    return now + interval;
}

// Create synchronization scheduler

export function createSyncSchedulerService({

    syncService,

    getPreview,

    isOnline = () =>
        globalThis.navigator?.onLine !== false,

    now = () => Date.now(),

    setTimer = (callback, delay) =>
        setTimeout(callback, delay),

    clearTimer = timer =>
        clearTimeout(timer)

} = {}) {

    if (
        !syncService ||
        typeof syncService.verifyAccount !== "function"
    ) {

        throw new Error(
            "Synchronization service required."
        );
    }

    if (typeof getPreview !== "function") {

        throw new Error(
            "Read-only preview function required."
        );
    }

    let configuration =
        normalizeSchedulerConfig();

    let timer = null;

    let running = false;

    let checking = false;

    let generation = 0;

    let ownerId = null;

    const listeners = new Set();

    let state = {

        status: SCHEDULER_STATUS.STOPPED,

        lastCheckedAt: null,

        nextCheckAt: null,

        successfulChecks: 0,

        failedChecks: 0,

        error: null,

        mode: "read-only"
    };

    function getStatus() {

        return {

            ...structuredClone(state),

            running,

            checking,

            configuration:
                structuredClone(configuration),

            automaticSyncEnabled: false
        };
    }

    function publish(changes) {

        state = {

            ...state,

            ...changes
        };

        for (const listener of listeners) {

            try {

                listener(getStatus());

            } catch {

                // UI listener failures must not
                // interrupt the scheduler.
            }
        }
    }

    function subscribe(listener) {

        if (typeof listener !== "function") {

            throw new Error("Invalid listener.");
        }

        listeners.add(listener);

        return () => listeners.delete(listener);
    }

    function cancelTimer() {

        if (timer !== null) {

            clearTimer(timer);

            timer = null;
        }
    }

    function stop() {

        generation++;

        running = false;

        ownerId = null;

        cancelTimer();

        publish({

            status: SCHEDULER_STATUS.STOPPED,

            nextCheckAt: null,

            error: null
        });
    }

    function configure(config) {

        if (running || checking) {

            throw new Error(
                "Stop the scheduler before configuring."
            );
        }

        configuration =
            normalizeSchedulerConfig(config);

        publish({});

        return structuredClone(configuration);
    }

    // Perform one read-only synchronization check

    async function checkNow() {

        if (checking) {

            return {

                success: false,

                status: "busy"
            };
        }

        if (!isOnline()) {

            publish({

                status: SCHEDULER_STATUS.OFFLINE,

                error: null
            });

            return {

                success: false,

                status: "offline"
            };
        }

        const currentGeneration = generation;

        checking = true;

        publish({

            status: SCHEDULER_STATUS.CHECKING,

            error: null
        });

        try {

            const userId =
                await syncService.verifyAccount();

            if (generation !== currentGeneration) {

                return {

                    success: false,

                    status: "cancelled"
                };
            }

            if (
                typeof userId !== "string" ||
                !UUID_PATTERN.test(userId)
            ) {

                throw new Error("Invalid account.");
            }

            if (ownerId && ownerId !== userId) {

                stop();

                return {

                    success: false,

                    status: "account-changed"
                };
            }

            ownerId = userId;

            // This callback must only read data.

            await getPreview();

            const verifiedUser =
                await syncService.verifyAccount();

            if (generation !== currentGeneration) {

                return {

                    success: false,

                    status: "cancelled"
                };
            }

            if (verifiedUser !== userId) {

                stop();

                return {

                    success: false,

                    status: "account-changed"
                };
            }

            publish({

                status: SCHEDULER_STATUS.SUCCESS,

                lastCheckedAt: now(),

                successfulChecks:
                    state.successfulChecks + 1,

                error: null
            });

            return {

                success: true,

                status: "success",

                mode: "read-only"
            };

        } catch {

            if (generation !== currentGeneration) {

                return {

                    success: false,

                    status: "cancelled"
                };
            }

            publish({

                status: SCHEDULER_STATUS.ERROR,

                failedChecks:
                    state.failedChecks + 1,

                error:
                    "Synchronization preview failed."
            });

            return {

                success: false,

                status: "error"
            };

        } finally {

            checking = false;

            publish({});
        }
    }

    // Prepare the next scheduled check

    function scheduleNext() {

        cancelTimer();

        if (
            !running ||
            !AUTOMATIC_SYNC_ENABLED
        ) {
            return;
        }

        const currentGeneration = generation;

        const nextCheckAt =
            calculateNextSyncTime(

                configuration.interval,

                now()
            );

        timer = setTimer(async () => {

            timer = null;

            if (
                !running ||
                generation !== currentGeneration
            ) {
                return;
            }

            try {

                await checkNow();

            } finally {

                if (
                    running &&
                    generation === currentGeneration
                ) {

                    scheduleNext();
                }
            }

        }, configuration.interval);

        publish({ nextCheckAt });
    }

    // Automatic execution remains locked

    function start() {

        if (!AUTOMATIC_SYNC_ENABLED) {

            throw new Error(
                "Automatic synchronization is disabled."
            );
        }

        if (!configuration.enabled) {

            throw new Error(
                "Scheduler is not enabled."
            );
        }

        if (running || checking) {

            throw new Error(
                "Scheduler is already active."
            );
        }

        running = true;

        publish({

            status: SCHEDULER_STATUS.IDLE
        });

        scheduleNext();
    }

    function handleOffline() {

        cancelTimer();

        publish({

            status: SCHEDULER_STATUS.OFFLINE,

            nextCheckAt: null
        });
    }

    async function handleOnline() {

        if (
            !running ||
            !AUTOMATIC_SYNC_ENABLED
        ) {

            return {

                success: false,

                status: "disabled"
            };
        }

        if (configuration.checkOnReconnect) {

            const result = await checkNow();

            if (running) {
                scheduleNext();
            }

            return result;
        }

        scheduleNext();

        return {

            success: false,

            status: "scheduled"
        };
    }

    return Object.freeze({

        configure,

        getStatus,

        subscribe,

        checkNow,

        start,

        stop,

        handleOnline,

        handleOffline
    });
}
