import Interpreter from "js-interpreter";

const MAX_STEPS = 200000;
const MAX_TIME = 2500;
const MAX_LINES = 150;

self.onmessage = event => {

    const code = event.data?.code;

    if (
        typeof code !== "string" ||
        code.length > 20000
    ) {
        self.postMessage({
            type: "error",
            text: "Invalid or oversized program."
        });

        return;
    }

    let lines = 0;

    const start = performance.now();

    function initialize(interpreter, globalObject) {

        const consoleObject =
            interpreter.nativeToPseudo({});

        function register(name, prefix = "") {

            const handler = function (...args) {

                if (lines >= MAX_LINES) return;

                lines++;

                const text = args
                    .slice(0, 20)
                    .map(value => {

                        if (
                            value !== null &&
                            typeof value === "object"
                        ) {
                            return "[Object - use JSON.stringify()]";
                        }

                        return String(value).slice(0, 500);

                    })
                    .join(" ")
                    .slice(0, 2000);

                self.postMessage({
                    type: "output",
                    text: prefix + text
                });

                if (lines === MAX_LINES) {
                    self.postMessage({
                        type: "output",
                        text: "Console output limit reached."
                    });
                }
            };

            interpreter.setProperty(
                consoleObject,
                name,
                interpreter.createNativeFunction(handler)
            );
        }

        register("log");
        register("warn", "Warning: ");
        register("error", "Error: ");
        register("info", "Info: ");

        interpreter.setProperty(
            globalObject,
            "console",
            consoleObject
        );
    }

    try {

        const interpreter =
            new Interpreter(code, initialize);

        // Disable regular expressions in this playground.
        interpreter.REGEXP_MODE = 0;

        let steps = 0;

        while (interpreter.step()) {

            steps++;

            if (
                steps >= MAX_STEPS ||
                performance.now() - start > MAX_TIME
            ) {
                throw new Error(
                    "Execution stopped: program limit exceeded."
                );
            }
        }

        self.postMessage({
            type: "done",
            elapsed: Math.round(
                performance.now() - start
            )
        });

    } catch (error) {

        self.postMessage({
            type: "error",
            text: String(
                error?.message || error
            ).slice(0, 2000)
        });
    }
};
