import {
    useState,
    useRef,
    useEffect
} from "react";

import {
    Play,
    Square,
    RotateCcw,
    Terminal,
    Trash2
} from "lucide-react";

import "../styles/javascript-playground.css";

const examples = {

    "Hello World": `console.log("Hello, CodeBook!");`,

    "Variables": `var name = "CodeBook";
var subject = "JavaScript";

console.log(name);
console.log(subject);`,

    "Arithmetic": `var a = 20;
var b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);`,

    "If Else": `var marks = 85;

if (marks >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}`,

    "For Loop": `for (var i = 1; i <= 10; i++) {
    console.log(i);
}`,

    "Functions": `function add(a, b) {
    return a + b;
}

console.log(add(10, 20));`,

    "Arrays": `var numbers = [10, 20, 30, 40];

for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}`,

    "Objects": `var student = {
    name: "Student",
    marks: 95
};

console.log(student.name);
console.log(student.marks);`,

    "Recursion": `function factorial(n) {

    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5));`,

    "Fibonacci": `var a = 0;
var b = 1;

for (var i = 0; i < 10; i++) {

    console.log(a);

    var next = a + b;

    a = b;
    b = next;
}`

};

export default function JavaScriptPlayground() {

    const [example, setExample] =
        useState("Hello World");

    const [code, setCode] =
        useState(examples["Hello World"]);

    const [output, setOutput] = useState([]);

    const [running, setRunning] = useState(false);

    const [status, setStatus] = useState("Ready");

    const workerRef = useRef(null);

    const timeoutRef = useRef(null);

    function cleanup() {

        clearTimeout(timeoutRef.current);

        timeoutRef.current = null;

        workerRef.current?.terminate();

        workerRef.current = null;
    }

    useEffect(() => {

        return () => cleanup();

    }, []);

    function finish(message) {

        cleanup();

        setRunning(false);

        setStatus(message);
    }

    function stop() {

        if (!workerRef.current) return;

        finish("Execution stopped");

        setOutput(previous => [
            ...previous,
            "Execution stopped."
        ]);
    }

    function run() {

        if (workerRef.current || !code.trim()) {
            return;
        }

        setOutput([]);
        setRunning(true);
        setStatus("Running...");

        try {

            const worker = new Worker(
                new URL(
                    "../workers/javascriptPlayground.worker.js",
                    import.meta.url
                ),
                { type: "module" }
            );

            workerRef.current = worker;

            worker.onmessage = event => {

                if (workerRef.current !== worker) {
                    return;
                }

                const data = event.data;

                if (data.type === "output") {

                    setOutput(previous => [
                        ...previous,
                        data.text
                    ]);

                } else if (data.type === "error") {

                    setOutput(previous => [
                        ...previous,
                        "Error: " + data.text
                    ]);

                    finish("Execution failed");

                } else if (data.type === "done") {

                    finish(
                        "Completed in " +
                        data.elapsed +
                        " ms"
                    );
                }
            };

            worker.onerror = event => {

                if (workerRef.current !== worker) {
                    return;
                }

                setOutput(previous => [
                    ...previous,
                    event.message ||
                    "Unable to start JavaScript worker."
                ]);

                finish("Execution failed");
            };

            timeoutRef.current = setTimeout(() => {

                if (workerRef.current !== worker) {
                    return;
                }

                setOutput(previous => [
                    ...previous,
                    "Time limit exceeded."
                ]);

                finish("Execution timed out");

            }, 6000);

            worker.postMessage({ code });

        } catch (error) {

            setOutput([error.message]);

            finish("Execution failed");
        }
    }

    function changeExample(event) {

        const selected = event.target.value;

        setExample(selected);
        setCode(examples[selected]);
        setOutput([]);
        setStatus("Ready");
    }

    function reset() {

        setCode(examples[example]);
        setOutput([]);
        setStatus("Ready");
    }

    return (

        <div className="cb-js-playground">

            <header className="cb-js-heading">

                <h1>JavaScript Playground</h1>

                <p>
                    Write, execute and test JavaScript programs.
                </p>

            </header>

            <div className="cb-js-toolbar">

                <select
                    aria-label="Practice example"
                    value={example}
                    onChange={changeExample}
                    disabled={running}
                >

                    {Object.keys(examples).map(name => (

                        <option key={name}>
                            {name}
                        </option>

                    ))}

                </select>

                <button
                    className="cb-js-run"
                    onClick={run}
                    disabled={running || !code.trim()}
                >
                    <Play size={17} />
                    Run Code
                </button>

                <button
                    onClick={stop}
                    disabled={!running}
                >
                    <Square size={17} />
                    Stop
                </button>

                <button
                    onClick={reset}
                    disabled={running}
                >
                    <RotateCcw size={17} />
                    Reset
                </button>

            </div>

            <div className="cb-js-grid">

                <section className="cb-js-panel">

                    <div className="cb-js-panel-header">
                        main.js
                    </div>

                    <textarea
                        aria-label="JavaScript source code"
                        value={code}
                        onChange={event =>
                            setCode(event.target.value)
                        }
                        spellCheck={false}
                        maxLength={20000}
                        disabled={running}
                    />

                </section>

                <section className="cb-js-panel">

                    <div className="cb-js-panel-header">

                        <Terminal size={18} />

                        Console Output

                        <button
                            onClick={() => setOutput([])}
                            disabled={running}
                            aria-label="Clear console"
                            title="Clear console"
                        >
                            <Trash2 size={17} />
                        </button>

                    </div>

                    <pre aria-live="polite">
                        {output.length
                            ? output.join("\n")
                            : "Run your code to see the output."}
                    </pre>

                </section>

            </div>

            <div
                className="cb-js-status"
                role="status"
            >
                {status}
            </div>

            <p className="cb-js-notice">
                Supports core ES5 JavaScript.
                Browser APIs, networking and regular
                expressions are disabled.
            </p>

        </div>
    );
}
