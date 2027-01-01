// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "javascript-01": {
        "introduction": "Create a browser calculator with explicit arithmetic functions and validated input.",
        "requirements": [
            "Browser",
            "DOM and event handling",
            "Functions and arithmetic"
        ],
        "explanation": [
            "Create two numeric inputs and operation buttons.",
            "Connect buttons to a function with event listeners.",
            "Validate both values and check division by zero.",
            "Display the result without evaluating arbitrary code."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Calculator</title><style>body{font:16px system-ui;max-width:460px;margin:40px auto;padding:20px}label,input,output{display:block;margin:12px 0}button{padding:12px;margin:4px}output{font-size:24px;font-weight:bold}</style></head>\n<body><main><h1>Calculator</h1><label for=\"a\">First number</label><input type=\"number\" id=\"a\" step=\"any\"><label for=\"b\">Second number</label><input type=\"number\" id=\"b\" step=\"any\"><div id=\"operations\"><button data-op=\"+\">+</button><button data-op=\"-\">−</button><button data-op=\"*\">×</button><button data-op=\"/\">÷</button></div><output id=\"result\" aria-live=\"polite\">Enter two numbers.</output></main><script src=\"app.js\"></script></body></html>\n"
            },
            {
                "name": "app.js",
                "code": "const a = document.querySelector(\"#a\");\nconst b = document.querySelector(\"#b\");\nconst result = document.querySelector(\"#result\");\nconst operations = {\n  \"+\": (x, y) => x + y,\n  \"-\": (x, y) => x - y,\n  \"*\": (x, y) => x * y,\n  \"/\": (x, y) => x / y\n};\ndocument.querySelectorAll(\"[data-op]\").forEach(button => {\n  button.addEventListener(\"click\", () => {\n    const x = a.valueAsNumber, y = b.valueAsNumber;\n    const op = button.dataset.op;\n    if (!Number.isFinite(x) || !Number.isFinite(y)) {\n      result.textContent = \"Enter two valid numbers.\";\n      return;\n    }\n    if (op === \"/\" && y === 0) {\n      result.textContent = \"Cannot divide by zero.\";\n      return;\n    }\n    const value = operations[op](x, y);\n    result.textContent = Number.isFinite(value) ? String(value) : \"Result is too large.\";\n  });\n});\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "Enter 10 and 5. Click ×: 50. Click ÷: 2. Change the second number to 0 and click ÷: Cannot divide by zero.",
        "challenges": [
            "Add a clear button.",
            "Round decimal results.",
            "Add a local calculation history."
        ]
    },
    "javascript-02": {
        "introduction": "Build a task manager with add, complete, delete and local browser persistence.",
        "requirements": [
            "DOM",
            "Arrays and events",
            "localStorage",
            "A local HTTP server for reliable storage"
        ],
        "explanation": [
            "Create a form for new tasks.",
            "Load a validated task array from localStorage.",
            "Render task titles using textContent to avoid injecting HTML.",
            "Update task state and persist changes, then render again."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Task Manager</title><style>body{font:16px system-ui;max-width:620px;margin:40px auto;padding:20px}form,li{display:flex;gap:10px;align-items:center;flex-wrap:wrap}input,button{font:inherit;padding:8px}li{margin:12px 0}li span{flex:1;overflow-wrap:anywhere}.done{text-decoration:line-through;color:#475569}</style></head>\n<body><main><h1>Task Manager</h1><form id=\"form\"><label for=\"task\">New task</label><input id=\"task\" maxlength=\"100\" required><button>Add</button></form><p id=\"summary\" role=\"status\"></p><p id=\"error\" role=\"alert\"></p><ul id=\"list\"></ul></main><script src=\"app.js\"></script></body></html>\n"
            },
            {
                "name": "app.js",
                "code": "const KEY = \"codebook-demo-task-manager-v1\";\nconst list = document.querySelector(\"#list\");\nconst input = document.querySelector(\"#task\");\nconst error = document.querySelector(\"#error\");\nlet tasks = [];\ntry {\n  const stored = JSON.parse(localStorage.getItem(KEY) || \"[]\");\n  if (!Array.isArray(stored) || stored.some(t => !t || typeof t.id !== \"string\" ||\n    typeof t.title !== \"string\" || typeof t.done !== \"boolean\")) throw Error(\"Invalid data\");\n  tasks = stored;\n} catch {\n  error.textContent = \"Saved tasks could not be loaded.\";\n}\nfunction save(next) {\n  try {\n    localStorage.setItem(KEY, JSON.stringify(next));\n    tasks = next;\n    error.textContent = \"\";\n    render();\n  } catch { error.textContent = \"Unable to save tasks.\"; }\n}\nfunction render() {\n  list.replaceChildren();\n  document.querySelector(\"#summary\").textContent =\n    tasks.filter(t => t.done).length + \" of \" + tasks.length + \" complete\";\n  for (const task of tasks) {\n    const item = document.createElement(\"li\");\n    const check = document.createElement(\"input\");\n    check.type = \"checkbox\";\n    check.checked = task.done;\n    check.setAttribute(\"aria-label\", \"Complete \" + task.title);\n    check.addEventListener(\"change\", () =>\n      save(tasks.map(t => t.id === task.id ? {...t, done: check.checked} : t)));\n    const text = document.createElement(\"span\");\n    text.textContent = task.title;\n    if (task.done) text.className = \"done\";\n    const remove = document.createElement(\"button\");\n    remove.textContent = \"Delete\";\n    remove.addEventListener(\"click\", () => save(tasks.filter(t => t.id !== task.id)));\n    item.append(check, text, remove);\n    list.append(item);\n  }\n}\ndocument.querySelector(\"#form\").addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const title = input.value.trim();\n  if (!title) return;\n  save([...tasks, {id: crypto.randomUUID(), title, done: false}]);\n  input.value = \"\";\n});\nrender();\n"
            }
        ],
        "commands": [
            "py -3.13 -m http.server 8002 --bind 127.0.0.1",
            "Open http://127.0.0.1:8002/ in your browser"
        ],
        "output": "Add Review loops, tick its checkbox, and see 1 of 1 complete. Refresh the same URL and the checked task remains. Delete removes it.",
        "challenges": [
            "Add due dates.",
            "Filter tasks by status.",
            "Export tasks as JSON."
        ]
    },
    "javascript-03": {
        "introduction": "Build a timed interactive programming quiz with score and answer explanations.",
        "requirements": [
            "DOM",
            "Arrays and objects",
            "JS modules",
            "Timers"
        ],
        "explanation": [
            "Create a question bank in a separate ES module.",
            "Render questions and radio options with safe DOM methods.",
            "Record selected answers and use a deadline-based timer.",
            "On submission or timeout, score the answers and show feedback."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Programming Quiz</title><style>body{font:16px/1.5 system-ui;max-width:650px;margin:30px auto;padding:20px}fieldset{margin:15px 0;border:1px solid #aab3bf;border-radius:8px}label{display:block;margin:6px 0}button{padding:10px 18px;font:inherit}</style></head>\n<body><main><h1>Programming Quiz</h1><p id=\"timer\">60 seconds</p><form id=\"quiz\"></form><button id=\"submit\">Submit quiz</button><section id=\"result\" aria-live=\"polite\"></section></main><script type=\"module\" src=\"app.js\"></script></body></html>\n"
            },
            {
                "name": "questions.js",
                "code": "export const questions = [\n  {question: \"Which keyword declares a block-scoped variable?\", options: [\"var\", \"let\", \"print\"], correct: 1, explanation: \"let is block-scoped.\"},\n  {question: \"What is 2 ** 3?\", options: [\"6\", \"8\", \"9\"], correct: 1, explanation: \"The exponent operator raises 2 to the third power.\"},\n  {question: \"Which method adds an element to the end of an array?\", options: [\"pop()\", \"shift()\", \"push()\"], correct: 2, explanation: \"push() appends an element.\"}\n];\n"
            },
            {
                "name": "app.js",
                "code": "import {questions} from \"./questions.js\";\nconst quiz = document.querySelector(\"#quiz\");\nconst result = document.querySelector(\"#result\");\nconst submit = document.querySelector(\"#submit\");\nconst timer = document.querySelector(\"#timer\");\nlet finished = false;\nconst deadline = Date.now() + 60_000;\nquestions.forEach((q, i) => {\n  const field = document.createElement(\"fieldset\");\n  const legend = document.createElement(\"legend\");\n  legend.textContent = (i + 1) + \". \" + q.question;\n  field.append(legend);\n  q.options.forEach((option, j) => {\n    const label = document.createElement(\"label\");\n    const input = document.createElement(\"input\");\n    input.type = \"radio\"; input.name = \"q\" + i; input.value = String(j);\n    label.append(input, document.createTextNode(\" \" + option));\n    field.append(label);\n  });\n  quiz.append(field);\n});\nfunction finish() {\n  if (finished) return;\n  finished = true;\n  clearInterval(interval);\n  submit.disabled = true;\n  const answers = new FormData(quiz);\n  let score = 0;\n  const heading = document.createElement(\"h2\");\n  result.append(heading);\n  questions.forEach((q, i) => {\n    const correct = answers.get(\"q\" + i) === String(q.correct);\n    if (correct) score++;\n    const feedback = document.createElement(\"p\");\n    feedback.textContent = (i + 1) + \". \" + (correct ? \"Correct. \" : \"Incorrect or unanswered. \") + q.explanation;\n    result.append(feedback);\n  });\n  heading.textContent = \"Score: \" + score + \"/\" + questions.length;\n  quiz.querySelectorAll(\"input\").forEach(input => input.disabled = true);\n  timer.textContent = \"Quiz finished\";\n}\nconst interval = setInterval(() => {\n  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));\n  timer.textContent = seconds + \" seconds remaining\";\n  if (seconds === 0) finish();\n}, 250);\nsubmit.addEventListener(\"click\", finish);\nquiz.addEventListener(\"submit\", event => { event.preventDefault(); finish(); });\n"
            }
        ],
        "commands": [
            "py -3.13 -m http.server 8002 --bind 127.0.0.1",
            "Open http://127.0.0.1:8002/ in your browser"
        ],
        "output": "Select let, 8, and push(). Click Submit quiz. Score: 3/3, with one explanation for each question. If time expires, the quiz submits automatically.",
        "challenges": [
            "Add a larger question bank.",
            "Add a restart button.",
            "Shuffle question order."
        ]
    }
};
