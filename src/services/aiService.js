import {
    isCloudConfigured,
    checkCloudHealth,
    openCloudAIStream
} from "./cloudService.js";

const WEB_BETA =
    import.meta.env.VITE_CODEBOOK_WEB_BETA === "true";

export function isAIAvailable() {
    return Boolean(window.codebookDesktop?.isDesktop) || (!WEB_BETA && isCloudConfigured());
}



export async function checkAIHealth() {

    if (!isAIAvailable()) {
        return {
            status: "offline",
            api_configured: false,
            message: "External AI generation is unavailable in this release."
        };
    }


    // Desktop mode
    if (window.codebookDesktop?.isDesktop) {
        return window.codebookDesktop.getAIHealth();
    }

    // Browser mode
    const health = await checkCloudHealth();

    return {
        ...health,
        api_configured:
            health.status === "online" &&
            health.streaming === true &&
            health.ai_enabled === true,

        message: health.ai_enabled
            ? "Cloud AI enabled."
            : "Cloud AI is currently disabled."
    };
}

export async function streamAI({
    message,
    mode,
    subject,
    history = [],
    onChunk,
    onDone,
    signal
}) {

    const payload = {
        message,
        mode,
        subject,
        history
    };

    if (!isAIAvailable()) {
        throw new Error(
            "External AI generation is unavailable in this release."
        );
    }

    signal?.throwIfAborted();

        // Desktop live streaming
    if (window.codebookDesktop?.streamAI) {

        const bridge = window.codebookDesktop;
        const id = crypto.randomUUID();

        const unsubscribe = bridge.onAIChunk(data => {

            if (data.id === id && !signal?.aborted) {
                onChunk?.(data.content);
            }
        });

        const stop = () => {
            bridge.stopAI(id).catch(() => {});
        };

        signal?.addEventListener("abort", stop, {
            once: true
        });

        try {

            signal?.throwIfAborted();

            const result = await bridge.streamAI(id, payload);

            signal?.throwIfAborted();

            if (!result.success || !result.response) {
                throw new Error("AI response failed.");
            }

            onChunk?.(result.response);
            onDone?.(result.response_time);

            return result.response;

        } finally {

            unsubscribe();
            signal?.removeEventListener("abort", stop);
        }
    }

// Electron desktop mode
    if (window.codebookDesktop?.isDesktop) {

        const result =
            await window.codebookDesktop.askAI(payload);

        signal?.throwIfAborted();

        if (!result.success || !result.response) {
            throw new Error("Unable to generate AI response.");
        }

        onChunk?.(result.response);
        onDone?.(result.response_time);

        return result.response;
    }

    // Browser streaming mode
    const response = await openCloudAIStream(
        payload,
        signal
    );

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let answer = "";
    let buffer = "";
    let finished = false;

    function processLine(line) {

        if (!line.trim()) return;

        const data = JSON.parse(line);

        if (data.type === "chunk") {

            answer += data.content;
            onChunk?.(answer);

        } else if (data.type === "done") {

            finished = true;
            onDone?.(data.response_time);

        } else if (data.type === "error") {

            throw new Error(
                data.message || "AI response failed."
            );
        }
    }

    try {

        while (true) {

            const { done, value } = await reader.read();

            if (done) break;

            buffer += decoder.decode(value, {
                stream: true
            });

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

        return answer;

    } finally {

        try {
            await reader.cancel();
        } catch {}

        reader.releaseLock();
    }
}
