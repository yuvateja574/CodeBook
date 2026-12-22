
/* =====================================================
   CODEBOOK - REACT PROGRAMMING
   30 CHAPTERS | 180 LESSONS | 540 EXAMPLES
   ===================================================== */

// =====================================================
// REUSABLE LESSON AND EXAMPLE GENERATORS
// =====================================================

const imports = `import React, {
    Component,
    useState,
    useEffect,
    useContext,
    useRef,
    useReducer,
    useMemo,
    useCallback,
    useId,
    useTransition,
    useDeferredValue,
    useLayoutEffect,
    createContext,
    memo,
    lazy,
    Suspense
} from "react";`;

function app(body, extra = "") {
    return `${imports}

${extra}

export default function App() {
    ${body}
}`;
}

function view(jsx, setup = "", extra = "") {
    return app(`${setup}
    return (
        ${jsx}
    );`, extra);
}

function example(operator, code, output, explanation) {
    return {
        operator,
        title: operator,
        explanation,
        syntax: code,
        code,
        output: String(output),
        working: explanation,
        mistake:
            "Check component names, JSX syntax, imports and hook rules.",
        practice:
            `Modify the ${operator} example and observe the result.`
    };
}

function e(name, jsx, output, setup = "", extra = "") {
    return example(
        name,
        view(jsx, setup, extra),
        output,
        `Demonstrates ${name} in a React component.`
    );
}

function r(name, code, output, explanation = "") {
    return example(
        name,
        code,
        output,
        explanation || `Demonstrates ${name}.`
    );
}

function h(name, setup, jsx, output, extra = "") {
    return example(
        name,
        view(jsx, setup, extra),
        output,
        `Uses ${name} to implement component behavior.`
    );
}

function topic(title, explanation, examples) {
    return { title, explanation, examples };
}

function chapter(number, category, topics, level = "Beginner") {
    return topics.map((item, index) => ({
        id: `react-${number}-${index + 1}`,

        category:
            `${String(number).padStart(2, "0")}. ${category}`,

        title: item.title,
        level,
        explanation: item.explanation,

        points: [
            item.explanation,
            "React components describe user interfaces.",
            "Study each individual example separately.",
            "Practice by changing the example values."
        ],

        examples: item.examples,
        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,

        interview:
            `Explain ${item.title} with a suitable React example.`
    }));
}

// =====================================================
// CHAPTER 1 - INTRODUCTION TO REACT
// =====================================================

const chapter01 = chapter(1, "Introduction to React", [

    topic("What is React?",
        "React is a JavaScript library for building user interfaces.",
        [
            e("Hello React", '<h1>Hello React</h1>', "Hello React"),
            e("Welcome message", '<p>Welcome to CodeBook</p>', "Welcome to CodeBook"),
            e("Dynamic calculation", '<h2>{10 + 20}</h2>', "30")
        ]),

    topic("React Features",
        "React supports declarative rendering, reusable components and state.",
        [
            e("Declarative UI", '<h2>{ready ? "Ready" : "Loading"}</h2>', "Ready", "const ready = true;"),
            e("Reusable UI", '<><Card/><Card/></>', "Two cards", "", 'function Card(){return <p>Card</p>;}'),
            h("Reactive state", "const [n,setN]=useState(0);", '<button onClick={()=>setN(n+1)}>{n}</button>', "Number increases when clicked.")
        ]),

    topic("Component-Based Architecture",
        "Applications can be divided into reusable UI components.",
        [
            e("Header", '<Header/>', "CodeBook", "", 'function Header(){return <h1>CodeBook</h1>;}'),
            e("Footer", '<Footer/>', "Copyright", "", 'function Footer(){return <footer>Copyright</footer>;}'),
            e("Composition", '<><Header/><Content/></>', "Header and content", "", 'function Header(){return <h1>Header</h1>;} function Content(){return <p>Content</p>; }')
        ]),

    topic("React Elements",
        "React elements describe what should appear on the screen.",
        [
            e("JSX element", '<h1>Title</h1>', "Title"),
            e("createElement()", 'React.createElement("h2",null,"Hello")', "Hello"),
            e("Element variable", 'element', "React Element", 'const element=<p>React Element</p>;')
        ]),

    topic("Declarative Rendering",
        "React renders the UI based on current data.",
        [
            e("Boolean condition", '<p>{online?"Online":"Offline"}</p>', "Online", "const online=true;"),
            e("Data rendering", '<p>{student.name}</p>', "Alex", 'const student={name:"Alex"};'),
            e("Collection rendering", '<ul>{items.map(x=><li key={x}>{x}</li>)}</ul>', "Python, Java, React", 'const items=["Python","Java","React"];')
        ]),

    topic("React Application Basics",
        "React applications organize components into a component tree.",
        [
            e("Root component", '<main>Application</main>', "Application"),
            e("Nested component", '<main><Child/></main>', "Child component", "", 'function Child(){return <p>Child component</p>;}'),
            e("Multiple sections", '<><header>Header</header><main>Main</main><footer>Footer</footer></>', "Header, Main, Footer")
        ])
]);

// =====================================================
// CHAPTER 2 - INSTALLATION AND STRUCTURE
// =====================================================

const chapter02 = chapter(2, "Installation and Project Structure", [

    topic("Node.js and npm",
        "Node.js and npm provide the development environment.",
        [
            r("Node version", "node --version", "Installed Node.js version."),
            r("npm version", "npm --version", "Installed npm version."),
            r("Package initialization", "npm init -y", "Creates package.json in the current project.")
        ]),

    topic("Creating React Projects",
        "Vite can create a React development project.",
        [
            r("React project", "npm create vite@latest react-practice -- --template react", "Creates a React project."),
            r("TypeScript project", "npm create vite@latest react-ts -- --template react-ts", "Creates a React TypeScript project."),
            r("Install dependencies", "npm install", "Installs project dependencies.")
        ]),

    topic("Running React",
        "npm scripts start, build and preview Vite applications.",
        [
            r("Development", "npm run dev", "Starts the development server."),
            r("Production build", "npm run build", "Generates production files."),
            r("Preview", "npm run preview", "Previews the production build.")
        ]),

    topic("React Entry Point",
        "createRoot connects a React component tree to a DOM container.",
        [
            r("createRoot()", 'import {createRoot} from "react-dom/client";\nimport App from "./App.jsx";\ncreateRoot(document.getElementById("root")).render(<App/>);', "App appears in the root element."),
            r("HTML root", '<div id="root"></div>\n<script type="module" src="/src/main.jsx"></script>', "HTML entry-point fragment."),
            r("StrictMode", 'import {StrictMode} from "react";\nimport {createRoot} from "react-dom/client";\nimport App from "./App.jsx";\ncreateRoot(document.getElementById("root")).render(<StrictMode><App/></StrictMode>);', "App runs with development checks.")
        ]),

    topic("Imports and Exports",
        "JavaScript modules organize React components.",
        [
            r("Default export", 'export default function Header(){return <h1>Header</h1>;}', "Exports Header."),
            r("Named export", 'export function Footer(){return <footer>Footer</footer>;}', "Exports a named component."),
            r("Import component", 'import Header from "./Header.jsx";\nexport default function App(){return <Header/>;}', "Header appears.")
        ]),

    topic("Project Organization",
        "Folders separate components, pages, assets and styles.",
        [
            r("Components folder", "mkdir src/components", "Creates a components folder."),
            r("Pages folder", "mkdir src/pages", "Creates a pages folder."),
            r("Styles folder", "mkdir src/styles", "Creates a styles folder.")
        ])
]);

// =====================================================
// CHAPTER 3 - JSX
// =====================================================

const chapter03 = chapter(3, "JSX Syntax and Expressions", [

    topic("JSX Fundamentals",
        "JSX is a syntax extension used to describe React elements.",
        [
            e("Heading", '<h1>Hello JSX</h1>', "Hello JSX"),
            e("Paragraph", '<p>Learning React</p>', "Learning React"),
            e("Nested JSX", '<div><h2>Title</h2><p>Content</p></div>', "Title and Content")
        ]),

    topic("JavaScript Expressions",
        "Curly braces embed JavaScript expressions in JSX.",
        [
            e("Arithmetic", '<p>{5*5}</p>', "25"),
            e("Variable", '<p>{name}</p>', "Alex", 'const name="Alex";'),
            e("Function call", '<p>{Math.max(10,20)}</p>', "20")
        ]),

    topic("JSX Attributes",
        "JSX uses attributes to configure elements.",
        [
            e("className", '<p className="title">Title</p>', "Title with CSS class."),
            e("htmlFor", '<><label htmlFor="name">Name</label><input id="name"/></>', "Label connected to input."),
            e("Dynamic attribute", '<button disabled={disabled}>Save</button>', "Disabled Save button.", "const disabled=true;")
        ]),

    topic("JSX Fragments",
        "Fragments group elements without adding a wrapper DOM node.",
        [
            e("Short fragment", '<><h1>Title</h1><p>Text</p></>', "Title and Text"),
            e("React.Fragment", '<React.Fragment><p>A</p><p>B</p></React.Fragment>', "A and B"),
            e("Keyed fragment", '<>{[1,2].map(n=><React.Fragment key={n}><b>{n}</b><hr/></React.Fragment>)}</>', "Two numbered sections.")
        ]),

    topic("JSX Styling",
        "The style attribute accepts a JavaScript object.",
        [
            e("Color", '<p style={{color:"blue"}}>Blue text</p>', "Blue text"),
            e("Font size", '<p style={{fontSize:24}}>Large text</p>', "24px text"),
            e("Style object", '<div style={style}>Box</div>', "Styled box", 'const style={padding:20,backgroundColor:"#ddd"};')
        ]),

    topic("JSX Rules",
        "JSX requires valid element nesting and appropriate syntax.",
        [
            e("Self-closing tag", '<input placeholder="Enter text"/>', "Text input"),
            e("Single root", '<div><p>A</p><p>B</p></div>', "Two paragraphs"),
            e("JSX comment", '<div>{/* Comment */}<p>Visible</p></div>', "Visible")
        ])
]);

// =====================================================
// CHAPTER 4 - COMPONENTS
// =====================================================

const chapter04 = chapter(4, "Functional and Class Components", [

    topic("Functional Components",
        "A function component returns React elements.",
        [
            e("Basic function", '<Welcome/>', "Welcome", "", 'function Welcome(){return <h1>Welcome</h1>;}'),
            e("Arrow component", '<Card/>', "Card", "", 'const Card=()=> <p>Card</p>;'),
            e("Multiple components", '<><A/><B/></>', "A and B", "", 'function A(){return <p>A</p>;} function B(){return <p>B</p>;}')
        ]),

    topic("Class Components",
        "Class components extend React.Component and define render.",
        [
            e("Class component", '<Welcome/>', "Hello", "", 'class Welcome extends Component{render(){return <h1>Hello</h1>;}}'),
            e("Class props", '<Student name="Alex"/>', "Alex", "", 'class Student extends Component{render(){return <p>{this.props.name}</p>;}}'),
            e("Class state", '<Counter/>', "Count: 0", "", 'class Counter extends Component{state={count:0};render(){return <p>Count: {this.state.count}</p>;}}')
        ]),

    topic("Reusable Components",
        "Reusable components accept different data through props.",
        [
            e("Button component", '<><Btn text="Save"/><Btn text="Cancel"/></>', "Save and Cancel buttons", "", 'function Btn({text}){return <button>{text}</button>;}'),
            e("Card component", '<Card title="React"/>', "React", "", 'function Card({title}){return <article>{title}</article>;}'),
            e("Badge component", '<><Badge text="New"/><Badge text="Popular"/></>', "New and Popular", "", 'function Badge({text}){return <span>{text} </span>;}')
        ]),

    topic("Component Composition",
        "Composition combines small components into larger interfaces.",
        [
            e("Page layout", '<><Header/><Main/></>', "Header and Main", "", 'function Header(){return <header>Header</header>;} function Main(){return <main>Main</main>;}'),
            e("Card content", '<Card><p>Lesson</p></Card>', "Lesson inside card", "", 'function Card({children}){return <article>{children}</article>;}'),
            e("Nested layout", '<Layout><h1>Dashboard</h1></Layout>', "Dashboard", "", 'function Layout({children}){return <main>{children}</main>;}')
        ]),

    topic("Component Naming",
        "Custom component names begin with uppercase letters.",
        [
            e("PascalCase", '<StudentCard/>', "Student", "", 'function StudentCard(){return <p>Student</p>;}'),
            e("Navigation", '<NavBar/>', "Home", "", 'function NavBar(){return <nav>Home</nav>;}'),
            e("Product component", '<ProductItem/>', "Laptop", "", 'function ProductItem(){return <p>Laptop</p>;}')
        ]),

    topic("Pure Components",
        "Rendering should not mutate external data or perform side effects.",
        [
            e("Pure calculation", '<p>{double(5)}</p>', "10", 'const double=n=>n*2;'),
            e("Derived value", '<p>{price*quantity}</p>', "200", "const price=100,quantity=2;"),
            e("Immutable rendering", '<ul>{items.map(x=><li key={x}>{x}</li>)}</ul>', "A and B", 'const items=["A","B"];')
        ])
]);

// =====================================================
// CHAPTER 5 - PROPS
// =====================================================

const chapter05 = chapter(5, "Props and Component Communication", [

    topic("Passing Props",
        "Props pass information from a parent to a child component.",
        [
            e("String prop", '<Student name="Alex"/>', "Alex", "", 'function Student({name}){return <p>{name}</p>;}'),
            e("Number prop", '<Score marks={95}/>', "95", "", 'function Score({marks}){return <p>{marks}</p>;}'),
            e("Boolean prop", '<Status active={true}/>', "Active", "", 'function Status({active}){return <p>{active?"Active":"Inactive"}</p>;}')
        ]),

    topic("Destructuring Props",
        "Destructuring extracts named values from the props object.",
        [
            e("Single prop", '<User name="Alex"/>', "Alex", "", 'function User({name}){return <p>{name}</p>;}'),
            e("Multiple props", '<User name="Alex" age={20}/>', "Alex 20", "", 'function User({name,age}){return <p>{name} {age}</p>;}'),
            e("Renamed prop", '<User name="Alex"/>', "Alex", "", 'function User({name:studentName}){return <p>{studentName}</p>;}')
        ]),

    topic("Default Props",
        "Default parameter values handle missing or undefined props.",
        [
            e("Default name", '<User/>', "Guest", "", 'function User({name="Guest"}){return <p>{name}</p>;}'),
            e("Default count", '<Counter/>', "0", "", 'function Counter({count=0}){return <p>{count}</p>;}'),
            e("Override default", '<User name="Sam"/>', "Sam", "", 'function User({name="Guest"}){return <p>{name}</p>;}')
        ]),

    topic("Object and Array Props",
        "Props can contain structured JavaScript values.",
        [
            e("Object prop", '<User data={{name:"Alex"}}/>', "Alex", "", 'function User({data}){return <p>{data.name}</p>;}'),
            e("Array prop", '<List items={["A","B"]}/>', "A and B", "", 'function List({items}){return <ul>{items.map(x=><li key={x}>{x}</li>)}</ul>;}'),
            e("Spread props", '<User {...student}/>', "Alex", 'const student={name:"Alex"};', 'function User({name}){return <p>{name}</p>;}')
        ]),

    topic("Children Props",
        "children represents elements nested inside a component.",
        [
            e("Text children", '<Card>Hello</Card>', "Hello", "", 'function Card({children}){return <article>{children}</article>;}'),
            e("Element children", '<Card><h2>React</h2></Card>', "React heading", "", 'function Card({children}){return <article>{children}</article>;}'),
            e("Multiple children", '<Card><p>A</p><p>B</p></Card>', "A and B", "", 'function Card({children}){return <article>{children}</article>;}')
        ]),

    topic("Callback Props",
        "A parent can pass a function for a child to invoke.",
        [
            h("Click callback", 'const [n,setN]=useState(0);', '<><Child action={()=>setN(n+1)}/><p>{n}</p></>', "Child button increases parent count.", 'function Child({action}){return <button onClick={action}>Add</button>;}'),
            h("Data callback", 'const [text,setText]=useState("");', '<><Child send={setText}/><p>{text}</p></>', "Hello after clicking.", 'function Child({send}){return <button onClick={()=>send("Hello")}>Send</button>;}'),
            h("Reset callback", 'const [n,setN]=useState(10);', '<><p>{n}</p><Child reset={()=>setN(0)}/></>', "0 after reset.", 'function Child({reset}){return <button onClick={reset}>Reset</button>; }')
        ])
]);

