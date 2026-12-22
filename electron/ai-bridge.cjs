
const { sessionToken } = require("./session-token.cjs");
const { ipcMain } = require("electron");
const { pathToFileURL } = require("url");
const path = require("path");

const API = "http://127.0.0.1:8001";

// Maximum simultaneous AI requests
const MAX_CONCURRENT_REQUESTS = 2;

// Track streaming and normal requests
const activeRequests = new Map();

let normalRequests = 0;

const allowedModes = [
    "chat",
    "explain",
    "debug",
    "generate",
    "error",
    "interview",
    "tutor"
];

// Validate Electron sender
function validateSender(event) {

    const expected = pathToFileURL(
        path.resolve(__dirname, "../dist/index.html")
    ).href;

    if (
        !event.senderFrame ||
        event.senderFrame !== event.sender.mainFrame ||
        event.senderFrame.url !== expected
    ) {
        throw new Error("Unauthorized request.");
    }
}

// Validate AI payload
function validatePayload(payload) {

    if (
        !payload ||
        typeof payload.message !== "string" ||
        !payload.message.trim() ||
        payload.message.length > 20000
    ) {
        throw new Error("Invalid message.");
    }

    const history = payload.history || [];

    if (
        !Array.isArray(history) ||
        history.length > 10 ||
        !history.every(item =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string" &&
            item.content.length > 0 &&
            item.content.length <= 20000
        )
    ) {
        throw new Error(
            "Invalid conversation history."
        );
    }

    return {
        message: payload.message,

        mode: allowedModes.includes(payload.mode)
            ? payload.mode
            : "chat",

        subject: typeof payload.subject === "string"
            ? payload.subject.slice(0, 100)
            : "General",

        history: history.map(item => ({
            role: item.role,
            content: item.content
        }))
    };
}

// Count active AI requests
function getActiveCount() {

    return activeRequests.size + normalRequests;
}

// Check available processing capacity
function checkCapacity() {

    if (
        getActiveCount() >= MAX_CONCURRENT_REQUESTS
    ) {
        throw new Error(
            "AI is busy. Please wait for an active request to finish."
        );
    }
}

// Normal HTTP request
async function request(endpoint, options = {}) {

    const response = await fetch(
        API + endpoint,
        {
            ...options,

            redirect: "error",

            signal:
                options.signal ||
                AbortSignal.timeout(90000)
        }
    );

    if (!response.ok) {

        throw new Error(
            "AI backend error: " + response.status
        );
    }

    return response.json();
}

