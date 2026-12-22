const { sessionToken } = require("./session-token.cjs");
const { spawn } = require("child_process");
const { app } = require("electron");
const path = require("path");
const fs = require("fs");

let backendProcess = null;

function log(message) {
    const file = path.join(
        app.getPath("userData"),
        "backend.log"
    );

    fs.appendFileSync(
        file,
        `[${new Date().toISOString()}] ${message}\n`
    );
}

function startBackend() {

    if (backendProcess) return;

    const backendPath = path.resolve(
        __dirname, "../backend"
    );

    const pythonPath = path.join(
        backendPath,
        ".venv",
        "Scripts",
        "python.exe"
    );

    log("Starting CodeBook backend");

    if (!fs.existsSync(pythonPath)) {
        log("Python executable not found");
        return;
    }

    backendProcess = spawn(
        pythonPath,
        [
            "-u",
            "-m", "uvicorn",
            "main:app",
            "--host", "127.0.0.1",
            "--port", "8001"
        ],
        {
            cwd: backendPath,
            windowsHide: true,
        env: { ...process.env, CODEBOOK_SESSION_TOKEN: sessionToken },
            shell: false,
            stdio: ["ignore", "pipe", "pipe"]
        }
    );

    backendProcess.stdout.on("data", data => {
        log("Backend process output received.");
    });

    backendProcess.stderr.on("data", data => {
        log("Backend process output received.");
    });

    backendProcess.on("error", error => {
        log("Startup error: " + error.message);
        backendProcess = null;
    });

    backendProcess.on("exit", code => {
        log("Backend exited: " + code);
        backendProcess = null;
    });
}

function stopBackend() {

    const child = backendProcess;

    if (!child) return;

    backendProcess = null;

    if (child.exitCode !== null || !child.pid) {
        return;
    }

    if (process.platform === "win32") {

        const { spawnSync } = require("child_process");

        const result = spawnSync(
            "taskkill.exe",
            ["/PID", String(child.pid), "/T", "/F"],
            {
                windowsHide: true,
                shell: false,
                timeout: 5000
            }
        );

        if (result.status === 0) {
            console.log("CodeBook backend stopped.");
        } else {
            console.error("Backend shutdown failed.");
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