// =====================================================
// CHAPTER 6 - STATE
// =====================================================

const chapter06 = chapter(6, "State Management", [

    topic("State Fundamentals",
        "State stores information that affects component rendering.",
        [
            h("Number state", "const [n]=useState(10);", '<p>{n}</p>', "10"),
            h("String state", 'const [name]=useState("Alex");', '<p>{name}</p>', "Alex"),
            h("Boolean state", "const [active]=useState(true);", '<p>{active?"Active":"Inactive"}</p>', "Active")
        ]),

    topic("Updating State",
        "State setter functions request an updated render.",
        [
            h("Increment", "const [n,setN]=useState(0);", '<button onClick={()=>setN(n+1)}>{n}</button>', "Increases on click."),
            h("Decrement", "const [n,setN]=useState(10);", '<button onClick={()=>setN(n-1)}>{n}</button>', "Decreases on click."),
            h("Reset", "const [n,setN]=useState(10);", '<button onClick={()=>setN(0)}>{n}</button>', "0 after click.")
        ]),

    topic("Object State",
        "Object state should be updated by creating new objects.",
        [
            h("Update name", 'const [user,setUser]=useState({name:"Alex"});', '<button onClick={()=>setUser({...user,name:"Sam"})}>{user.name}</button>', "Sam after click."),
            h("Update age", 'const [user,setUser]=useState({age:20});', '<button onClick={()=>setUser({...user,age:user.age+1})}>{user.age}</button>', "21 after click."),
            h("Nested object", 'const [u,setU]=useState({address:{city:"A"}});', '<button onClick={()=>setU({...u,address:{...u.address,city:"B"}})}>{u.address.city}</button>', "B after click.")
        ]),

    topic("Array State",
        "Array updates should create new arrays instead of mutating state.",
        [
            h("Add item", "const [a,setA]=useState([1,2]);", '<button onClick={()=>setA([...a,3])}>{a.join(",")}</button>', "1,2,3 after click."),
            h("Remove item", "const [a,setA]=useState([1,2,3]);", '<button onClick={()=>setA(a.filter(n=>n!==2))}>{a.join(",")}</button>', "1,3 after click."),
            h("Update item", "const [a,setA]=useState([1,2]);", '<button onClick={()=>setA(a.map(n=>n*2))}>{a.join(",")}</button>', "2,4 after click.")
        ]),

    topic("Lifting State Up",
        "Shared state belongs in the closest common parent.",
        [
            h("Shared count", "const [n,setN]=useState(0);", '<><button onClick={()=>setN(n+1)}>Add</button><Display n={n}/></>', "Display updates.", 'function Display({n}){return <p>{n}</p>;}'),
            h("Shared text", 'const [text,setText]=useState("");', '<><input value={text} onChange={e=>setText(e.target.value)}/><p>{text}</p></>', "Paragraph mirrors input."),
            h("Shared selection", 'const [item,setItem]=useState("A");', '<><button onClick={()=>setItem("B")}>B</button><p>{item}</p></>', "B after click.")
        ]),

    topic("Derived State",
        "Values calculable from current state usually need no separate state.",
        [
            h("Total", "const [quantity]=useState(3); const total=quantity*100;", '<p>{total}</p>', "300"),
            h("Filtered count", "const [items]=useState([1,2,3,4]);", '<p>{items.filter(n=>n>2).length}</p>', "2"),
            h("Full name", 'const [first]=useState("Alex");const [last]=useState("Lee");', '<p>{first+" "+last}</p>', "Alex Lee")
        ])
]);

// =====================================================
// CHAPTER 7 - EVENTS
// =====================================================

const chapter07 = chapter(7, "Event Handling", [

    topic("Click Events",
        "onClick registers a handler for click interactions.",
        [
            e("Basic click", '<button onClick={()=>console.log("Clicked")}>Click</button>', "Clicked in console."),
            h("Counter click", "const [n,setN]=useState(0);", '<button onClick={()=>setN(n+1)}>{n}</button>', "Count increases."),
            e("Named handler", '<button onClick={handle}>Save</button>', "Saved in console.", 'function handle(){console.log("Saved");}')
        ]),

    topic("Input Events",
        "onChange can synchronize form controls with state.",
        [
            h("Text input", 'const [text,setText]=useState("");', '<><input value={text} onChange={e=>setText(e.target.value)}/><p>{text}</p></>', "Typed text appears."),
            h("Checkbox", "const [checked,setChecked]=useState(false);", '<input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/>', "Checkbox toggles."),
            h("Select", 'const [v,setV]=useState("A");', '<select value={v} onChange={e=>setV(e.target.value)}><option>A</option><option>B</option></select>', "Selection changes.")
        ]),

    topic("Mouse Events",
        "Mouse handlers respond to pointer interactions.",
        [
            e("onMouseEnter", '<div onMouseEnter={()=>console.log("Enter")}>Hover</div>', "Enter in console."),
            e("onMouseLeave", '<div onMouseLeave={()=>console.log("Leave")}>Hover</div>', "Leave in console."),
            e("onDoubleClick", '<button onDoubleClick={()=>console.log("Double")}>Click twice</button>', "Double in console.")
        ]),

    topic("Keyboard Events",
        "Keyboard events provide information about pressed keys.",
        [
            e("onKeyDown", '<input onKeyDown={e=>console.log(e.key)}/>', "Pressed key in console."),
            e("onKeyUp", '<input onKeyUp={e=>console.log(e.key)}/>', "Released key in console."),
            e("Enter key", '<input onKeyDown={e=>{if(e.key==="Enter")console.log("Enter");}}/>', "Enter when pressed.")
        ]),

    topic("Event Objects",
        "React event objects provide event details and control methods.",
        [
            e("event.target", '<button onClick={e=>console.log(e.target.textContent)}>Save</button>', "Save in console."),
            e("event.type", '<button onClick={e=>console.log(e.type)}>Click</button>', "click in console."),
            e("preventDefault()", '<form onSubmit={e=>{e.preventDefault();console.log("Demo");}}><button>Submit</button></form>', "Demo without page navigation.")
        ]),

    topic("Passing Event Arguments",
        "Arrow functions can pass custom arguments to handlers.",
        [
            e("String argument", '<button onClick={()=>show("React")}>Show</button>', "React in console.", "const show=x=>console.log(x);"),
            e("Number argument", '<button onClick={()=>show(10)}>Show</button>', "10 in console.", "const show=x=>console.log(x);"),
            e("Stop propagation", '<div onClick={()=>console.log("Parent")}><button onClick={e=>{e.stopPropagation();console.log("Child");}}>Click</button></div>', "Child only.")
        ])
]);

// =====================================================
// CHAPTER 8 - CONDITIONAL RENDERING
// =====================================================

const chapter08 = chapter(8, "Conditional Rendering", [

    topic("If Statements",
        "Components can return different JSX using if statements.",
        [
            r("If return", app('const ready=true;\nif(ready)return <p>Ready</p>;\nreturn <p>Loading</p>;'), "Ready"),
            r("Early return", app('const error=true;\nif(error)return <p>Error</p>;\nreturn <p>Success</p>;'), "Error"),
            r("If else", app('const n=5;\nif(n>0){return <p>Positive</p>;}else{return <p>Other</p>;}'), "Positive")
        ]),

    topic("Ternary Rendering",
        "The conditional operator selects one of two expressions.",
        [
            e("Status", '<p>{true?"Online":"Offline"}</p>', "Online"),
            e("Grade", '<p>{80>=40?"Pass":"Fail"}</p>', "Pass"),
            h("Toggle label", "const [on,setOn]=useState(false);", '<button onClick={()=>setOn(!on)}>{on?"ON":"OFF"}</button>', "Switches between ON and OFF.")
        ]),

    topic("Logical AND Rendering",
        "Logical AND can conditionally include JSX.",
        [
            e("Show message", '<div>{true&&<p>Visible</p>}</div>', "Visible"),
            e("Hide message", '<div>{false&&<p>Hidden</p>}</div>', "Empty div."),
            e("Positive count", '<div>{3>0&&<p>Items available</p>}</div>', "Items available")
        ]),

    topic("Null Rendering",
        "Returning null renders no visible output for that component.",
        [
            e("Null component", '<Hidden/>', "Nothing visible.", "", 'function Hidden(){return null;}'),
            e("Conditional null", '<Message show={false}/>', "Nothing visible.", "", 'function Message({show}){return show?<p>Hello</p>:null;}'),
            e("Optional element", '<div>{null}<p>Visible</p></div>', "Visible")
        ]),

    topic("Multiple Conditions",
        "Multiple branches can represent several UI states.",
        [
            e("Loading state", '<p>{status==="loading"?"Loading":status==="error"?"Error":"Ready"}</p>', "Loading", 'const status="loading";'),
            e("Grade status", '<p>{n>=90?"A+":n>=80?"A":"B"}</p>', "A", "const n=85;"),
            e("Switch component", '<Status value="success"/>', "Success", "", 'function Status({value}){switch(value){case "success":return <p>Success</p>;default:return <p>Unknown</p>;}}')
        ]),

    topic("Show and Hide UI",
        "State can control whether elements are rendered.",
        [
            h("Toggle paragraph", "const [show,setShow]=useState(false);", '<><button onClick={()=>setShow(!show)}>Toggle</button>{show&&<p>Hello</p>}</>', "Paragraph toggles."),
            h("Details panel", "const [open,setOpen]=useState(false);", '<><button onClick={()=>setOpen(!open)}>Details</button>{open&&<article>Information</article>}</>', "Details appear or disappear."),
            h("Disabled action", "const [ready,setReady]=useState(false);", '<><button onClick={()=>setReady(true)}>Enable</button><button disabled={!ready}>Save</button></>', "Save becomes enabled.")
        ])
]);

// =====================================================
// CHAPTER 9 - LISTS AND KEYS
// =====================================================

const chapter09 = chapter(9, "Lists and Keys", [

    topic("Rendering Arrays",
        "map transforms array values into React elements.",
        [
            e("Number list", '<ul>{[1,2,3].map(n=><li key={n}>{n}</li>)}</ul>', "1, 2, 3"),
            e("String list", '<ul>{["React","Java"].map(x=><li key={x}>{x}</li>)}</ul>', "React, Java"),
            e("Object list", '<ul>{items.map(x=><li key={x.id}>{x.name}</li>)}</ul>', "Alex", 'const items=[{id:1,name:"Alex"}];')
        ]),

    topic("React Keys",
        "Stable keys help React identify siblings across renders.",
        [
            e("ID key", '<ul>{items.map(x=><li key={x.id}>{x.text}</li>)}</ul>', "A, B", 'const items=[{id:1,text:"A"},{id:2,text:"B"}];'),
            e("Unique string key", '<ul>{["Python","React"].map(x=><li key={x}>{x}</li>)}</ul>', "Python, React"),
            e("Composite key", '<ul>{items.map(x=><li key={`${x.group}-${x.id}`}>{x.name}</li>)}</ul>', "Lesson", 'const items=[{group:"react",id:1,name:"Lesson"}];')
        ]),

    topic("Filtering Lists",
        "filter selects records before they are rendered.",
        [
            e("Even numbers", '<ul>{[1,2,3,4].filter(n=>n%2===0).map(n=><li key={n}>{n}</li>)}</ul>', "2, 4"),
            e("Active records", '<ul>{items.filter(x=>x.active).map(x=><li key={x.id}>{x.name}</li>)}</ul>', "A", 'const items=[{id:1,name:"A",active:true},{id:2,name:"B",active:false}];'),
            e("Search filter", '<ul>{["React","Java"].filter(x=>x.includes("React")).map(x=><li key={x}>{x}</li>)}</ul>', "React")
        ]),

    topic("Sorting Lists",
        "Copy arrays before using mutating sort operations.",
        [
            e("Ascending", '<p>{[...nums].sort((a,b)=>a-b).join(",")}</p>', "1,2,3", "const nums=[3,1,2];"),
            e("Descending", '<p>{[...nums].sort((a,b)=>b-a).join(",")}</p>', "3,2,1", "const nums=[1,3,2];"),
            e("Alphabetical", '<p>{[...names].sort().join(",")}</p>', "A,B,C", 'const names=["C","A","B"];')
        ]),

    topic("Nested Lists",
        "Nested collections can render groups and child records.",
        [
            e("Groups", '<>{groups.map(g=><section key={g.id}><h2>{g.name}</h2>{g.items.map(x=><p key={x}>{x}</p>)}</section>)}</>', "React: JSX, Hooks", 'const groups=[{id:1,name:"React",items:["JSX","Hooks"]}];'),
            e("Table rows", '<table><tbody>{rows.map(r=><tr key={r.id}><td>{r.name}</td></tr>)}</tbody></table>', "Alex", 'const rows=[{id:1,name:"Alex"}];'),
            e("Nested numbers", '<>{[[1,2],[3,4]].map(row=><p key={row[0]}>{row.join(",")}</p>)}</>', "1,2 and 3,4")
        ]),

    topic("Dynamic List Updates",
        "State setters can add, remove and update list records.",
        [
            h("Add record", "const [items,setItems]=useState([1]);", '<><button onClick={()=>setItems(a=>[...a,Math.max(...a)+1])}>Add</button><p>{items.join(",")}</p></>', "New number added."),
            h("Remove record", "const [items,setItems]=useState([1,2,3]);", '<button onClick={()=>setItems(a=>a.filter(n=>n!==2))}>{items.join(",")}</button>', "1,3 after click."),
            h("Clear demo list", "const [items,setItems]=useState([1,2]);", '<button onClick={()=>setItems([])}>Items: {items.length}</button>', "Items: 0 after click.")
        ])
]);

