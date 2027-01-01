// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "react-01": {
        "introduction": "Build a simple study planner using React components, props and state.",
        "requirements": [
            "Node.js compatible with Vite 7 (your Node 24 works)",
            "npm",
            "React",
            "A separate project folder",
            "useState"
        ],
        "explanation": [
            "Create a StudyTask child component.",
            "Pass data and callbacks through props.",
            "Store a list of tasks and form input in useState.",
            "Update completed tasks immutably and show the completion count."
        ],
        "files": [
            {
                "name": "package.json",
                "code": "{\n  \"name\": \"codebook-learning-project\",\n  \"version\": \"1.0.0\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"scripts\": {\n    \"dev\": \"vite --host 127.0.0.1\",\n    \"build\": \"vite build\"\n  },\n  \"dependencies\": {\n    \"react\": \"^19.0.0\",\n    \"react-dom\": \"^19.0.0\"\n  },\n  \"devDependencies\": {\n    \"vite\": \"7.3.8\"\n  }\n}\n"
            },
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>CodeBook Practice Project</title></head><body><div id=\"root\"></div><script type=\"module\" src=\"/main.jsx\"></script></body></html>\n"
            },
            {
                "name": "main.jsx",
                "code": "import React from \"react\";\nimport {createRoot} from \"react-dom/client\";\nimport App from \"./App.jsx\";\nimport \"./style.css\";\ncreateRoot(document.getElementById(\"root\")).render(<App />);\n"
            },
            {
                "name": "App.jsx",
                "code": "import React, {useState} from \"react\";\n\nfunction StudyTask({task, onToggle, onRemove}) {\n  return (\n    <article className=\"row\">\n      <input type=\"checkbox\" checked={task.done} aria-label={\"Complete \" + task.title} onChange={onToggle}/>\n      <span className={task.done ? \"done\" : \"\"}>{task.title}</span>\n      <button onClick={onRemove}>Remove</button>\n    </article>\n  );\n}\n\nexport default function App() {\n  const [tasks, setTasks] = useState([]);\n  const [title, setTitle] = useState(\"\");\n  function add(event) {\n    event.preventDefault();\n    const text = title.trim();\n    if (!text) return;\n    setTasks(items => [...items, {id: crypto.randomUUID(), title: text, done: false}]);\n    setTitle(\"\");\n  }\n  return (\n    <main>\n      <h1>Study Planner</h1>\n      <form onSubmit={add}>\n        <label htmlFor=\"title\">Study task</label>\n        <input id=\"title\" value={title} maxLength={100} required onChange={e => setTitle(e.target.value)}/>\n        <button>Add task</button>\n      </form>\n      <p>{tasks.filter(t => t.done).length} / {tasks.length} completed</p>\n      {tasks.map(task => <StudyTask key={task.id} task={task}\n        onToggle={() => setTasks(list => list.map(t => t.id === task.id ? {...t, done: !t.done} : t))}\n        onRemove={() => setTasks(list => list.filter(t => t.id !== task.id))}/>)}\n    </main>\n  );\n}\n"
            },
            {
                "name": "style.css",
                "code": "* { box-sizing: border-box; }\nbody { margin: 0; background: #f3f5f9; color: #182235; font: 16px/1.5 system-ui, sans-serif; }\nmain { max-width: 820px; padding: 28px 18px; margin: auto; }\nh1 { color: #312e81; }\nform, article, section.panel { padding: 18px; margin: 12px 0; background: white; border: 1px solid #dce2ea; border-radius: 12px; }\nlabel { display: block; }\ninput:not([type=checkbox]), textarea, select { font: inherit; border: 1px solid #64748b; border-radius: 6px; padding: 10px; width: 100%; margin: 6px 0 12px; }\nbutton { font: inherit; border: 0; background: #4338ca; color: white; border-radius: 7px; padding: 9px 14px; cursor: pointer; margin: 3px; }\nbutton:disabled { opacity: .55; cursor: not-allowed; }\nbutton:focus-visible, a:focus-visible { outline: 2px solid #111827; outline-offset: 3px; }\n.row { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }\n.row > span { flex: 1; overflow-wrap: anywhere; }\n.done { text-decoration: line-through; color: #475569; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 230px),1fr)); gap: 12px; }\nprogress { width: 100%; accent-color: #4338ca; }\nnav { display: flex; gap: 16px; margin: 14px 0; }\na { color: #3730a3; }\n"
            }
        ],
        "commands": [
            "npm.cmd install",
            "npm.cmd run dev -- --port 5180",
            "Open the local URL printed by Vite"
        ],
        "output": "Add Review React components. The new task appears and the count is 0 / 1 completed. Tick it to see 1 / 1 completed. Remove deletes the task. This introductory version keeps tasks in memory.",
        "challenges": [
            "Persist tasks with a custom hook.",
            "Add difficulty filters.",
            "Add a study subject field."
        ]
    },
    "react-02": {
        "introduction": "Build a digital notebook with React forms, search, editing, deletion and local persistence.",
        "requirements": [
            "Node.js compatible with Vite 7 (your Node 24 works)",
            "npm",
            "React",
            "A separate project folder",
            "Controlled forms",
            "Local storage"
        ],
        "explanation": [
            "Load and validate the stored note array.",
            "Use controlled inputs for title and body.",
            "Implement creating, editing, searching and deleting notes.",
            "Save notes before updating the visible list and handle storage errors."
        ],
        "files": [
            {
                "name": "package.json",
                "code": "{\n  \"name\": \"codebook-learning-project\",\n  \"version\": \"1.0.0\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"scripts\": {\n    \"dev\": \"vite --host 127.0.0.1\",\n    \"build\": \"vite build\"\n  },\n  \"dependencies\": {\n    \"react\": \"^19.0.0\",\n    \"react-dom\": \"^19.0.0\"\n  },\n  \"devDependencies\": {\n    \"vite\": \"7.3.8\"\n  }\n}\n"
            },
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>CodeBook Practice Project</title></head><body><div id=\"root\"></div><script type=\"module\" src=\"/main.jsx\"></script></body></html>\n"
            },
            {
                "name": "main.jsx",
                "code": "import React from \"react\";\nimport {createRoot} from \"react-dom/client\";\nimport App from \"./App.jsx\";\nimport \"./style.css\";\ncreateRoot(document.getElementById(\"root\")).render(<App />);\n"
            },
            {
                "name": "App.jsx",
                "code": "import React, {useState} from \"react\";\n\nconst KEY = \"codebook-study-notebook-demo-v1\";\nfunction load() {\n  try {\n    const notes = JSON.parse(localStorage.getItem(KEY) || \"[]\");\n    if (!Array.isArray(notes) || notes.some(n => !n || typeof n.id !== \"string\" ||\n      typeof n.title !== \"string\" || typeof n.body !== \"string\")) throw Error(\"Invalid notes\");\n    return {notes, error: \"\"};\n  } catch {\n    return {notes: [], error: \"Stored notes could not be loaded.\"};\n  }\n}\n\nexport default function App() {\n  const [initial] = useState(load);\n  const [notes, setNotes] = useState(initial.notes);\n  const [error, setError] = useState(initial.error);\n  const [search, setSearch] = useState(\"\");\n  const [draft, setDraft] = useState({id: \"\", title: \"\", body: \"\"});\n  function write(next) {\n    try {\n      localStorage.setItem(KEY, JSON.stringify(next));\n      setNotes(next);\n      setError(\"\");\n      return true;\n    } catch {\n      setError(\"Could not save notes.\");\n      return false;\n    }\n  }\n  function save(event) {\n    event.preventDefault();\n    if (!draft.title.trim()) return;\n    const record = {...draft, title: draft.title.trim(), id: draft.id || crypto.randomUUID()};\n    const next = draft.id ? notes.map(n => n.id === draft.id ? record : n) : [...notes, record];\n    if (write(next)) setDraft({id: \"\", title: \"\", body: \"\"});\n  }\n  function remove(id) {\n    if (!window.confirm(\"Remove this note?\")) return;\n    if (write(notes.filter(n => n.id !== id)) && draft.id === id)\n      setDraft({id: \"\", title: \"\", body: \"\"});\n  }\n  const filtered = notes.filter(n => (n.title + \" \" + n.body).toLowerCase().includes(search.toLowerCase()));\n  return (\n    <main>\n      <h1>Digital Notebook</h1>\n      {error && <p role=\"alert\">{error}</p>}\n      <form onSubmit={save}>\n        <h2>{draft.id ? \"Edit note\" : \"New note\"}</h2>\n        <label htmlFor=\"title\">Title</label>\n        <input id=\"title\" required maxLength={100} value={draft.title} onChange={e => setDraft({...draft, title:e.target.value})}/>\n        <label htmlFor=\"body\">Note</label>\n        <textarea id=\"body\" rows={5} maxLength={5000} value={draft.body} onChange={e => setDraft({...draft, body:e.target.value})}/>\n        <button>Save note</button>\n        {draft.id && <button type=\"button\" onClick={() => setDraft({id:\"\",title:\"\",body:\"\"})}>Cancel</button>}\n      </form>\n      <label htmlFor=\"search\">Search notes</label>\n      <input id=\"search\" value={search} onChange={e => setSearch(e.target.value)}/>\n      {filtered.map(note => <article key={note.id}><h2>{note.title}</h2><p style={{whiteSpace:\"pre-wrap\",overflowWrap:\"anywhere\"}}>{note.body}</p>\n        <button onClick={() => setDraft({...note})}>Edit</button>\n        <button onClick={() => remove(note.id)}>Delete</button></article>)}\n      {!filtered.length && <p>No notes found.</p>}\n    </main>\n  );\n}\n"
            },
            {
                "name": "style.css",
                "code": "* { box-sizing: border-box; }\nbody { margin: 0; background: #f3f5f9; color: #182235; font: 16px/1.5 system-ui, sans-serif; }\nmain { max-width: 820px; padding: 28px 18px; margin: auto; }\nh1 { color: #312e81; }\nform, article, section.panel { padding: 18px; margin: 12px 0; background: white; border: 1px solid #dce2ea; border-radius: 12px; }\nlabel { display: block; }\ninput:not([type=checkbox]), textarea, select { font: inherit; border: 1px solid #64748b; border-radius: 6px; padding: 10px; width: 100%; margin: 6px 0 12px; }\nbutton { font: inherit; border: 0; background: #4338ca; color: white; border-radius: 7px; padding: 9px 14px; cursor: pointer; margin: 3px; }\nbutton:disabled { opacity: .55; cursor: not-allowed; }\nbutton:focus-visible, a:focus-visible { outline: 2px solid #111827; outline-offset: 3px; }\n.row { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }\n.row > span { flex: 1; overflow-wrap: anywhere; }\n.done { text-decoration: line-through; color: #475569; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 230px),1fr)); gap: 12px; }\nprogress { width: 100%; accent-color: #4338ca; }\nnav { display: flex; gap: 16px; margin: 14px 0; }\na { color: #3730a3; }\n"
            }
        ],
        "commands": [
            "npm.cmd install",
            "npm.cmd run dev -- --port 5180",
            "Open the local URL printed by Vite"
        ],
        "output": "Create a note called React hooks. Search for hooks, edit the note, and refresh the same browser URL. The edited note remains stored locally.",
        "challenges": [
            "Add categories.",
            "Add a pinned-notes filter.",
            "Implement JSON export and import with validation."
        ]
    },
    "react-03": {
        "introduction": "Build a multi-page learning dashboard with Context, hash navigation and a custom course-progress hook.",
        "requirements": [
            "Node.js compatible with Vite 7 (your Node 24 works)",
            "npm",
            "React",
            "A separate project folder",
            "Context API",
            "Custom hooks",
            "Effects"
        ],
        "explanation": [
            "Define sample courses with individual lesson IDs.",
            "Use a Context provider for completion state.",
            "Create a custom hook for accessing course state.",
            "Build Overview and Courses views using hash navigation.",
            "Calculate overall and course-level progress and save changes locally."
        ],
        "files": [
            {
                "name": "package.json",
                "code": "{\n  \"name\": \"codebook-learning-project\",\n  \"version\": \"1.0.0\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"scripts\": {\n    \"dev\": \"vite --host 127.0.0.1\",\n    \"build\": \"vite build\"\n  },\n  \"dependencies\": {\n    \"react\": \"^19.0.0\",\n    \"react-dom\": \"^19.0.0\"\n  },\n  \"devDependencies\": {\n    \"vite\": \"7.3.8\"\n  }\n}\n"
            },
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>CodeBook Practice Project</title></head><body><div id=\"root\"></div><script type=\"module\" src=\"/main.jsx\"></script></body></html>\n"
            },
            {
                "name": "main.jsx",
                "code": "import React from \"react\";\nimport {createRoot} from \"react-dom/client\";\nimport App from \"./App.jsx\";\nimport \"./style.css\";\ncreateRoot(document.getElementById(\"root\")).render(<App />);\n"
            },
            {
                "name": "App.jsx",
                "code": "import React, {createContext, useContext, useEffect, useState} from \"react\";\n\nconst courses = [\n  {id:\"python\", title:\"Python\", lessons:[\"Variables\",\"Loops\",\"Functions\"]},\n  {id:\"web\", title:\"Web Development\", lessons:[\"HTML\",\"CSS\",\"JavaScript\"]},\n  {id:\"sql\", title:\"SQL\", lessons:[\"SELECT\",\"JOIN\",\"GROUP BY\"]}\n];\nconst ids = courses.flatMap(c => c.lessons.map((_,i) => c.id + \":\" + i));\nconst KEY = \"codebook-demo-course-progress-v1\";\nconst CourseContext = createContext(null);\nfunction initialProgress() {\n  try {\n    const saved = JSON.parse(localStorage.getItem(KEY) || \"[]\");\n    return Array.isArray(saved) ? [...new Set(saved.filter(id => ids.includes(id)))] : [];\n  } catch { return []; }\n}\nfunction CourseProvider({children}) {\n  const [done,setDone] = useState(initialProgress);\n  const [error,setError] = useState(\"\");\n  function toggle(id) {\n    const next = done.includes(id) ? done.filter(x => x !== id) : [...done,id];\n    try {\n      localStorage.setItem(KEY,JSON.stringify(next));\n      setDone(next); setError(\"\");\n    } catch {setError(\"Progress could not be saved.\");}\n  }\n  return <CourseContext.Provider value={{courses,done,toggle,error}}>{children}</CourseContext.Provider>;\n}\nfunction useCourses() {\n  const context = useContext(CourseContext);\n  if (!context) throw Error(\"CourseProvider is required\");\n  return context;\n}\nfunction Overview() {\n  const {done,courses} = useCourses();\n  const percent = Math.round(done.length / ids.length * 100);\n  return <section className=\"panel\"><h2>Overview</h2><p>{courses.length} courses · {done.length} / {ids.length} lessons</p>\n    <p>Overall progress: {percent}%</p><progress value={percent} max={100} aria-label=\"Overall progress\"/></section>;\n}\nfunction Courses() {\n  const {courses,done,toggle} = useCourses();\n  return <div className=\"grid\">{courses.map(course => {\n    const count = course.lessons.filter((_,i) => done.includes(course.id+\":\"+i)).length;\n    return <article key={course.id}><h2>{course.title}</h2><p>{count}/{course.lessons.length} completed</p>\n      <progress value={count} max={course.lessons.length} aria-label={course.title+\" progress\"}/>\n      {course.lessons.map((lesson,i) => {\n        const id=course.id+\":\"+i;\n        return <label key={id}><input type=\"checkbox\" checked={done.includes(id)} onChange={() => toggle(id)}/> {lesson}</label>;\n      })}</article>;\n  })}</div>;\n}\nfunction Workspace() {\n  const {error} = useCourses();\n  const [page,setPage] = useState(() => window.location.hash === \"#courses\" ? \"courses\" : \"overview\");\n  useEffect(() => {\n    const change = () => setPage(window.location.hash === \"#courses\" ? \"courses\" : \"overview\");\n    window.addEventListener(\"hashchange\", change);\n    return () => window.removeEventListener(\"hashchange\", change);\n  }, []);\n  return <main><h1>Learning Dashboard</h1><nav aria-label=\"Pages\">\n    <a href=\"#overview\" aria-current={page===\"overview\"?\"page\":undefined}>Overview</a>\n    <a href=\"#courses\" aria-current={page===\"courses\"?\"page\":undefined}>Courses</a></nav>\n    {error && <p role=\"alert\">{error}</p>}{page === \"courses\" ? <Courses/> : <Overview/>}</main>;\n}\nexport default function App() {\n  return <CourseProvider><Workspace/></CourseProvider>;\n}\n"
            },
            {
                "name": "style.css",
                "code": "* { box-sizing: border-box; }\nbody { margin: 0; background: #f3f5f9; color: #182235; font: 16px/1.5 system-ui, sans-serif; }\nmain { max-width: 820px; padding: 28px 18px; margin: auto; }\nh1 { color: #312e81; }\nform, article, section.panel { padding: 18px; margin: 12px 0; background: white; border: 1px solid #dce2ea; border-radius: 12px; }\nlabel { display: block; }\ninput:not([type=checkbox]), textarea, select { font: inherit; border: 1px solid #64748b; border-radius: 6px; padding: 10px; width: 100%; margin: 6px 0 12px; }\nbutton { font: inherit; border: 0; background: #4338ca; color: white; border-radius: 7px; padding: 9px 14px; cursor: pointer; margin: 3px; }\nbutton:disabled { opacity: .55; cursor: not-allowed; }\nbutton:focus-visible, a:focus-visible { outline: 2px solid #111827; outline-offset: 3px; }\n.row { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }\n.row > span { flex: 1; overflow-wrap: anywhere; }\n.done { text-decoration: line-through; color: #475569; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 230px),1fr)); gap: 12px; }\nprogress { width: 100%; accent-color: #4338ca; }\nnav { display: flex; gap: 16px; margin: 14px 0; }\na { color: #3730a3; }\n"
            }
        ],
        "commands": [
            "npm.cmd install",
            "npm.cmd run dev -- --port 5180",
            "Open the local URL printed by Vite"
        ],
        "output": "Overview initially shows 0 / 9 lessons. Open Courses and mark all three Python lessons complete. Overview shows 3 / 9 lessons, 33% overall progress. Refreshing preserves progress.",
        "challenges": [
            "Add course search.",
            "Add a separate analytics view.",
            "Add tests for progress calculation."
        ]
    }
};
