const { app, BrowserWindow } = require("electron");
const { performance } = require("node:perf_hooks");

const start = performance.now();

function log(message) {
    console.log(
        `${message}: ${Math.round(performance.now() - start)} ms`
    );
}

app.whenReady().then(() => {

    log("Electron ready");

    const win = new BrowserWindow({
        width: 800,
        height: 500,
        title: "CodeBook Speed Test",
        backgroundColor: "#0b0f19",
        show: false,

        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    log("Window created");

    win.webContents.on("dom-ready", () => {
        log("DOM ready");
    });

    win.webContents.on("did-finish-load", () => {
        log("Page loaded");
    });

    win.once("ready-to-show", () => {
        log("Window ready");
        win.show();
    });

    win.loadURL(
        "data:text/html;charset=utf-8," +
        encodeURIComponent(`
            <html>
                <body style="
                    background: #0b0f19;
                    color: white;
                    font-family: Arial;
                    text-align: center;
                    padding: 100px;
                ">
                    <h1>CodeBook Speed Test</h1>
                    <p>Electron without React</p>
                </body>
            </html>
        `)
    ).catch(console.error);

});

app.on("window-all-closed", () => {
    app.quit();
});