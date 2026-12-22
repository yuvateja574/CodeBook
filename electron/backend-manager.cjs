
const { sessionToken } = require("./session-token.cjs");

const { spawn, spawnSync } = require("child_process");

const { app } = require("electron");

const path = require("path");

const fs = require("fs");

let backendProcess = null;

function log(message) {

    try {

        const file = path.join(
            app.getPath("userData"),
            "backend.log"
        );

        fs.mkdirSync(path.dirname(file), {
            recursive: true
        });

        fs.appendFileSync(
            file,
            `[${new Date().toISOString()}] ${message}\n`
        );

    } catch {

        console.error("Unable to write backend log.");
    }
}

function startBackend() {

    if (backendProcess) return;

    const backendPath = app.isPackaged

        ? path.join(process.resourcesPath, "backend")

        : path.resolve(__dirname, "../backend");

    const pythonPath = path.join(
        backendPath,
        ".venv",
        "Scripts",
        "python.exe"
    );

    const serverPath = path.join(
        backendPath,
        "ai_server.py"
    );

    log("Starting CodeBook backend");

    if (!fs.existsSync(pythonPath)) {

        log("Python executable not found.");

        console.error("CodeBook Python backend unavailable.");

        return;
    }

    if (!fs.existsSync(serverPath)) {

        log("ai_server.py not found.");

        return;
    }

    try {

        const child = spawn(

            pythonPath,

            [
                "-u",
                "-m",
                "uvicorn",
                "ai_server:app",
                "--host",
                "127.0.0.1",
                "--port",
                "8001"
            ],

            {
                cwd: backendPath,

                windowsHide: true,

                shell: false,

                env: {

                    ...process.env,

                    CODEBOOK_SESSION_TOKEN: sessionToken,

                    PYTHONUNBUFFERED: "1",

                    PYTHONUTF8: "1"
                },

                stdio: ["ignore", "pipe", "pipe"]
            }
        );

        backendProcess = child;

        child.stdout.on("data", () => {

            log("Backend process output received.");
        });

        child.stderr.on("data", () => {

            log("Backend process diagnostic received.");
        });

        child.on("spawn", () => {

            log("Backend process started.");

            console.log("CodeBook backend starting...");
        });

        child.on("error", error => {

            log("Backend startup error: " + error.code);

            if (backendProcess === child) {

                backendProcess = null;
            }
        });

        child.on("exit", code => {

            log("Backend exited: " + code);

            if (backendProcess === child) {

                backendProcess = null;
            }
        });

    } catch {

        log("Unable to launch backend.");

        backendProcess = null;
    }
}

function stopBackend() {

    const child = backendProcess;

    if (!child) return;

    backendProcess = null;

    if (child.exitCode !== null || !child.pid) {

        return;
    }

    log("Stopping CodeBook backend.");

    if (process.platform === "win32") {

        const result = spawnSync(

            "taskkill.exe",

            [
                "/PID",
                String(child.pid),
                "/T",
                "/F"
            ],

            {
                windowsHide: true,

                shell: false,

                timeout: 5000
            }
        );

        if (result.status === 0) {

            log("Backend stopped successfully.");

            console.log("CodeBook backend stopped.");

        } else {

            log("Backend shutdown failed.");

            child.kill();
        }

    } else {

        child.kill();
    }
}

module.exports = {

    startBackend,

    stopBackend
};
