
const memoryStorage = new Map();

let storageModePromise = null;

async function getStorageMode() {

    if (!storageModePromise) {

        storageModePromise = (async () => {

            const bridge =
                window.codebookDesktop?.authStorage;

            if (!bridge) {
                return "memory";
            }

            try {

                const available =
                    await bridge.isAvailable();

                console.info(
                    "[CodeBook Auth] Storage mode:",
                    available
                        ? "encrypted"
                        : "temporary"
                );

                return available
                    ? "encrypted"
                    : "memory";

            } catch {

                console.warn(
                    "[CodeBook Auth] Secure storage unavailable."
                );

                return "memory";
            }

        })();
    }

    return storageModePromise;
}

export const desktopAuthStorage = {

    async getItem(key) {

        const mode = await getStorageMode();

        if (mode === "encrypted") {

            try {

                return await window.codebookDesktop
                    .authStorage.getItem(key);

            } catch {

                console.error(
                    "[CodeBook Auth] Session read failed."
                );

                throw new Error(
                    "Unable to restore saved authentication."
                );
            }
        }

        return memoryStorage.get(key) ?? null;
    },

    async setItem(key, value) {

        const mode = await getStorageMode();

        if (mode === "encrypted") {

            try {

                await window.codebookDesktop
                    .authStorage.setItem(key, value);

                return;

            } catch {

                console.error(
                    "[CodeBook Auth] Session save failed."
                );

                throw new Error(
                    "Unable to save authentication securely."
                );
            }
        }

        memoryStorage.set(key, value);
    },

    async removeItem(key) {

        const mode = await getStorageMode();

        if (mode === "encrypted") {

            try {

                await window.codebookDesktop
                    .authStorage.removeItem(key);

            } catch {

                console.error(
                    "[CodeBook Auth] Session removal failed."
                );

                throw new Error(
                    "Unable to remove saved authentication."
                );
            }
        }

        memoryStorage.delete(key);
    }
};

export async function getDesktopAuthStorageMode() {

    return getStorageMode();
}
