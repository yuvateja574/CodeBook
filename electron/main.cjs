const codebookStartupTime = Date.now();
const { registerAIHandlers } = require("./ai-bridge.cjs");
const { startBackend, stopBackend } = require("./backend-manager.cjs");
const { app, BrowserWindow } = require("electron");
const path = require("path");

let mainWindow;

const hasLock = app.requestSingleInstanceLock();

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

        icon: path.join(__dirname, "../assets/codebook.ico"),

        backgroundColor: "#0b0f19",

        autoHideMenuBar: true,

        show: false,

        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            webSecurity: true
        }
    });

    mainWindow.webContents.setWindowOpenHandler(() => ({
        action: "deny"
    }));

    mainWindow.webContents.on(
        "will-navigate",
        (event) => event.preventDefault()
    );

    mainWindow.once("ready-to-show", () => {
        console.log(
            "CodeBook window ready:",
            Date.now() - codebookStartupTime,
            "ms"
        );

        mainWindow.show();
        mainWindow.maximize();
    });

    if (process.argv.includes("--dev")) {

        mainWindow.loadURL(
            "http://localhost:5173"
        );

    } else {

        mainWindow.loadFile(
            path.join(__dirname, "../dist/index.html")
        );

    }

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

app.whenReady().then(() => {
    if (!hasLock) return;
    registerAIHandlers();
    startBackend();

    createWindow();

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


app.on('before-quit', stopBackend);




