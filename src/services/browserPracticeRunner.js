// Runtime code runs in a worker inside an opaque-origin sandboxed frame.
// Only the pinned runtime source and the learner's code are sent.
const FRAME = `<!doctype html>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<script>
let worker;
let url;
function dispose() {
    if (worker) worker.terminate();
    if (url) URL.revokeObjectURL(url);
    worker = null;
    url = null;
}
window.addEventListener("message", event => {
    if (event.source !== parent) return;
    const data = event.data;
    if (data?.type === "stop") { dispose(); return; }
    if (data?.type !== "start" || worker) return;
    try {
        url = URL.createObjectURL(new Blob(
            [data.runtime, "\\n;\\n", data.runner],
            {type: "text/javascript"}
        ));
        worker = new Worker(url);
        worker.onmessage = e => parent.postMessage(e.data, "*");
        worker.onerror = e => parent.postMessage({
            type: "error", text: e.message || "Worker runtime failed."
        }, "*");
        worker.postMessage({code: data.code, input: data.input, testing: data.testing === true});
    } catch (error) {
        parent.postMessage({type: "error", text: String(error)}, "*");
    }
});
parent.postMessage({type:"ready"}, "*");
</script>`;

const COMMON = `
let remaining = 12000;
let messages = 0;
function output(value) {
    if (remaining <= 0 || messages >= 300) return;
    const text = String(value).slice(0, remaining);
    remaining -= text.length;
    messages++;
    self.postMessage({type: "output", text});
    if (remaining <= 0 || messages >= 300) {
        self.postMessage({type:"output", text:"\\n[Output limit reached]\\n"});
    }
}
function fail(error) {
    self.postMessage({type:"error", text:String(error).slice(0, 2000)});
}
`;

const PYTHON = COMMON + `
self.onmessage = async event => {
    try {
        const {code, input, testing} = event.data;
        const lines = input.split(/\\r?\\n/);
        const py = self.Sk || (typeof Sk !== "undefined" ? Sk : null);
        if (!py) throw new Error("Python runtime did not load.");
        py.configure({
            __future__: py.python3,
            execLimit: 2000,
            output,
            read: path => {
                // Skulpt loads its internal sys module for print and input.
                if (path === "src/builtin/sys.js") return py.builtinFiles.files[path];
                throw new Error("External module imports are not enabled.");
            },
            inputfunTakesPrompt: true,
            inputfun: prompt => {
                if (!lines.length) throw new Error("Add another line of input before running.");
                const value = lines.shift();
                if (testing) {
                    if (prompt) output(String(prompt));
                } else {
                    output(String(prompt || "") + value + "\\n");
                }
                return value;
            }
        });
        await py.misceval.asyncToPromise(() =>
            py.importMainWithBody("<stdin>", false, code, true)
        );
        self.postMessage({type:"done"});
    } catch (error) { fail(error); }
};
`;

const SQL = COMMON + `
self.onmessage = async event => {
    let db;
    try {
        const initialize = typeof initSqlJs === "function" ? initSqlJs : self.initSqlJs;
        if (typeof initialize !== "function") throw new Error("SQLite runtime did not load.");
        const SQLite = await initialize();
        db = new SQLite.Database();
        db.run("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, marks INTEGER); INSERT INTO students VALUES (1,'Asha',82),(2,'Ravi',91),(3,'Meena',76);");
        // In Test Lab, optional setup SQL adjusts a fresh temporary database.
        if (event.data.testing && event.data.input.trim()) db.run(event.data.input);
        let statements = 0;
        let totalRows = 0;
        for (const statement of db.iterateStatements(event.data.code)) {
            if (++statements > 50) throw new Error("Statement limit exceeded.");
            const columns = statement.getColumnNames();
            if (columns.length) output(columns.join(" | ") + "\\n");
            let rows = 0;
            while (statement.step()) {
                if (++totalRows > 200) throw new Error("Result limit reached (200 rows). Try LIMIT.");
                rows++;
                const values = statement.get().map(value =>
                    value === null ? "NULL" :
                    value instanceof Uint8Array ? "[BLOB]" :
                    String(value).slice(0, 300)
                );
                output(values.join(" | ") + "\\n");
            }
            if (columns.length) output("(" + rows + " rows)\\n\\n");
            else output("Statement completed.\\n");
        }
        if (!statements) output("No SQL statements found.\\n");
        self.postMessage({type:"done"});
    } catch (error) { fail(error); }
    finally { if (db) db.close(); }
};
`;