// =====================================================
// CHAPTER 10 - FORMS
// =====================================================

const chapter10 = chapter(10, "Forms and Validation", [

    topic("Controlled Inputs",
        "Controlled inputs receive their current values from React state.",
        [
            h("Text field", 'const [v,setV]=useState("");', '<input value={v} onChange={e=>setV(e.target.value)}/>', "Editable text input."),
            h("Number field", 'const [v,setV]=useState("10");', '<input type="number" value={v} onChange={e=>setV(e.target.value)}/>', "Editable numeric input."),
            h("Textarea", 'const [v,setV]=useState("");', '<textarea value={v} onChange={e=>setV(e.target.value)}/>', "Editable multiline input.")
        ]),

    topic("Checkbox and Radio Inputs",
        "Selection controls use checked state.",
        [
            h("Checkbox", "const [v,setV]=useState(false);", '<input type="checkbox" checked={v} onChange={e=>setV(e.target.checked)}/>', "Checkbox toggles."),
            h("Radio A", 'const [v,setV]=useState("A");', '<input type="radio" checked={v==="A"} onChange={()=>setV("A")}/>', "A selected."),
            h("Radio group", 'const [v,setV]=useState("A");', '<>{["A","B"].map(x=><label key={x}><input type="radio" name="choice" checked={v===x} onChange={()=>setV(x)}/>{x}</label>)}</>', "One selected option.")
        ]),

    topic("Select Inputs",
        "Select elements support controlled option values.",
        [
            h("Basic select", 'const [v,setV]=useState("React");', '<select value={v} onChange={e=>setV(e.target.value)}><option>React</option><option>Java</option></select>', "React initially selected."),
            h("Dynamic options", 'const [v,setV]=useState("A");', '<select value={v} onChange={e=>setV(e.target.value)}>{["A","B","C"].map(x=><option key={x}>{x}</option>)}</select>', "Three options."),
            h("Display selection", 'const [v,setV]=useState("A");', '<><select value={v} onChange={e=>setV(e.target.value)}><option>A</option><option>B</option></select><p>{v}</p></>', "Selected value appears.")
        ]),

    topic("Form Submission",
        "Submit handlers can process form data without reloading the page.",
        [
            e("Submit event", '<form onSubmit={e=>{e.preventDefault();console.log("Submitted");}}><button>Submit</button></form>', "Submitted in console."),
            h("Read value", 'const [name,setName]=useState("");', '<form onSubmit={e=>{e.preventDefault();console.log(name);}}><input value={name} onChange={e=>setName(e.target.value)}/><button>Submit</button></form>', "Sample name in console."),
            e("FormData", '<form onSubmit={e=>{e.preventDefault();console.log(new FormData(e.currentTarget).get("course"));}}><input name="course" defaultValue="React"/><button>Submit</button></form>', "React in console.")
        ]),

    topic("Form Validation",
        "Validation checks input before processing it.",
        [
            e("Required field", '<form><input required/><button>Check</button></form>', "Browser checks required input."),
            e("Email syntax", '<form><input type="email" required/><button>Check</button></form>', "Browser validates email format."),
            h("Custom validation", 'const [v,setV]=useState("");', '<><input value={v} onChange={e=>setV(e.target.value)}/><p>{v.trim().length<3?"Enter at least 3 characters":"Valid"}</p></>', "Validation message updates.")
        ]),

    topic("Uncontrolled Forms",
        "Uncontrolled inputs keep their current values in the DOM.",
        [
            e("defaultValue", '<input defaultValue="React"/>', "Editable input initially React."),
            h("Read ref", "const ref=useRef(null);", '<><input ref={ref}/><button onClick={()=>console.log(ref.current.value)}>Read</button></>', "Input value in console."),
            e("Default checkbox", '<input type="checkbox" defaultChecked/>', "Initially checked checkbox.")
        ])
]);

// =====================================================
// CHAPTER 11 - STYLING
// =====================================================

const chapter11 = chapter(11, "CSS and Component Styling", [

    topic("Inline CSS",
        "Inline styles are passed as JavaScript objects.",
        [
            e("Text color", '<p style={{color:"red"}}>Red</p>', "Red text"),
            e("Background", '<div style={{backgroundColor:"#ddd"}}>Box</div>', "Gray background"),
            e("Padding", '<div style={{padding:20}}>Box</div>', "20px padding")
        ]),

    topic("External CSS",
        "External stylesheets can be imported into React modules.",
        [
            r("CSS import", 'import "./App.css";\nexport default function App(){return <h1 className="title">React</h1>;}', "Uses App.css if present."),
            r("CSS rule", ".title { color: blue; font-size: 24px; }", "Blue 24px title."),
            r("Button CSS", ".btn { padding: 10px; border-radius: 8px; }", "Rounded padded button.")
        ]),

    topic("CSS Modules",
        "CSS Modules provide locally scoped class names.",
        [
            r("Module import", 'import styles from "./Card.module.css";\nexport default function App(){return <div className={styles.card}>Card</div>;}', "Locally styled card."),
            r("Module CSS", ".card { padding: 20px; background: #eee; }", "Card styling."),
            r("Multiple classes", 'import styles from "./Card.module.css";\nexport default function App(){return <div className={`${styles.card} ${styles.active}`}>Card</div>;}', "Combines module classes.")
        ]),

    topic("Conditional Styles",
        "Styles can depend on component data or state.",
        [
            e("Dynamic color", '<p style={{color:active?"green":"gray"}}>Status</p>', "Green status", "const active=true;"),
            h("Theme", "const [dark,setDark]=useState(false);", '<button style={{background:dark?"#222":"#eee",color:dark?"white":"black"}} onClick={()=>setDark(!dark)}>Theme</button>', "Theme changes."),
            e("Dynamic class", '<p className={active?"active":"inactive"}>Status</p>', "active class applied.", "const active=true;")
        ]),

    topic("Flexbox Layouts",
        "Flexbox arranges components along a flexible axis.",
        [
            e("Row", '<div style={{display:"flex",gap:10}}><p>A</p><p>B</p></div>', "Horizontal layout."),
            e("Column", '<div style={{display:"flex",flexDirection:"column"}}><p>A</p><p>B</p></div>', "Vertical layout."),
            e("Center", '<div style={{display:"flex",justifyContent:"center"}}>Centered</div>', "Centered content.")
        ]),

    topic("Grid and Responsive Styling",
        "Grid and media queries support adaptable layouts.",
        [
            e("Grid columns", '<div style={{display:"grid",gridTemplateColumns:"1fr 1fr"}}><p>A</p><p>B</p></div>', "Two columns."),
            e("Responsive grid", '<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))"}}><p>A</p><p>B</p></div>', "Flexible columns."),
            r("Media query", '@media(max-width:600px){.grid{grid-template-columns:1fr;}}', "Single column on narrow screens.")
        ])
]);

// =====================================================
// CHAPTER 12 - LIFECYCLE
// =====================================================

