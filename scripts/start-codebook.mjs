
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import net from "node:net";
import path from "node:path";

const root = fileURLToPath(
    new URL("../", import.meta.url)
);

const backendDir = path.join(root, "backend");

const python = path.join(
    backendDir,
    ".venv",
    "Scripts",
    "python.exe"
);

const vite = path.join(
    root,
    "node_modules",
    "vite",
    "bin",
    "vite.js"
);

const production = process.argv.includes("--production");

const env = {
    ...process.env,
    CODEBOOK_SESSION_TOKEN:
        randomBytes(32).toString("hex")
};

let backend;
let frontend;
let stopping = false;

// Check whether a port is already occupied
function isPortBusy(port) {

    return new Promise(resolve => {

        const socket = net.createConnection({
            host: "127.0.0.1",
            port
        });

        socket.setTimeout(1000);

        socket.once("connect", () => {
            socket.destroy();
            resolve(true);
        });

        socket.once("error", () => {
            socket.destroy();
            resolve(false);
        });

        socket.once("timeout", () => {
            socket.destroy();
            resolve(true);
        });
    });
}

// Stop a server and its child processes
function stopProcess(child) {

    return new Promise(resolve => {

        if (!child?.pid || child.exitCode !== null) {
            resolve();
            return;
        }

        if (process.platform === "win32") {

            const killer = spawn(
                "taskkill.exe",
                [
                    "/PID",
                    String(child.pid),
                    "/T",
                    "/F"
                ],
                {
                    windowsHide: true,
                    stdio: "ignore",
                    shell: false
                }
            );

            killer.once("close", () => resolve());

            killer.once("error", () => {
                child.kill();
                resolve();
            });

        } else {

            child.kill("SIGTERM");
            resolve();
        }
    });
}

// Automatic shutdown
async function shutdown(code = 0) {

    if (stopping) return;

    stopping = true;

    console.log("\n==============================");
    console.log("Stopping CodeBook...");
    console.log("==============================");

    await Promise.allSettled([
        stopProcess(frontend),
        stopProcess(backend)
    ]);

    const backendBusy = await isPortBusy(8001);
    const frontendBusy = await isPortBusy(5173);

    if (!backendBusy && !frontendBusy) {

        console.log("All CodeBook ports are free.");
        console.log("CodeBook stopped successfully.");

    } else {

        console.warn(
            "A server is still using a CodeBook port."
        );

        console.warn(
            "Check ports 8001 and 5173."
        );
    }

    process.exitCode =
        backendBusy || frontendBusy ? 1 : code;
}

process.on("SIGINT", () => {
    void shutdown();
});

process.on("SIGTERM", () => {
    void shutdown();
});

// Wait until AI backend is ready
async function waitForBackend() {

    for (let attempt = 0; attempt < 40; attempt++) {

        if (stopping) {
            throw new Error("Startup cancelled.");
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:8001/health",
                {
                    signal: AbortSignal.timeout(1000)
                }
            );

            if (response.ok) {

                const data = await response.json();

                if (
                    data.status === "online" &&
                    data.api_configured &&
                    data.authentication_configured
                ) {
                    return;
                }
            }

        } catch {}

        await new Promise(resolve =>
            setTimeout(resolve, 500)
        );
    }

    throw new Error("AI backend startup timed out.");
}

// Start CodeBook
async function start() {

    console.log("==============================");
    console.log("       CodeBook Launcher");
    console.log("==============================");

    console.log(
        "Mode:",
        production ? "Fast Preview" : "Development"
    );

    if (!existsSync(python)) {
        throw new Error("Python environment not found.");
    }

    if (!existsSync(vite)) {
        throw new Error("Run npm.cmd install first.");
    }

    if (
        production &&
        !existsSync(path.join(root, "dist", "index.html"))
    ) {
        throw new Error("Run npm.cmd run build first.");
    }

    const backendBusy = await isPortBusy(8001);
    const frontendBusy = await isPortBusy(5173);

    if (backendBusy || frontendBusy) {

        if (backendBusy) {
            console.error("Port 8001 is occupied.");
        }

        if (frontendBusy) {
            console.error("Port 5173 is occupied.");
        }

        throw new Error(
            "Stop the existing servers before starting."
        );
    }

    if (stopping) return;

    console.log("\nStarting AI backend...");

    backend = spawn(
        python,
        [
            "-m",
            "uvicorn",
            "ai_server:app",
            "--host",
            "127.0.0.1",
            "--port",
            "8001"
        ],
        {
            cwd: backendDir,
            env,
            stdio: "inherit",
            shell: false
        }
    );

    backend.on("error", error => {
        console.error(error.message);
        void shutdown(1);
    });

    backend.on("exit", code => {

        if (!stopping) {
            console.error("Backend stopped:", code);
            void shutdown(1);
        }
    });

    await waitForBackend();

    if (stopping) return;

    console.log("AI backend is ready.");
    console.log("Starting CodeBook frontend...");

    frontend = spawn(
        process.execPath,
        [
            vite,
            ...(production ? ["preview"] : [])
        ],
        {
            cwd: root,
            env,
            stdio: "inherit",
            shell: false
        }
    );

    frontend.on("error", error => {
        console.error(error.message);
        void shutdown(1);
    });

    frontend.on("exit", code => {

        if (!stopping) {
            void shutdown(code ?? 0);
        }
    });

    console.log("\nPress Ctrl + C to stop CodeBook.");
}

start().catch(error => {
    console.error(error.message);
    void shutdown(1);
});