async function loadRuntime(language) {
    if (language === "Python") {
        // Load only when Run is clicked. Use Python 3 mode, without browser modules.
        const core = await import("skulpt/dist/skulpt.min.js?raw");
        const stdlib = await import("skulpt/dist/skulpt-stdlib.js?raw");
        return {runtime: core.default + "\n;\n" + stdlib.default, runner: PYTHON};
    }
    if (language === "SQL") {
        // Pure asm.js build is self-contained; no network or wasm fetch from the frame.
        const sql = await import("sql.js/dist/sql-asm.js?raw");
        return {runtime: sql.default, runner: SQL};
    }
    throw new Error("This language requires a local compiler.");
}

export function startBrowserPractice({language, code, input = "", testing = false, onOutput, onFinish}) {
    if (window.codebookDesktop?.isDesktop) {
        throw new Error("Browser execution is available in the web edition only.");
    }
    if (typeof code !== "string" || !code.trim() || code.length > 20000) {
        throw new Error("Enter a program of 1 to 20,000 characters.");
    }
    if (typeof input !== "string" || input.length > 4000) {
        throw new Error("Input must be under 4,001 characters.");
    }
    let active = true;
    let frame = null;
    let timer = null;
    let budget = 14000;
    let listener = null;

    function cleanup() {
        clearTimeout(timer);
        if (listener) window.removeEventListener("message", listener);
        if (frame) {
            frame.contentWindow?.postMessage({type:"stop"}, "*");
            frame.remove();
        }
        listener = null;
        frame = null;
    }

    function finish(status, detail = "") {
        if (!active) return;
        active = false;
        cleanup();
        onFinish(status, detail);
    }

    // Include loading time in the hard deadline.
    timer = setTimeout(() => finish("Timed out", "Execution time limit exceeded."), 12000);

    loadRuntime(language).then(({runtime, runner}) => {
        if (!active) return;
        frame = document.createElement("iframe");
        frame.setAttribute("sandbox", "allow-scripts");
        frame.setAttribute("aria-hidden", "true");
        frame.setAttribute("referrerpolicy", "no-referrer");
        frame.style.display = "none";
        let started = false;
        listener = event => {
            if (!active || event.source !== frame?.contentWindow || event.origin !== "null") return;
            const data = event.data;
            if (!data || typeof data !== "object") return;
            if (data.type === "ready" && !started) {
                started = true;
                frame.contentWindow.postMessage({type:"start", runtime, runner, code, input, testing: testing === true}, "*");
            } else if (started && data.type === "output" && typeof data.text === "string" && budget > 0) {
                const text = data.text.slice(0, budget);
                budget -= text.length;
                onOutput(text);
            } else if (started && data.type === "done") {
                finish("Completed");
            } else if (started && data.type === "error") {
                finish("Execution failed", typeof data.text === "string" ? data.text.slice(0, 2000) : "Runtime error.");
            }
        };
        window.addEventListener("message", listener);
        frame.srcdoc = FRAME;
        document.body.appendChild(frame);
    }).catch(error => finish("Execution failed", String(error?.message || error).slice(0, 2000)));

    return {
        stop: () => finish("Stopped", "Execution stopped."),
        dispose: () => {
            if (!active) return;
            active = false;
            cleanup();
        }
    };
}
