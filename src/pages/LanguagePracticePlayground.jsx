import { useEffect, useRef, useState } from "react";
import { useAccountStorage } from "../context/StorageContext.jsx";
import { saveProgram } from "../services/savedProgramsService";
import "../styles/my-programs.css";
import { startBrowserPractice } from "../services/browserPracticeRunner";
import "../styles/language-practice-playground.css";

const LANGUAGES = {
    Python: {
        file: "main.py", browser: true, commands: ["py -3 main.py"],
        examples: {
            "Hello World": 'print("Hello, CodeBook!")',
            "Loops": 'for i in range(1, 6):\n    print(i)',
            "Functions": 'def add(a, b):\n    return a + b\n\nprint(add(10, 20))',
            "Lists": 'numbers = [10, 20, 30]\nprint(sum(numbers))',
            "User Input": 'name = input("Enter name: ")\nprint("Hello,", name)',
            "Classes": 'class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student("Asha")\nprint(student.name)'
        }
    },
    C: {
        file: "main.c", commands: ["gcc main.c -o main.exe", ".\\main.exe"],
        examples: {
            "Hello World": '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, CodeBook!\\n");\n    return 0;\n}',
            "Loops": '#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        printf("%d\\n", i);\n    }\n    return 0;\n}',
            "Functions": '#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    printf("%d\\n", add(10, 20));\n    return 0;\n}'
        }
    },
    "C++": {
        file: "main.cpp", commands: ["g++ main.cpp -o main.exe", ".\\main.exe"],
        examples: {
            "Hello World": '#include <iostream>\n\nint main() {\n    std::cout << "Hello, CodeBook!" << std::endl;\n    return 0;\n}',
            "Loops": '#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        std::cout << i << std::endl;\n    }\n}',
            "Functions": '#include <iostream>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    std::cout << add(10, 20) << std::endl;\n}'
        }
    },
    Java: {
        file: "Main.java", commands: ["javac Main.java", "java Main"],
        examples: {
            "Hello World": 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, CodeBook!");\n    }\n}',
            "Loops": 'public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i);\n        }\n    }\n}',
            "Methods": 'public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(10, 20));\n    }\n}'
        }
    },
    SQL: {
        file: "practice.sql", browser: true, commands: ["sqlite3 :memory: '.read practice.sql'"],
        examples: {
            "Select": "SELECT * FROM students;",
            "Filter": "SELECT name, marks\nFROM students\nWHERE marks >= 80;",
            "Aggregate": "SELECT COUNT(*) AS total,\n       AVG(marks) AS average_marks\nFROM students;",
            "Order By": "SELECT * FROM students\nORDER BY marks DESC;",
            "Create and Insert": "CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);\nINSERT INTO courses VALUES (1, 'Python'), (2, 'SQL');\nSELECT * FROM courses;",
            "Update": "UPDATE students SET marks = 95 WHERE id = 1;\nSELECT * FROM students;"
        }
    }
};

