
const {
    contextBridge,
    ipcRenderer
} = require("electron");

contextBridge.exposeInMainWorld("codebookDesktop", {

    isDesktop: true,

    // Existing AI features

    getAIHealth: () =>
        ipcRenderer.invoke(
            "codebook:ai-health"
        ),

    askAI: payload =>
        ipcRenderer.invoke(
            "codebook:ai-chat",
            payload
        ),

    streamAI: (id, payload) =>
        ipcRenderer.invoke(
            "codebook:ai-stream",
            id,
            payload
        ),

    stopAI: id =>
        ipcRenderer.invoke(
            "codebook:ai-stop",
            id
        ),

    onAIChunk: callback => {

        const listener = (_, data) =>
            callback(data);

        ipcRenderer.on(
            "codebook:ai-chunk",
            listener
        );

        return () => {

            ipcRenderer.removeListener(
                "codebook:ai-chunk",
                listener
            );
        };
    },

    // Secure authentication storage

    authStorage: {

        isAvailable: () =>
            ipcRenderer.invoke(
                "codebook:auth-available"
            ),

        getItem: key =>
            ipcRenderer.invoke(
                "codebook:auth-get",
                key
            ),

        setItem: (key, value) =>
            ipcRenderer.invoke(
                "codebook:auth-set",
                key,
                value
            ),

        removeItem: key =>
            ipcRenderer.invoke(
                "codebook:auth-remove",
                key
            )
    }
});