const chapter12 = chapter(12, "Component Lifecycle", [

    topic("Mounting",
        "Mounting occurs when a component enters the React tree.",
        [
            e("Initial render", '<p>Mounted UI</p>', "Mounted UI"),
            e("componentDidMount()", '<Demo/>', "Mounted in console.", "", 'class Demo extends Component{componentDidMount(){console.log("Mounted");}render(){return <p>Demo</p>;}}'),
            h("Mount effect", 'useEffect(()=>{console.log("Mounted");},[]);', '<p>Demo</p>', "Mount effect logs.")
        ]),

    topic("Updating",
        "Components render again when relevant props or state change.",
        [
            h("State update", "const [n,setN]=useState(0);", '<button onClick={()=>setN(n+1)}>{n}</button>', "Count updates."),
            h("Prop update", "const [n,setN]=useState(0);", '<><button onClick={()=>setN(n+1)}>Add</button><Child n={n}/></>', "Child receives updated prop.", 'function Child({n}){return <p>{n}</p>;}'),
            e("componentDidUpdate()", '<Demo/>', "Updated in console after click.", "", 'class Demo extends Component{state={n:0};componentDidUpdate(){console.log("Updated");}render(){return <button onClick={()=>this.setState({n:this.state.n+1})}>{this.state.n}</button>;}}')
        ]),

    topic("Unmounting",
        "Unmounting removes a component from the React tree.",
        [
            h("Remove child", "const [show,setShow]=useState(true);", '<><button onClick={()=>setShow(false)}>Remove</button>{show&&<p>Child</p>}</>', "Child disappears."),
            h("Class cleanup", "const [show,setShow]=useState(true);", '<><button onClick={()=>setShow(false)}>Remove</button>{show&&<Child/>}</>', "Cleanup logged.", 'class Child extends Component{componentWillUnmount(){console.log("Cleanup");}render(){return <p>Child</p>;}}'),
            h("Effect cleanup", "const [show,setShow]=useState(true);", '<><button onClick={()=>setShow(false)}>Remove</button>{show&&<Child/>}</>', "Cleanup logged.", 'function Child(){useEffect(()=>()=>console.log("Cleanup"),[]);return <p>Child</p>;}')
        ]),

    topic("Lifecycle Methods",
        "Class lifecycle methods respond to component phases.",
        [
            e("constructor()", '<Demo/>', "10", "", 'class Demo extends Component{constructor(p){super(p);this.state={n:10};}render(){return <p>{this.state.n}</p>;}}'),
            e("render()", '<Demo/>', "Rendered", "", 'class Demo extends Component{render(){return <p>Rendered</p>;}}'),
            e("shouldComponentUpdate()", '<Demo/>', "Count updates only when allowed.", "", 'class Demo extends Component{state={n:0};shouldComponentUpdate(p,s){return s.n!==this.state.n;}render(){return <button onClick={()=>this.setState({n:this.state.n+1})}>{this.state.n}</button>;}}')
        ]),

    topic("Effects and Cleanup",
        "Effects synchronize components with external systems.",
        [
            h("Timer cleanup", 'useEffect(()=>{const id=setTimeout(()=>console.log("Done"),1000);return ()=>clearTimeout(id);},[]);', '<p>Timer</p>', "Done after delay."),
            h("Interval cleanup", 'const [n,setN]=useState(0);useEffect(()=>{const id=setInterval(()=>setN(x=>x+1),1000);return ()=>clearInterval(id);},[]);', '<p>{n}</p>', "Counter updates each second."),
            h("Listener cleanup", 'useEffect(()=>{const f=()=>console.log("Resize");window.addEventListener("resize",f);return ()=>window.removeEventListener("resize",f);},[]);', '<p>Resize demo</p>', "Resize events logged.")
        ]),

    topic("Strict Mode",
        "StrictMode enables additional development checks.",
        [
            e("StrictMode wrapper", '<React.StrictMode><p>Demo</p></React.StrictMode>', "Demo"),
            h("Render check", 'console.log("Render");', '<p>Render demo</p>', "Render logged; may repeat in development."),
            h("Effect check", 'useEffect(()=>{console.log("Setup");return ()=>console.log("Cleanup");},[]);', '<p>Effect demo</p>', "Setup and cleanup logs depend on development mode.")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 13 - USESTATE
// =====================================================

const chapter13 = chapter(13, "useState Hook", [

    topic("Counter State",
        "useState returns a state value and a setter.",
        [
            h("Increase", "const [n,setN]=useState(0);", '<button onClick={()=>setN(n+1)}>{n}</button>', "Increases."),
            h("Decrease", "const [n,setN]=useState(10);", '<button onClick={()=>setN(n-1)}>{n}</button>', "Decreases."),
            h("Reset", "const [n,setN]=useState(5);", '<button onClick={()=>setN(0)}>{n}</button>', "0 after click.")
        ]),

    topic("Text State",
        "String state stores editable text.",
        [
            h("Name", 'const [v,setV]=useState("");', '<><input value={v} onChange={e=>setV(e.target.value)}/><p>{v}</p></>', "Typed text appears."),
            h("Clear text", 'const [v,setV]=useState("React");', '<button onClick={()=>setV("")}>{v||"Empty"}</button>', "Empty after click."),
            h("Uppercase", 'const [v,setV]=useState("");', '<input value={v} onChange={e=>setV(e.target.value.toUpperCase())}/>', "Uppercase input.")
        ]),

    topic("Boolean State",
        "Boolean state supports toggles and visibility.",
        [
            h("Toggle", "const [v,setV]=useState(false);", '<button onClick={()=>setV(x=>!x)}>{v?"ON":"OFF"}</button>', "ON/OFF toggle."),
            h("Show content", "const [v,setV]=useState(false);", '<><button onClick={()=>setV(!v)}>Toggle</button>{v&&<p>Content</p>}</>', "Content toggles."),
            h("Checkbox state", "const [v,setV]=useState(false);", '<input type="checkbox" checked={v} onChange={e=>setV(e.target.checked)}/>', "Checkbox toggles.")
        ]),

    topic("Functional State Updates",
        "Updater functions calculate the next value from previous state.",
        [
            h("Previous state", "const [n,setN]=useState(0);", '<button onClick={()=>setN(prev=>prev+1)}>{n}</button>', "Adds one."),
            h("Multiple updates", "const [n,setN]=useState(0);", '<button onClick={()=>{setN(x=>x+1);setN(x=>x+1);}}>{n}</button>', "Adds two."),
            h("Array updater", "const [a,setA]=useState([1]);", '<button onClick={()=>setA(prev=>[...prev,2])}>{a.join(",")}</button>', "Appends 2.")
        ]),

    topic("Lazy Initialization",
        "An initializer function computes initial state.",
        [
            h("Computed number", "const [n]=useState(()=>10*20);", '<p>{n}</p>', "200"),
            h("Initial array", "const [a]=useState(()=>Array.from({length:3},(_,i)=>i+1));", '<p>{a.join(",")}</p>', "1,2,3"),
            h("Initial object", 'const [u]=useState(()=>({name:"Guest"}));', '<p>{u.name}</p>', "Guest")
        ]),

    topic("Multiple State Variables",
        "Components can maintain independent state values.",
        [
            h("Two counters", "const [a,setA]=useState(0);const [b,setB]=useState(0);", '<><button onClick={()=>setA(a+1)}>{a}</button><button onClick={()=>setB(b+1)}>{b}</button></>', "Independent counters."),
            h("Name and status", 'const [name]=useState("Alex");const [active,setActive]=useState(true);', '<button onClick={()=>setActive(!active)}>{name}: {active?"Active":"Inactive"}</button>', "Status toggles."),
            h("Quantity and price", "const [q,setQ]=useState(1);const [price]=useState(100);", '<button onClick={()=>setQ(q+1)}>Total: {q*price}</button>', "Total increases.")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 14 - USEEFFECT
// =====================================================

const chapter14 = chapter(14, "useEffect Hook", [

    topic("Basic Effects",
        "Effects run after a committed render to synchronize external systems.",
        [
            h("Console effect", 'useEffect(()=>{console.log("Effect");});', '<p>Demo</p>', "Effect logged after commits."),
            h("Title effect", 'useEffect(()=>{document.title="React Demo";},[]);', '<p>Title demo</p>', "Browser title changes."),
            h("State effect", 'const [n,setN]=useState(0);useEffect(()=>{console.log(n);},[n]);', '<button onClick={()=>setN(n+1)}>{n}</button>', "Count changes are logged.")
        ]),

    topic("Dependency Arrays",
        "Dependencies determine when React needs to rerun an effect.",
        [
            h("Empty dependencies", 'useEffect(()=>{console.log("Setup");},[]);', '<p>Mount demo</p>', "Setup on mount."),
            h("One dependency", 'const [n,setN]=useState(0);useEffect(()=>{console.log(n);},[n]);', '<button onClick={()=>setN(n+1)}>{n}</button>', "Logs when n changes."),
            h("Two dependencies", 'const [a,setA]=useState(1);const [b,setB]=useState(2);useEffect(()=>{console.log(a+b);},[a,b]);', '<><button onClick={()=>setA(a+1)}>A</button><button onClick={()=>setB(b+1)}>B</button></>', "Logs sum after changes.")
        ]),

    topic("Cleanup Functions",
        "Cleanup releases resources before effect replacement or unmounting.",
        [
            h("Timeout cleanup", 'useEffect(()=>{let id=setTimeout(()=>console.log("Done"),500);return ()=>clearTimeout(id);},[]);', '<p>Timeout</p>', "Done after delay."),
            h("Interval cleanup", 'useEffect(()=>{let id=setInterval(()=>console.log("Tick"),1000);return ()=>clearInterval(id);},[]);', '<p>Interval</p>', "Repeating Tick until unmount."),
            h("Listener cleanup", 'useEffect(()=>{const f=()=>console.log("Resize");window.addEventListener("resize",f);return ()=>window.removeEventListener("resize",f);},[]);', '<p>Resize</p>', "Resize events logged.")
        ]),

    topic("Fetching Data with Effects",
        "Effects can load data and update component state.",
        [
            h("Text data", 'const [v,setV]=useState("Loading");useEffect(()=>{let active=true;fetch("data:text/plain,React").then(r=>r.text()).then(t=>{if(active)setV(t);}).catch(()=>{if(active)setV("Error");});return ()=>{active=false;};},[]);', '<p>{v}</p>', "React"),
            h("JSON data", 'const [v,setV]=useState(null);useEffect(()=>{let active=true;fetch("data:application/json,%7B%22name%22%3A%22Alex%22%7D").then(r=>r.json()).then(x=>{if(active)setV(x);}).catch(()=>{});return ()=>{active=false;};},[]);', '<p>{v?.name||"Loading"}</p>', "Alex"),
            h("Abort request", 'useEffect(()=>{const c=new AbortController();fetch("data:text/plain,Demo",{signal:c.signal}).then(r=>r.text()).then(console.log).catch(()=>{});return ()=>c.abort();},[]);', '<p>Request demo</p>', "Demo logged if request completes.")
        ]),

    topic("Synchronizing Browser APIs",
        "Effects can synchronize state with browser facilities.",
        [
            h("Document title", 'const [n,setN]=useState(0);useEffect(()=>{document.title=`Count ${n}`;},[n]);', '<button onClick={()=>setN(n+1)}>{n}</button>', "Title follows count."),
            h("Window width", 'const [w,setW]=useState(window.innerWidth);useEffect(()=>{const f=()=>setW(window.innerWidth);window.addEventListener("resize",f);return ()=>window.removeEventListener("resize",f);},[]);', '<p>{w}</p>', "Current viewport width."),
            h("Demo storage", 'const [n,setN]=useState(0);useEffect(()=>{localStorage.setItem("react-practice-count",String(n));},[n]);', '<button onClick={()=>setN(n+1)}>{n}</button>', "Demo count saved.")
        ]),

    topic("Avoiding Unnecessary Effects",
        "Pure calculations can be performed directly during rendering.",
        [
            h("Derived total", "const [n,setN]=useState(1);const total=n*100;", '<button onClick={()=>setN(n+1)}>{total}</button>', "Total increases by 100."),
            e("Filtered data", '<p>{items.filter(n=>n>2).length}</p>', "2", "const items=[1,2,3,4];"),
            h("Event side effect", "const [n,setN]=useState(0);", '<button onClick={()=>{setN(n+1);console.log("Clicked");}}>{n}</button>', "Updates and logs on click.")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 15 - USECONTEXT
// =====================================================

const chapter15 = chapter(15, "useContext Hook", [

    topic("Creating Context",
        "createContext creates a context that components can read.",
        [
            e("String context", '<Child/>', "Guest", "", 'const C=createContext("Guest");function Child(){return <p>{useContext(C)}</p>;}'),
            e("Number context", '<Child/>', "10", "", 'const C=createContext(10);function Child(){return <p>{useContext(C)}</p>;}'),
            e("Object context", '<Child/>', "React", "", 'const C=createContext({course:"React"});function Child(){return <p>{useContext(C).course}</p>;}')
        ]),

    topic("Context Providers",
        "Providers supply a context value to descendants.",
        [
            e("Name provider", '<C.Provider value="Alex"><Child/></C.Provider>', "Alex", "", 'const C=createContext("");function Child(){return <p>{useContext(C)}</p>;}'),
            e("Number provider", '<C.Provider value={100}><Child/></C.Provider>', "100", "", 'const C=createContext(0);function Child(){return <p>{useContext(C)}</p>;}'),
            e("Object provider", '<C.Provider value={{theme:"dark"}}><Child/></C.Provider>', "dark", "", 'const C=createContext({});function Child(){return <p>{useContext(C).theme}</p>;}')
        ]),

    topic("Reading Context",
        "useContext reads the nearest matching provider value.",
        [
            e("Read theme", '<C.Provider value="dark"><Child/></C.Provider>', "dark", "", 'const C=createContext("light");function Child(){const theme=useContext(C);return <p>{theme}</p>;}'),
            e("Default context", '<Child/>', "light", "", 'const C=createContext("light");function Child(){return <p>{useContext(C)}</p>;}'),
            e("Nested provider", '<C.Provider value="A"><C.Provider value="B"><Child/></C.Provider></C.Provider>', "B", "", 'const C=createContext("");function Child(){return <p>{useContext(C)}</p>;}')
        ]),

    topic("Dynamic Context",
        "Context consumers receive updated provider values.",
        [
            h("Counter context", "const [n,setN]=useState(0);", '<C.Provider value={n}><button onClick={()=>setN(n+1)}>Add</button><Child/></C.Provider>', "Child count increases.", 'const C=createContext(0);function Child(){return <p>{useContext(C)}</p>;}'),
            h("Theme context", 'const [theme,setTheme]=useState("light");', '<C.Provider value={theme}><button onClick={()=>setTheme(theme==="light"?"dark":"light")}>Toggle</button><Child/></C.Provider>', "Theme changes.", 'const C=createContext("light");function Child(){return <p>{useContext(C)}</p>;}'),
            h("Name context", 'const [name,setName]=useState("Guest");', '<C.Provider value={name}><button onClick={()=>setName("Alex")}>Update</button><Child/></C.Provider>', "Alex after click.", 'const C=createContext("");function Child(){return <p>{useContext(C)}</p>;}')
        ]),

    topic("Context Actions",
        "Context can provide functions alongside data.",
        [
            h("Increment action", "const [n,setN]=useState(0);", '<C.Provider value={{n,add:()=>setN(x=>x+1)}}><Child/></C.Provider>', "Child increments shared count.", 'const C=createContext(null);function Child(){const {n,add}=useContext(C);return <button onClick={add}>{n}</button>;}'),
            h("Reset action", "const [n,setN]=useState(10);", '<C.Provider value={{n,reset:()=>setN(0)}}><Child/></C.Provider>', "0 after click.", 'const C=createContext(null);function Child(){const {n,reset}=useContext(C);return <button onClick={reset}>{n}</button>;}'),
            h("Toggle action", "const [on,setOn]=useState(false);", '<C.Provider value={{on,toggle:()=>setOn(x=>!x)}}><Child/></C.Provider>', "ON/OFF toggle.", 'const C=createContext(null);function Child(){const {on,toggle}=useContext(C);return <button onClick={toggle}>{on?"ON":"OFF"}</button>;}')
        ]),

    topic("Multiple Contexts",
        "Components can read several independent contexts.",
        [
            e("Two contexts", '<Child/>', "React dark", "", 'const A=createContext("React"),B=createContext("dark");function Child(){return <p>{useContext(A)} {useContext(B)}</p>;}'),
            e("Nested contexts", '<A.Provider value="Alex"><B.Provider value="Java"><Child/></B.Provider></A.Provider>', "Alex Java", "", 'const A=createContext(""),B=createContext("");function Child(){return <p>{useContext(A)} {useContext(B)}</p>;}'),
            e("Independent defaults", '<Child/>', "0 light", "", 'const A=createContext(0),B=createContext("light");function Child(){return <p>{useContext(A)} {useContext(B)}</p>;}')
        ])
], "Intermediate");

// =====================================================
// CHAPTER 16 - USEREF
// =====================================================

const chapter16 = chapter(16, "useRef Hook", [

    topic("Creating Refs",
        "useRef returns a persistent mutable object.",
        [
            h("Number ref", "const ref=useRef(10);", '<p>{ref.current}</p>', "10"),
            h("String ref", 'const ref=useRef("React");', '<p>{ref.current}</p>', "React"),
            h("Object ref", "const ref=useRef({n:5});", '<p>{ref.current.n}</p>', "5")
        ]),

    topic("DOM References",
        "A ref can refer to a mounted DOM element.",
        [
            h("Input ref", "const ref=useRef(null);", '<><input ref={ref}/><button onClick={()=>ref.current.focus()}>Focus</button></>', "Input receives focus."),
            h("Paragraph ref", "const ref=useRef(null);", '<><p ref={ref}>Hello</p><button onClick={()=>console.log(ref.current.textContent)}>Read</button></>', "Hello in console."),
            h("Measure element", "const ref=useRef(null);", '<><div ref={ref}>Box</div><button onClick={()=>console.log(ref.current.offsetWidth)}>Measure</button></>', "Element width in console.")
        ]),

    topic("Focus Management",
        "Refs can control focus during user interactions.",
        [
            h("Focus input", "const ref=useRef(null);", '<><input ref={ref}/><button onClick={()=>ref.current.focus()}>Focus</button></>', "Focused input."),
            h("Select text", "const ref=useRef(null);", '<><input ref={ref} defaultValue="React"/><button onClick={()=>ref.current.select()}>Select</button></>', "Input text selected."),
            h("Blur input", "const ref=useRef(null);", '<input ref={ref} onKeyDown={e=>{if(e.key==="Escape")ref.current.blur();}}/>', "Escape removes focus.")
        ]),

    topic("Persistent Mutable Values",
        "Changing ref.current does not itself request a render.",
        [
            h("Click tracking", "const ref=useRef(0);", '<button onClick={()=>console.log(++ref.current)}>Track</button>', "Click count in console."),
            h("Stored text", 'const ref=useRef("");', '<><input onChange={e=>ref.current=e.target.value}/><button onClick={()=>console.log(ref.current)}>Read</button></>', "Latest input in console."),
            h("Ref reset", "const ref=useRef(10);", '<button onClick={()=>{ref.current=0;console.log(ref.current);}}>Reset</button>', "0 in console.")
        ]),

    topic("Previous Values",
        "Effects can record values from previous committed renders.",
        [
            h("Previous count", 'const [n,setN]=useState(0);const prev=useRef();useEffect(()=>{prev.current=n;},[n]);', '<><p>Current: {n}</p><button onClick={()=>{console.log(prev.current);setN(n+1);}}>Next</button></>', "Logs the count before increment."),
            h("Previous text", 'const [v,setV]=useState("");const prev=useRef("");useEffect(()=>{prev.current=v;},[v]);', '<input value={v} onChange={e=>{console.log(prev.current);setV(e.target.value);}}/>', "Previous input logged."),
            h("Previous status", 'const [on,setOn]=useState(false);const prev=useRef(on);useEffect(()=>{prev.current=on;},[on]);', '<button onClick={()=>{console.log(prev.current);setOn(!on);}}>{String(on)}</button>', "Previous Boolean logged.")
        ]),

    topic("Timer References",
        "Refs can retain timer identifiers for cancellation.",
        [
            h("Timeout ref", 'const id=useRef(null);useEffect(()=>()=>clearTimeout(id.current),[]);', '<button onClick={()=>{clearTimeout(id.current);id.current=setTimeout(()=>console.log("Done"),500);}}>Start</button>', "Done after delay."),
            h("Cancel timeout", 'const id=useRef(null);useEffect(()=>()=>clearTimeout(id.current),[]);', '<><button onClick={()=>{clearTimeout(id.current);id.current=setTimeout(()=>console.log("Done"),1000);}}>Start</button><button onClick={()=>clearTimeout(id.current)}>Cancel</button></>', "Cancel prevents pending callback."),
            h("Interval ref", 'const id=useRef(null);useEffect(()=>()=>clearInterval(id.current),[]);', '<><button onClick={()=>{clearInterval(id.current);id.current=setInterval(()=>console.log("Tick"),1000);}}>Start</button><button onClick={()=>clearInterval(id.current)}>Stop</button></>', "Start and stop Tick messages.")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 17 - USEREDUCER
// =====================================================

const chapter17 = chapter(17, "useReducer Hook", [

    topic("Reducer Fundamentals",
        "Reducers calculate next state from current state and an action.",
        [
            h("Addition reducer", "const [n,dispatch]=useReducer((s,a)=>s+a,0);", '<button onClick={()=>dispatch(1)}>{n}</button>', "Adds one."),
            h("Multiplication reducer", "const [n,dispatch]=useReducer((s,a)=>s*a,2);", '<button onClick={()=>dispatch(2)}>{n}</button>', "Doubles value."),
            h("Toggle reducer", "const [on,dispatch]=useReducer(s=>!s,false);", '<button onClick={()=>dispatch()}>{String(on)}</button>', "Toggles Boolean.")
        ]),

    topic("Action Objects",
        "Action objects describe state transitions.",
        [
            h("Increment action", 'const [n,d]=useReducer((s,a)=>a.type==="add"?s+1:s,0);', '<button onClick={()=>d({type:"add"})}>{n}</button>', "Adds one."),
            h("Decrement action", 'const [n,d]=useReducer((s,a)=>a.type==="minus"?s-1:s,10);', '<button onClick={()=>d({type:"minus"})}>{n}</button>', "Subtracts one."),
            h("Payload", 'const [n,d]=useReducer((s,a)=>a.type==="add"?s+a.value:s,0);', '<button onClick={()=>d({type:"add",value:5})}>{n}</button>', "Adds five.")
        ]),

    topic("Switch Reducers",
        "Switch statements organize multiple action types.",
        [
            h("Counter switch", 'const [n,d]=useReducer(reducer,0);', '<><button onClick={()=>d({type:"add"})}>+</button><button onClick={()=>d({type:"minus"})}>-</button><p>{n}</p></>', "Counter updates.", 'function reducer(s,a){switch(a.type){case "add":return s+1;case "minus":return s-1;default:return s;}}'),
            h("Reset switch", 'const [n,d]=useReducer(reducer,10);', '<button onClick={()=>d({type:"reset"})}>{n}</button>', "0 after reset.", 'function reducer(s,a){switch(a.type){case "reset":return 0;default:return s;}}'),
            h("Text switch", 'const [v,d]=useReducer(reducer,"");', '<input value={v} onChange={e=>d({type:"set",value:e.target.value})}/>', "Editable input.", 'function reducer(s,a){switch(a.type){case "set":return a.value;default:return s;}}')
        ]),

    topic("Object Reducers",
        "Object reducers create new objects for changed state.",
        [
            h("Name update", 'const [u,d]=useReducer((s,a)=>({...s,name:a}),{name:"Alex"});', '<button onClick={()=>d("Sam")}>{u.name}</button>', "Sam after click."),
            h("Age update", 'const [u,d]=useReducer((s,a)=>({...s,age:s.age+a}),{age:20});', '<button onClick={()=>d(1)}>{u.age}</button>', "21 after click."),
            h("Field update", 'const [u,d]=useReducer((s,a)=>({...s,[a.key]:a.value}),{course:"Java"});', '<button onClick={()=>d({key:"course",value:"React"})}>{u.course}</button>', "React after click.")
        ]),

    topic("Array Reducers",
        "Reducers can manage collections using immutable updates.",
        [
            h("Add item", "const [a,d]=useReducer((s,x)=>[...s,x],[1]);", '<button onClick={()=>d(2)}>{a.join(",")}</button>', "1,2 after click."),
            h("Remove item", "const [a,d]=useReducer((s,x)=>s.filter(n=>n!==x),[1,2,3]);", '<button onClick={()=>d(2)}>{a.join(",")}</button>', "1,3 after click."),
            h("Transform items", "const [a,d]=useReducer((s,x)=>s.map(n=>n*x),[1,2]);", '<button onClick={()=>d(2)}>{a.join(",")}</button>', "2,4 after click.")
        ]),

    topic("Reducer Initialization",
        "useReducer supports an optional initialization function.",
        [
            h("Initial number", "const [n]=useReducer((s,a)=>s+a,5,x=>x*2);", '<p>{n}</p>', "10"),
            h("Initial object", 'const [u]=useReducer((s,a)=>({...s,...a}),"Alex",name=>({name}));', '<p>{u.name}</p>', "Alex"),
            h("Initial array", "const [a]=useReducer((s,a)=>[...s,a],3,n=>Array.from({length:n},(_,i)=>i+1));", '<p>{a.join(",")}</p>', "1,2,3")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 18 - USEMEMO
// =====================================================

const chapter18 = chapter(18, "useMemo Hook", [

    topic("Memoized Calculations",
        "useMemo caches a calculation result between renders when dependencies are unchanged.",
        [
            h("Square", "const [n,setN]=useState(2);const result=useMemo(()=>n*n,[n]);", '<button onClick={()=>setN(n+1)}>{result}</button>', "4 initially, then 9."),
            h("Total", "const [q,setQ]=useState(1);const total=useMemo(()=>q*100,[q]);", '<button onClick={()=>setQ(q+1)}>{total}</button>', "100 initially."),
            h("Factorial", "const [n,setN]=useState(3);const f=useMemo(()=>{let x=1;for(let i=1;i<=n;i++)x*=i;return x;},[n]);", '<button onClick={()=>setN(Math.min(n+1,10))}>{f}</button>', "6 initially.")
        ]),

    topic("Memoized Filtering",
        "useMemo can cache filtered collections.",
        [
            h("Even values", "const [a]=useState([1,2,3,4]);const result=useMemo(()=>a.filter(n=>n%2===0),[a]);", '<p>{result.join(",")}</p>', "2,4"),
            h("Search results", 'const [q,setQ]=useState("");const result=useMemo(()=>["React","Java"].filter(x=>x.toLowerCase().includes(q.toLowerCase())),[q]);', '<><input value={q} onChange={e=>setQ(e.target.value)}/><p>{result.join(",")}</p></>', "Filtered subjects."),
            h("Threshold", "const [n,setN]=useState(2);const result=useMemo(()=>[1,2,3,4].filter(x=>x>n),[n]);", '<button onClick={()=>setN(n+1)}>{result.join(",")}</button>', "3,4 initially.")
        ]),

    topic("Memoized Sorting",
        "Memoization can avoid repeating sorting calculations.",
        [
            h("Ascending sort", "const [a]=useState([3,1,2]);const result=useMemo(()=>[...a].sort((x,y)=>x-y),[a]);", '<p>{result.join(",")}</p>', "1,2,3"),
            h("Descending sort", "const [a]=useState([1,3,2]);const result=useMemo(()=>[...a].sort((x,y)=>y-x),[a]);", '<p>{result.join(",")}</p>', "3,2,1"),
            h("Sort names", 'const [a]=useState(["C","A","B"]);const result=useMemo(()=>[...a].sort(),[a]);', '<p>{result.join(",")}</p>', "A,B,C")
        ]),

    topic("Memoized Objects",
        "useMemo can retain object identity while dependencies remain unchanged.",
        [
            h("Options object", 'const [theme]=useState("dark");const options=useMemo(()=>({theme}),[theme]);', '<p>{options.theme}</p>', "dark"),
            h("User object", 'const [name,setName]=useState("Alex");const user=useMemo(()=>({name}),[name]);', '<button onClick={()=>setName("Sam")}>{user.name}</button>', "Sam after click."),
            h("Settings", "const [size]=useState(20);const style=useMemo(()=>({fontSize:size}),[size]);", '<p style={style}>Text</p>', "20px text.")
        ]),

    topic("Multiple Dependencies",
        "A memoized calculation must include its reactive dependencies.",
        [
            h("Area", "const [w]=useState(5);const [height]=useState(4);const area=useMemo(()=>w*height,[w,height]);", '<p>{area}</p>', "20"),
            h("Full name", 'const [a]=useState("Alex");const [b]=useState("Lee");const full=useMemo(()=>a+" "+b,[a,b]);', '<p>{full}</p>', "Alex Lee"),
            h("Price total", "const [p]=useState(100);const [q,setQ]=useState(2);const total=useMemo(()=>p*q,[p,q]);", '<button onClick={()=>setQ(q+1)}>{total}</button>', "200 initially.")
        ]),

    topic("When Not to Use useMemo",
        "Simple calculations often do not benefit from memoization.",
        [
            e("Simple addition", '<p>{a+b}</p>', "30", "const a=10,b=20;"),
            e("Simple condition", '<p>{n>0?"Positive":"Other"}</p>', "Positive", "const n=5;"),
            e("Simple text", '<p>{name.toUpperCase()}</p>', "REACT", 'const name="React";')
        ])
], "Advanced");

// =====================================================
// CHAPTER 19 - USECALLBACK
// =====================================================

const chapter19 = chapter(19, "useCallback Hook", [

    topic("Callback Fundamentals",
        "useCallback caches a function reference while dependencies remain unchanged.",
        [
            h("Stable handler", 'const handle=useCallback(()=>console.log("Clicked"),[]);', '<button onClick={handle}>Click</button>', "Clicked in console."),
            h("Increment callback", "const [n,setN]=useState(0);const add=useCallback(()=>setN(x=>x+1),[]);", '<button onClick={add}>{n}</button>', "Adds one."),
            h("Reset callback", "const [n,setN]=useState(10);const reset=useCallback(()=>setN(0),[]);", '<button onClick={reset}>{n}</button>', "0 after click.")
        ]),

    topic("Callback Dependencies",
        "Callbacks need dependencies for reactive values they capture.",
        [
            h("Count dependency", "const [n,setN]=useState(0);const show=useCallback(()=>console.log(n),[n]);", '<><button onClick={()=>setN(n+1)}>Add</button><button onClick={show}>Show</button></>', "Current count logged."),
            h("Name dependency", 'const [name,setName]=useState("Alex");const show=useCallback(()=>console.log(name),[name]);', '<><button onClick={()=>setName("Sam")}>Update</button><button onClick={show}>Show</button></>', "Current name logged."),
            h("Two dependencies", "const [a]=useState(10);const [b]=useState(20);const total=useCallback(()=>a+b,[a,b]);", '<p>{total()}</p>', "30")
        ]),

    topic("Callback Props",
        "Cached callbacks can be passed to child components.",
        [
            h("Child increment", "const [n,setN]=useState(0);const add=useCallback(()=>setN(x=>x+1),[]);", '<><Child action={add}/><p>{n}</p></>', "Child increments count.", 'const Child=memo(function Child({action}){return <button onClick={action}>Add</button>;});'),
            h("Child reset", "const [n,setN]=useState(5);const reset=useCallback(()=>setN(0),[]);", '<><Child action={reset}/><p>{n}</p></>', "0 after click.", 'const Child=memo(function Child({action}){return <button onClick={action}>Reset</button>;});'),
            h("Child toggle", "const [on,setOn]=useState(false);const toggle=useCallback(()=>setOn(x=>!x),[]);", '<><Child action={toggle}/><p>{String(on)}</p></>', "Boolean toggles.", 'const Child=memo(function Child({action}){return <button onClick={action}>Toggle</button>;});')
        ]),

    topic("Updater Functions",
        "Functional updates can remove unnecessary state dependencies.",
        [
            h("Number updater", "const [n,setN]=useState(0);const add=useCallback(()=>setN(x=>x+2),[]);", '<button onClick={add}>{n}</button>', "Adds two."),
            h("Array updater", "const [a,setA]=useState([1]);const add=useCallback(()=>setA(x=>[...x,2]),[]);", '<button onClick={add}>{a.join(",")}</button>', "Appends 2."),
            h("Object updater", "const [u,setU]=useState({age:20});const add=useCallback(()=>setU(x=>({...x,age:x.age+1})),[]);", '<button onClick={add}>{u.age}</button>', "Age increases.")
        ]),

    topic("Callbacks and Effects",
        "Stable callback references can be useful effect dependencies.",
        [
            h("Effect callback", 'const f=useCallback(()=>console.log("Ready"),[]);useEffect(()=>{f();},[f]);', '<p>Demo</p>', "Ready logged."),
            h("Reactive callback", "const [n,setN]=useState(0);const f=useCallback(()=>console.log(n),[n]);useEffect(()=>{f();},[f]);", '<button onClick={()=>setN(n+1)}>{n}</button>', "Logs changed count."),
            h("Listener callback", 'const f=useCallback(()=>console.log("Resize"),[]);useEffect(()=>{window.addEventListener("resize",f);return ()=>window.removeEventListener("resize",f);},[f]);', '<p>Resize demo</p>', "Resize events logged.")
        ]),

    topic("useCallback vs useMemo",
        "useCallback caches functions; useMemo caches calculated values.",
        [
            h("Function cache", "const f=useCallback(()=>10+20,[]);", '<p>{f()}</p>', "30"),
            h("Value cache", "const value=useMemo(()=>10+20,[]);", '<p>{value}</p>', "30"),
            h("Combined hooks", "const [n,setN]=useState(2);const square=useMemo(()=>n*n,[n]);const add=useCallback(()=>setN(x=>x+1),[]);", '<button onClick={add}>{square}</button>', "4 initially, then 9.")
        ])
], "Advanced");

// =====================================================
// CHAPTER 20 - ADVANCED AND CUSTOM HOOKS
// =====================================================

const chapter20 = chapter(20, "Advanced Hooks and Custom Hooks", [

    topic("Custom Hooks",
        "Custom hooks reuse stateful logic and follow hook rules.",
        [
            h("useCounter", "const [n,add]=useCounter();", '<button onClick={add}>{n}</button>', "Counter increases.", 'function useCounter(){const [n,setN]=useState(0);return [n,()=>setN(x=>x+1)];}'),
            h("useToggle", "const [on,toggle]=useToggle();", '<button onClick={toggle}>{String(on)}</button>', "Boolean toggles.", 'function useToggle(){const [on,setOn]=useState(false);return [on,()=>setOn(x=>!x)];}'),
            h("useInput", "const input=useInput();", '<input {...input}/>', "Editable input.", 'function useInput(){const [value,setValue]=useState("");return {value,onChange:e=>setValue(e.target.value)};}')
        ]),

    topic("useId Hook",
        "useId generates IDs suitable for accessibility relationships.",
        [
            h("Label ID", "const id=useId();", '<><label htmlFor={id}>Name</label><input id={id}/></>', "Connected label and input."),
            h("Description ID", "const id=useId();", '<><input aria-describedby={id}/><p id={id}>Enter sample text</p></>', "Accessible description."),
            h("Multiple IDs", "const id=useId();", '<><label htmlFor={id+"-a"}>A</label><input id={id+"-a"}/><label htmlFor={id+"-b"}>B</label><input id={id+"-b"}/></>', "Two labeled inputs.")
        ]),

    topic("useLayoutEffect Hook",
        "useLayoutEffect runs before browser repaint after DOM updates.",
        [
            h("Measure width", "const ref=useRef(null);const [w,setW]=useState(0);useLayoutEffect(()=>{setW(ref.current.offsetWidth);},[]);", '<><div ref={ref}>Box</div><p>{w}</p></>', "Measured width."),
            h("Measure height", "const ref=useRef(null);const [height,setHeight]=useState(0);useLayoutEffect(()=>{setHeight(ref.current.offsetHeight);},[]);", '<><div ref={ref}>Text</div><p>{height}</p></>', "Measured height."),
            h("Layout log", 'useLayoutEffect(()=>{console.log("Layout measured");},[]);', '<p>Layout</p>', "Layout measured in console.")
        ]),

    topic("useTransition Hook",
        "Transitions mark selected state updates as non-urgent.",
        [
            h("Transition update", "const [n,setN]=useState(0);const [pending,startTransition]=useTransition();", '<button onClick={()=>startTransition(()=>setN(x=>x+1))}>{pending?"Updating":n}</button>', "Count increases."),
            h("Tab transition", 'const [tab,setTab]=useState("Home");const [pending,startTransition]=useTransition();', '<><button onClick={()=>startTransition(()=>setTab("Lessons"))}>Lessons</button><p>{pending?"Loading":tab}</p></>', "Lessons after click."),
            h("List transition", "const [n,setN]=useState(5);const [pending,startTransition]=useTransition();", '<><button onClick={()=>startTransition(()=>setN(100))}>Expand</button><p>{pending?"Updating":n+" items"}</p></>', "100 items after click.")
        ]),

    topic("useDeferredValue Hook",
        "useDeferredValue allows part of the UI to lag behind urgent updates.",
        [
            h("Deferred text", 'const [q,setQ]=useState("");const deferred=useDeferredValue(q);', '<><input value={q} onChange={e=>setQ(e.target.value)}/><p>{deferred}</p></>', "Deferred text display."),
            h("Deferred filter", 'const [q,setQ]=useState("");const d=useDeferredValue(q);', '<><input value={q} onChange={e=>setQ(e.target.value)}/><p>{["React","Java"].filter(x=>x.toLowerCase().includes(d.toLowerCase())).join(",")}</p></>', "Filtered list."),
            h("Stale indicator", 'const [q,setQ]=useState("");const d=useDeferredValue(q);', '<><input value={q} onChange={e=>setQ(e.target.value)}/><p style={{opacity:q===d?1:0.5}}>{d}</p></>', "Deferred content dims while stale.")
        ]),

    topic("Rules of Hooks",
        "Hooks must be called at the top level of components or custom hooks.",
        [
            h("Top-level hook", "const [n]=useState(10);", '<p>{n}</p>', "10"),
            h("Condition inside effect", 'const [ready]=useState(true);useEffect(()=>{if(ready)console.log("Ready");},[ready]);', '<p>Demo</p>', "Ready logged."),
            h("Hook inside custom hook", "const value=useValue();", '<p>{value}</p>', "20", 'function useValue(){const [n]=useState(20);return n;}')
        ])
], "Advanced");

// =====================================================
// CHAPTER 21 - REACT ROUTER
// =====================================================

const routerImports = `import {
    BrowserRouter,
    MemoryRouter,
    HashRouter,
    Routes,
    Route,
    Link,
    NavLink,
    Navigate,
    Outlet,
    useNavigate,
    useParams,
    useLocation,
    useSearchParams
} from "react-router-dom";`;

function routerExample(name, jsx, output, extra = "") {
    return r(name,
        `${routerImports}\n\n${extra}\n\nexport default function App(){return (${jsx});}`,
        output);
}

const chapter21 = chapter(21, "React Router", [

    topic("Router Setup",
        "React Router maps URL locations to interface components.",
        [
            r("Install router", "npm install react-router-dom", "Installs routing package in a practice project."),
            routerExample("BrowserRouter", '<BrowserRouter><Routes><Route path="/" element={<h1>Home</h1>}/></Routes></BrowserRouter>', "Home at root URL."),
            routerExample("HashRouter", '<HashRouter><Routes><Route path="/" element={<h1>Home</h1>}/></Routes></HashRouter>', "Home at hash root.")
        ]),

    topic("Routes and Navigation",
        "Routes match paths and Link performs client-side navigation.",
        [
            routerExample("Route", '<MemoryRouter><Routes><Route path="/" element={<p>Home</p>}/></Routes></MemoryRouter>', "Home"),
            routerExample("Link", '<MemoryRouter><Link to="/about">About</Link><Routes><Route path="/about" element={<p>About page</p>}/></Routes></MemoryRouter>', "About page after click."),
            routerExample("NavLink", '<MemoryRouter><NavLink to="/" style={({isActive})=>({color:isActive?"green":"gray"})}>Home</NavLink></MemoryRouter>', "Active Home link.")
        ]),

    topic("Dynamic Route Parameters",
        "Dynamic segments capture values from matched paths.",
        [
            routerExample("useParams()", '<MemoryRouter initialEntries={["/student/101"]}><Routes><Route path="/student/:id" element={<Page/>}/></Routes></MemoryRouter>', "101", 'function Page(){return <p>{useParams().id}</p>;}'),
            routerExample("Product ID", '<MemoryRouter initialEntries={["/product/5"]}><Routes><Route path="/product/:id" element={<Page/>}/></Routes></MemoryRouter>', "Product 5", 'function Page(){return <p>Product {useParams().id}</p>;}'),
            routerExample("Multiple parameters", '<MemoryRouter initialEntries={["/course/react/2"]}><Routes><Route path="/course/:name/:lesson" element={<Page/>}/></Routes></MemoryRouter>', "react 2", 'function Page(){const p=useParams();return <p>{p.name} {p.lesson}</p>;}')
        ]),

    topic("Programmatic Navigation",
        "useNavigate changes the current router location.",
        [
            routerExample("Navigate button", '<MemoryRouter><Routes><Route path="/" element={<Home/>}/><Route path="/next" element={<p>Next</p>}/></Routes></MemoryRouter>', "Next after click.", 'function Home(){const nav=useNavigate();return <button onClick={()=>nav("/next")}>Next</button>;}'),
            routerExample("Back navigation", '<MemoryRouter initialEntries={["/","/next"]}><Routes><Route path="/" element={<p>Home</p>}/><Route path="/next" element={<Page/>}/></Routes></MemoryRouter>', "Home after click.", 'function Page(){const nav=useNavigate();return <button onClick={()=>nav(-1)}>Back</button>;}'),
            routerExample("Navigate component", '<MemoryRouter><Routes><Route path="/" element={<Navigate to="/home" replace/>}/><Route path="/home" element={<p>Home</p>}/></Routes></MemoryRouter>', "Redirects to Home.")
        ]),

    topic("Nested Routes",
        "Outlet renders a matched child route inside its parent layout.",
        [
            routerExample("Outlet", '<MemoryRouter><Routes><Route path="/" element={<Layout/>}><Route index element={<p>Dashboard</p>}/></Route></Routes></MemoryRouter>', "Header and Dashboard.", 'function Layout(){return <><header>Header</header><Outlet/></>;}'),
            routerExample("Nested path", '<MemoryRouter initialEntries={["/courses/react"]}><Routes><Route path="/courses" element={<Outlet/>}><Route path="react" element={<p>React</p>}/></Route></Routes></MemoryRouter>', "React"),
            routerExample("Not found", '<MemoryRouter initialEntries={["/missing"]}><Routes><Route path="*" element={<p>Page not found</p>}/></Routes></MemoryRouter>', "Page not found")
        ]),

    topic("Location and Query Parameters",
        "Router hooks expose current location and query values.",
        [
            routerExample("useLocation()", '<MemoryRouter initialEntries={["/demo"]}><Page/></MemoryRouter>', "/demo", 'function Page(){return <p>{useLocation().pathname}</p>;}'),
            routerExample("useSearchParams()", '<MemoryRouter initialEntries={["/?q=react"]}><Page/></MemoryRouter>', "react", 'function Page(){const [p]=useSearchParams();return <p>{p.get("q")}</p>;}'),
            routerExample("Update query", '<MemoryRouter><Page/></MemoryRouter>', "react after click.", 'function Page(){const [p,setP]=useSearchParams();return <button onClick={()=>setP({q:"react"})}>{p.get("q")||"Search"}</button>;}')
        ])
], "Intermediate");

// =====================================================
// CHAPTER 22 - FETCH API
// =====================================================

const chapter22 = chapter(22, "API Integration and Fetch", [

    topic("Fetch Fundamentals",
        "fetch returns a promise representing a response.",
        [
            r("Fetch text", 'fetch("data:text/plain,React").then(r=>r.text()).then(console.log);', "React"),
            r("Fetch JSON", 'fetch("data:application/json,%7B%22id%22%3A1%7D").then(r=>r.json()).then(console.log);', "{id:1}"),
            r("Response status", 'fetch("data:text/plain,OK").then(r=>console.log(r.status));', "200")
        ]),

    topic("Loading Data in Components",
        "Components can fetch data and store results in state.",
        [
            h("Load message", 'const [v,setV]=useState("Loading");useEffect(()=>{let active=true;fetch("data:text/plain,Hello").then(r=>r.text()).then(x=>{if(active)setV(x);}).catch(()=>{if(active)setV("Error");});return ()=>{active=false;};},[]);', '<p>{v}</p>', "Hello"),
            h("Load number", 'const [v,setV]=useState(null);useEffect(()=>{let active=true;fetch("data:application/json,42").then(r=>r.json()).then(x=>{if(active)setV(x);}).catch(()=>{});return ()=>{active=false;};},[]);', '<p>{v??"Loading"}</p>', "42"),
            h("Load array", 'const [a,setA]=useState([]);useEffect(()=>{let active=true;fetch("data:application/json,%5B1%2C2%5D").then(r=>r.json()).then(x=>{if(active)setA(x);}).catch(()=>{});return ()=>{active=false;};},[]);', '<p>{a.join(",")}</p>', "1,2")
        ]),

    topic("Loading and Error States",
        "Loading and error states describe asynchronous operation status.",
        [
            h("Loading indicator", 'const [loading,setLoading]=useState(true);useEffect(()=>{const id=setTimeout(()=>setLoading(false),500);return ()=>clearTimeout(id);},[]);', '<p>{loading?"Loading":"Ready"}</p>', "Loading then Ready."),
            h("Error message", 'const [error,setError]=useState("");', '<><button onClick={()=>setError("Sample error")}>Test</button><p>{error}</p></>', "Sample error after click."),
            h("Retry demo", 'const [status,setStatus]=useState("Error");', '<button onClick={()=>setStatus("Ready")}>{status}</button>', "Ready after retry.")
        ]),

    topic("HTTP Request Configuration",
        "Request objects describe HTTP methods, headers and bodies.",
        [
            r("GET", 'console.log(new Request("https://example.com").method);', "GET"),
            r("POST configuration", 'const request=new Request("https://example.com",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:"Demo"})});\nconsole.log(request.method);', "POST; no network request sent."),
            r("Headers", 'const h=new Headers({"Content-Type":"application/json"});\nconsole.log(h.get("content-type"));', "application/json")
        ]),

    topic("Async Await Requests",
        "Async functions provide readable asynchronous control flow.",
        [
            r("Await text", 'async function load(){const r=await fetch("data:text/plain,Hello");console.log(await r.text());}load();', "Hello"),
            r("Await JSON", 'async function load(){const r=await fetch("data:application/json,10");console.log(await r.json());}load();', "10"),
            r("Status check", 'async function load(){const r=new Response("Missing",{status:404});if(!r.ok)console.log("HTTP error");}load();', "HTTP error")
        ]),

    topic("Request Cancellation",
        "AbortController can cancel supported asynchronous requests.",
        [
            r("Abort signal", "const c=new AbortController();c.abort();console.log(c.signal.aborted);", "true"),
            r("Fetch cancellation", 'const c=new AbortController();c.abort();fetch("data:text/plain,Demo",{signal:c.signal}).catch(e=>console.log(e.name));', "AbortError"),
            h("Effect cancellation", 'useEffect(()=>{const c=new AbortController();fetch("data:text/plain,Demo",{signal:c.signal}).then(r=>r.text()).then(console.log).catch(()=>{});return ()=>c.abort();},[]);', '<p>Fetch demo</p>', "Demo logged if completed.")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 23 - AXIOS AND BACKEND
// =====================================================

const chapter23 = chapter(23, "Axios and Backend Integration", [

    topic("Axios Fundamentals",
        "Axios is a library for making HTTP requests.",
        [
            r("Installation", "npm install axios", "Installs Axios in a practice project."),
            r("Import", 'import axios from "axios";\nconsole.log(typeof axios.get);', "function"),
            r("Create instance", 'import axios from "axios";\nconst api=axios.create({baseURL:"http://localhost:5000"});\nconsole.log(api.defaults.baseURL);', "http://localhost:5000")
        ]),

    topic("GET Requests",
        "GET requests retrieve resources from an API.",
        [
            r("Get students", 'import axios from "axios";\naxios.get("http://localhost:5000/api/students").then(r=>console.log(r.data)).catch(e=>console.log(e.message));', "Student records if the local endpoint exists."),
            r("Get one student", 'import axios from "axios";\naxios.get("http://localhost:5000/api/students/101").then(r=>console.log(r.data)).catch(e=>console.log(e.message));', "Student 101 if supported."),
            r("Query parameters", 'import axios from "axios";\nconsole.log(axios.getUri({url:"/students",params:{branch:"CSE"}}));', "/students?branch=CSE")
        ]),

    topic("POST and Update Requests",
        "POST, PUT and PATCH can create or update server resources.",
        [
            r("POST config", 'const config={method:"post",url:"/demo/students",data:{name:"Sample"}};\nconsole.log(config.method);', "post; configuration only."),
            r("PUT config", 'const config={method:"put",url:"/demo/students/1",data:{name:"Updated"}};\nconsole.log(config.method);', "put; configuration only."),
            r("PATCH config", 'const config={method:"patch",url:"/demo/students/1",data:{branch:"CSE"}};\nconsole.log(config.data);', "{branch:CSE}; configuration only.")
        ]),

    topic("Axios Error Handling",
        "Axios failures should be handled without assuming every request succeeds.",
        [
            r("Try catch", 'import axios from "axios";\nasync function load(){try{const r=await axios.get("http://localhost:5000/health");console.log(r.data);}catch(e){console.log("Request failed");}}load();', "Health data or Request failed."),
            r("Error type", 'import axios from "axios";\nconsole.log(axios.isAxiosError(new Error("Demo")));', "false"),
            r("Timeout config", 'import axios from "axios";\nconst api=axios.create({timeout:5000});\nconsole.log(api.defaults.timeout);', "5000")
        ]),

    topic("Axios Instances and Interceptors",
        "Instances share request configuration and interceptors.",
        [
            r("Base URL", 'import axios from "axios";\nconst api=axios.create({baseURL:"http://localhost:5000"});\nconsole.log(api.defaults.baseURL);', "http://localhost:5000"),
            r("Request interceptor", 'import axios from "axios";\nconst api=axios.create();\nconst id=api.interceptors.request.use(config=>config);\nconsole.log(typeof id);', "number"),
            r("Remove interceptor", 'import axios from "axios";\nconst api=axios.create();\nconst id=api.interceptors.response.use(r=>r);\napi.interceptors.response.eject(id);\nconsole.log("Removed");', "Removed")
        ]),

    topic("Displaying Backend Data",
        "Backend records can be rendered using reusable React components.",
        [
            e("Student table", '<table><tbody>{data.map(s=><tr key={s.id}><td>{s.name}</td></tr>)}</tbody></table>', "Alex, Sam", 'const data=[{id:1,name:"Alex"},{id:2,name:"Sam"}];'),
            e("Course list", '<ul>{data.map(x=><li key={x.id}>{x.name}</li>)}</ul>', "React, Java", 'const data=[{id:1,name:"React"},{id:2,name:"Java"}];'),
            e("Empty response", '<p>{data.length?data.length+" records":"No records"}</p>', "No records", "const data=[];")
        ])
], "Intermediate");

// =====================================================
// CHAPTER 24 - CONTEXT AND REDUX TOOLKIT
// =====================================================

const reduxImport = `import {configureStore,createSlice} from "@reduxjs/toolkit";`;

function reduxDemo(name, initial, reducers, action, output) {
    return r(name, `${reduxImport}

const slice=createSlice({
    name:"demo",
    initialState:${initial},
    reducers:{
        ${reducers}
    }
});

const store=configureStore({
    reducer:{demo:slice.reducer}
});

store.dispatch(slice.actions.${action});
console.log(store.getState().demo);`, output);
}

const chapter24 = chapter(24, "Context API and Redux Toolkit", [

    topic("Shared State Concepts",
        "Shared state coordinates information used by multiple components.",
        [
            h("Shared theme", 'const [theme,setTheme]=useState("light");', '<><button onClick={()=>setTheme("dark")}>Dark</button><p>{theme}</p></>', "dark after click."),
            h("Shared count", "const [n,setN]=useState(0);", '<><button onClick={()=>setN(n+1)}>Add</button><p>{n}</p><p>Total: {n}</p></>', "Both displays update."),
            e("Context default", '<Child/>', "Guest", "", 'const C=createContext("Guest");function Child(){return <p>{useContext(C)}</p>;}')
        ]),

    topic("Redux Toolkit Setup",
        "Redux Toolkit simplifies Redux store configuration.",
        [
            r("Install Redux", "npm install @reduxjs/toolkit react-redux", "Installs Redux packages."),
            r("configureStore()", `${reduxImport}\nconst store=configureStore({reducer:(state=0)=>state});\nconsole.log(store.getState());`, "0"),
            r("createSlice()", `${reduxImport}\nconst slice=createSlice({name:"demo",initialState:0,reducers:{}});\nconsole.log(slice.name);`, "demo")
        ]),

    topic("Redux Slices",
        "Slices group reducer logic and generated actions.",
        [
            reduxDemo("Increment", "0", "increment:s=>s+1", "increment()", "1"),
            reduxDemo("Decrement", "10", "decrement:s=>s-1", "decrement()", "9"),
            reduxDemo("Reset", "10", "reset:()=>0", "reset()", "0")
        ]),

    topic("Redux Actions and Payloads",
        "Action payloads carry data to reducers.",
        [
            reduxDemo("Numeric payload", "0", "add:(s,a)=>s+a.payload", "add(5)", "5"),
            reduxDemo("String payload", '"Guest"', "rename:(s,a)=>a.payload", 'rename("Alex")', "Alex"),
            reduxDemo("Object payload", '{name:"Guest"}', "update:(s,a)=>({...s,...a.payload})", 'update({name:"Alex"})', "{name:Alex}")
        ]),

    topic("React Redux Hooks",
        "Provider, useSelector and useDispatch connect components to a Redux store.",
        [
            r("Provider", 'import {Provider} from "react-redux";\nimport store from "./store.js";\nimport App from "./App.jsx";\nexport default function Root(){return <Provider store={store}><App/></Provider>;}', "Provides an existing store."),
            r("useSelector()", 'import {useSelector} from "react-redux";\nexport default function Counter(){const n=useSelector(s=>s.demo);return <p>{n}</p>;}', "Displays demo slice state."),
            r("useDispatch()", 'import {useDispatch} from "react-redux";\nexport default function Button(){const dispatch=useDispatch();return <button onClick={()=>dispatch({type:"demo/increment"})}>Add</button>;}', "Dispatches increment action.")
        ]),

    topic("Redux Collection Updates",
        "Redux Toolkit uses Immer to support immutable state updates.",
        [
            reduxDemo("Add record", "[1,2]", "add:(s,a)=>{s.push(a.payload);}", "add(3)", "[1,2,3]"),
            reduxDemo("Remove record", "[1,2,3]", "remove:(s,a)=>s.filter(n=>n!==a.payload)", "remove(2)", "[1,3]"),
            reduxDemo("Update object", "{count:0}", "increment:s=>{s.count++;}", "increment()", "{count:1}")
        ])
], "Advanced");

// =====================================================
// CHAPTER 25 - ERROR BOUNDARIES AND SUSPENSE
// =====================================================

const boundary = `class Boundary extends Component {
    state={failed:false};
    static getDerivedStateFromError(){
        return {failed:true};
    }
    render(){
        return this.state.failed
            ? <p>Something went wrong</p>
            : this.props.children;
    }
}`;

const chapter25 = chapter(25, "Error Boundaries and Suspense", [

    topic("Error Boundaries",
        "Error boundaries catch rendering errors in descendant components.",
        [
            e("Healthy child", '<Boundary><p>Ready</p></Boundary>', "Ready", "", boundary),
            e("Failed child", '<Boundary><Broken/></Boundary>', "Something went wrong", "", boundary+' function Broken(){throw new Error("Demo");}'),
            e("Independent boundary", '<><Boundary><Broken/></Boundary><p>Other content</p></>', "Fallback and Other content.", "", boundary+' function Broken(){throw new Error("Demo");}')
        ]),

    topic("Error Handling in Events",
        "Event-handler errors require ordinary JavaScript error handling.",
        [
            e("Try catch", '<button onClick={()=>{try{throw new Error("Demo");}catch(e){console.log(e.message);}}}>Test</button>', "Demo in console."),
            h("Error state", 'const [error,setError]=useState("");', '<><button onClick={()=>{try{throw new Error("Sample");}catch(e){setError(e.message);}}}>Test</button><p>{error}</p></>', "Sample after click."),
            h("Clear error", 'const [error,setError]=useState("Demo error");', '<button onClick={()=>setError("")}>{error||"Ready"}</button>', "Ready after click.")
        ]),

    topic("React.lazy",
        "lazy loads a component through a promise-based module loader.",
        [
            e("Lazy component", '<Suspense fallback={<p>Loading</p>}><LazyPage/></Suspense>', "Lazy page", "", 'const LazyPage=lazy(()=>Promise.resolve({default:()=> <p>Lazy page</p>}));'),
            r("Dynamic import", 'import {lazy,Suspense} from "react";\nconst Page=lazy(()=>import("./Page.jsx"));\nexport default function App(){return <Suspense fallback={<p>Loading</p>}><Page/></Suspense>;}', "Loads an existing Page.jsx module."),
            e("Lazy card", '<Suspense fallback={<p>Loading</p>}><Card/></Suspense>', "Card", "", 'const Card=lazy(()=>Promise.resolve({default:()=> <article>Card</article>}));')
        ]),

    topic("Suspense Fallbacks",
        "Suspense displays fallback UI while supported children suspend.",
        [
            e("Text fallback", '<Suspense fallback={<p>Loading...</p>}><Page/></Suspense>', "Ready after loading.", "", 'const Page=lazy(()=>new Promise(r=>setTimeout(()=>r({default:()=> <p>Ready</p>}),500)));'),
            e("Skeleton fallback", '<Suspense fallback={<div style={{background:"#ddd",height:40}}/>}><Page/></Suspense>', "Placeholder then Content.", "", 'const Page=lazy(()=>new Promise(r=>setTimeout(()=>r({default:()=> <p>Content</p>}),500)));'),
            e("Ready content", '<Suspense fallback={<p>Loading</p>}><p>Ready</p></Suspense>', "Ready")
        ]),

    topic("Multiple Suspense Boundaries",
        "Separate boundaries allow sections to reveal independently.",
        [
            e("Two boundaries", '<><Suspense fallback={<p>Loading A</p>}><A/></Suspense><Suspense fallback={<p>Loading B</p>}><B/></Suspense></>', "A and B appear.", "", 'const A=lazy(()=>Promise.resolve({default:()=> <p>A</p>}));const B=lazy(()=>Promise.resolve({default:()=> <p>B</p>}));'),
            e("Shared boundary", '<Suspense fallback={<p>Loading</p>}><A/><B/></Suspense>', "A and B together.", "", 'const A=lazy(()=>Promise.resolve({default:()=> <p>A</p>}));const B=lazy(()=>Promise.resolve({default:()=> <p>B</p>}));'),
            e("Nested boundary", '<Suspense fallback={<p>Outer</p>}><h1>Title</h1><Suspense fallback={<p>Inner</p>}><A/></Suspense></Suspense>', "Title and A.", "", 'const A=lazy(()=>Promise.resolve({default:()=> <p>A</p>}));')
        ]),

    topic("Combining Error and Loading UI",
        "Error boundaries and Suspense address different rendering conditions.",
        [
            e("Combined wrapper", '<Boundary><Suspense fallback={<p>Loading</p>}><p>Ready</p></Suspense></Boundary>', "Ready", "", boundary),
            e("Lazy rejection", '<Boundary><Suspense fallback={<p>Loading</p>}><Page/></Suspense></Boundary>', "Something went wrong", "", boundary+' const Page=lazy(()=>Promise.reject(new Error("Demo")));'),
            h("Boundary reset", "const [key,setKey]=useState(0);", '<><button onClick={()=>setKey(x=>x+1)}>Reset</button><Boundary key={key}><p>Ready</p></Boundary></>', "Boundary remounts.", boundary)
        ])
], "Advanced");

// =====================================================
// CHAPTER 26 - PERFORMANCE
// =====================================================

const chapter26 = chapter(26, "Performance Optimization", [

    topic("React.memo",
        "memo can skip rendering when props remain equivalent.",
        [
            e("Memo component", '<Child name="React"/>', "React", "", 'const Child=memo(function Child({name}){return <p>{name}</p>;});'),
            h("Stable prop", "const [n,setN]=useState(0);", '<><button onClick={()=>setN(n+1)}>{n}</button><Child name="React"/></>', "Count changes; child props stay stable.", 'const Child=memo(function Child({name}){return <p>{name}</p>;});'),
            h("Changing prop", "const [n,setN]=useState(0);", '<><button onClick={()=>setN(n+1)}>Add</button><Child n={n}/></>', "Child updates with count.", 'const Child=memo(function Child({n}){return <p>{n}</p>;});')
        ]),

    topic("Stable Props",
        "Stable object and function references can help memoized components.",
        [
            h("Stable object", 'const options=useMemo(()=>({theme:"dark"}),[]);', '<Child options={options}/>', "dark", 'const Child=memo(function Child({options}){return <p>{options.theme}</p>;});'),
            h("Stable callback", 'const f=useCallback(()=>console.log("Clicked"),[]);', '<Child action={f}/>', "Clicked after click.", 'const Child=memo(function Child({action}){return <button onClick={action}>Click</button>;});'),
            e("Primitive prop", '<Child value={10}/>', "10", "", 'const Child=memo(function Child({value}){return <p>{value}</p>;});')
        ]),

    topic("State Colocation",
        "State should live near the components that need it.",
        [
            e("Local counter", '<Counter/>', "Independent counter.", "", 'function Counter(){const [n,setN]=useState(0);return <button onClick={()=>setN(n+1)}>{n}</button>;}'),
            e("Local input", '<Search/>', "Editable input.", "", 'function Search(){const [q,setQ]=useState("");return <input value={q} onChange={e=>setQ(e.target.value)}/>;}'),
            e("Independent widgets", '<><Counter/><Counter/></>', "Two independent counters.", "", 'function Counter(){const [n,setN]=useState(0);return <button onClick={()=>setN(n+1)}>{n}</button>;}')
        ]),

    topic("Code Splitting",
        "Dynamic imports allow bundlers to split application code.",
        [
            r("Lazy page", 'import {lazy,Suspense} from "react";\nconst Dashboard=lazy(()=>import("./Dashboard.jsx"));\nexport default function App(){return <Suspense fallback={<p>Loading</p>}><Dashboard/></Suspense>;}', "Loads Dashboard module when rendered."),
            r("Dynamic import", 'import("./utils.js").then(m=>console.log(m));', "Loads an existing utility module."),
            r("Lazy settings", 'import {lazy,Suspense} from "react";\nconst Settings=lazy(()=>import("./Settings.jsx"));\nexport default function App(){return <Suspense fallback={<p>Loading</p>}><Settings/></Suspense>;}', "Loads Settings module.")
        ]),

    topic("Rendering Large Lists",
        "Pagination and limited rendering reduce unnecessary DOM elements.",
        [
            e("Limit list", '<ul>{items.slice(0,5).map(n=><li key={n}>{n}</li>)}</ul>', "1 through 5", "const items=Array.from({length:100},(_,i)=>i+1);"),
            h("Pagination", "const [page,setPage]=useState(0);const items=Array.from({length:20},(_,i)=>i+1);", '<><p>{items.slice(page*5,page*5+5).join(",")}</p><button disabled={page>=3} onClick={()=>setPage(page+1)}>Next</button></>', "Five items per page."),
            h("Load more", "const [limit,setLimit]=useState(3);const items=[1,2,3,4,5,6];", '<><p>{items.slice(0,limit).join(",")}</p><button onClick={()=>setLimit(x=>x+3)}>More</button></>', "Displays more items.")
        ]),

    topic("Performance Measurement",
        "Measurements help identify actual performance bottlenecks.",
        [
            r("performance.now()", "const start=performance.now();let n=0;for(let i=0;i<1000;i++)n+=i;console.log(performance.now()-start);", "Elapsed milliseconds."),
            e("React Profiler", '<React.Profiler id="Demo" onRender={(id,phase,duration)=>console.log(id,phase,duration)}><p>Demo</p></React.Profiler>', "Render measurement in console."),
            r("Production build", "npm run build", "Creates optimized production output.")
        ])
], "Advanced");

// =====================================================
// CHAPTER 27 - TYPESCRIPT
// =====================================================

const chapter27 = chapter(27, "React with TypeScript", [

    topic("TypeScript Setup",
        "TypeScript adds static type checking to JavaScript.",
        [
            r("Create TS project", "npm create vite@latest react-ts -- --template react-ts", "Creates TypeScript React project."),
            r("Install dependencies", "npm install", "Installs project packages."),
            r("Type checking", "npx tsc --noEmit", "Reports TypeScript errors without emitting files.")
        ]),

    topic("Typed Props",
        "Props types describe accepted component inputs.",
        [
            r("String props", 'type Props={name:string};\nexport default function App({name}:Props){return <p>{name}</p>;}', "Displays supplied name."),
            r("Number props", 'type Props={marks:number};\nexport default function Score({marks}:Props){return <p>{marks}</p>;}', "Displays supplied marks."),
            r("Optional props", 'type Props={name?:string};\nexport default function App({name="Guest"}:Props){return <p>{name}</p>;}', "Guest when omitted.")
        ]),

    topic("Typed State",
        "Generic type arguments can constrain hook state values.",
        [
            r("Number state", 'import {useState} from "react";\nexport default function App(){const [n,setN]=useState<number>(0);return <button onClick={()=>setN(n+1)}>{n}</button>;}', "Number counter."),
            r("String state", 'import {useState} from "react";\nexport default function App(){const [v,setV]=useState<string>("");return <input value={v} onChange={e=>setV(e.target.value)}/>;}', "Typed text input."),
            r("Union state", 'import {useState} from "react";\nexport default function App(){const [status,setStatus]=useState<"idle"|"ready">("idle");return <button onClick={()=>setStatus("ready")}>{status}</button>;}', "ready after click.")
        ]),

    topic("Typed Events",
        "React event types describe handler arguments.",
        [
            r("ChangeEvent", 'import type {ChangeEvent} from "react";\nexport default function App(){function change(e:ChangeEvent<HTMLInputElement>){console.log(e.target.value);}return <input onChange={change}/>;}', "Input value logged."),
            r("MouseEvent", 'import type {MouseEvent} from "react";\nexport default function App(){function click(e:MouseEvent<HTMLButtonElement>){console.log(e.currentTarget.textContent);}return <button onClick={click}>Click</button>;}', "Click logged."),
            r("FormEvent", 'import type {FormEvent} from "react";\nexport default function App(){function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();}return <form onSubmit={submit}><button>Submit</button></form>;}', "Prevents default submission.")
        ]),

    topic("Interfaces and Arrays",
        "Interfaces and type aliases describe structured records.",
        [
            r("Student interface", 'interface Student{id:number;name:string}\nexport default function App(){const s:Student={id:1,name:"Alex"};return <p>{s.name}</p>;}', "Alex"),
            r("Typed array", 'type Product={id:number;name:string};\nexport default function App(){const a:Product[]=[{id:1,name:"Laptop"}];return <ul>{a.map(p=><li key={p.id}>{p.name}</li>)}</ul>;}', "Laptop"),
            r("Typed children", 'import type {ReactNode} from "react";\nfunction Card({children}:{children:ReactNode}){return <article>{children}</article>;}\nexport default function App(){return <Card>Hello</Card>;}', "Hello")
        ]),

    topic("Typed Hooks",
        "Refs, context and reducers can use explicit types.",
        [
            r("Typed ref", 'import {useRef} from "react";\nexport default function App(){const ref=useRef<HTMLInputElement>(null);return <><input ref={ref}/><button onClick={()=>ref.current?.focus()}>Focus</button></>;}', "Focuses input."),
            r("Typed context", 'import {createContext,useContext} from "react";\nconst C=createContext<string>("React");\nexport default function App(){return <p>{useContext(C)}</p>;}', "React"),
            r("Typed reducer", 'import {useReducer} from "react";\ntype Action={type:"add";value:number};\nfunction reducer(s:number,a:Action){return s+a.value;}\nexport default function App(){const [n,d]=useReducer(reducer,0);return <button onClick={()=>d({type:"add",value:1})}>{n}</button>;}', "Typed counter.")
        ])
], "Advanced");

// =====================================================
// CHAPTER 28 - TESTING AND DEBUGGING
// =====================================================

const chapter28 = chapter(28, "React Testing and Debugging", [

    topic("Testing Setup",
        "Vitest and Testing Library can test React components.",
        [
            r("Install test tools", "npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event", "Installs test dependencies."),
            r("Run tests", "npx vitest run --environment jsdom", "Runs tests once."),
            r("Watch tests", "npx vitest --environment jsdom", "Runs tests in watch mode.")
        ]),

    topic("Unit Testing",
        "Unit tests verify individual functions or calculations.",
        [
            r("Addition test", 'import {test,expect} from "vitest";\ntest("adds numbers",()=>expect(2+3).toBe(5));', "Test passes."),
            r("Array test", 'import {test,expect} from "vitest";\ntest("maps values",()=>expect([1,2].map(n=>n*2)).toEqual([2,4]));', "Test passes."),
            r("Boolean test", 'import {test,expect} from "vitest";\ntest("condition",()=>expect(10>5).toBe(true));', "Test passes.")
        ]),

    topic("Component Rendering Tests",
        "Testing Library renders components and queries their accessible output.",
        [
            r("Render heading", 'import React from "react";\nimport {test,expect} from "vitest";\nimport {render,screen} from "@testing-library/react";\ntest("heading",()=>{render(<h1>React</h1>);expect(screen.getByRole("heading").textContent).toBe("React");});', "Test passes."),
            r("Render button", 'import React from "react";\nimport {test,expect} from "vitest";\nimport {render,screen} from "@testing-library/react";\ntest("button",()=>{render(<button>Save</button>);expect(screen.getByRole("button",{name:"Save"})).toBeTruthy();});', "Test passes."),
            r("Render label", 'import React from "react";\nimport {test,expect} from "vitest";\nimport {render,screen} from "@testing-library/react";\ntest("input",()=>{render(<label>Name<input/></label>);expect(screen.getByLabelText("Name")).toBeTruthy();});', "Test passes.")
        ]),

    topic("Event Testing",
        "User-event tests simulate realistic interactions.",
        [
            r("Click test", 'import React from "react";\nimport {test,expect,vi} from "vitest";\nimport {render,screen} from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\ntest("click",async()=>{const f=vi.fn();render(<button onClick={f}>Click</button>);await userEvent.setup().click(screen.getByRole("button"));expect(f).toHaveBeenCalledTimes(1);});', "Test passes."),
            r("Typing test", 'import React from "react";\nimport {test,expect} from "vitest";\nimport {render,screen} from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\ntest("type",async()=>{render(<input/>);const input=screen.getByRole("textbox");await userEvent.setup().type(input,"React");expect(input.value).toBe("React");});', "Test passes."),
            r("Checkbox test", 'import React from "react";\nimport {test,expect} from "vitest";\nimport {render,screen} from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\ntest("check",async()=>{render(<input type="checkbox"/>);const input=screen.getByRole("checkbox");await userEvent.setup().click(input);expect(input.checked).toBe(true);});', "Test passes.")
        ]),

    topic("Debugging Techniques",
        "Console output and development tools help inspect application behavior.",
        [
            e("Console log", '<p>Demo</p>', "Student object logged.", 'console.log({name:"Alex"});'),
            h("State inspection", 'const [n,setN]=useState(0);useEffect(()=>{console.log("State:",n);},[n]);', '<button onClick={()=>setN(n+1)}>{n}</button>', "State changes logged."),
            r("Debugger statement", "const a=10;\ndebugger;\nconsole.log(a);", "Pauses when debugger is active.")
        ]),

    topic("Common React Errors",
        "React errors often involve missing imports, invalid JSX or state mutations.",
        [
            r("Missing import correction", 'import {useState} from "react";\nexport default function App(){const [n]=useState(0);return <p>{n}</p>;}', "0"),
            e("Valid JSX root", '<><p>A</p><p>B</p></>', "A and B"),
            h("Immutable update", "const [a,setA]=useState([1]);", '<button onClick={()=>setA([...a,2])}>{a.join(",")}</button>', "Array updates correctly.")
        ])
], "Advanced");

// =====================================================
// CHAPTER 29 - BUILD AND DEPLOYMENT
// =====================================================

const chapter29 = chapter(29, "Build and Deployment", [

    topic("Production Builds",
        "Production builds bundle application source into deployable assets.",
        [
            r("Build", "npm run build", "Creates dist output."),
            r("Preview", "npm run preview", "Starts a local production preview."),
            r("Inspect dist", "Get-ChildItem .\\dist", "Lists generated production files.")
        ]),

    topic("Vite Configuration",
        "Vite configuration controls development and build behavior.",
        [
            r("React plugin", 'import {defineConfig} from "vite";\nimport react from "@vitejs/plugin-react";\nexport default defineConfig({plugins:[react()]});', "Enables React plugin."),
            r("Custom port", 'import {defineConfig} from "vite";\nexport default defineConfig({server:{port:5173}});', "Uses port 5173."),
            r("Relative base", 'import {defineConfig} from "vite";\nexport default defineConfig({base:"./"});', "Uses relative asset paths.")
        ]),

    topic("Environment Variables",
        "Vite exposes designated environment variables to client code.",
        [
            r("Public environment value", "VITE_APP_NAME=ReactPractice", "Defines a public build variable in .env."),
            e("Read environment", '<p>{import.meta.env.VITE_APP_NAME||"Demo"}</p>', "Configured app name or Demo."),
            e("Development mode", '<p>{import.meta.env.DEV?"Development":"Production"}</p>', "Current build mode.")
        ]),

    topic("Static Hosting",
        "Static hosts serve the generated production files.",
        [
            r("Prepare output", "npm run build", "Generates static files."),
            r("Check entry file", "Test-Path .\\dist\\index.html", "True after a successful Vite build."),
            r("Local verification", "npm run preview", "Tests the production build locally.")
        ]),

    topic("Git Deployment Preparation",
        "Version control helps maintain application source.",
        [
            r("Initialize repository", "git init", "Initializes a repository in the practice folder."),
            r("Inspect changes", "git status", "Displays repository status."),
            r("Ignore generated files", "node_modules/\ndist/\n.env.local", "Example .gitignore entries.")
        ]),

    topic("Deployment Checks",
        "Applications should be tested before publication.",
        [
            r("Lint check", "npm run lint", "Runs configured lint script if present."),
            r("Build verification", "npm run build", "Checks production bundling."),
            r("Dependency inspection", "npm ls --depth=0", "Lists installed direct dependencies.")
        ])
], "Advanced");

// =====================================================
// CHAPTER 30 - PRACTICE PROJECTS
// =====================================================

const chapter30 = chapter(30, "Practice Programs and Mini Projects", [

    topic("Counter and Calculator Projects",
        "Interactive calculation projects combine state and event handlers.",
        [
            h("Counter application", "const [n,setN]=useState(0);", '<><h1>{n}</h1><button onClick={()=>setN(n+1)}>+</button><button onClick={()=>setN(n-1)}>-</button><button onClick={()=>setN(0)}>Reset</button></>', "Interactive counter."),
            h("Addition calculator", 'const [a,setA]=useState("0");const [b,setB]=useState("0");', '<><input type="number" value={a} onChange={e=>setA(e.target.value)}/><input type="number" value={b} onChange={e=>setB(e.target.value)}/><p>Total: {Number(a)+Number(b)}</p></>', "Displays sum."),
            h("Unit converter", 'const [cm,setCm]=useState("100");', '<><input type="number" value={cm} onChange={e=>setCm(e.target.value)}/><p>{Number(cm)/100} meters</p></>', "Converts centimeters to meters.")
        ]),

    topic("To-do and Notes Projects",
        "Collection state supports simple productivity applications.",
        [
            h("To-do list", 'const [text,setText]=useState("");const [tasks,setTasks]=useState([]);', '<><input value={text} onChange={e=>setText(e.target.value)}/><button onClick={()=>{if(text.trim()){setTasks(a=>[...a,{id:crypto.randomUUID(),text}]);setText("");}}}>Add</button><ul>{tasks.map(t=><li key={t.id}>{t.text}</li>)}</ul></>', "Adds tasks."),
            h("Notes editor", 'const [note,setNote]=useState("");', '<><textarea value={note} onChange={e=>setNote(e.target.value)}/><p>Characters: {note.length}</p></>', "Live note and character count."),
            h("Task completion", 'const [done,setDone]=useState(false);', '<label><input type="checkbox" checked={done} onChange={e=>setDone(e.target.checked)}/><span style={{textDecoration:done?"line-through":"none"}}>Learn React</span></label>', "Task completion toggles.")
        ]),

    topic("Student Management Projects",
        "Student interfaces display and manage sample records.",
        [
            h("Add student", 'const [name,setName]=useState("");const [students,setStudents]=useState([]);', '<><input value={name} onChange={e=>setName(e.target.value)}/><button onClick={()=>{if(name.trim()){setStudents(a=>[...a,{id:crypto.randomUUID(),name}]);setName("");}}}>Add</button><ul>{students.map(s=><li key={s.id}>{s.name}</li>)}</ul></>', "Adds sample student records."),
            e("Student table", '<table><thead><tr><th>ID</th><th>Name</th><th>Branch</th></tr></thead><tbody>{data.map(s=><tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.branch}</td></tr>)}</tbody></table>', "Student table.", 'const data=[{id:101,name:"Alex",branch:"CSE"},{id:102,name:"Sam",branch:"ECE"}];'),
            h("Course selection", 'const [course,setCourse]=useState("React");', '<><select value={course} onChange={e=>setCourse(e.target.value)}><option>React</option><option>Java</option><option>Python</option></select><p>Selected: {course}</p></>', "Displays selected course.")
        ]),

    topic("QuizMaster Projects",
        "Quiz interfaces combine question data, answer selection and scores.",
        [
            h("Single question", 'const [answer,setAnswer]=useState(null);', '<><h2>What is 5 + 5?</h2><button onClick={()=>setAnswer(10)}>10</button><button onClick={()=>setAnswer(15)}>15</button><p>{answer===null?"Choose":answer===10?"Correct":"Try again"}</p></>', "Answer feedback."),
            h("Question navigation", 'const [i,setI]=useState(0);const q=["What is JSX?","What is state?","What is a prop?"];', '<><p>{q[i]}</p><button disabled={i===q.length-1} onClick={()=>setI(i+1)}>Next</button></>', "Navigates questions."),
            h("Score tracker", "const [score,setScore]=useState(0);const [answered,setAnswered]=useState(false);", '<><p>Score: {score}</p><button disabled={answered} onClick={()=>{setScore(1);setAnswered(true);}}>Correct answer</button></>', "Awards one point once.")
        ]),

    topic("ShopEase Projects",
        "Product interfaces use list rendering, filtering and collection state.",
        [
            e("Product cards", '<div style={{display:"flex",gap:20}}>{products.map(p=><article key={p.id}><h2>{p.name}</h2><p>Rs. {p.price}</p></article>)}</div>', "Laptop and Phone cards.", 'const products=[{id:1,name:"Laptop",price:50000},{id:2,name:"Phone",price:20000}];'),
            h("Demo cart", "const [cart,setCart]=useState([]);", '<><button onClick={()=>setCart(a=>[...a,{price:100}])}>Add sample product</button><p>Items: {cart.length}</p><p>Total: {cart.reduce((s,p)=>s+p.price,0)}</p></>', "Demo cart total updates."),
            h("Product search", 'const [q,setQ]=useState("");const products=["Laptop","Phone","Tablet"];', '<><input value={q} onChange={e=>setQ(e.target.value)}/><ul>{products.filter(p=>p.toLowerCase().includes(q.toLowerCase())).map(p=><li key={p}>{p}</li>)}</ul></>', "Filters product names.")
        ]),

    topic("Dashboard and Utility Projects",
        "Dashboards combine reusable components and interactive information.",
        [
            h("Theme switcher", "const [dark,setDark]=useState(false);", '<main style={{padding:20,background:dark?"#111827":"#eee",color:dark?"white":"black"}}><h1>Dashboard</h1><button onClick={()=>setDark(!dark)}>Theme</button></main>', "Dark and light theme."),
            h("Digital clock", "const [time,setTime]=useState(new Date());useEffect(()=>{const id=setInterval(()=>setTime(new Date()),1000);return ()=>clearInterval(id);},[]);", '<h1>{time.toLocaleTimeString()}</h1>', "Current local time."),
            h("Learning progress", "const [done,setDone]=useState(0);", '<><progress value={done} max={10}/><p>{done*10}%</p><button disabled={done>=10} onClick={()=>setDone(x=>x+1)}>Complete lesson</button></>', "Progress increases by 10%.")
        ])
], "Advanced");

// =====================================================
// COMPLETE REACT LESSON LIBRARY
// =====================================================

export const reactLessons = [
    ...chapter01,
    ...chapter02,
    ...chapter03,
    ...chapter04,
    ...chapter05,
    ...chapter06,
    ...chapter07,
    ...chapter08,
    ...chapter09,
    ...chapter10,
    ...chapter11,
    ...chapter12,
    ...chapter13,
    ...chapter14,
    ...chapter15,
    ...chapter16,
    ...chapter17,
    ...chapter18,
    ...chapter19,
    ...chapter20,
    ...chapter21,
    ...chapter22,
    ...chapter23,
    ...chapter24,
    ...chapter25,
    ...chapter26,
    ...chapter27,
    ...chapter28,
    ...chapter29,
    ...chapter30
];

// =====================================================
// CHAPTER LIST
// =====================================================

export const reactChapters = [
    ...new Set(
        reactLessons.map(item => item.category)
    )
];

// =====================================================
// LIBRARY STATISTICS
// =====================================================

export const reactStatistics = {
    chapters: reactChapters.length,

    lessons: reactLessons.length,

    examples: reactLessons.reduce(
        (total, item) => total + item.examples.length,
        0
    ),

    duplicateIds:
        reactLessons.length -
        new Set(reactLessons.map(item => item.id)).size
};
