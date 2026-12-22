const API_URL = "http://127.0.0.1:8001";

export async function checkAIHealth() {

    const response = await fetch(
        `${API_URL}/health`,
        { signal: AbortSignal.timeout(5000) }
    );

    if (!response.ok) {
        throw new Error("AI backend is unavailable.");
    }

    return response.json();
}

export async function streamAI({
    message,
    mode = "chat",
    subject = "General",
    history = [],
    onChunk,
    onStart,
    onDone,
    signal
}) {

    const response = await fetch(
        `${API_URL}/chat/stream`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message,
                mode,
                subject,
                history: history.slice(-10)
            }),

            signal
        }
    );

    if (!response.ok || !response.body) {
        throw new Error(
            "Unable to connect to CodeBook AI."
        );
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";
    let fullResponse = "";
    let finished = false;

    function processLine(line) {

        if (!line.trim()) return;

        const data = JSON.parse(line);

        if (data.type === "start") {
            onStart?.(data);
        }

        if (data.type === "chunk") {

            fullResponse += data.content;

            onChunk?.(
                data.content,
                fullResponse
            );
        }

        if (data.type === "done") {
            finished = true;
            onDone?.(data);
        }

        if (data.type === "error") {
            throw new Error(data.message);
        }
    }

    try {

        while (true) {

            const { done, value } =
                await reader.read();

            if (done) break;

            buffer += decoder.decode(
                value,
                { stream: true }
            );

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

        if (!finished || !fullResponse.trim()) {
            throw new Error(
                "AI response was incomplete or empty."
            );
        }

        return fullResponse;

    } finally {

        await reader.cancel().catch(() => {});
        reader.releaseLock();

    }
}