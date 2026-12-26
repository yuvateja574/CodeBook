
const {
    app,
    ipcMain,
    safeStorage
} = require("electron");

const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const MAX_SESSION_BYTES = 256 * 1024;

// Serialize storage operations to prevent
// overlapping reads, writes and removals.

let storageQueue = Promise.resolve();

function queueOperation(operation) {

    const result = storageQueue.then(operation);

    storageQueue = result.catch(() => {});

    return result;
}

// Storage directory

function getStoragePath() {

    return path.join(
        app.getPath("userData"),
        "secure-auth"
    );
}

// Modern encryption availability check

async function encryptionAvailable() {

    if (process.platform !== "win32") {
        return false;
    }

    try {

        return await safeStorage
            .isAsyncEncryptionAvailable();

    } catch {

        return false;
    }
}

// Verify the Electron IPC sender

function verifySender(event, getMainWindow) {

    const mainWindow = getMainWindow();

    if (
        !mainWindow ||
        mainWindow.isDestroyed() ||
        event.sender !== mainWindow.webContents ||
        event.senderFrame !==
            mainWindow.webContents.mainFrame
    ) {

        throw new Error(
            "Unauthorized authentication request."
        );
    }

    const expectedURL = pathToFileURL(
        path.join(
            __dirname,
            "../dist/index.html"
        )
    ).href;

    if (event.senderFrame.url !== expectedURL) {

        throw new Error(
            "Untrusted authentication source."
        );
    }
}

// Validate Supabase storage keys

function getSessionFile(key) {

    const allowedKeyPattern =
        /^sb-[a-zA-Z0-9-]{1,100}-auth-token(?:-code-verifier|-user|-flows-code-verifier)?$/;

    if (
        typeof key !== "string" ||
        !allowedKeyPattern.test(key)
    ) {

        console.error(
            "[CodeBook Auth] Rejected storage key."
        );

        throw new Error(
            "Invalid authentication storage key."
        );
    }

    return path.join(
        getStoragePath(),
        `${key}.encrypted`
    );
}

// Validate session size

function validateValue(value) {

    if (
        typeof value !== "string" ||
        Buffer.byteLength(value, "utf8") >
            MAX_SESSION_BYTES
    ) {

        throw new Error(
            "Invalid authentication session."
        );
    }
}

// Write encrypted data

async function writeEncryptedFile(file, value) {

    validateValue(value);

    await fs.mkdir(
        getStoragePath(),
        { recursive: true }
    );

    const encrypted =
        await safeStorage.encryptStringAsync(value);

    if (encrypted.length > MAX_SESSION_BYTES * 2) {

        throw new Error(
            "Encrypted session is too large."
        );
    }

    const temporaryFile = `${file}.tmp`;

    try {

        await fs.writeFile(
            temporaryFile,
            encrypted
        );

        await fs.rename(
            temporaryFile,
            file
        );

    } finally {

        await fs.rm(
            temporaryFile,
            { force: true }
        );
    }
}

// Read encrypted authentication data

async function readSession(key) {

    const file = getSessionFile(key);

    if (!(await encryptionAvailable())) {

        throw new Error(
            "Secure storage is unavailable."
        );
    }

    let encrypted;

    try {

        const stats = await fs.stat(file);

        if (
            !stats.isFile() ||
            stats.size > MAX_SESSION_BYTES * 2
        ) {

            throw new Error(
                "Invalid encrypted session file."
            );
        }

        encrypted = await fs.readFile(file);

    } catch (error) {

        if (error.code === "ENOENT") {
            return null;
        }

        throw error;
    }

    let decrypted;

    try {

        decrypted =
            await safeStorage.decryptStringAsync(
                encrypted
            );

        if (decrypted.shouldReEncrypt) {

            decrypted =
                await safeStorage.decryptStringAsync(
                    encrypted
                );

            validateValue(decrypted.result);

            await writeEncryptedFile(
                file,
                decrypted.result
            );
        }

        validateValue(decrypted.result);

    } catch {

        console.error(
            "[CodeBook Auth] Unable to restore saved session."
        );

        throw new Error(
            "Saved authentication data could not be restored."
        );
    }

    return decrypted.result;
}

// Save authentication session

async function saveSession(key, value) {

    const file = getSessionFile(key);

    if (!(await encryptionAvailable())) {

        throw new Error(
            "Secure storage is unavailable."
        );
    }

    await writeEncryptedFile(file, value);

    return true;
}

// Remove authentication session

async function removeSession(key) {

    const file = getSessionFile(key);

    await fs.rm(
        file,
        { force: true }
    );

    await fs.rm(
        `${file}.tmp`,
        { force: true }
    );

    return true;
}

// Register authentication IPC handlers

function registerAuthHandlers(getMainWindow) {

    console.log(
        "[CodeBook Auth] Storage path:",
        getStoragePath()
    );

    encryptionAvailable().then(available => {

        console.log(
            "[CodeBook Auth] Async encryption available:",
            available
        );
    });

    ipcMain.handle(
        "codebook:auth-available",
        async event => {

            verifySender(event, getMainWindow);

            return encryptionAvailable();
        }
    );

    ipcMain.handle(
        "codebook:auth-get",
        (event, key) => {

            verifySender(event, getMainWindow);

            return queueOperation(
                () => readSession(key)
            );
        }
    );

    ipcMain.handle(
        "codebook:auth-set",
        (event, key, value) => {

            verifySender(event, getMainWindow);

            return queueOperation(
                () => saveSession(key, value)
            );
        }
    );

    ipcMain.handle(
        "codebook:auth-remove",
        (event, key) => {

            verifySender(event, getMainWindow);

            return queueOperation(
                () => removeSession(key)
            );
        }
    );
}

module.exports = {
    registerAuthHandlers
};
