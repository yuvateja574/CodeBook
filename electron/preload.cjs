const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("codebookDesktop", {

    isDesktop: true,

    getAIHealth: () =>
        ipcRenderer.invoke("codebook:ai-health"),

    askAI: payload =>
        ipcRenderer.invoke("codebook:ai-chat", payload),

    streamAI: (id, payload) =>
        ipcRenderer.invoke("codebook:ai-stream", id, payload),

    stopAI: id =>
        ipcRenderer.invoke("codebook:ai-stop", id),

    onAIChunk: callback => {

        const listener = (_, data) => callback(data);

        ipcRenderer.on("codebook:ai-chunk", listener);

        return () => {
            ipcRenderer.removeListener(
                "codebook:ai-chunk", listener
            );
        };
    }
});
