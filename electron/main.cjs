
const startupTime = Date.now();

const { app, BrowserWindow } = require("electron");
const path = require("path");

const {
    registerAIHandlers
} = require("./ai-bridge.cjs");

const {
    registerAuthHandlers
} = require("./auth-storage.cjs");

const {
    startBackend,
    stopBackend
} = require("./backend-manager.cjs");

let mainWindow = null;

const hasLock = app.requestSingleInstanceLock();

function logTime(label) {

    console.log(
        `[CodeBook] ${label}:`,
        Date.now() - startupTime,
        "ms"
    );
}

if (!hasLock) {

    app.quit();

} else {

    app.on("second-instance", () => {

        if (mainWindow) {

            if (mainWindow.isMinimized()) {
                mainWindow.restore();
            }

            mainWindow.show();
            mainWindow.focus();
        }
    });
}

function createWindow() {

    mainWindow = new BrowserWindow({

        width: 1400,
        height: 900,

        minWidth: 900,
        minHeight: 600,

        title: "CodeBook",

        icon: path.join(
            __dirname,
            "../assets/codebook.ico"
        ),

        backgroundColor: "#0b0f19",

        autoHideMenuBar: true,

        show: false,

        webPreferences: {

            preload: path.join(
                __dirname,
                "preload.cjs"
            ),

            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            webSecurity: true
        }
    });

    logTime("Window created");

    mainWindow.webContents.openDevTools({
    mode: "detach"
});

    mainWindow.webContents.setWindowOpenHandler(
        () => ({
            action: "deny"
        })
    );

    mainWindow.webContents.on(
        "will-navigate",
        event => event.preventDefault()
    );

    mainWindow.webContents.once(
        "dom-ready",
        () => logTime("DOM ready")
    );

    mainWindow.webContents.once(
        "did-finish-load",
        () => logTime("Page loaded")
    );

    mainWindow.once("ready-to-show", () => {

        if (!mainWindow) return;

        mainWindow.maximize();
        mainWindow.show();

        logTime("Window ready");
    });

    const loading = process.argv.includes("--dev")

        ? mainWindow.loadURL(
            "http://localhost:5173"
        )

        : mainWindow.loadFile(
            path.join(
                __dirname,
                "../dist/index.html"
            )
        );

    loading.catch(error => {

        console.error(
            "CodeBook page loading failed:",
            error.message
        );
    });

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

app.whenReady().then(() => {

    if (!hasLock) return;

    logTime("Electron ready");

    // Existing AI handlers

    registerAIHandlers();

    // Secure authentication handlers

    registerAuthHandlers(
        () => mainWindow
    );

    console.log(
        "[CodeBook] Secure authentication handlers registered."
    );

    // Create desktop window

    createWindow();

    // Start existing AI backend

    startBackend();

    logTime("Backend launch requested");

    app.on("activate", () => {

        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on("window-all-closed", () => {

    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("before-quit", stopBackend);