// Register Electron IPC handlers
function registerAIHandlers() {

    // ==============================
    // LIVE AI STREAMING
    // ==============================

    ipcMain.handle(
        "codebook:ai-stream",

        async (event, id, payload) => {

            validateSender(event);

            if (
                typeof id !== "string" ||
                !id.trim() ||
                id.length > 100
            ) {
                throw new Error(
                    "Invalid request ID."
                );
            }

            const data = validatePayload(payload);

            const sender = event.sender;

            const owner = sender.id;

            const key = `${owner}:${id}`;

            if (activeRequests.has(key)) {

                throw new Error(
                    "Duplicate AI request ID."
                );
            }

            checkCapacity();

            const controller =
                new AbortController();

            activeRequests.set(key, {
                id,
                owner,
                controller
            });

            console.log(
                `[CodeBook AI] Active requests: ` +
                `${getActiveCount()}/${MAX_CONCURRENT_REQUESTS}`
            );

            const timer = setTimeout(
                () => controller.abort(),
                120000
            );

            const cancel = () =>
                controller.abort();

            sender.once("destroyed", cancel);

            let reader;

            try {

                const response = await fetch(
                    API + "/chat/stream",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "X-CodeBook-Token":
                                sessionToken
                        },

                        body: JSON.stringify(data),

                        signal: controller.signal,

                        redirect: "error"
                    }
                );

                if (
                    !response.ok ||
                    !response.body
                ) {
                    throw new Error(
                        "AI backend unavailable. HTTP status: " +
                        response.status
                    );
                }

                reader = response.body.getReader();

                const decoder = new TextDecoder();

                let buffer = "";
                let answer = "";
                let finished = false;
                let responseTime = 0;

                function processLine(line) {

                    if (!line.trim()) return;

                    const item = JSON.parse(line);

                    if (item.type === "chunk") {

                        if (
                            typeof item.content !== "string"
                        ) {
                            throw new Error(
                                "Invalid AI response chunk."
                            );
                        }

                        answer += item.content;

                        if (answer.length > 200000) {

                            throw new Error(
                                "Response too large."
                            );
                        }

                        if (
                            !sender.isDestroyed() &&
                            !controller.signal.aborted
                        ) {

                            sender.send(
                                "codebook:ai-chunk",
                                {
                                    id,
                                    content: answer
                                }
                            );
                        }

                    } else if (
                        item.type === "done"
                    ) {

                        finished = true;

                        responseTime =
                            item.response_time;

                    } else if (
                        item.type === "error"
                    ) {

                        throw new Error(
    typeof item.message === "string"
        ? item.message.slice(0, 250)
        : "AI response failed."
);
                    }
                }

                // Read streaming response
                while (true) {

                    controller.signal.throwIfAborted();

                    const {
                        done,
                        value
                    } = await reader.read();

                    if (done) break;

                    buffer += decoder.decode(
                        value,
                        { stream: true }
                    );

                    if (buffer.length > 500000) {

                        throw new Error(
                            "Invalid stream."
                        );
                    }

                    const lines =
                        buffer.split("\n");

                    buffer = lines.pop();

                    for (const line of lines) {

                        processLine(line);
                    }
                }

                buffer += decoder.decode();

                if (buffer.trim()) {

                    processLine(buffer);
                }

                controller.signal.throwIfAborted();

                if (
                    !finished ||
                    !answer.trim()
                ) {

                    throw new Error(
                        "Incomplete AI response."
                    );
                }

                return {
                    success: true,

                    response: answer,

                    response_time: responseTime
                };

            } finally {

                clearTimeout(timer);

                controller.abort();

                if (reader) {

                    try {

                        await reader.cancel();

                    } catch {}

                    try {

                        reader.releaseLock();

                    } catch {}
                }

                if (!sender.isDestroyed()) {

                    sender.removeListener(
                        "destroyed",
                        cancel
                    );
                }

                // Remove only this request
                activeRequests.delete(key);

                console.log(
                    `[CodeBook AI] Active requests: ` +
                    `${getActiveCount()}/${MAX_CONCURRENT_REQUESTS}`
                );
            }
        }
    );

    // ==============================
    // STOP INDIVIDUAL AI REQUEST
    // ==============================

    ipcMain.handle(
        "codebook:ai-stop",

        (event, id) => {

            validateSender(event);

            if (
                typeof id !== "string" ||
                id.length > 100
            ) {
                return false;
            }

            const key =
                `${event.sender.id}:${id}`;

            const active =
                activeRequests.get(key);

            if (
                active &&
                active.owner === event.sender.id
            ) {

                active.controller.abort();

                return true;
            }

            return false;
        }
    );

    // ==============================
    // BACKEND HEALTH CHECK
    // ==============================

    ipcMain.handle(
        "codebook:ai-health",

        async event => {

            validateSender(event);

            return request("/health");
        }
    );

    // ==============================
    // NORMAL AI CHAT
    // ==============================

    ipcMain.handle(
        "codebook:ai-chat",

        async (event, payload) => {

            validateSender(event);

            const data =
                validatePayload(payload);

            checkCapacity();

            const controller =
                new AbortController();

            const sender = event.sender;

            const cancel = () =>
                controller.abort();

            normalRequests++;

            const timer = setTimeout(
                cancel,
                90000
            );

            sender.once("destroyed", cancel);

            try {

                return await request(
                    "/chat",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "X-CodeBook-Token":
                                sessionToken
                        },

                        body: JSON.stringify(data),

                        signal: controller.signal
                    }
                );

            } finally {

                clearTimeout(timer);

                controller.abort();

                if (!sender.isDestroyed()) {

                    sender.removeListener(
                        "destroyed",
                        cancel
                    );
                }

                normalRequests--;
            }
        }
    );
}

module.exports = {
    registerAIHandlers
};