export default function LanguagePracticePlayground({language, active, loadRequest}) {
    const storage = useAccountStorage();
    const config = LANGUAGES[language];
    const first = Object.keys(config.examples)[0];
    const [example, setExample] = useState(first);
    const [code, setCode] = useState(config.examples[first]);
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [status, setStatus] = useState("Ready");
    const [running, setRunning] = useState(false);
    const runRef = useRef(null);
    const [savedRecord, setSavedRecord] = useState(null);
    const [programTitle, setProgramTitle] = useState(language + " - " + first);
    const [saveNotice, setSaveNotice] = useState("");
    const browserRun = config.browser && !window.codebookDesktop?.isDesktop;

    useEffect(() => () => runRef.current?.dispose(), []);

    useEffect(() => {
        if (!active && runRef.current) runRef.current.stop();
    }, [active]);

    useEffect(() => {
        if (!loadRequest) return;
        const record = loadRequest.program;
        if (record.language !== language) return;
        runRef.current?.stop();
        setExample("__saved__");
        setSavedRecord(record);
        setProgramTitle(record.title);
        setCode(record.code);
        setInput(record.input);
        setOutput("");
        setStatus("Ready");
        setSaveNotice("Opened: " + record.title);
    }, [loadRequest, language]);

    function saveCurrent(copy = false) {
        try {
            const record = saveProgram(storage, {
                title: programTitle, language, code, input
            }, copy ? null : savedRecord);
            setSavedRecord(record);
            setExample("__saved__");
            setSaveNotice("Saved: " + record.title);
        } catch (error) { setSaveNotice(error.message || "Unable to save program."); }
    }

    function reset() {
        if (savedRecord) {
            setCode(savedRecord.code);
            setInput(savedRecord.input);
            setProgramTitle(savedRecord.title);
            setOutput("");
            setStatus("Ready");
            setSaveNotice("");
        } else selectExample(example);
    }

    function run() {
        if (!browserRun || running || !code.trim()) return;
        setOutput("");
        setStatus("Running...");
        setRunning(true);
        try {
            runRef.current = startBrowserPractice({
                language, code, input,
                onOutput: text => setOutput(old => old + text),
                onFinish: (next, detail) => {
                    runRef.current = null;
                    setStatus(next);
                    setRunning(false);
                    if (detail) setOutput(old => old + "\n" + detail + "\n");
                }
            });
        } catch (error) {
            setOutput(String(error.message || error));
            setStatus("Execution failed");
            setRunning(false);
        }
    }

    function selectExample(name) {
        setSavedRecord(null);
        setProgramTitle(language + " - " + name);
        setSaveNotice("");
        setExample(name);
        setCode(config.examples[name]);
        setOutput("");
        setStatus("Ready");
    }

    function download() {
        // Export source only; this does not execute anything.
        const url = URL.createObjectURL(new Blob([code], {type:"text/plain;charset=utf-8"}));
        const link = document.createElement("a");
        link.href = url;
        link.download = config.file;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setStatus("Source download requested");
    }

    return (
        <section className="cb-lang-practice">
            <header>
                <h1>{language} Playground</h1>
                <p>{browserRun ? "Write and run practice programs in an isolated browser runtime." : "Write your program, download the source and compile or run it locally."}</p>
            </header>
            <div className="cb-lang-toolbar">
                <select aria-label="Select example" value={example}
                    disabled={running} onChange={e => selectExample(e.target.value)}>
                    {savedRecord && <option value="__saved__" disabled>Saved program</option>}
                    {Object.keys(config.examples).map(name => <option key={name}>{name}</option>)}
                </select>
                {browserRun && <>
                    <button className="cb-lang-primary" disabled={running || !code.trim()} onClick={run}>Run Code</button>
                    <button disabled={!running} onClick={() => runRef.current?.stop()}>Stop</button>
                </>}
                <button disabled={running} onClick={reset}>Reset</button>
                <button disabled={running || !code.trim()} onClick={download}>Download {config.file}</button>
            </div>
            <div className="cb-lang-save">
                <label>Program name
                    <input aria-label="Program name" value={programTitle}
                        onChange={e=>setProgramTitle(e.target.value)} maxLength={80} disabled={running}/>
                </label>
                <button className="cb-program-primary" disabled={running || !code.trim()}
                    onClick={()=>saveCurrent(false)}>{savedRecord ? "Update Saved Program" : "Save Program"}</button>
                {savedRecord && <button disabled={running || !code.trim()} onClick={()=>saveCurrent(true)}>Save New Copy</button>}
            </div>
            {saveNotice && <p className="cb-program-notice" role="status">{saveNotice}</p>}
            <div className="cb-lang-grid">
                <div className="cb-lang-panel">
                    <div className="cb-lang-label">{config.file}</div>
                    <textarea className="cb-lang-editor" aria-label={language + " source code"} value={code}
                        disabled={running} onChange={e => setCode(e.target.value)} maxLength={20000} spellCheck={false}/>
                    {language === "Python" && browserRun && <div className="cb-lang-input">
                        <label htmlFor="cb-python-stdin">Program input (one value per line, optional)</label>
                        <textarea id="cb-python-stdin" value={input} onChange={e => setInput(e.target.value)}
                            maxLength={4000} disabled={running} spellCheck={false} placeholder="Asha"/>
                    </div>}
                </div>
                <div className="cb-lang-panel">
                    <div className="cb-lang-label">{browserRun ? "Console Output" : "Local Compiler Commands"}</div>
                    {browserRun ? <pre className="cb-lang-output" aria-live="polite">{output || "Run your program to view its output."}</pre>
                    : <div className="cb-lang-local">
                        <p>Download the file, open its folder in PowerShell and execute these commands using an installed compiler or interpreter.</p>
                        <pre>{config.commands.join("\n")}</pre>
                        {language === "SQL" && <p>The browser's sample students table is not present in a local SQLite database; create your own table before running queries.</p>}
                        <small>Only run programs you wrote or trust. CodeBook does not execute local shell commands automatically.</small>
                    </div>}
                </div>
            </div>
            <div className="cb-lang-status" role="status">{status}</div>
            {language === "Python" && <p className="cb-lang-note">Core Python 3 practice via Skulpt in the web edition. No external package imports or host file/network access. Use your local Python installation for larger programs.</p>}
            {language === "SQL" && <p className="cb-lang-note">SQLite practice: each run creates a fresh in-memory students table. No connection to Supabase or MySQL.</p>}
        </section>
    );
}
