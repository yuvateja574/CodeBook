import {
    normalizeSchedulerConfig
} from "./syncSchedulerService.js";

export function createAutomaticPreviewService({

    getPreview,

    verifyAccount,

    isOnline = () => navigator.onLine,

    now = () => Date.now(),

    setTimer = (fn, delay) =>
        setTimeout(fn, delay),

    clearTimer = id =>
        clearTimeout(id)

}) {

    if (
        typeof getPreview !== "function" ||
        typeof verifyAccount !== "function"
    ) {
        throw new Error(
            "Preview and account verification are required."
        );
    }

    let config = normalizeSchedulerConfig();

    let generation = 0;
    let timer = null;
    let busy = false;
    let pending = false;

    const listeners = new Set();

    let state = {

        status: "stopped",

        lastCheckedAt: null,

        nextCheckAt: null,

        summary: null
    };

    function getStatus() {

        return {

            ...state,

            checking: busy,

            running: config.enabled
        };
    }

    function publish(patch = {}) {

        state = {
            ...state,
            ...patch
        };

        for (const listener of listeners) {

            try {

                listener(getStatus());

            } catch {
                // UI listener failure.
            }
        }
    }

    function subscribe(listener) {

        listeners.add(listener);

        return () => listeners.delete(listener);
    }

    function cancelTimer() {

        if (timer !== null) {
            clearTimer(timer);
        }

        timer = null;
    }

    function schedule() {

        cancelTimer();

        if (
            !config.enabled ||
            !isOnline()
        ) {

            publish({
                nextCheckAt: null
            });

            return;
        }

        const token = generation;

        timer = setTimer(() => {

            timer = null;

            if (token !== generation) return;

            if (busy) {

                pending = true;

            } else {

                void checkNow();
            }

        }, config.interval);

        publish({

            nextCheckAt:
                now() + config.interval
        });
    }

    async function checkNow() {

        if (!isOnline()) {

            offline();

            return false;
        }

        if (busy) return false;

        cancelTimer();

        const token = generation;

        busy = true;

        publish({

            status: "checking",

            nextCheckAt: null
        });

        try {

            const owner =
                await verifyAccount();

            if (
                token !== generation ||
                !isOnline()
            ) return false;

            const preview =
                await getPreview();

            if (
                token !== generation ||
                !isOnline()
            ) return false;

            if (
                await verifyAccount() !== owner
            ) {

                throw new Error(
                    "Account changed."
                );
            }

            if (
                token !== generation ||
                !isOnline()
            ) return false;

            const summary = {};

            for (const key of [
                "local",
                "cloud",
                "matching",
                "conflicts"
            ]) {

                const count =
                    preview?.totals?.[key];

                if (
                    !Number.isSafeInteger(count) ||
                    count < 0
                ) {

                    throw new Error(
                        "Invalid preview counts."
                    );
                }

                summary[key] = count;
            }

            publish({

                status: "success",

                lastCheckedAt: now(),

                summary
            });

            return true;

        } catch {

            if (token === generation) {

                publish({

                    status: "error",

                    summary: null
                });
            }

            return false;

        } finally {

            busy = false;

            publish();

            if (
                pending &&
                config.enabled &&
                isOnline()
            ) {

                pending = false;

                void checkNow();

            } else if (token === generation) {

                if (isOnline()) {

                    schedule();

                } else {

                    offline();
                }
            }
        }
    }

    function configure(options) {

        config =
            normalizeSchedulerConfig(options);

        generation++;

        pending = false;

        cancelTimer();

        publish({

            status: !config.enabled

                ? "stopped"

                : isOnline()

                    ? "idle"

                    : "offline",

            nextCheckAt: null,

            summary: null,

            lastCheckedAt: null
        });

        if (
            config.enabled &&
            isOnline()
        ) {

            if (busy) {

                pending = true;

            } else {

                void checkNow();
            }
        }
    }

    function stop() {

        configure({

            enabled: false,

            interval: config.interval
        });
    }

    function offline() {

        generation++;

        pending = false;

        cancelTimer();

        publish({

            status: "offline",

            nextCheckAt: null,

            summary: null
        });
    }

    function online() {

        if (
            !config.enabled ||
            !isOnline()
        ) return;

        if (config.checkOnReconnect) {

            if (busy) {

                pending = true;

            } else {

                void checkNow();
            }

        } else {

            publish({
                status: "idle"
            });

            schedule();
        }
    }

    return Object.freeze({

        getStatus,

        subscribe,

        configure,

        stop,

        checkNow,

        online,

        offline
    });
}