function createProject(
    id,
    subjectId,
    level,
    title,
    description,
    skills,
    tasks,
    expectedResult
) {
    return {
        id,
        subjectId,
        level,
        title,
        description,
        skills,
        tasks: tasks.map((text, index) => ({
            id: `${id}-task-${index + 1}`,
            text
        })),
        expectedResult
    };
}

export const projectCatalog = [

    // ================= PYTHON =================

    createProject(
        "python-01", "python", "Beginner",
        "Expense Tracker",
        "Build a program to record and summarize expenses.",
        ["Variables", "Lists", "Loops", "Functions"],
        [
            "Create an expense list",
            "Allow users to enter expenses",
            "Calculate and display total expenses"
        ],
        "A working command-line expense tracker."
    ),

    createProject(
        "python-02", "python", "Intermediate",
        "Student Result Management",
        "Manage student marks and calculate grades.",
        ["Dictionaries", "Functions", "File Handling"],
        [
            "Create student records",
            "Calculate marks and grades",
            "Save and retrieve records from a file"
        ],
        "A persistent student result management system."
    ),

    createProject(
        "python-03", "python", "Advanced",
        "Personal Library Manager",
        "Manage books using object-oriented programming.",
        ["OOP", "SQLite", "Exception Handling"],
        [
            "Create Book and Library classes",
            "Implement borrowing and returning",
            "Store records in SQLite"
        ],
        "A database-backed library management application."
    ),

    // ================= C =================

    createProject(
        "c-01", "c", "Beginner",
        "Scientific Calculator",
        "Create a menu-driven calculator.",
        ["Functions", "Switch", "Operators"],
        [
            "Display calculator options",
            "Implement arithmetic functions",
            "Handle invalid input and division by zero"
        ],
        "A working menu-driven calculator."
    ),

    createProject(
        "c-02", "c", "Intermediate",
        "Student Record System",
        "Manage student information using structures.",
        ["Structures", "Arrays", "Searching"],
        [
            "Define a student structure",
            "Add and search student records",
            "Update and display records"
        ],
        "A searchable student record system."
    ),

    createProject(
        "c-03", "c", "Advanced",
        "Inventory Management",
        "Build a file-based product inventory.",
        ["Pointers", "Structures", "File Handling"],
        [
            "Create product structures",
            "Implement stock management",
            "Save inventory records to a file"
        ],
        "An inventory system with persistent records."
    ),

    // ================= C++ =================

    createProject(
        "cpp-01", "cpp", "Beginner",
        "Student Grade Calculator",
        "Calculate student grades and averages.",
        ["Classes", "Functions", "Conditions"],
        [
            "Create a student class",
            "Accept subject marks",
            "Calculate average and grade"
        ],
        "An object-oriented grade calculator."
    ),

    createProject(
        "cpp-02", "cpp", "Intermediate",
        "Library Management System",
        "Manage collections of books.",
        ["OOP", "Vectors", "Searching"],
        [
            "Create book and library classes",
            "Implement book search",
            "Implement borrowing and returning"
        ],
        "A functional library management system."
    ),

    createProject(
        "cpp-03", "cpp", "Advanced",
        "Task Scheduling Simulator",
        "Simulate tasks with different priorities.",
        ["STL", "Priority Queue", "Algorithms"],
        [
            "Define task objects",
            "Schedule tasks by priority",
            "Display execution order"
        ],
        "A priority-based task scheduling simulator."
    ),

    // ================= JAVA =================

    createProject(
        "java-01", "java", "Beginner",
        "Student Report Card",
        "Generate student academic reports.",
        ["Classes", "Methods", "Arrays"],
        [
            "Create a student class",
            "Store marks",
            "Generate a formatted report"
        ],
        "A console-based report card application."
    ),

    createProject(
        "java-02", "java", "Intermediate",
        "Course Registration System",
        "Register students for available courses.",
        ["Collections", "OOP", "Exceptions"],
        [
            "Create student and course classes",
            "Register students for courses",
            "Prevent duplicate registrations"
        ],
        "A functional course registration system."
    ),

    createProject(
        "java-03", "java", "Advanced",
        "Desktop Library Application",
        "Create a graphical library management application.",
        ["Swing", "JDBC", "Database"],
        [
            "Design the graphical interface",
            "Connect to a local database",
            "Implement book management operations"
        ],
        "A database-connected Java desktop application."
    ),

    // ================= HTML =================

    createProject(
        "html-01", "html", "Beginner",
        "Personal Portfolio",
        "Build a portfolio using semantic HTML.",
        ["Headings", "Links", "Images"],
        [
            "Create an introduction section",
            "Add skills and sample projects",
            "Create navigation links"
        ],
        "A structured personal portfolio page."
    ),

    createProject(
        "html-02", "html", "Intermediate",
        "College Event Website",
        "Organize event information using HTML.",
        ["Tables", "Forms", "Semantic HTML"],
        [
            "Create event information sections",
            "Design an event schedule",
            "Create a demonstration registration form"
        ],
        "A structured college event website."
    ),

    createProject(
        "html-03", "html", "Advanced",
        "Programming Documentation Website",
        "Create a multi-page educational website.",
        ["Accessibility", "Navigation", "Forms"],
        [
            "Organize documentation pages",
            "Build linked navigation",
            "Add accessible forms and tables"
        ],
        "A multi-page HTML documentation website."
    ),

    // ================= CSS =================

    createProject(
        "css-01", "css", "Beginner",
        "Profile Card",
        "Design a modern profile card.",
        ["Box Model", "Colors", "Typography"],
        [
            "Style the profile container",
            "Add spacing and typography",
            "Create hover effects"
        ],
        "A styled profile card."
    ),

    createProject(
        "css-02", "css", "Intermediate",
        "Responsive Dashboard",
        "Design a responsive dashboard layout.",
        ["Flexbox", "Grid", "Media Queries"],
        [
            "Build a sidebar and header layout",
            "Design dashboard cards",
            "Adapt the layout for mobile screens"
        ],
        "A responsive dashboard interface."
    ),

    createProject(
        "css-03", "css", "Advanced",
        "Animated Landing Page",
        "Create an accessible animated website.",
        ["Animations", "Transitions", "CSS Variables"],
        [
            "Create reusable design tokens",
            "Build responsive page sections",
            "Add animations and reduced-motion support"
        ],
        "A responsive animated landing page."
    ),

    // ================= JAVASCRIPT =================

    createProject(
        "javascript-01", "javascript", "Beginner",
        "Interactive Calculator",
        "Build a calculator for the browser.",
        ["DOM", "Events", "Functions"],
        [
            "Connect calculator buttons",
            "Implement arithmetic operations",
            "Display results and errors"
        ],
        "An interactive browser calculator."
    ),

    createProject(
        "javascript-02", "javascript", "Intermediate",
        "Task Manager",
        "Manage tasks using browser storage.",
        ["Arrays", "DOM", "Local Storage"],
        [
            "Add and remove tasks",
            "Mark tasks as completed",
            "Save tasks locally"
        ],
        "A persistent browser task manager."
    ),

    createProject(
        "javascript-03", "javascript", "Advanced",
        "Interactive Quiz Application",
        "Build a complete quiz and results system.",
        ["Timers", "Objects", "Modules"],
        [
            "Create a question bank",
            "Implement answers and a timer",
            "Calculate scores and display explanations"
        ],
        "A complete interactive quiz application."
    ),

    // ================= REACT =================

    createProject(
        "react-01", "react", "Beginner",
        "Study Planner",
        "Organize daily learning tasks.",
        ["Components", "Props", "useState"],
        [
            "Create reusable task components",
            "Add study tasks",
            "Track completed tasks"
        ],
        "An interactive React study planner."
    ),

    createProject(
        "react-02", "react", "Intermediate",
        "Digital Notebook",
        "Create and organize personal learning notes.",
        ["Hooks", "Forms", "Local Storage"],
        [
            "Create a note editor",
            "Implement searching and editing",
            "Save notes locally"
        ],
        "A persistent React notebook."
    ),

    createProject(
        "react-03", "react", "Advanced",
        "Learning Management Dashboard",
        "Build a dashboard for course progress.",
        ["Context API", "Routing", "Custom Hooks"],
        [
            "Create multiple dashboard pages",
            "Manage shared course state",
            "Display learning progress and statistics"
        ],
        "A multi-page learning management application."
    ),

    // ================= SQL =================

    createProject(
        "sql-01", "sql", "Beginner",
        "Student Database",
        "Create and query student records.",
        ["CREATE", "INSERT", "SELECT"],
        [
            "Create a students table",
            "Insert sample records",
            "Retrieve and filter records"
        ],
        "A working student database."
    ),

    createProject(
        "sql-02", "sql", "Intermediate",
        "Inventory Database",
        "Manage product and supplier information.",
        ["Joins", "Foreign Keys", "Aggregations"],
        [
            "Create related database tables",
            "Insert product and supplier records",
            "Generate inventory reports using joins"
        ],
        "A relational inventory database."
    ),

    createProject(
        "sql-03", "sql", "Advanced",
        "Course Analytics Database",
        "Analyze student course performance.",
        ["Views", "CTEs", "Window Functions"],
        [
            "Design normalized database tables",
            "Create analytical queries",
            "Generate course performance reports"
        ],
        "An analytical relational database."
    ),

    // ================= DSA =================

    createProject(
        "dsa-01", "dsa", "Beginner",
        "Sorting Visualizer",
        "Demonstrate basic sorting algorithms.",
        ["Arrays", "Sorting", "Loops"],
        [
            "Implement bubble sort",
            "Implement selection sort",
            "Display each sorting step"
        ],
        "A sorting algorithm demonstration."
    ),

    createProject(
        "dsa-02", "dsa", "Intermediate",
        "Undo and Redo System",
        "Simulate text editing with stacks.",
        ["Stacks", "Data Structures"],
        [
            "Create undo and redo stacks",
            "Store editing operations",
            "Implement undo and redo"
        ],
        "A working stack-based editing simulator."
    ),

    createProject(
        "dsa-03", "dsa", "Advanced",
        "Campus Route Finder",
        "Find routes in a fictional campus graph.",
        ["Graphs", "BFS", "Dijkstra Algorithm"],
        [
            "Represent campus locations as a graph",
            "Implement shortest-path searching",
            "Display the calculated route"
        ],
        "A graph-based shortest route finder."
    ),

    // ================= AI & ML =================

    createProject(
        "aiml-01", "aiml", "Beginner",
        "Flower Classification",
        "Classify flowers using a sample dataset.",
        ["NumPy", "Classification", "KNN"],
        [
            "Load a sample flower dataset",
            "Train a KNN classifier locally",
            "Compare predictions with test labels"
        ],
        "A basic flower classification model."
    ),

    createProject(
        "aiml-02", "aiml", "Intermediate",
        "Message Classification",
        "Classify synthetic messages into categories.",
        ["NLP", "Naive Bayes", "TF-IDF"],
        [
            "Create a synthetic message dataset",
            "Convert text into numerical features",
            "Train and evaluate a local classifier"
        ],
        "A locally trained text classification model."
    ),

    createProject(
        "aiml-03", "aiml", "Advanced",
        "Handwritten Digit Recognition",
        "Recognize digits from a practice dataset.",
        ["Neural Networks", "PyTorch", "Evaluation"],
        [
            "Prepare a digit dataset",
            "Train a small neural network locally",
            "Evaluate predictions and accuracy"
        ],
        "A locally trained digit recognition model."
    ),

    // ================= GIT =================

    createProject(
        "git-01", "git", "Beginner",
        "Version-Controlled Portfolio",
        "Learn basic version control with a portfolio.",
        ["Git Init", "Add", "Commit"],
        [
            "Initialize a local repository",
            "Create and commit portfolio files",
            "Inspect commit history"
        ],
        "A locally version-controlled project."
    ),

    createProject(
        "git-02", "git", "Intermediate",
        "Feature Branch Workflow",
        "Practice developing independent features.",
        ["Branches", "Merge", "Conflicts"],
        [
            "Create feature branches",
            "Make separate changes",
            "Merge branches and resolve conflicts"
        ],
        "A successful feature-branch workflow."
    ),

    createProject(
        "git-03", "git", "Advanced",
        "Team Development Simulation",
        "Simulate collaborative development locally.",
        ["Rebase", "Tags", "Git Log"],
        [
            "Create multiple development branches",
            "Practice rebasing and merging",
            "Tag a simulated software release"
        ],
        "A simulated team development workflow."
    )

];

export const projectLevels = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

export function getProjects({
    subjectId = "all",
    level = "all",
    search = ""
} = {}) {

    const query = search.trim().toLowerCase();

    return projectCatalog.filter(project => {

        const matchesSubject =
            subjectId === "all" ||
            project.subjectId === subjectId;

        const matchesLevel =
            level === "all" ||
            project.level === level;

        const matchesSearch = [
            project.title,
            project.description,
            project.subjectId,
            ...project.skills
        ].some(value =>
            value.toLowerCase().includes(query)
        );

        return (
            matchesSubject &&
            matchesLevel &&
            matchesSearch
        );
    });
}

export function getProjectById(id) {
    return projectCatalog.find(
        project => project.id === id
    ) || null;
}