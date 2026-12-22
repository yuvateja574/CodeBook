const { sessionToken } = require("./session-token.cjs");
const { ipcMain } = require("electron");
const { pathToFileURL } = require("url");
const path = require("path");

const API = "http://127.0.0.1:8001";

const allowedModes = [
    "chat", "explain", "debug",
    "generate", "error", "interview", "tutor"
];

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
        throw new Error("Invalid conversation history.");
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

async function request(endpoint, options = {}) {

    const response = await fetch(API + endpoint, {
        ...options,
        redirect: "error",
        signal: AbortSignal.timeout(90000)
    });

    if (!response.ok) {
        throw new Error(
            "AI backend error: " + response.status
        );
    }

    return response.json();
}

let busy = false;

function registerAIHandlers() {

    let active = null;

    ipcMain.handle("codebook:ai-stream",
        async (event, id, payload) => {

        validateSender(event);

        if (typeof id !== "string" || id.length > 100) {
            throw new Error("Invalid request ID.");
        }

        if (active || busy) {
            throw new Error("AI is already processing.");
        }

        const data = validatePayload(payload);
        const controller = new AbortController();

        active = {
            id,
            owner: event.sender.id,
            controller
        };

        busy = true;

        const timer = setTimeout(
            () => controller.abort(), 120000
        );

        const cancel = () => controller.abort();

        event.sender.once("destroyed", cancel);

        let reader;

        try {

            const response = await fetch(
                API + "/chat/stream",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    "X-CodeBook-Token": sessionToken
                    },
                    body: JSON.stringify(data),
                    signal: controller.signal,
                    redirect: "error"
                }
            );

            if (!response.ok || !response.body) {
                throw new Error("AI backend unavailable. HTTP status: " + response.status);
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

                    answer += item.content;

                    if (answer.length > 200000) {
                        throw new Error("Response too large.");
                    }

                    if (!event.sender.isDestroyed()) {
                        event.sender.send(
                            "codebook:ai-chunk",
                            { id, content: answer }
                        );
                    }

                } else if (item.type === "done") {

                    finished = true;
                    responseTime = item.response_time;

                } else if (item.type === "error") {

                    throw new Error("AI response failed.");
                }
            }

            while (true) {

                const { done, value } = await reader.read();

                if (done) break;

                buffer += decoder.decode(value, {
                    stream: true
                });

                if (buffer.length > 500000) {
                    throw new Error("Invalid stream.");
                }

                const lines = buffer.split("\n");
                buffer = lines.pop();

                for (const line of lines) {
                    processLine(line);
                }
            }

            buffer += decoder.decode();

            if (buffer.trim()) {
                processLine(buffer);
            }

            if (!finished || !answer.trim()) {
                throw new Error("Incomplete AI response.");
            }

            return {
                success: true,
                response: answer,
                response_time: responseTime
            };

        } finally {

            clearTimeout(timer);

            if (reader) {
                try {
                    await reader.cancel();
                } catch {}

                reader.releaseLock();
            }

            if (!event.sender.isDestroyed()) {
                event.sender.removeListener(
                    "destroyed", cancel
                );
            }

            active = null;
            busy = false;
        }
    });

    ipcMain.handle("codebook:ai-stop", (event, id) => {

        validateSender(event);

        if (
            active &&
            active.id === id &&
            active.owner === event.sender.id
        ) {
            active.controller.abort();
            return true;
        }

        return false;
    });


    ipcMain.handle("codebook:ai-health", async event => {
        validateSender(event);

        return request("/health");
    });

    ipcMain.handle("codebook:ai-chat", async (event, payload) => {

        validateSender(event);

        const data = validatePayload(payload);

        if (busy) {
            throw new Error("AI is already processing a request.");
        }

        busy = true;

        try {
            return await request("/chat", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "X-CodeBook-Token": sessionToken
                },

                body: JSON.stringify(data)
            });
        } finally {
            busy = false;
        }
    });
}

module.exports = { registerAIHandlers };



