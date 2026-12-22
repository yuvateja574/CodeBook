
/* ==================================================
   CODEBOOK - JAVASCRIPT PROGRAMMING
   30 CHAPTERS | 180 LESSONS
   ================================================== */

// ==================================================
// REUSABLE FUNCTIONS
// ==================================================

function ex(operator, code, output, explanation, syntax = code) {
    return {
        operator,
        title: operator,
        explanation,
        syntax,
        code,
        output: String(output),
        working: explanation,
        mistake: "Check spelling, case sensitivity, argument types and return values.",
        practice: `Modify the ${operator} example and predict its output.`
    };
}

function print(operator, expression, output, explanation, setup = "") {
    return ex(
        operator,
        `${setup ? setup + "\n" : ""}console.log(${expression});`,
        output,
        explanation,
        expression
    );
}

function method(name, setup, expression, output, explanation) {
    return print(name, expression, output, explanation, setup);
}

function browser(name, html, js, output, explanation) {
    return ex(
        name,
        `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CodeBook JavaScript</title>
</head>
<body>
${html}
<script>
${js}
</script>
</body>
</html>`,
        output,
        explanation,
        js
    );
}

function topic(title, explanation, examples) {
    return {
        title,
        explanation,
        examples
    };
}

function chapter(number, category, topics, level = "Beginner") {
    return topics.map((item, index) => ({
        id: `js-${number}-${index + 1}`,
        category: `${String(number).padStart(2, "0")}. ${category}`,
        title: item.title,
        level,
        explanation: item.explanation,
        points: [
            item.explanation,
            "JavaScript identifiers are case-sensitive.",
            "Study each individual example and its expected output.",
            "Practice by modifying the input values."
        ],
        examples: item.examples,
        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,
        interview: `Explain ${item.title} with a JavaScript example.`
    }));
}

function binary(op, a, b, output, explanation) {
    return print(
        op,
        `a ${op} b`,
        output,
        explanation,
        `let a = ${a};\nlet b = ${b};`
    );
}

function arrayMethod(name, expression, output, explanation) {
    return method(
        name,
        "let arr = [10, 20, 30, 40];",
        expression,
        output,
        explanation
    );
}

function stringMethod(name, expression, output, explanation) {
    return method(
        name,
        'let text = "CodeBook";',
        expression,
        output,
        explanation
    );
}

// ==================================================
// CHAPTER 1 - JAVASCRIPT FUNDAMENTALS
// ==================================================

const chapter01 = chapter(1, "JavaScript Fundamentals", [

    topic("Introduction to JavaScript",
        "JavaScript adds logic and interactivity to applications.",
        [
            print("Hello World", '"Hello World"', "Hello World", "Displays a message."),
            print("Addition", "10 + 20", 30, "Evaluates an arithmetic expression."),
            print("Boolean", "true", true, "Displays a Boolean value.")
        ]),

    topic("JavaScript Syntax",
        "JavaScript programs contain statements and expressions.",
        [
            ex("Statement", 'let name = "Alex";\nconsole.log(name);', "Alex", "Declares and displays a variable."),
            print("Expression", "5 * 4", 20, "An expression produces a value."),
            ex("Code block", '{\n    let x = 10;\n    console.log(x);\n}', 10, "Braces group statements.")
        ]),

    topic("Internal JavaScript",
        "JavaScript can be written inside an HTML script element.",
        [
            browser("Script tag", "<h1>CodeBook</h1>", 'console.log("Ready");', "Ready in console", "Runs JavaScript inside HTML."),
            browser("Change text", '<p id="demo">Old</p>', 'document.getElementById("demo").textContent = "New";', "New", "Updates an HTML element."),
            browser("Calculation", '<p id="result"></p>', 'document.getElementById("result").textContent = 10 + 20;', "30", "Displays a calculated result.")
        ]),

    topic("External JavaScript",
        "External JavaScript files separate behavior from HTML.",
        [
            ex("External script", '<!-- index.html -->\n<script src="app.js"></script>\n\n// app.js - separate file\nconsole.log("Loaded");', "Loaded", "Loads a separate JavaScript file."),
            ex("Defer", '<script src="app.js" defer></script>', "Script executes after HTML parsing.", "Defer postpones script execution until parsing finishes."),
            ex("Module script", '<script type="module" src="app.js"></script>', "Module loads when the file is available.", "Enables JavaScript modules.")
        ]),

    topic("Comments",
        "Comments explain source code without being executed.",
        [
            ex("//", '// Single-line comment\nconsole.log(10);', 10, "Single-line comment."),
            ex("/* */", '/* Multi-line\ncomment */\nconsole.log(20);', 20, "Multi-line comment."),
            ex("Documentation", '/** Returns a number. */\nfunction value() { return 5; }\nconsole.log(value());', 5, "Documentation describes a function.")
        ]),

    topic("Strict Mode and Identifiers",
        "Strict mode detects certain unsafe or invalid language behaviors.",
        [
            ex("use strict", '"use strict";\nlet x = 10;\nconsole.log(x);', 10, "Enables strict mode."),
            print("Identifier", "studentName", "Alex", "Uses a descriptive identifier.", 'let studentName = "Alex";'),
            print("Case sensitivity", "name === Name", false, "Identifiers with different capitalization are distinct.", 'let name = "A";\nlet Name = "B";')
        ])
]);

// ==================================================
// CHAPTER 2 - VARIABLES AND CONSTANTS
// ==================================================

const chapter02 = chapter(2, "Variables and Constants", [

    topic("var Keyword",
        "var declares function-scoped variables.",
        [
            print("Declaration", "x", 10, "Declares a variable.", "var x = 10;"),
            print("Reassignment", "x", 20, "Updates the value.", "var x = 10;\nx = 20;"),
            print("Redeclaration", "x", 30, "var permits redeclaration in the same scope.", "var x = 10;\nvar x = 30;")
        ]),

    topic("let Keyword",
        "let declares block-scoped variables.",
        [
            print("let", "x", 50, "Creates a block-scoped variable.", "let x = 50;"),
            print("Update", "x", 60, "Updates a mutable binding.", "let x = 50;\nx = 60;"),
            ex("Block scope", "{ let x = 5; console.log(x); }", 5, "The variable belongs to the block.")
        ]),

    topic("const Keyword",
        "const creates a binding that cannot be reassigned.",
        [
            print("const", "PI", 3.14, "Declares a constant binding.", "const PI = 3.14;"),
            print("Object mutation", "student.name", "Sam", "Object properties can still change.", 'const student = {name:"Alex"};\nstudent.name = "Sam";'),
            print("Array mutation", "arr", "[1, 2, 3]", "A constant array can be modified.", "const arr = [1,2];\narr.push(3);")
        ]),

    topic("Variable Initialization",
        "Variables can receive values during or after declaration.",
        [
            print("Initialized", "x", 10, "Assigns an initial value.", "let x = 10;"),
            print("Uninitialized", "x", "undefined", "An initialized let binding without a value contains undefined.", "let x;"),
            print("Multiple variables", "a + b", 30, "Declares multiple variables.", "let a = 10, b = 20;")
        ]),

    topic("Variable Naming",
        "Meaningful names improve readability.",
        [
            print("camelCase", "studentName", "Alex", "Uses camel case.", 'let studentName = "Alex";'),
            print("underscore", "_count", 5, "Underscores are valid identifier characters.", "let _count = 5;"),
            print("dollar sign", "$price", 100, "Dollar signs are valid identifier characters.", "let $price = 100;")
        ]),

    topic("Dynamic Typing",
        "JavaScript variables can reference values of different types.",
        [
            print("Number", "typeof x", "number", "Stores a number.", "let x = 10;"),
            print("String", "typeof x", "string", "Stores a string.", 'let x = "Ten";'),
            print("Type change", "typeof x", "boolean", "A mutable variable can change value type.", "let x = 10;\nx = true;")
        ])
]);

// ==================================================
// CHAPTER 3 - DATA TYPES
// ==================================================

const chapter03 = chapter(3, "Data Types and Type Conversion", [

    topic("Primitive Data Types",
        "Primitive values are non-object values.",
        [
            print("number", "typeof 10", "number", "Numeric type."),
            print("string", 'typeof "Hello"', "string", "Text type."),
            print("boolean", "typeof true", "boolean", "Logical type."),
            print("undefined", "typeof undefined", "undefined", "Undefined type."),
            print("bigint", "typeof 100n", "bigint", "Arbitrary-precision integer type."),
            print("symbol", 'typeof Symbol("id")', "symbol", "Unique symbol type.")
        ]),

    topic("Null and Undefined",
        "null represents intentional absence; undefined commonly represents a missing value.",
        [
            print("null", "null", "null", "An intentional empty value."),
            print("undefined", "undefined", "undefined", "An undefined value."),
            print("typeof null", "typeof null", "object", "Historical JavaScript behavior."),
            print("Missing property", "({}).name", "undefined", "A missing object property.")
        ]),

    topic("Objects and Reference Values",
        "Objects contain properties and can be shared by reference.",
        [
            print("Object", "student.name", "Alex", "Reads an object property.", 'let student = {name:"Alex"};'),
            print("Array", "Array.isArray([1,2])", true, "Identifies an array."),
            print("Function", "typeof function() {}", "function", "Identifies a callable value.")
        ]),

    topic("Explicit Type Conversion",
        "Conversion functions transform values into other types.",
        [
            print("Number()", 'Number("123")', 123, "Converts numeric text to a number."),
            print("String()", "String(123)", "123", "Converts a number to text."),
            print("Boolean()", "Boolean(1)", true, "Converts a truthy value to true."),
            print("BigInt()", "BigInt(100)", "100n", "Converts an integer to BigInt.")
        ]),

    topic("Implicit Type Conversion",
        "Some operators automatically convert operand types.",
        [
            print("String addition", '"5" + 2', "52", "Concatenates strings."),
            print("Numeric subtraction", '"5" - 2', 3, "Converts numeric text before subtraction."),
            print("Numeric multiplication", '"5" * 2', 10, "Converts numeric text before multiplication.")
        ]),

    topic("Parsing and Type Checking",
        "Parsing functions extract numeric values from text.",
        [
            print("parseInt()", 'parseInt("42px", 10)', 42, "Parses an integer prefix."),
            print("parseFloat()", 'parseFloat("3.14kg")', 3.14, "Parses a decimal prefix."),
            print("Number.isNaN()", "Number.isNaN(NaN)", true, "Checks for NaN."),
            print("Number.isFinite()", "Number.isFinite(100)", true, "Checks for a finite number.")
        ])
]);

// ==================================================
// CHAPTER 4 - OPERATORS
// ==================================================

const chapter04 = chapter(4, "Operators and Expressions", [

    topic("Arithmetic Operators",
        "Arithmetic operators perform mathematical calculations.",
        [
            binary("+", 10, 3, 13, "Addition."),
            binary("-", 10, 3, 7, "Subtraction."),
            binary("*", 10, 3, 30, "Multiplication."),
            binary("/", 10, 2, 5, "Division."),
            binary("%", 10, 3, 1, "Remainder."),
            binary("**", 2, 3, 8, "Exponentiation.")
        ]),

    topic("Comparison Operators",
        "Comparison operators produce Boolean results.",
        [
            binary("==", 5, '"5"', true, "Equality with type coercion."),
            binary("===", 5, '"5"', false, "Strict equality."),
            binary("!=", 5, 3, true, "Inequality."),
            binary("!==", 5, '"5"', true, "Strict inequality."),
            binary(">", 10, 5, true, "Greater than."),
            binary("<", 10, 5, false, "Less than."),
            binary(">=", 10, 10, true, "Greater than or equal."),
            binary("<=", 5, 10, true, "Less than or equal.")
        ]),

    topic("Assignment Operators",
        "Assignment operators store or update values.",
        [
            ...[
                ["=", 3, 3],
                ["+=", 3, 13],
                ["-=", 3, 7],
                ["*=", 3, 30],
                ["/=", 2, 5],
                ["%=", 3, 1],
                ["**=", 2, 100],
                ["&=", 3, 2],
                ["|=", 3, 11],
                ["^=", 3, 9],
                ["<<=", 1, 20],
                [">>=", 1, 5],
                [">>>=", 1, 5],
                ["&&=", 3, 3],
                ["||=", 3, 10],
                ["??=", 3, 10]
            ].map(([op, value, output]) =>
                ex(op, `let x = 10;\nx ${op} ${value};\nconsole.log(x);`,
                    output, `Updates x using the ${op} operator.`))
        ]),

    topic("Logical Operators",
        "Logical operators evaluate truthiness and combine conditions.",
        [
            print("&&", "true && false", false, "Logical AND."),
            print("||", "true || false", true, "Logical OR."),
            print("!", "!true", false, "Logical NOT."),
            print("??", "null ?? 100", 100, "Nullish coalescing."),
            print("Short circuit AND", 'false && "Hello"', false, "Stops at a falsy left operand."),
            print("Short circuit OR", '"" || "Default"', "Default", "Returns the first truthy operand.")
        ]),

    topic("Bitwise Operators",
        "Bitwise operators manipulate integer bit patterns.",
        [
            binary("&", 5, 3, 1, "Bitwise AND."),
            binary("|", 5, 3, 7, "Bitwise OR."),
            binary("^", 5, 3, 6, "Bitwise XOR."),
            print("~", "~5", -6, "Bitwise NOT."),
            binary("<<", 5, 1, 10, "Left shift."),
            binary(">>", 8, 1, 4, "Signed right shift."),
            binary(">>>", 8, 1, 4, "Unsigned right shift.")
        ]),

    topic("Unary and Special Operators",
        "Special operators support updates, inspection and conditional expressions.",
        [
            print("++x", "++x", 6, "Pre-increment.", "let x = 5;"),
            print("x++", "x++", 5, "Post-increment returns the previous value.", "let x = 5;"),
            print("--x", "--x", 4, "Pre-decrement.", "let x = 5;"),
            print("x--", "x--", 5, "Post-decrement.", "let x = 5;"),
            print("Unary +", '+"10"', 10, "Converts to a number."),
            print("Unary -", "-10", -10, "Negates a number."),
            print("typeof", 'typeof "JS"', "string", "Returns a type description."),
            print("instanceof", "[] instanceof Array", true, "Checks the prototype chain."),
            print("in", '"name" in {name:"Alex"}', true, "Checks property existence."),
            print("delete", "delete obj.x", true, "Deletes a configurable property.", "let obj = {x:10};"),
            print("void", "void 0", "undefined", "Evaluates an expression and returns undefined."),
            print("Ternary", '10 > 5 ? "Yes" : "No"', "Yes", "Conditional expression."),
            print("Optional chaining", "user?.name", "undefined", "Safely handles a nullish receiver.", "let user = null;"),
            print("Comma operator", "(1, 2, 3)", 3, "Returns the last evaluated expression.")
        ])
]);

// ==================================================
// CHAPTER 5 - INPUT AND OUTPUT
// ==================================================

const chapter05 = chapter(5, "Input and Output", [

    topic("Console Output",
        "The console provides debugging and output methods.",
        [
            ex("console.log()", 'console.log("Hello");', "Hello", "Displays normal output."),
            ex("console.info()", 'console.info("Information");', "Information", "Displays informational output."),
            ex("console.warn()", 'console.warn("Warning");', "Warning", "Displays a warning."),
            ex("console.error()", 'console.error("Example error");', "Example error", "Displays an error message.")
        ]),

    topic("Advanced Console Methods",
        "Additional console methods organize debugging information.",
        [
            ex("console.table()", 'console.table([{name:"Alex",marks:90}]);', "A table containing name and marks.", "Displays tabular data."),
            ex("console.count()", 'console.count("Click");\nconsole.count("Click");', "Click: 1\nClick: 2", "Counts calls using a label."),
            ex("console.assert()", 'console.assert(2 > 5, "Check failed");', "Assertion failed: Check failed", "Reports a failed assertion."),
            ex("console.group()", 'console.group("Student");\nconsole.log("Alex");\nconsole.groupEnd();', "Grouped Student output.", "Groups console messages.")
        ]),

    topic("Alert Dialog",
        "alert displays a browser message dialog.",
        [
            browser("alert()", "<button onclick='alert(\"Hello\")'>Click</button>", "", "Hello dialog", "Displays a message."),
            browser("Calculated alert", "<button id='btn'>Calculate</button>", 'document.getElementById("btn").onclick = () => alert(10 + 20);', "30 dialog", "Displays a calculated value."),
            browser("Message variable", "<button id='btn'>Show</button>", 'let message = "Welcome";\ndocument.getElementById("btn").onclick = () => alert(message);', "Welcome dialog", "Displays a stored message.")
        ]),

    topic("Prompt Input",
        "prompt requests text input through a browser dialog.",
        [
            browser("prompt()", "<button id='btn'>Enter sample name</button>", 'document.getElementById("btn").onclick = () => console.log(prompt("Sample name"));', "Entered text or null", "Reads user input."),
            browser("Numeric prompt", "<button id='btn'>Enter number</button>", 'document.getElementById("btn").onclick = () => { let value = prompt("Number"); if(value !== null) console.log(Number(value)); };', "Converted number", "Converts entered text."),
            browser("Default value", "<button id='btn'>Enter value</button>", 'document.getElementById("btn").onclick = () => console.log(prompt("Language", "JavaScript"));', "JavaScript by default", "Provides an initial value.")
        ]),

    topic("Confirm Dialog",
        "confirm returns true or false depending on the user's choice.",
        [
            browser("confirm()", "<button id='btn'>Confirm</button>", 'document.getElementById("btn").onclick = () => console.log(confirm("Continue?"));', "true or false", "Reads a confirmation."),
            browser("Confirm condition", "<button id='btn'>Check</button>", 'document.getElementById("btn").onclick = () => console.log(confirm("Continue?") ? "Yes" : "No");', "Yes or No", "Uses the confirmation result."),
            print("Boolean result", 'true ? "Accepted" : "Cancelled"', "Accepted", "Demonstrates a confirmation result.")
        ]),

    topic("HTML Output",
        "JavaScript can display results inside HTML elements.",
        [
            browser("textContent", '<p id="out"></p>', 'document.getElementById("out").textContent = "Hello";', "Hello", "Writes plain text."),
            browser("innerText", '<p id="out"></p>', 'document.getElementById("out").innerText = "CodeBook";', "CodeBook", "Sets rendered text."),
            browser("innerHTML", '<div id="out"></div>', 'document.getElementById("out").innerHTML = "<strong>Hello</strong>";', "Bold Hello", "Inserts trusted static HTML.")
        ])
]);

// ==================================================
// CHAPTER 6 - CONDITIONAL STATEMENTS
// ==================================================

const chapter06 = chapter(6, "Conditional Statements", [

    topic("Simple if Statement",
        "if executes a block when its condition is truthy.",
        [
            ex("Positive", 'let n = 10;\nif(n > 0) console.log("Positive");', "Positive", "Checks a positive number."),
            ex("Pass", 'let marks = 80;\nif(marks >= 40) console.log("Pass");', "Pass", "Checks a passing score."),
            ex("Even", 'let n = 8;\nif(n % 2 === 0) console.log("Even");', "Even", "Checks divisibility by two.")
        ]),

    topic("if else Statement",
        "if else selects between two branches.",
        [
            ex("Even or odd", 'let n = 7;\nif(n % 2 === 0) console.log("Even");\nelse console.log("Odd");', "Odd", "Selects the matching branch."),
            ex("Maximum", 'let a = 10, b = 20;\nif(a > b) console.log(a);\nelse console.log(b);', 20, "Finds the larger value."),
            ex("Pass or fail", 'let marks = 30;\nif(marks >= 40) console.log("Pass");\nelse console.log("Fail");', "Fail", "Checks a score.")
        ]),

    topic("else if Ladder",
        "else if tests additional conditions.",
        [
            ex("Grade", 'let m = 85;\nif(m >= 90) console.log("A+");\nelse if(m >= 80) console.log("A");\nelse console.log("B");', "A", "Selects a grade."),
            ex("Sign", 'let n = 0;\nif(n > 0) console.log("Positive");\nelse if(n < 0) console.log("Negative");\nelse console.log("Zero");', "Zero", "Classifies a number."),
            ex("Temperature", 'let t = 25;\nif(t > 35) console.log("Hot");\nelse if(t >= 20) console.log("Warm");\nelse console.log("Cool");', "Warm", "Checks a temperature range.")
        ]),

    topic("Nested if",
        "Nested conditions place one decision inside another.",
        [
            ex("Nested check", 'let n = 12;\nif(n > 0) { if(n % 2 === 0) console.log("Positive even"); }', "Positive even", "Checks two conditions."),
            ex("Score", 'let m = 90;\nif(m >= 40) { if(m >= 75) console.log("Distinction"); }', "Distinction", "Checks a second condition."),
            ex("Range", 'let n = 15;\nif(n > 10) { if(n < 20) console.log("In range"); }', "In range", "Checks an interval.")
        ]),

    topic("Switch Statement",
        "switch compares an expression with case values.",
        [
            ex("switch", 'let day = 1;\nswitch(day) { case 1: console.log("Monday"); break; default: console.log("Other"); }', "Monday", "Selects a case."),
            ex("default", 'switch(9) { case 1: console.log("One"); break; default: console.log("Unknown"); }', "Unknown", "Uses the default branch."),
            ex("Grouped cases", 'switch("B") { case "A": case "B": console.log("Selected"); break; }', "Selected", "Multiple cases share a branch.")
        ]),

    topic("Conditional Expressions",
        "Conditional expressions select values using conditions.",
        [
            print("Ternary", '8 % 2 === 0 ? "Even" : "Odd"', "Even", "Selects one of two values."),
            print("Nested ternary", '0 > 0 ? "Positive" : 0 < 0 ? "Negative" : "Zero"', "Zero", "Combines conditional expressions."),
            print("Nullish fallback", 'null ?? "Default"', "Default", "Provides a nullish fallback.")
        ])
]);

// ==================================================
// CHAPTER 7 - LOOPS
// ==================================================

const chapter07 = chapter(7, "Loops and Control Statements", [

    topic("For Loop",
        "for repeats statements using initialization, condition and update.",
        [
            ex("Ascending", "for(let i=1;i<=5;i++) console.log(i);", "1\n2\n3\n4\n5", "Counts upward."),
            ex("Descending", "for(let i=5;i>=1;i--) console.log(i);", "5\n4\n3\n2\n1", "Counts downward."),
            ex("Even numbers", "for(let i=2;i<=10;i+=2) console.log(i);", "2\n4\n6\n8\n10", "Uses a step of two.")
        ]),

    topic("While Loop",
        "while repeats while its condition remains truthy.",
        [
            ex("Counter", "let i=1;\nwhile(i<=3) console.log(i++);", "1\n2\n3", "Increments a counter."),
            ex("Sum", "let i=1,sum=0;\nwhile(i<=5) sum+=i++;\nconsole.log(sum);", 15, "Accumulates values."),
            ex("Countdown", "let i=3;\nwhile(i>0) console.log(i--);", "3\n2\n1", "Decrements a counter.")
        ]),

    topic("Do While Loop",
        "do while executes its body before checking the condition.",
        [
            ex("do while", "let i=1;\ndo { console.log(i++); } while(i<=3);", "1\n2\n3", "Repeats after testing."),
            ex("At least once", 'do { console.log("Runs"); } while(false);', "Runs", "Executes once even with a false condition."),
            ex("Sum", "let i=1,s=0;\ndo { s+=i++; } while(i<=3);\nconsole.log(s);", 6, "Accumulates numbers.")
        ]),

    topic("For Of and For In",
        "for of iterates iterable values; for in enumerates enumerable string keys.",
        [
            ex("for of", "for(const n of [10,20,30]) console.log(n);", "10\n20\n30", "Iterates array values."),
            ex("String iteration", 'for(const ch of "JS") console.log(ch);', "J\nS", "Iterates string characters."),
            ex("for in", 'let obj={a:10,b:20};\nfor(const key in obj) console.log(key);', "a\nb", "Enumerates object keys.")
        ]),

    topic("Break and Continue",
        "break exits a loop; continue skips the current iteration.",
        [
            ex("break", "for(let i=1;i<=5;i++){if(i===3) break; console.log(i);}", "1\n2", "Stops at three."),
            ex("continue", "for(let i=1;i<=4;i++){if(i===2) continue; console.log(i);}", "1\n3\n4", "Skips two."),
            ex("Labeled break", 'outer: for(let i=0;i<3;i++){for(let j=0;j<3;j++){console.log(i,j); break outer;}}', "0 0", "Exits the labeled loop.")
        ]),

    topic("Nested Loops",
        "Nested loops repeat an inner operation for each outer iteration.",
        [
            ex("Pairs", "for(let i=1;i<=2;i++) for(let j=1;j<=2;j++) console.log(i,j);", "1 1\n1 2\n2 1\n2 2", "Generates pairs."),
            ex("Star pattern", 'for(let i=1;i<=3;i++) console.log("*".repeat(i));', "*\n**\n***", "Generates a simple pattern."),
            ex("Multiplication", "for(let i=1;i<=2;i++) for(let j=1;j<=2;j++) console.log(i*j);", "1\n2\n2\n4", "Multiplies each pair.")
        ])
]);

// ==================================================
// CHAPTER 8 - STRINGS AND METHODS
// ==================================================

const chapter08 = chapter(8, "Strings and String Methods", [

    topic("String Creation and Access",
        "Strings represent immutable sequences of UTF-16 code units.",
        [
            stringMethod("length", "text.length", 8, "Returns string length."),
            stringMethod("Index", "text[0]", "C", "Reads the first code unit."),
            stringMethod("charAt()", "text.charAt(1)", "o", "Reads a character at an index."),
            stringMethod("at()", "text.at(-1)", "k", "Supports negative indexing."),
            stringMethod("charCodeAt()", "text.charCodeAt(0)", 67, "Returns a UTF-16 code unit."),
            stringMethod("codePointAt()", "text.codePointAt(0)", 67, "Returns a Unicode code point.")
        ]),

    topic("String Searching",
        "Search methods locate substrings and test membership.",
        [
            stringMethod("indexOf()", 'text.indexOf("Book")', 4, "Finds the first matching index."),
            stringMethod("lastIndexOf()", 'text.lastIndexOf("o")', 6, "Finds the last matching index."),
            stringMethod("includes()", 'text.includes("Book")', true, "Checks substring membership."),
            stringMethod("startsWith()", 'text.startsWith("Code")', true, "Checks a prefix."),
            stringMethod("endsWith()", 'text.endsWith("Book")', true, "Checks a suffix."),
            stringMethod("search()", "text.search(/Book/)", 4, "Searches using a regular expression.")
        ]),

    topic("Extracting Strings",
        "Extraction methods return selected parts of strings.",
        [
            stringMethod("slice()", "text.slice(0,4)", "Code", "Extracts a range."),
            stringMethod("Negative slice", "text.slice(-4)", "Book", "Extracts from the end."),
            stringMethod("substring()", "text.substring(4,8)", "Book", "Extracts between indices."),
            stringMethod("split()", 'text.split("B")', '["Code", "ook"]', "Splits into an array.")
        ]),

    topic("String Modification",
        "String methods return new strings rather than modifying the original.",
        [
            stringMethod("toUpperCase()", "text.toUpperCase()", "CODEBOOK", "Converts to uppercase."),
            stringMethod("toLowerCase()", "text.toLowerCase()", "codebook", "Converts to lowercase."),
            stringMethod("replace()", 'text.replace("Code","Note")', "NoteBook", "Replaces the first string match."),
            stringMethod("replaceAll()", 'text.replaceAll("o","0")', "C0deB00k", "Replaces every string match."),
            stringMethod("concat()", 'text.concat(" JS")', "CodeBook JS", "Joins strings."),
            stringMethod("repeat()", "text.repeat(2)", "CodeBookCodeBook", "Repeats a string.")
        ]),

    topic("Whitespace and Padding",
        "Whitespace and padding methods adjust surrounding characters.",
        [
            print("trim()", '"  JS  ".trim()', "JS", "Removes surrounding whitespace."),
            print("trimStart()", '"  JS  ".trimStart()', "JS  ", "Removes leading whitespace."),
            print("trimEnd()", '"  JS  ".trimEnd()', "  JS", "Removes trailing whitespace."),
            print("padStart()", '"5".padStart(3,"0")', "005", "Pads the beginning."),
            print("padEnd()", '"JS".padEnd(5,"-")', "JS---", "Pads the end.")
        ]),

    topic("Advanced String Methods",
        "Advanced methods support matching, Unicode and string construction.",
        [
            print("match()", '"abc123".match(/\\d+/)[0]', "123", "Returns a matching substring."),
            print("matchAll()", 'Array.from("a1b2".matchAll(/\\d/g),m=>m[0])', '["1","2"]', "Collects all matches."),
            print("fromCharCode()", "String.fromCharCode(65)", "A", "Creates text from a code unit."),
            print("fromCodePoint()", "String.fromCodePoint(65)", "A", "Creates text from a code point."),
            print("normalize()", '"e\\u0301".normalize("NFC")', "é", "Normalizes Unicode text."),
            print("localeCompare()", '"a".localeCompare("a")', 0, "Compares equal strings."),
            print("toString()", '"JS".toString()', "JS", "Returns the string value."),
            print("valueOf()", '"JS".valueOf()', "JS", "Returns the primitive string.")
        ])
]);

// ==================================================
// CHAPTER 9 - ARRAYS AND METHODS
// ==================================================

const chapter09 = chapter(9, "Arrays and Array Methods", [

    topic("Array Creation and Access",
        "Arrays store ordered collections of values.",
        [
            arrayMethod("length", "arr.length", 4, "Returns array length."),
            arrayMethod("Index", "arr[0]", 10, "Reads the first item."),
            arrayMethod("at()", "arr.at(-1)", 40, "Reads the last item."),
            print("Array.of()", "Array.of(1,2,3)", "[1,2,3]", "Creates an array from arguments."),
            print("Array.from()", 'Array.from("JS")', '["J","S"]', "Creates an array from an iterable."),
            print("Array.isArray()", "Array.isArray([1,2])", true, "Checks whether a value is an array.")
        ]),

    topic("Adding and Removing Elements",
        "Mutating methods modify the original array.",
        [
            method("push()", "let arr=[10,20];\narr.push(30);", "arr", "[10,20,30]", "Adds to the end."),
            method("pop()", "let arr=[10,20,30];\narr.pop();", "arr", "[10,20]", "Removes the last item."),
            method("shift()", "let arr=[10,20,30];\narr.shift();", "arr", "[20,30]", "Removes the first item."),
            method("unshift()", "let arr=[10,20];\narr.unshift(5);", "arr", "[5,10,20]", "Adds to the beginning."),
            method("splice()", "let arr=[10,20,30];\narr.splice(1,1);", "arr", "[10,30]", "Removes selected items."),
            method("Splice insert", "let arr=[10,30];\narr.splice(1,0,20);", "arr", "[10,20,30]", "Inserts an item.")
        ]),

    topic("Array Searching",
        "Searching methods find values and matching elements.",
        [
            arrayMethod("indexOf()", "arr.indexOf(20)", 1, "Returns the first matching index."),
            arrayMethod("lastIndexOf()", "arr.lastIndexOf(30)", 2, "Returns the last matching index."),
            arrayMethod("includes()", "arr.includes(40)", true, "Checks membership."),
            arrayMethod("find()", "arr.find(n=>n>20)", 30, "Returns the first matching item."),
            arrayMethod("findIndex()", "arr.findIndex(n=>n>20)", 2, "Returns the first matching index."),
            arrayMethod("findLast()", "arr.findLast(n=>n<40)", 30, "Returns the last matching item."),
            arrayMethod("findLastIndex()", "arr.findLastIndex(n=>n<40)", 2, "Returns the last matching index.")
        ]),

    topic("Array Iteration and Transformation",
        "Higher-order methods process elements using callback functions.",
        [
            arrayMethod("map()", "arr.map(n=>n*2)", "[20,40,60,80]", "Transforms every item."),
            arrayMethod("filter()", "arr.filter(n=>n>20)", "[30,40]", "Selects matching items."),
            arrayMethod("reduce()", "arr.reduce((a,b)=>a+b,0)", 100, "Accumulates values."),
            arrayMethod("reduceRight()", "arr.reduceRight((a,b)=>a+b,0)", 100, "Reduces from right to left."),
            arrayMethod("every()", "arr.every(n=>n>0)", true, "Checks every item."),
            arrayMethod("some()", "arr.some(n=>n>30)", true, "Checks at least one item."),
            ex("forEach()", "[10,20,30].forEach(n=>console.log(n));", "10\n20\n30", "Runs a callback for each item."),
            print("flatMap()", "[1,2].flatMap(n=>[n,n*2])", "[1,2,2,4]", "Maps and flattens one level.")
        ]),

    topic("Sorting and Combining Arrays",
        "Arrays can be reordered, copied and combined.",
        [
            arrayMethod("slice()", "arr.slice(1,3)", "[20,30]", "Copies a selected range."),
            arrayMethod("concat()", "arr.concat([50])", "[10,20,30,40,50]", "Combines arrays."),
            arrayMethod("join()", 'arr.join("-")', "10-20-30-40", "Joins values into text."),
            arrayMethod("reverse()", "arr.reverse()", "[40,30,20,10]", "Reverses in place."),
            print("sort()", "[30,10,20].sort((a,b)=>a-b)", "[10,20,30]", "Sorts numerically."),
            print("flat()", "[1,[2,3]].flat()", "[1,2,3]", "Flattens nested arrays."),
            arrayMethod("toString()", "arr.toString()", "10,20,30,40", "Converts array values to text.")
        ]),

    topic("Advanced Array Methods",
        "Modern methods support copying, iterators and non-mutating updates.",
        [
            arrayMethod("fill()", "arr.fill(0)", "[0,0,0,0]", "Fills array positions."),
            arrayMethod("copyWithin()", "arr.copyWithin(0,2)", "[30,40,30,40]", "Copies positions within an array."),
            arrayMethod("keys()", "Array.from(arr.keys())", "[0,1,2,3]", "Collects indices."),
            arrayMethod("values()", "Array.from(arr.values())", "[10,20,30,40]", "Collects values."),
            arrayMethod("entries()", "Array.from(arr.entries())", "[[0,10],[1,20],[2,30],[3,40]]", "Collects index-value pairs."),
            arrayMethod("toReversed()", "arr.toReversed()", "[40,30,20,10]", "Returns a reversed copy."),
            print("toSorted()", "[3,1,2].toSorted((a,b)=>a-b)", "[1,2,3]", "Returns a sorted copy."),
            arrayMethod("toSpliced()", "arr.toSpliced(1,1)", "[10,30,40]", "Returns a modified copy."),
            arrayMethod("with()", "arr.with(0,99)", "[99,20,30,40]", "Returns a copy with one changed item.")
        ])
]);

// ==================================================
// CHAPTER 10 - OBJECTS AND METHODS
// ==================================================

const chapter10 = chapter(10, "Objects and Object Methods", [

    topic("Object Fundamentals",
        "Objects store named properties.",
        [
            print("Object literal", '({name:"Alex"}).name', "Alex", "Creates an object."),
            print("Dot notation", "obj.age", 20, "Reads a property.", "let obj={age:20};"),
            print("Bracket notation", 'obj["age"]', 20, "Reads a property using a key.", "let obj={age:20};")
        ]),

    topic("Object Property Operations",
        "Properties can be added, updated and removed.",
        [
            print("Add property", "obj.age", 20, "Adds a property.", "let obj={}; obj.age=20;"),
            print("Update property", "obj.x", 30, "Updates a property.", "let obj={x:10}; obj.x=30;"),
            print("delete", "obj.x", "undefined", "Removes a property.", "let obj={x:10}; delete obj.x;"),
            print("Object.hasOwn()", 'Object.hasOwn({x:1},"x")', true, "Checks an own property.")
        ]),

    topic("Object Enumeration",
        "Object methods extract keys, values and entries.",
        [
            print("Object.keys()", "Object.keys({a:1,b:2})", '["a","b"]', "Returns own enumerable string keys."),
            print("Object.values()", "Object.values({a:1,b:2})", "[1,2]", "Returns own enumerable values."),
            print("Object.entries()", "Object.entries({a:1,b:2})", '[["a",1],["b",2]]', "Returns key-value pairs."),
            print("Object.fromEntries()", 'Object.fromEntries([["a",1]])', "{a:1}", "Creates an object from entries.")
        ]),

    topic("Object Copying and Creation",
        "Objects can be created or copied using several techniques.",
        [
            print("Object.assign()", "Object.assign({}, {a:1}, {b:2})", "{a:1,b:2}", "Copies enumerable own properties."),
            print("Spread", "({...{a:1},b:2})", "{a:1,b:2}", "Creates a shallow copy."),
            print("Object.create()", "Object.create({x:10}).x", 10, "Creates an object with a specified prototype."),
            print("structuredClone()", "structuredClone({a:[1,2]})", "{a:[1,2]}", "Deep-clones supported data.")
        ]),

    topic("Object Protection",
        "Object protection methods restrict property changes.",
        [
            print("Object.freeze()", "Object.isFrozen(Object.freeze({x:1}))", true, "Freezes own properties."),
            print("Object.seal()", "Object.isSealed(Object.seal({x:1}))", true, "Prevents adding or deleting properties."),
            print("Object.preventExtensions()", "Object.isExtensible(Object.preventExtensions({}))", false, "Prevents new properties."),
            print("Object.is()", "Object.is(NaN,NaN)", true, "Uses SameValue comparison.")
        ]),

    topic("Property Descriptors and Prototypes",
        "Descriptors control property behavior and prototypes support inheritance.",
        [
            print("defineProperty()", "obj.x", 10, "Defines a property.", 'let obj={}; Object.defineProperty(obj,"x",{value:10});'),
            print("getOwnPropertyDescriptor()", 'Object.getOwnPropertyDescriptor({x:1},"x").writable', true, "Reads a descriptor."),
            print("getOwnPropertyNames()", "Object.getOwnPropertyNames({x:1})", '["x"]', "Returns own string property names."),
            print("getPrototypeOf()", "Object.getPrototypeOf({})===Object.prototype", true, "Reads the prototype.")
        ])
]);

// ==================================================
// CHAPTER 11 - FUNCTIONS
// ==================================================

const chapter11 = chapter(11, "Functions", [

    topic("Function Declaration",
        "Functions encapsulate reusable operations.",
        [
            ex("Declaration", 'function greet(){console.log("Hello");}\ngreet();', "Hello", "Declares and calls a function."),
            ex("Return", "function value(){return 10;}\nconsole.log(value());", 10, "Returns a value."),
            ex("Multiple calls", 'function greet(){console.log("Hi");}\ngreet(); greet();', "Hi\nHi", "Reuses a function.")
        ]),

    topic("Parameters and Arguments",
        "Parameters receive argument values when functions are called.",
        [
            ex("One parameter", "function square(n){return n*n;}\nconsole.log(square(5));", 25, "Accepts one argument."),
            ex("Two parameters", "function add(a,b){return a+b;}\nconsole.log(add(10,20));", 30, "Accepts two arguments."),
            ex("Default parameter", 'function greet(name="Guest"){return name;}\nconsole.log(greet());', "Guest", "Uses a default value.")
        ]),

    topic("Function Expressions",
        "Functions can be stored in variables.",
        [
            ex("Anonymous function", "const add=function(a,b){return a+b;};\nconsole.log(add(2,3));", 5, "Stores a function expression."),
            ex("Named expression", "const f=function square(n){return n*n;};\nconsole.log(f(4));", 16, "Uses a named function expression."),
            ex("IIFE", '(function(){console.log("Ready");})();', "Ready", "Immediately invokes a function.")
        ]),

    topic("Arrow Functions",
        "Arrow functions provide concise function expressions.",
        [
            print("Single parameter", "square(5)", 25, "Returns a squared value.", "const square=n=>n*n;"),
            print("Multiple parameters", "add(2,3)", 5, "Adds arguments.", "const add=(a,b)=>a+b;"),
            print("Object return", "make().x", 10, "Returns an object literal.", "const make=()=>({x:10});")
        ]),

    topic("Rest Parameters and Spread",
        "Rest collects arguments while spread expands iterable values.",
        [
            print("Rest", "sum(1,2,3)", 6, "Collects arguments into an array.", "function sum(...nums){return nums.reduce((a,b)=>a+b,0);}"),
            print("Spread arguments", "Math.max(...[10,20,30])", 30, "Expands array values into arguments."),
            print("Array spread", "[...[1,2],3]", "[1,2,3]", "Expands values into a new array.")
        ]),

    topic("Higher-order Functions",
        "Higher-order functions accept or return functions.",
        [
            print("Callback", "apply(5,n=>n*2)", 10, "Accepts a function argument.", "function apply(n,f){return f(n);}"),
            print("Return function", "multiply(3)(4)", 12, "Returns a function.", "const multiply=a=>b=>a*b;"),
            print("Composition", "double(increment(4))", 10, "Combines functions.", "const double=n=>n*2;\nconst increment=n=>n+1;")
        ])
]);

// ==================================================
// CHAPTER 12 - SCOPE AND CLOSURES
// ==================================================

const chapter12 = chapter(12, "Scope, Hoisting and Closures", [

    topic("Global and Local Scope",
        "Scope determines where bindings can be accessed.",
        [
            ex("Outer scope", "let x=10;\nfunction show(){console.log(x);}\nshow();", 10, "Reads an outer binding."),
            ex("Local scope", "function show(){let x=20; console.log(x);}\nshow();", 20, "Reads a local binding."),
            ex("Shadowing", "let x=10;\nfunction show(){let x=20; console.log(x);}\nshow(); console.log(x);", "20\n10", "A local binding shadows an outer binding.")
        ]),

    topic("Block Scope",
        "let and const are scoped to their enclosing blocks.",
        [
            ex("let block", "{let x=10; console.log(x);}", 10, "Creates a block binding."),
            ex("const block", "{const x=20; console.log(x);}", 20, "Creates a constant block binding."),
            ex("var block", "{var x=30;}\nconsole.log(x);", 30, "var is not block-scoped.")
        ]),

    topic("Hoisting",
        "Declarations are processed before their surrounding code executes.",
        [
            ex("var hoisting", "console.log(x);\nvar x=10;", "undefined", "The var binding exists before assignment."),
            ex("Function hoisting", "console.log(add(2,3));\nfunction add(a,b){return a+b;}", 5, "Calls a function declaration before its textual position."),
            ex("Temporal dead zone", 'try { console.log(x); let x=10; } catch(e){console.log(e.name);}', "ReferenceError", "let cannot be accessed before initialization.")
        ]),

    topic("Lexical Scope",
        "Functions resolve outer variables according to their declaration location.",
        [
            ex("Nested function", "function outer(){let x=10; function inner(){return x;} return inner();}\nconsole.log(outer());", 10, "Reads an enclosing binding."),
            ex("Outer variable", "let x=5;\nfunction f(){return x;}\nconsole.log(f());", 5, "Uses lexical scope."),
            ex("Nested shadowing", "let x=1;\nfunction f(){let x=2; return x;}\nconsole.log(f());", 2, "Resolves the nearest binding.")
        ]),

    topic("Closures",
        "Closures retain access to their lexical environment.",
        [
            ex("Counter", "function counter(){let n=0; return ()=>++n;}\nconst c=counter();\nconsole.log(c(),c());", "1 2", "Retains private state."),
            ex("Multiplier", "function multiply(a){return b=>a*b;}\nconsole.log(multiply(5)(3));", 15, "Retains a parameter."),
            ex("Independent closures", "function counter(){let n=0; return ()=>++n;}\nconst a=counter(),b=counter();\nconsole.log(a(),a(),b());", "1 2 1", "Each closure has separate state.")
        ]),

    topic("Function Context",
        "Function invocation affects the value of this.",
        [
            print("Method this", "obj.get()", 10, "Uses the method receiver.", "let obj={x:10,get(){return this.x;}};"),
            print("call()", "f.call({x:20})", 20, "Invokes with a chosen receiver.", "function f(){return this.x;}"),
            print("apply()", "f.apply(null,[2,3])", 5, "Passes arguments using an array-like value.", "function f(a,b){return a+b;}"),
            print("bind()", "f.bind({x:30})()", 30, "Creates a bound function.", "function f(){return this.x;}")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 13 - MATH AND NUMBER
// ==================================================

const chapter13 = chapter(13, "Math and Number Methods", [

    topic("Math Constants and Basic Methods",
        "Math provides mathematical constants and operations.",
        [
            print("Math.PI", "Math.PI.toFixed(2)", "3.14", "Represents pi."),
            print("Math.E", "Math.E.toFixed(2)", "2.72", "Represents Euler's number."),
            print("Math.abs()", "Math.abs(-10)", 10, "Returns absolute value."),
            print("Math.sign()", "Math.sign(-5)", -1, "Returns the numeric sign.")
        ]),

    topic("Rounding Methods",
        "Rounding methods convert values to nearby integers.",
        [
            print("Math.round()", "Math.round(4.6)", 5, "Rounds to the nearest integer."),
            print("Math.floor()", "Math.floor(4.9)", 4, "Rounds downward."),
            print("Math.ceil()", "Math.ceil(4.1)", 5, "Rounds upward."),
            print("Math.trunc()", "Math.trunc(4.9)", 4, "Removes the fractional part.")
        ]),

    topic("Powers and Roots",
        "Math supports exponentiation and roots.",
        [
            print("Math.pow()", "Math.pow(2,3)", 8, "Calculates a power."),
            print("Math.sqrt()", "Math.sqrt(81)", 9, "Calculates a square root."),
            print("Math.cbrt()", "Math.cbrt(27)", 3, "Calculates a cube root."),
            print("Math.hypot()", "Math.hypot(3,4)", 5, "Calculates Euclidean length.")
        ]),

    topic("Minimum Maximum and Random",
        "Math provides extrema and pseudorandom values.",
        [
            print("Math.min()", "Math.min(10,20,5)", 5, "Finds the minimum."),
            print("Math.max()", "Math.max(10,20,5)", 20, "Finds the maximum."),
            print("Math.random()", "Math.random()", "A number from 0 inclusive to 1 exclusive.", "Generates a pseudorandom value."),
            print("Random integer", "Math.floor(Math.random()*10)", "An integer from 0 to 9.", "Scales a pseudorandom value.")
        ]),

    topic("Number Formatting",
        "Number methods format numeric values as strings.",
        [
            print("toFixed()", "(3.14159).toFixed(2)", "3.14", "Formats decimal places."),
            print("toPrecision()", "(123.456).toPrecision(4)", "123.5", "Formats significant digits."),
            print("toExponential()", "(1000).toExponential(2)", "1.00e+3", "Uses exponential notation."),
            print("toString()", "(255).toString(16)", "ff", "Converts to hexadecimal text.")
        ]),

    topic("Number Validation",
        "Number static methods test numeric properties.",
        [
            print("Number.isInteger()", "Number.isInteger(10)", true, "Checks an integer."),
            print("Number.isSafeInteger()", "Number.isSafeInteger(100)", true, "Checks safe integer representation."),
            print("Number.isFinite()", "Number.isFinite(Infinity)", false, "Checks finiteness."),
            print("Number.isNaN()", "Number.isNaN(NaN)", true, "Checks NaN."),
            print("Number.parseInt()", 'Number.parseInt("20px",10)', 20, "Parses integer text."),
            print("Number.parseFloat()", 'Number.parseFloat("2.5kg")', 2.5, "Parses decimal text.")
        ])
]);

// ==================================================
// CHAPTER 14 - DATE AND TIME
// ==================================================

const dateSetup = 'const d = new Date("2026-01-15T10:30:45.000Z");';

function dateMethod(name, expression, output, explanation) {
    return print(name, expression, output, explanation, dateSetup);
}

const chapter14 = chapter(14, "Date and Time Methods", [

    topic("Creating Date Objects",
        "Date objects represent timestamps.",
        [
            print("new Date()", "new Date().toISOString()", "Current UTC date and time.", "Creates the current date."),
            print("ISO date", 'new Date("2026-01-15T00:00:00Z").toISOString()', "2026-01-15T00:00:00.000Z", "Parses an ISO timestamp."),
            print("Timestamp", "new Date(0).toISOString()", "1970-01-01T00:00:00.000Z", "Creates the Unix epoch.")
        ]),

    topic("Date Getter Methods",
        "Getter methods read calendar components.",
        [
            dateMethod("getUTCFullYear()", "d.getUTCFullYear()", 2026, "Reads the UTC year."),
            dateMethod("getUTCMonth()", "d.getUTCMonth()", 0, "Reads the zero-based UTC month."),
            dateMethod("getUTCDate()", "d.getUTCDate()", 15, "Reads the day of the month."),
            dateMethod("getUTCDay()", "d.getUTCDay()", 4, "Reads the UTC weekday.")
        ]),

    topic("Time Getter Methods",
        "Time getters read hours, minutes, seconds and milliseconds.",
        [
            dateMethod("getUTCHours()", "d.getUTCHours()", 10, "Reads UTC hours."),
            dateMethod("getUTCMinutes()", "d.getUTCMinutes()", 30, "Reads UTC minutes."),
            dateMethod("getUTCSeconds()", "d.getUTCSeconds()", 45, "Reads UTC seconds."),
            dateMethod("getUTCMilliseconds()", "d.getUTCMilliseconds()", 0, "Reads milliseconds.")
        ]),

    topic("Date Setter Methods",
        "Setter methods modify date components.",
        [
            dateMethod("setUTCFullYear()", "(d.setUTCFullYear(2030),d.getUTCFullYear())", 2030, "Changes the year."),
            dateMethod("setUTCMonth()", "(d.setUTCMonth(5),d.getUTCMonth())", 5, "Changes the month."),
            dateMethod("setUTCDate()", "(d.setUTCDate(20),d.getUTCDate())", 20, "Changes the day."),
            dateMethod("setUTCHours()", "(d.setUTCHours(12),d.getUTCHours())", 12, "Changes the hour."),
            dateMethod("setUTCMinutes()", "(d.setUTCMinutes(15),d.getUTCMinutes())", 15, "Changes minutes.")
        ]),

    topic("Date Formatting",
        "Formatting methods convert dates into readable strings.",
        [
            dateMethod("toISOString()", "d.toISOString()", "2026-01-15T10:30:45.000Z", "Returns ISO UTC text."),
            dateMethod("toUTCString()", "d.toUTCString()", "Thu, 15 Jan 2026 10:30:45 GMT", "Returns UTC text."),
            dateMethod("toJSON()", "d.toJSON()", "2026-01-15T10:30:45.000Z", "Returns a JSON-compatible date string."),
            dateMethod("toLocaleDateString()", 'd.toLocaleDateString("en-GB",{timeZone:"UTC"})', "15/01/2026", "Formats a date for a locale.")
        ]),

    topic("Timestamps and Date Calculations",
        "Timestamps support elapsed-time calculations.",
        [
            print("Date.now()", "Date.now()", "Current timestamp in milliseconds.", "Reads the current timestamp."),
            print("Date.parse()", 'Date.parse("1970-01-01T00:00:00Z")', 0, "Parses a timestamp."),
            print("Date.UTC()", "Date.UTC(1970,0,1)", 0, "Creates a UTC timestamp."),
            print("getTime()", "new Date(1000).getTime()", 1000, "Reads milliseconds since the epoch."),
            print("Date difference", '(new Date("2026-01-03")-new Date("2026-01-01"))/86400000', 2, "Calculates elapsed days.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 15 - DOM MANIPULATION
// ==================================================

const chapter15 = chapter(15, "DOM Manipulation", [

    topic("DOM Element Selection",
        "DOM selection methods locate elements in a document.",
        [
            browser("getElementById()", '<p id="demo">Hello</p>', 'console.log(document.getElementById("demo").textContent);', "Hello", "Selects by ID."),
            browser("getElementsByClassName()", '<p class="item">A</p><p class="item">B</p>', 'console.log(document.getElementsByClassName("item").length);', 2, "Selects by class."),
            browser("getElementsByTagName()", "<p>A</p><p>B</p>", 'console.log(document.getElementsByTagName("p").length);', 2, "Selects by tag."),
            browser("querySelector()", '<p class="item">A</p>', 'console.log(document.querySelector(".item").textContent);', "A", "Selects the first matching element."),
            browser("querySelectorAll()", "<p>A</p><p>B</p>", 'console.log(document.querySelectorAll("p").length);', 2, "Selects all matching elements.")
        ]),

    topic("Changing Element Content",
        "DOM properties update element content.",
        [
            browser("textContent", '<p id="demo">Old</p>', 'document.querySelector("#demo").textContent="New";', "New", "Sets plain text."),
            browser("innerText", "<p>Old</p>", 'document.querySelector("p").innerText="Updated";', "Updated", "Sets displayed text."),
            browser("innerHTML", "<div></div>", 'document.querySelector("div").innerHTML="<b>Bold</b>";', "Bold text", "Inserts trusted static markup.")
        ]),

    topic("Element Attributes",
        "Attribute methods read and update HTML attributes.",
        [
            browser("getAttribute()", '<a href="#home">Home</a>', 'console.log(document.querySelector("a").getAttribute("href"));', "#home", "Reads an attribute."),
            browser("setAttribute()", "<p>Text</p>", 'document.querySelector("p").setAttribute("title","Information");', "Tooltip attribute added.", "Sets an attribute."),
            browser("hasAttribute()", '<p title="Demo">Text</p>', 'console.log(document.querySelector("p").hasAttribute("title"));', true, "Checks attribute existence."),
            browser("removeAttribute()", '<input disabled>', 'document.querySelector("input").removeAttribute("disabled");', "Input becomes enabled.", "Removes an attribute.")
        ]),

    topic("CSS and Class Manipulation",
        "JavaScript can update inline styles and CSS classes.",
        [
            browser("style.color", "<p>Text</p>", 'document.querySelector("p").style.color="blue";', "Blue text", "Changes text color."),
            browser("classList.add()", "<p>Text</p>", 'document.querySelector("p").classList.add("active");', "Class active added.", "Adds a class."),
            browser("classList.remove()", '<p class="active">Text</p>', 'document.querySelector("p").classList.remove("active");', "Class removed.", "Removes a class."),
            browser("classList.toggle()", "<p>Text</p>", 'document.querySelector("p").classList.toggle("active");', "Class added.", "Toggles a class."),
            browser("classList.contains()", '<p class="active">Text</p>', 'console.log(document.querySelector("p").classList.contains("active"));', true, "Checks a class."),
            browser("classList.replace()", '<p class="old">Text</p>', 'document.querySelector("p").classList.replace("old","new");', "Class new replaces old.", "Replaces a class.")
        ]),

    topic("Creating and Removing Elements",
        "DOM methods dynamically change the document structure.",
        [
            browser("createElement()", "<div></div>", 'let p=document.createElement("p"); p.textContent="New"; document.body.appendChild(p);', "New paragraph", "Creates an element."),
            browser("append()", "<div></div>", 'document.querySelector("div").append("Hello");', "Hello", "Appends content."),
            browser("prepend()", "<div>World</div>", 'document.querySelector("div").prepend("Hello ");', "Hello World", "Prepends content."),
            browser("remove()", "<p>Remove me</p>", 'document.querySelector("p").remove();', "Paragraph removed.", "Removes an element."),
            browser("cloneNode()", "<p>Hello</p>", 'document.body.append(document.querySelector("p").cloneNode(true));', "Two Hello paragraphs.", "Copies an element and its children.")
        ]),

    topic("DOM Traversal",
        "Traversal properties navigate document relationships.",
        [
            browser("parentElement", "<div><p>A</p></div>", 'console.log(document.querySelector("p").parentElement.tagName);', "DIV", "Finds the parent."),
            browser("children", "<div><p>A</p><p>B</p></div>", 'console.log(document.querySelector("div").children.length);', 2, "Reads child elements."),
            browser("firstElementChild", "<div><p>A</p><p>B</p></div>", 'console.log(document.querySelector("div").firstElementChild.textContent);', "A", "Reads the first child."),
            browser("lastElementChild", "<div><p>A</p><p>B</p></div>", 'console.log(document.querySelector("div").lastElementChild.textContent);', "B", "Reads the last child."),
            browser("nextElementSibling", "<p>A</p><p>B</p>", 'console.log(document.querySelector("p").nextElementSibling.textContent);', "B", "Finds the next sibling."),
            browser("closest()", "<section><p>A</p></section>", 'console.log(document.querySelector("p").closest("section").tagName);', "SECTION", "Finds a matching ancestor.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 16 - EVENTS
// ==================================================

function eventDemo(name, event, html, message) {
    return browser(
        name,
        html,
        `document.getElementById("demo").addEventListener("${event}", event => {
    console.log("${message}");
});`,
        `${message} when the event occurs.`,
        `Handles the ${event} event.`
    );
}

const chapter16 = chapter(16, "Events and Event Listeners", [

    topic("Mouse Events",
        "Mouse events respond to pointer interaction.",
        [
            eventDemo("click", "click", '<button id="demo">Click</button>', "Clicked"),
            eventDemo("dblclick", "dblclick", '<button id="demo">Double click</button>', "Double clicked"),
            eventDemo("mouseenter", "mouseenter", '<button id="demo">Hover</button>', "Entered"),
            eventDemo("mouseleave", "mouseleave", '<button id="demo">Hover</button>', "Left"),
            eventDemo("mousedown", "mousedown", '<button id="demo">Press</button>', "Pressed"),
            eventDemo("mouseup", "mouseup", '<button id="demo">Release</button>', "Released")
        ]),

    topic("Keyboard Events",
        "Keyboard events respond to key presses and releases.",
        [
            eventDemo("keydown", "keydown", '<input id="demo" placeholder="Type here">', "Key pressed"),
            eventDemo("keyup", "keyup", '<input id="demo" placeholder="Type here">', "Key released"),
            browser("event.key", "<input>", 'document.querySelector("input").addEventListener("keydown",e=>console.log(e.key));', "Pressed key name", "Reads the key value.")
        ]),

    topic("Input and Focus Events",
        "Form controls emit events when their state changes.",
        [
            eventDemo("input", "input", '<input id="demo">', "Input changed"),
            eventDemo("change", "change", '<select id="demo"><option>A</option><option>B</option></select>', "Selection changed"),
            eventDemo("focus", "focus", '<input id="demo">', "Focused"),
            eventDemo("blur", "blur", '<input id="demo">', "Focus lost")
        ]),

    topic("Event Listener Methods",
        "Event listener methods register and remove event handlers.",
        [
            eventDemo("addEventListener()", "click", '<button id="demo">Click</button>', "Clicked"),
            browser("removeEventListener()", "<button>Click</button>", 'let b=document.querySelector("button"); function f(){console.log("Click");} b.addEventListener("click",f); b.removeEventListener("click",f);', "No handler output.", "Removes a registered handler."),
            browser("once option", "<button>Click</button>", 'document.querySelector("button").addEventListener("click",()=>console.log("Once"),{once:true});', "Once on first click only.", "Automatically removes a listener.")
        ]),

    topic("Event Object and Propagation",
        "Event objects describe interactions and their propagation.",
        [
            browser("event.target", "<button>Click</button>", 'document.querySelector("button").onclick=e=>console.log(e.target.tagName);', "BUTTON", "Reads the original event target."),
            browser("event.type", "<button>Click</button>", 'document.querySelector("button").onclick=e=>console.log(e.type);', "click", "Reads the event type."),
            browser("preventDefault()", '<a href="#demo">Link</a>', 'document.querySelector("a").onclick=e=>{e.preventDefault(); console.log("Prevented");};', "Prevented", "Cancels default navigation."),
            browser("stopPropagation()", "<div><button>Click</button></div>", 'document.querySelector("div").onclick=()=>console.log("Parent"); document.querySelector("button").onclick=e=>{e.stopPropagation();console.log("Child");};', "Child", "Stops further propagation.")
        ]),

    topic("Event Delegation and Custom Events",
        "Delegation handles descendant events using an ancestor listener.",
        [
            browser("Delegation", "<ul><li>A</li><li>B</li></ul>", 'document.querySelector("ul").onclick=e=>{if(e.target.matches("li"))console.log(e.target.textContent);};', "Clicked list item text.", "Uses one ancestor listener."),
            browser("CustomEvent", "<p>Demo</p>", 'document.addEventListener("ready",e=>console.log(e.detail)); document.dispatchEvent(new CustomEvent("ready",{detail:"Done"}));', "Done", "Dispatches a custom event."),
            browser("dispatchEvent()", "<button>Demo</button>", 'let b=document.querySelector("button"); b.onclick=()=>console.log("Triggered"); b.dispatchEvent(new Event("click"));', "Triggered", "Dispatches a synthetic event.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 17 - FORMS AND VALIDATION
// ==================================================

const chapter17 = chapter(17, "Forms and Validation", [

    topic("Reading Form Values",
        "Form controls expose their current values through DOM properties.",
        [
            browser("input.value", '<input value="Alex">', 'console.log(document.querySelector("input").value);', "Alex", "Reads text input."),
            browser("checked", '<input type="checkbox" checked>', 'console.log(document.querySelector("input").checked);', true, "Reads checkbox state."),
            browser("select.value", '<select><option value="js">JavaScript</option></select>', 'console.log(document.querySelector("select").value);', "js", "Reads selected value.")
        ]),

    topic("Required Field Validation",
        "Required fields must contain valid values before normal form submission.",
        [
            browser("required", "<input required>", 'console.log(document.querySelector("input").checkValidity());', false, "Checks an empty required field."),
            browser("Valid value", '<input required value="Alex">', 'console.log(document.querySelector("input").checkValidity());', true, "Checks a populated field."),
            browser("valueMissing", "<input required>", 'console.log(document.querySelector("input").validity.valueMissing);', true, "Identifies a missing value.")
        ]),

    topic("Email and Pattern Validation",
        "HTML constraints can validate input formats.",
        [
            browser("Email valid", '<input type="email" value="demo@example.com">', 'console.log(document.querySelector("input").checkValidity());', true, "Checks email syntax."),
            browser("Email invalid", '<input type="email" value="invalid">', 'console.log(document.querySelector("input").checkValidity());', false, "Detects invalid syntax."),
            browser("Pattern", '<input pattern="[0-9]{3}" value="123">', 'console.log(document.querySelector("input").checkValidity());', true, "Checks a three-digit pattern.")
        ]),

    topic("Numeric Validation",
        "Numeric inputs support minimum, maximum and step constraints.",
        [
            browser("min", '<input type="number" min="10" value="5">', 'console.log(document.querySelector("input").validity.rangeUnderflow);', true, "Detects a value below the minimum."),
            browser("max", '<input type="number" max="10" value="20">', 'console.log(document.querySelector("input").validity.rangeOverflow);', true, "Detects a value above the maximum."),
            browser("step", '<input type="number" step="2" value="3">', 'console.log(document.querySelector("input").validity.stepMismatch);', true, "Detects an invalid step.")
        ]),

    topic("FormData and Submit Events",
        "FormData collects named form values.",
        [
            browser("FormData()", '<form><input name="course" value="JS"></form>', 'let data=new FormData(document.querySelector("form")); console.log(data.get("course"));', "JS", "Reads form data."),
            browser("append()", "<form></form>", 'let data=new FormData(); data.append("course","JS"); console.log(data.get("course"));', "JS", "Adds a form entry."),
            browser("submit event", '<form><button>Submit demo</button></form>', 'document.querySelector("form").onsubmit=e=>{e.preventDefault(); console.log("Demo submitted locally");};', "Demo submitted locally", "Handles submission without sending data.")
        ]),

    topic("Custom Validation",
        "Custom validation can provide specific error messages.",
        [
            browser("setCustomValidity()", "<input>", 'let i=document.querySelector("input"); i.setCustomValidity("Sample error"); console.log(i.checkValidity());', false, "Sets a custom validation error."),
            browser("Clear validation", "<input>", 'let i=document.querySelector("input"); i.setCustomValidity(""); console.log(i.checkValidity());', true, "Clears a custom error."),
            browser("reportValidity()", "<input required>", 'document.querySelector("input").reportValidity();', "Browser validation message.", "Reports a constraint violation.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 18 - BROWSER OBJECT MODEL
// ==================================================

const chapter18 = chapter(18, "Browser Object Model", [

    topic("Window Object",
        "window represents the browser browsing context.",
        [
            browser("innerWidth", "<p>Viewport</p>", "console.log(window.innerWidth);", "Current viewport width.", "Reads viewport width."),
            browser("innerHeight", "<p>Viewport</p>", "console.log(window.innerHeight);", "Current viewport height.", "Reads viewport height."),
            browser("window.document", "<p>Demo</p>", "console.log(window.document===document);", true, "Accesses the document.")
        ]),

    topic("Location Object",
        "location describes the current document URL.",
        [
            browser("location.href", "<p>URL</p>", "console.log(location.href);", "Current document URL.", "Reads the complete URL."),
            browser("location.protocol", "<p>Protocol</p>", "console.log(location.protocol);", "Current URL protocol.", "Reads the protocol."),
            browser("location.pathname", "<p>Path</p>", "console.log(location.pathname);", "Current URL path.", "Reads the path.")
        ]),

    topic("History Object",
        "history provides access to the current browsing session history.",
        [
            browser("history.length", "<p>History</p>", "console.log(history.length);", "Number of session history entries.", "Reads history length."),
            browser("pushState()", "<p>Demo</p>", 'history.pushState({page:1},"","#demo"); console.log(history.state.page);', 1, "Adds a same-document history entry."),
            browser("replaceState()", "<p>Demo</p>", 'history.replaceState({page:2},"","#demo"); console.log(history.state.page);', 2, "Updates the current history entry.")
        ]),

    topic("Navigator Object",
        "navigator exposes selected browser capabilities.",
        [
            browser("navigator.language", "<p>Language</p>", "console.log(navigator.language);", "Browser language preference.", "Reads language."),
            browser("navigator.onLine", "<p>Status</p>", "console.log(navigator.onLine);", "true or false", "Reads the browser's network status indication."),
            browser("navigator.cookieEnabled", "<p>Cookies</p>", "console.log(navigator.cookieEnabled);", "true or false", "Checks cookie support indication.")
        ]),

    topic("Screen Object",
        "screen exposes display information.",
        [
            browser("screen.width", "<p>Screen</p>", "console.log(screen.width);", "Screen width in CSS pixels.", "Reads screen width."),
            browser("screen.height", "<p>Screen</p>", "console.log(screen.height);", "Screen height in CSS pixels.", "Reads screen height."),
            browser("screen.colorDepth", "<p>Screen</p>", "console.log(screen.colorDepth);", "Display color depth.", "Reads color depth.")
        ]),

    topic("Timers",
        "Timers schedule callbacks after a delay.",
        [
            ex("setTimeout()", 'setTimeout(()=>console.log("Done"),1000);', "Done after approximately one second.", "Schedules a callback."),
            ex("clearTimeout()", 'let id=setTimeout(()=>console.log("Done"),1000); clearTimeout(id);', "No scheduled message.", "Cancels a timeout."),
            ex("setInterval()", 'let n=0; let id=setInterval(()=>{console.log(++n);if(n===3)clearInterval(id);},500);', "1\n2\n3", "Runs a repeating callback three times."),
            ex("clearInterval()", 'let id=setInterval(()=>console.log("Tick"),1000); clearInterval(id);', "No ticks.", "Cancels an interval.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 19 - ES6+ FEATURES
// ==================================================

const chapter19 = chapter(19, "ES6+ Features", [

    topic("Template Literals",
        "Template literals support interpolation and multiline text.",
        [
            print("Interpolation", '`Hello ${name}`', "Hello Alex", "Inserts a variable.", 'let name="Alex";'),
            print("Expression interpolation", '`Total: ${10+20}`', "Total: 30", "Evaluates an expression."),
            print("Multiline", "`Line 1\nLine 2`", "Line 1\nLine 2", "Preserves line breaks.")
        ]),

    topic("Array Destructuring",
        "Destructuring extracts array values into bindings.",
        [
            print("Destructure", "a+b", 30, "Extracts two values.", "const [a,b]=[10,20];"),
            print("Skip value", "b", 30, "Skips an array position.", "const [a,,b]=[10,20,30];"),
            print("Default value", "b", 20, "Uses a default.", "const [a,b=20]=[10];")
        ]),

    topic("Object Destructuring",
        "Object destructuring extracts named properties.",
        [
            print("Destructure", "name", "Alex", "Extracts a property.", 'const {name}={name:"Alex"};'),
            print("Rename", "studentName", "Alex", "Renames a binding.", 'const {name:studentName}={name:"Alex"};'),
            print("Default", "age", 20, "Provides a default.", "const {age=20}={};")
        ]),

    topic("Spread and Rest Syntax",
        "Spread expands values and rest collects remaining values.",
        [
            print("Array spread", "[...[1,2],...[3,4]]", "[1,2,3,4]", "Combines arrays."),
            print("Object spread", "({...{a:1},b:2})", "{a:1,b:2}", "Combines properties."),
            print("Rest destructuring", "rest", "[2,3]", "Collects remaining items.", "const [first,...rest]=[1,2,3];")
        ]),

    topic("Enhanced Object Literals",
        "Modern object syntax supports shorthand and computed properties.",
        [
            print("Property shorthand", "({name}).name", "Alex", "Uses a variable as a property.", 'let name="Alex";'),
            print("Method shorthand", "({get(){return 10;}}).get()", 10, "Defines a concise method."),
            print("Computed property", "({[key]:100}).price", 100, "Computes a property name.", 'let key="price";')
        ]),

    topic("Modern Expressions",
        "Modern expressions simplify nullish checks and numeric literals.",
        [
            print("Optional chaining", "user?.address?.city", "undefined", "Handles missing intermediate values.", "let user={};"),
            print("Nullish coalescing", "0 ?? 100", 0, "Preserves zero."),
            print("Numeric separator", "1_000_000", 1000000, "Improves numeric readability."),
            print("BigInt arithmetic", "10n+20n", "30n", "Adds arbitrary-precision integers.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 20 - CLASSES AND OOP
// ==================================================

const chapter20 = chapter(20, "Classes and Object-Oriented Programming", [

    topic("Classes and Objects",
        "Classes define reusable object construction and behavior.",
        [
            ex("class", 'class Student {}\nconsole.log(new Student() instanceof Student);', true, "Creates an instance."),
            ex("Constructor", 'class Student {constructor(name){this.name=name;}}\nconsole.log(new Student("Alex").name);', "Alex", "Initializes a property."),
            ex("Method", "class Calc {add(a,b){return a+b;}}\nconsole.log(new Calc().add(2,3));", 5, "Defines an instance method.")
        ]),

    topic("Constructor Functions and Prototypes",
        "Constructor functions can create objects with shared prototype methods.",
        [
            ex("Constructor function", 'function Student(name){this.name=name;}\nconsole.log(new Student("Alex").name);', "Alex", "Constructs an object."),
            ex("Prototype method", 'function A(){}\nA.prototype.show=function(){return 10;};\nconsole.log(new A().show());', 10, "Shares a method."),
            print("Prototype check", "Object.getPrototypeOf([])===Array.prototype", true, "Checks an array prototype.")
        ]),

    topic("Inheritance",
        "extends creates a subclass that inherits from another class.",
        [
            ex("extends", 'class A {show(){return "Parent";}}\nclass B extends A {}\nconsole.log(new B().show());', "Parent", "Inherits a method."),
            ex("super()", 'class A {constructor(x){this.x=x;}}\nclass B extends A {constructor(){super(10);}}\nconsole.log(new B().x);', 10, "Calls the parent constructor."),
            ex("super method", 'class A {show(){return "A";}}\nclass B extends A {show(){return super.show()+"B";}}\nconsole.log(new B().show());', "AB", "Calls a parent method.")
        ]),

    topic("Polymorphism",
        "Different objects can provide different implementations of the same operation.",
        [
            ex("Override", 'class A {show(){return "A";}}\nclass B extends A {show(){return "B";}}\nconsole.log(new B().show());', "B", "Overrides an inherited method."),
            ex("Common interface", 'let objects=[{show:()=>1},{show:()=>2}];\nobjects.forEach(o=>console.log(o.show()));', "1\n2", "Uses shared method names."),
            ex("Dynamic dispatch", 'class A {show(){return "A";}}\nclass B extends A {show(){return "B";}}\nfunction display(o){console.log(o.show());}\ndisplay(new A());display(new B());', "A\nB", "Dispatches according to the object.")
        ]),

    topic("Encapsulation",
        "Encapsulation groups state and controls access to it.",
        [
            ex("Private field", "class Counter {#n=0; next(){return ++this.#n;}}\nconsole.log(new Counter().next());", 1, "Uses a private field."),
            ex("Getter", "class A {get value(){return 10;}}\nconsole.log(new A().value);", 10, "Defines a getter."),
            ex("Setter", "class A {set value(n){this.x=n;} get value(){return this.x;}}\nlet a=new A();a.value=20;console.log(a.value);", 20, "Defines a setter.")
        ]),

    topic("Static Members and Composition",
        "Static members belong to a class; composition combines objects.",
        [
            ex("Static method", "class Calc {static add(a,b){return a+b;}}\nconsole.log(Calc.add(2,3));", 5, "Calls a class-level method."),
            ex("Static field", 'class App {static name="CodeBook";}\nconsole.log(App.name);', "CodeBook", "Reads a class field."),
            ex("Composition", 'class Engine {start(){return "Started";}}\nclass Car {constructor(){this.engine=new Engine();}}\nconsole.log(new Car().engine.start());', "Started", "Combines objects.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 21 - EXCEPTION HANDLING
// ==================================================

const chapter21 = chapter(21, "Error and Exception Handling", [

    topic("JavaScript Error Types",
        "Errors describe invalid operations and execution failures.",
        [
            ex("ReferenceError", 'try{console.log(missingVariable);}catch(e){console.log(e.name);}', "ReferenceError", "Handles an unresolved identifier."),
            ex("TypeError", 'try{null.x;}catch(e){console.log(e.name);}', "TypeError", "Handles an invalid property access."),
            ex("RangeError", 'try{new Array(-1);}catch(e){console.log(e.name);}', "RangeError", "Handles an invalid range."),
            ex("SyntaxError", 'try{JSON.parse("{");}catch(e){console.log(e.name);}', "SyntaxError", "Handles invalid JSON syntax.")
        ]),

    topic("Try Catch",
        "try catch handles exceptions raised by protected statements.",
        [
            ex("try catch", 'try{throw new Error("Demo");}catch(e){console.log(e.message);}', "Demo", "Handles an exception."),
            ex("Successful try", 'try{console.log(10+20);}catch(e){console.log(e.message);}', 30, "Executes normally."),
            ex("Optional catch binding", 'try{throw new Error();}catch{console.log("Handled");}', "Handled", "Handles without binding the error.")
        ]),

    topic("Finally Block",
        "finally executes when control leaves the try-catch statement.",
        [
            ex("finally", 'try{console.log("Try");}finally{console.log("Done");}', "Try\nDone", "Runs after successful execution."),
            ex("Catch and finally", 'try{throw new Error();}catch{console.log("Catch");}finally{console.log("Done");}', "Catch\nDone", "Runs after exception handling."),
            ex("Cleanup", 'let active=true;\ntry{throw new Error();}catch{}finally{active=false;}\nconsole.log(active);', false, "Performs cleanup.")
        ]),

    topic("Throw Statement",
        "throw explicitly raises an exception.",
        [
            ex("throw Error", 'try{throw new Error("Invalid");}catch(e){console.log(e.message);}', "Invalid", "Raises an Error."),
            ex("throw RangeError", 'try{throw new RangeError("Out of range");}catch(e){console.log(e.name);}', "RangeError", "Raises a range error."),
            ex("Validation error", 'function check(n){if(n<0)throw new Error("Negative");}\ntry{check(-1);}catch(e){console.log(e.message);}', "Negative", "Validates a value.")
        ]),

    topic("Custom Error Classes",
        "Custom error classes describe application-specific failures.",
        [
            ex("Custom Error", 'class ValidationError extends Error {constructor(m){super(m);this.name="ValidationError";}}\nconsole.log(new ValidationError("Invalid").name);', "ValidationError", "Defines a custom error."),
            ex("Error message", 'console.log(new Error("Sample").message);', "Sample", "Reads an error message."),
            print("instanceof Error", "new TypeError() instanceof Error", true, "Checks error inheritance.")
        ]),

    topic("Defensive Programming",
        "Validation and explicit checks prevent common failures.",
        [
            print("Type guard", 'typeof "JS"==="string"', true, "Checks a value type."),
            print("Null check", "null===null", true, "Checks null explicitly."),
            print("Safe access", "obj?.name ?? 'Unknown'", "Unknown", "Handles missing properties.", "let obj=null;")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 22 - REGULAR EXPRESSIONS
// ==================================================

const chapter22 = chapter(22, "Regular Expressions", [

    topic("Regex Fundamentals",
        "Regular expressions describe text patterns.",
        [
            print("Regex literal", "/JS/.test('Learn JS')", true, "Tests a pattern."),
            print("RegExp()", 'new RegExp("JS").test("JS")', true, "Constructs a pattern."),
            print("test()", "/abc/.test('xyz')", false, "Checks whether a match exists.")
        ]),

    topic("Character Classes",
        "Character classes match selected kinds of characters.",
        [
            print("\\d", "/\\d/.test('A1')", true, "Matches a digit."),
            print("\\D", "/\\D/.test('A1')", true, "Matches a non-digit."),
            print("\\w", "/\\w/.test('A')", true, "Matches a word character."),
            print("\\s", "/\\s/.test('A B')", true, "Matches whitespace."),
            print("[a-z]", "/[a-z]/.test('abc')", true, "Matches a lowercase ASCII letter."),
            print("[^0-9]", "/[^0-9]/.test('A')", true, "Matches a non-digit in this class.")
        ]),

    topic("Quantifiers",
        "Quantifiers specify how many repetitions a pattern accepts.",
        [
            print("*", "/ab*/.test('a')", true, "Matches zero or more repetitions."),
            print("+", "/ab+/.test('abbb')", true, "Matches one or more repetitions."),
            print("?", "/colou?r/.test('color')", true, "Matches zero or one repetition."),
            print("{n}", "/^\\d{3}$/.test('123')", true, "Matches exactly three digits."),
            print("{n,m}", "/^a{2,4}$/.test('aaa')", true, "Matches a repetition range.")
        ]),

    topic("Anchors and Groups",
        "Anchors describe positions while groups combine patterns.",
        [
            print("^", "/^Hello/.test('Hello JS')", true, "Matches the beginning."),
            print("$", "/JS$/.test('Learn JS')", true, "Matches the end."),
            print("Group", "/(ab)+/.test('abab')", true, "Groups a subpattern."),
            print("Alternation", "/cat|dog/.test('dog')", true, "Matches alternative patterns."),
            print("Word boundary", "/\\bJS\\b/.test('Learn JS')", true, "Matches a word boundary.")
        ]),

    topic("Regular Expression Flags",
        "Flags modify matching behavior.",
        [
            print("i flag", "/js/i.test('JS')", true, "Ignores case."),
            print("g flag", '"a1b2".match(/\\d/g)', '["1","2"]', "Finds all digit matches."),
            print("m flag", "/^B/m.test('A\\nB')", true, "Enables multiline anchors."),
            print("s flag", "/a.b/s.test('a\\nb')", true, "Allows dot to match line terminators."),
            print("u flag", "/\\u{41}/u.test('A')", true, "Enables Unicode-aware pattern syntax.")
        ]),

    topic("Regex Methods and Validation",
        "Regular expressions support searching, replacing and format checks.",
        [
            print("exec()", "/\\d+/.exec('A123')[0]", "123", "Extracts a match."),
            print("match()", '"JS123".match(/\\d+/)[0]', "123", "Matches numeric text."),
            print("replace()", '"A1B2".replace(/\\d/g,"*")', "A*B*", "Replaces matching characters."),
            print("split()", '"A,B;C".split(/[,;]/)', '["A","B","C"]', "Splits on multiple delimiters."),
            print("Digit validation", "/^\\d{4}$/.test('1234')", true, "Checks exactly four digits.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 23 - JSON AND STORAGE
// ==================================================

const chapter23 = chapter(23, "JSON and Browser Storage", [

    topic("JSON Fundamentals",
        "JSON is a text format for exchanging structured data.",
        [
            print("JSON object", 'JSON.parse(\'{"name":"Alex"}\').name', "Alex", "Parses a JSON object."),
            print("JSON array", 'JSON.parse("[1,2,3]").length', 3, "Parses a JSON array."),
            print("JSON boolean", 'JSON.parse("true")', true, "Parses a Boolean value.")
        ]),

    topic("JSON.stringify",
        "JSON.stringify serializes supported JavaScript values.",
        [
            print("Object stringify", "JSON.stringify({x:10})", '{"x":10}', "Serializes an object."),
            print("Array stringify", "JSON.stringify([1,2])", "[1,2]", "Serializes an array."),
            print("Replacer", 'JSON.stringify({a:1,b:2},["a"])', '{"a":1}', "Selects properties."),
            print("Indentation", "JSON.stringify({a:1},null,2)", '{\n  "a": 1\n}', "Formats JSON with indentation.")
        ]),

    topic("JSON.parse",
        "JSON.parse converts valid JSON text into JavaScript values.",
        [
            print("Parse object", 'JSON.parse(\'{"x":10}\').x', 10, "Reads parsed data."),
            print("Parse array", 'JSON.parse("[10,20]")[1]', 20, "Reads an array item."),
            print("Reviver", 'JSON.parse(\'{"x":10}\',(k,v)=>typeof v==="number"?v*2:v).x', 20, "Transforms parsed values.")
        ]),

    topic("Local Storage",
        "localStorage stores string values for a browser origin.",
        [
            browser("setItem()", "<p>Storage demo</p>", 'localStorage.setItem("codebook-demo","JS"); console.log("Saved");', "Saved", "Stores a demonstration value."),
            browser("getItem()", "<p>Storage demo</p>", 'localStorage.setItem("codebook-demo","JS"); console.log(localStorage.getItem("codebook-demo"));', "JS", "Reads a stored value."),
            browser("removeItem()", "<p>Storage demo</p>", 'localStorage.setItem("codebook-demo","JS"); localStorage.removeItem("codebook-demo"); console.log(localStorage.getItem("codebook-demo"));', "null", "Removes only the demonstration key.")
        ]),

    topic("Session Storage",
        "sessionStorage stores data for a browsing session.",
        [
            browser("setItem()", "<p>Session demo</p>", 'sessionStorage.setItem("codebook-demo","Ready"); console.log("Saved");', "Saved", "Stores a session value."),
            browser("getItem()", "<p>Session demo</p>", 'sessionStorage.setItem("codebook-demo","Ready"); console.log(sessionStorage.getItem("codebook-demo"));', "Ready", "Reads a session value."),
            browser("removeItem()", "<p>Session demo</p>", 'sessionStorage.removeItem("codebook-demo"); console.log(sessionStorage.getItem("codebook-demo"));', "null", "Removes the demonstration value.")
        ]),

    topic("Storing Structured Data",
        "Objects and arrays can be serialized before storage.",
        [
            browser("Save object", "<p>Demo</p>", 'localStorage.setItem("codebook-demo",JSON.stringify({course:"JS"})); console.log(JSON.parse(localStorage.getItem("codebook-demo")).course);', "JS", "Stores and retrieves an object."),
            browser("Save array", "<p>Demo</p>", 'localStorage.setItem("codebook-demo",JSON.stringify([1,2,3])); console.log(JSON.parse(localStorage.getItem("codebook-demo")).length);', 3, "Stores and retrieves an array."),
            browser("Fallback value", "<p>Demo</p>", 'localStorage.removeItem("codebook-demo"); console.log(JSON.parse(localStorage.getItem("codebook-demo")??"[]"));', "[]", "Handles missing stored data.")
        ])
], "Intermediate");

// ==================================================
// CHAPTER 24 - CALLBACKS AND PROMISES
// ==================================================

const chapter24 = chapter(24, "Callbacks and Promises", [

    topic("Callback Functions",
        "A callback is a function passed to another operation.",
        [
            ex("Callback", 'function run(f){f();}\nrun(()=>console.log("Done"));', "Done", "Invokes a callback."),
            ex("Callback argument", "function run(f){f(10);}\nrun(n=>console.log(n*2));", 20, "Passes a callback argument."),
            ex("Array callback", "[1,2,3].forEach(n=>console.log(n));", "1\n2\n3", "Uses an iteration callback.")
        ]),

    topic("Asynchronous Callbacks",
        "Asynchronous callbacks execute after the initiating operation returns.",
        [
            ex("Timer callback", 'setTimeout(()=>console.log("Later"),100); console.log("Now");', "Now\nLater", "Schedules a later callback."),
            ex("Microtask", 'queueMicrotask(()=>console.log("Microtask")); console.log("Sync");', "Sync\nMicrotask", "Schedules a microtask."),
            ex("Nested callback", 'setTimeout(()=>{console.log("First");setTimeout(()=>console.log("Second"),100);},100);', "First\nSecond", "Schedules a second callback.")
        ]),

    topic("Promise Creation",
        "Promises represent eventual fulfillment or rejection.",
        [
            ex("new Promise()", 'new Promise(resolve=>resolve("Done")).then(console.log);', "Done", "Creates a fulfilled promise."),
            ex("Promise.resolve()", "Promise.resolve(10).then(console.log);", 10, "Creates a resolved promise."),
            ex("Promise.reject()", 'Promise.reject(new Error("Demo")).catch(e=>console.log(e.message));', "Demo", "Creates a rejected promise.")
        ]),

    topic("Promise Instance Methods",
        "Promise methods register fulfillment and rejection handlers.",
        [
            ex("then()", "Promise.resolve(5).then(n=>console.log(n*2));", 10, "Handles fulfillment."),
            ex("catch()", 'Promise.reject("Error").catch(console.log);', "Error", "Handles rejection."),
            ex("finally()", 'Promise.resolve("Done").then(console.log).finally(()=>console.log("Finished"));', "Done\nFinished", "Runs after settlement.")
        ]),

    topic("Promise Static Methods",
        "Promise combinators coordinate multiple asynchronous results.",
        [
            ex("Promise.all()", "Promise.all([Promise.resolve(1),Promise.resolve(2)]).then(console.log);", "[1,2]", "Waits for all fulfillments."),
            ex("Promise.allSettled()", 'Promise.allSettled([Promise.resolve(1),Promise.reject("E")]).then(console.log);', "Fulfilled and rejected result records.", "Waits for every settlement."),
            ex("Promise.race()", "Promise.race([Promise.resolve(1),Promise.resolve(2)]).then(console.log);", 1, "Uses the first settlement."),
            ex("Promise.any()", 'Promise.any([Promise.reject("E"),Promise.resolve(2)]).then(console.log);', 2, "Uses the first fulfillment.")
        ]),

    topic("Promise Chaining",
        "Promise chains pass results between asynchronous handlers.",
        [
            ex("Chain", "Promise.resolve(2).then(n=>n*3).then(console.log);", 6, "Transforms a resolved value."),
            ex("Return promise", "Promise.resolve(2).then(n=>Promise.resolve(n+3)).then(console.log);", 5, "Adopts a returned promise."),
            ex("Recovery", 'Promise.reject("Error").catch(()=>10).then(console.log);', 10, "Recovers from rejection.")
        ])
], "Advanced");

// ==================================================
// CHAPTER 25 - ASYNC AND AWAIT
// ==================================================

const chapter25 = chapter(25, "Async and Await", [

    topic("Async Functions",
        "Async functions always return promises.",
        [
            ex("async function", "async function f(){return 10;}\nf().then(console.log);", 10, "Returns a fulfilled promise."),
            ex("Async arrow", "const f=async()=>20;\nf().then(console.log);", 20, "Defines an async arrow function."),
            print("Promise return", "(async()=>10)() instanceof Promise", true, "Checks the returned promise.")
        ]),

    topic("Await Expressions",
        "await suspends an async function until the awaited value is resolved.",
        [
            ex("await", "async function f(){let n=await Promise.resolve(10);console.log(n);}\nf();", 10, "Waits for a value."),
            ex("Await plain value", "async function f(){console.log(await 20);}\nf();", 20, "Awaits a non-promise value."),
            ex("Await calculation", "async function f(){let n=await Promise.resolve(5);console.log(n*2);}\nf();", 10, "Processes an awaited result.")
        ]),

    topic("Async Error Handling",
        "try catch can handle rejected awaited promises.",
        [
            ex("try catch", 'async function f(){try{await Promise.reject(new Error("Demo"));}catch(e){console.log(e.message);}}\nf();', "Demo", "Handles rejection."),
            ex("Async throw", 'async function f(){throw new Error("Failed");}\nf().catch(e=>console.log(e.message));', "Failed", "Handles an async exception."),
            ex("Async finally", 'async function f(){try{await Promise.resolve();}finally{console.log("Done");}}\nf();', "Done", "Runs cleanup.")
        ]),

    topic("Sequential Execution",
        "Sequential awaits complete operations in order.",
        [
            ex("Sequential await", "async function f(){let a=await Promise.resolve(10);let b=await Promise.resolve(a+5);console.log(b);}\nf();", 15, "Uses the previous result."),
            ex("Sequential loop", "async function f(){for(const n of [1,2,3])console.log(await Promise.resolve(n));}\nf();", "1\n2\n3", "Awaits each iteration."),
            ex("Delay", 'const wait=ms=>new Promise(r=>setTimeout(r,ms));\nasync function f(){await wait(100);console.log("Done");}\nf();', "Done after a short delay.", "Awaits a timer.")
        ]),

    topic("Concurrent Execution",
        "Independent asynchronous operations can be started together.",
        [
            ex("Parallel results", "async function f(){console.log(await Promise.all([Promise.resolve(1),Promise.resolve(2)]));}\nf();", "[1,2]", "Collects independent results."),
            ex("All settled", 'async function f(){console.log(await Promise.allSettled([Promise.resolve(1),Promise.reject("E")]));}\nf();', "Two settlement records.", "Collects successes and failures."),
            ex("First result", "async function f(){console.log(await Promise.race([Promise.resolve(10),Promise.resolve(20)]));}\nf();", 10, "Waits for the first settlement.")
        ]),

    topic("Async Iteration",
        "Async iteration processes asynchronous iterable values.",
        [
            ex("for await of", "async function f(){for await(const n of [Promise.resolve(1),Promise.resolve(2)])console.log(n);}\nf();", "1\n2", "Awaits iterable values."),
            ex("Async generator", "async function* numbers(){yield 1;yield 2;}\n(async()=>{for await(const n of numbers())console.log(n);})();", "1\n2", "Consumes an async generator."),
            ex("Async next()", "async function* g(){yield 10;}\ng().next().then(r=>console.log(r.value));", 10, "Reads the next asynchronous result.")
        ])
], "Advanced");

// ==================================================
// CHAPTER 26 - FETCH API
// ==================================================

const chapter26 = chapter(26, "Fetch API and HTTP Requests", [

    topic("HTTP Fundamentals",
        "HTTP exchanges requests and responses between clients and servers.",
        [
            print("GET Request", 'new Request("https://example.com").method', "GET", "Creates a GET request without sending it."),
            print("POST Request", 'new Request("https://example.com",{method:"POST",body:"demo"}).method', "POST", "Creates a POST request without sending it."),
            print("Status code", 'new Response("OK",{status:200}).status', 200, "Reads a response status.")
        ]),

    topic("Fetch Fundamentals",
        "fetch returns a promise for a response.",
        [
            ex("fetch()", 'fetch("data:text/plain,Hello").then(r=>r.text()).then(console.log);', "Hello", "Fetches local demonstration data."),
            ex("Response text", 'fetch("data:text/plain,CodeBook").then(r=>r.text()).then(console.log);', "CodeBook", "Reads response text."),
            ex("Response JSON", 'fetch("data:application/json,%7B%22x%22%3A10%7D").then(r=>r.json()).then(console.log);', "{x:10}", "Parses a JSON response.")
        ]),

    topic("Request Configuration",
        "Request objects represent HTTP methods, headers and bodies.",
        [
            print("method", 'new Request("https://example.com",{method:"PUT",body:"demo"}).method', "PUT", "Constructs a PUT request."),
            print("Headers", 'new Headers({"Content-Type":"application/json"}).get("content-type")', "application/json", "Reads a request header."),
            print("Request URL", 'new Request("https://example.com/demo").url', "https://example.com/demo", "Reads a request URL.")
        ]),

    topic("Response Methods",
        "Response methods expose status information and body data.",
        [
            print("response.ok", 'new Response("OK",{status:200}).ok', true, "Checks a successful HTTP status."),
            print("response.status", 'new Response("Missing",{status:404}).status', 404, "Reads a status code."),
            ex("text()", 'new Response("Hello").text().then(console.log);', "Hello", "Reads a text body."),
            ex("json()", 'new Response(\'{"x":10}\').json().then(console.log);', "{x:10}", "Reads a JSON body."),
            ex("arrayBuffer()", 'new Response("ABC").arrayBuffer().then(b=>console.log(b.byteLength));', 3, "Reads binary data.")
        ]),

    topic("Fetch Error Handling",
        "Fetch callers should check response status and handle rejections.",
        [
            ex("Status check", 'const r=new Response("Missing",{status:404});\nconsole.log(r.ok?"Success":"HTTP error");', "HTTP error", "Checks response status."),
            ex("JSON error", 'new Response("invalid").json().catch(e=>console.log(e.name));', "SyntaxError", "Handles invalid JSON."),
            ex("AbortController", "const controller=new AbortController();controller.abort();console.log(controller.signal.aborted);", true, "Cancels through an abort signal.")
        ]),

    topic("API Data Processing",
        "API response data can be transformed into useful application values.",
        [
            print("Map API data", 'data.map(x=>x.name)', '["A","B"]', "Extracts names.", 'let data=[{name:"A"},{name:"B"}];'),
            print("Filter API data", "data.filter(x=>x.active).length", 1, "Selects active records.", "let data=[{active:true},{active:false}];"),
            print("Aggregate data", "data.reduce((s,x)=>s+x.price,0)", 30, "Totals numeric fields.", "let data=[{price:10},{price:20}];")
        ])
], "Advanced");

// ==================================================
// CHAPTER 27 - MODULES AND ADVANCED JS
// ==================================================

const chapter27 = chapter(27, "Modules and Advanced JavaScript", [

    topic("Named Exports and Imports",
        "Modules organize reusable code into separate files.",
        [
            ex("Named export", "// math.js\nexport const value=10;\n\n// main.js\nimport {value} from './math.js';\nconsole.log(value);", 10, "Imports a named binding from a separate file."),
            ex("Function export", "// math.js\nexport function add(a,b){return a+b;}\n\n// main.js\nimport {add} from './math.js';\nconsole.log(add(2,3));", 5, "Exports a function."),
            ex("Import alias", "// math.js\nexport const x=10;\n\n// main.js\nimport {x as number} from './math.js';\nconsole.log(number);", 10, "Renames an imported binding.")
        ]),

    topic("Default and Namespace Imports",
        "Modules support default exports and namespace objects.",
        [
            ex("Default export", "// value.js\nexport default 10;\n\n// main.js\nimport value from './value.js';\nconsole.log(value);", 10, "Imports a default export."),
            ex("Namespace import", "// math.js\nexport const x=20;\n\n// main.js\nimport * as math from './math.js';\nconsole.log(math.x);", 20, "Imports a module namespace."),
            ex("Dynamic import()", "// value.js\nexport const x=30;\n\n// main.js\nimport('./value.js').then(m=>console.log(m.x));", 30, "Loads a module dynamically.")
        ]),

    topic("Generators",
        "Generator functions produce iterable sequences lazily.",
        [
            ex("function*", "function* g(){yield 1;yield 2;}\nconsole.log([...g()]);", "[1,2]", "Creates a generator."),
            ex("next()", "function* g(){yield 10;}\nconsole.log(g().next().value);", 10, "Reads the next result."),
            ex("yield*", "function* g(){yield* [1,2,3];}\nconsole.log([...g()]);", "[1,2,3]", "Delegates iteration.")
        ]),

    topic("Symbols",
        "Symbols provide unique primitive values.",
        [
            print("Symbol()", 'Symbol("x")===Symbol("x")', false, "Creates unique symbols."),
            print("Symbol.for()", 'Symbol.for("x")===Symbol.for("x")', true, "Uses the global symbol registry."),
            print("Symbol.keyFor()", 'Symbol.keyFor(Symbol.for("demo"))', "demo", "Reads a registered symbol key.")
        ]),

    topic("Reflect and Proxy",
        "Reflect performs object operations and Proxy intercepts selected operations.",
        [
            print("Reflect.get()", 'Reflect.get({x:10},"x")', 10, "Reads a property."),
            print("Reflect.has()", 'Reflect.has({x:10},"x")', true, "Checks property existence."),
            print("Reflect.set()", 'Reflect.set({},"x",10)', true, "Sets a property."),
            print("Proxy get", "p.x", 20, "Intercepts a property read.", "const p=new Proxy({x:10},{get(t,k){return t[k]*2;}});")
        ]),

    topic("Advanced Runtime Concepts",
        "JavaScript execution uses synchronous operations and scheduled tasks.",
        [
            ex("Call stack", "function a(){return b();}function b(){return 10;}\nconsole.log(a());", 10, "Uses nested function calls."),
            ex("Microtask ordering", 'Promise.resolve().then(()=>console.log("Promise"));console.log("Sync");', "Sync\nPromise", "Runs promise handlers after synchronous code."),
            ex("Task ordering", 'setTimeout(()=>console.log("Timer"),0);Promise.resolve().then(()=>console.log("Promise"));console.log("Sync");', "Sync\nPromise\nTimer", "Runs microtasks before the next timer task.")
        ])
], "Advanced");

// ==================================================
// CHAPTER 28 - MAPS SETS AND ITERATORS
// ==================================================

const chapter28 = chapter(28, "Maps, Sets and Iterators", [

    topic("Map Fundamentals",
        "Map stores key-value pairs with keys of any supported value type.",
        [
            print("Map()", "new Map().size", 0, "Creates an empty map."),
            print("set()", 'm.set("a",10).get("a")', 10, "Stores a key-value pair.", "let m=new Map();"),
            print("get()", 'new Map([["a",10]]).get("a")', 10, "Reads a value."),
            print("has()", 'new Map([["a",10]]).has("a")', true, "Checks a key."),
            print("size", 'new Map([["a",1],["b",2]]).size', 2, "Counts entries.")
        ]),

    topic("Map Methods",
        "Map methods remove entries and iterate keys and values.",
        [
            print("delete()", 'new Map([["a",1]]).delete("a")', true, "Removes an entry."),
            print("clear()", "(m.clear(),m.size)", 0, "Removes all entries from a practice map.", 'let m=new Map([["a",1]]);'),
            print("keys()", 'Array.from(new Map([["a",1]]).keys())', '["a"]', "Collects keys."),
            print("values()", 'Array.from(new Map([["a",1]]).values())', "[1]", "Collects values."),
            print("entries()", 'Array.from(new Map([["a",1]]).entries())', '[["a",1]]', "Collects entries."),
            ex("forEach()", 'new Map([["a",1]]).forEach((v,k)=>console.log(k,v));', "a 1", "Iterates map entries.")
        ]),

    topic("Set Fundamentals",
        "Set stores unique values.",
        [
            print("Set()", "Array.from(new Set([1,1,2]))", "[1,2]", "Removes duplicates."),
            print("add()", "Array.from(new Set([1]).add(2))", "[1,2]", "Adds a value."),
            print("has()", "new Set([1,2]).has(2)", true, "Checks membership."),
            print("delete()", "new Set([1,2]).delete(1)", true, "Removes a value."),
            print("size", "new Set([1,1,2]).size", 2, "Counts unique values.")
        ]),

    topic("Set Operations",
        "Modern set methods compare and combine sets.",
        [
            print("union()", "Array.from(new Set([1,2]).union(new Set([2,3])))", "[1,2,3]", "Combines values."),
            print("intersection()", "Array.from(new Set([1,2]).intersection(new Set([2,3])))", "[2]", "Finds common values."),
            print("difference()", "Array.from(new Set([1,2]).difference(new Set([2,3])))", "[1]", "Finds values unique to the first set."),
            print("symmetricDifference()", "Array.from(new Set([1,2]).symmetricDifference(new Set([2,3])))", "[1,3]", "Finds values in exactly one set."),
            print("isSubsetOf()", "new Set([1]).isSubsetOf(new Set([1,2]))", true, "Checks a subset."),
            print("isSupersetOf()", "new Set([1,2]).isSupersetOf(new Set([1]))", true, "Checks a superset."),
            print("isDisjointFrom()", "new Set([1]).isDisjointFrom(new Set([2]))", true, "Checks for no shared values.")
        ]),

    topic("WeakMap and WeakSet",
        "Weak collections support weakly held object keys or values.",
        [
            print("WeakMap.set()", "m.set(obj,10).get(obj)", 10, "Associates data with an object.", "let obj={};let m=new WeakMap();"),
            print("WeakMap.has()", "m.has(obj)", true, "Checks an object key.", "let obj={};let m=new WeakMap([[obj,1]]);"),
            print("WeakSet.add()", "s.add(obj).has(obj)", true, "Stores an object weakly.", "let obj={};let s=new WeakSet();"),
            print("WeakSet.delete()", "s.delete(obj)", true, "Removes an object.", "let obj={};let s=new WeakSet([obj]);")
        ]),

    topic("Iterators and Iterables",
        "Iterators return successive values and completion information.",
        [
            print("Symbol.iterator", "[1,2][Symbol.iterator]().next().value", 1, "Creates an array iterator."),
            print("Iterator done", "[1][Symbol.iterator]().next().done", false, "Checks iteration completion."),
            print("Set values()", "Array.from(new Set([1,2]).values())", "[1,2]", "Collects set values."),
            print("Set entries()", "Array.from(new Set([1,2]).entries())", "[[1,1],[2,2]]", "Collects set entry pairs."),
            ex("Set forEach()", "new Set([1,2]).forEach(console.log);", "Each value, repeated key and set object.", "Runs a callback for each set value.")
        ])
], "Advanced");

// ==================================================
// CHAPTER 29 - DATA STRUCTURES AND ALGORITHMS
// ==================================================

const chapter29 = chapter(29, "Data Structures and Algorithms", [

    topic("Stack",
        "A stack follows last-in first-out ordering.",
        [
            print("Stack push", "stack", "[10,20]", "Pushes onto the stack.", "let stack=[10];stack.push(20);"),
            print("Stack pop", "stack.pop()", 20, "Removes the top item.", "let stack=[10,20];"),
            print("Stack peek", "stack.at(-1)", 20, "Reads the top item.", "let stack=[10,20];")
        ]),

    topic("Queue",
        "A queue follows first-in first-out ordering.",
        [
            print("Enqueue", "queue", "[10,20]", "Adds an item.", "let queue=[10];queue.push(20);"),
            print("Dequeue", "queue.shift()", 10, "Removes the first item.", "let queue=[10,20];"),
            print("Front", "queue[0]", 10, "Reads the first item.", "let queue=[10,20];")
        ]),

    topic("Searching Algorithms",
        "Searching algorithms locate values in collections.",
        [
            ex("Linear search", "let a=[10,20,30];let target=20;let index=-1;\nfor(let i=0;i<a.length;i++){if(a[i]===target){index=i;break;}}\nconsole.log(index);", 1, "Checks values sequentially."),
            ex("Binary search", "let a=[10,20,30,40,50],target=40,l=0,r=a.length-1,result=-1;\nwhile(l<=r){let m=Math.floor((l+r)/2);if(a[m]===target){result=m;break;}if(a[m]<target)l=m+1;else r=m-1;}\nconsole.log(result);", 3, "Searches a sorted array by halving the range."),
            print("Built-in search", "[10,20,30].indexOf(30)", 2, "Finds an array index.")
        ]),

    topic("Sorting Algorithms",
        "Sorting algorithms arrange values in a chosen order.",
        [
            ex("Bubble sort", "let a=[3,1,2];\nfor(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++)if(a[j]>a[j+1])[a[j],a[j+1]]=[a[j+1],a[j]];\nconsole.log(a);", "[1,2,3]", "Swaps adjacent out-of-order items."),
            ex("Selection sort", "let a=[3,1,2];\nfor(let i=0;i<a.length;i++){let m=i;for(let j=i+1;j<a.length;j++)if(a[j]<a[m])m=j;[a[i],a[m]]=[a[m],a[i]];}\nconsole.log(a);", "[1,2,3]", "Selects the smallest remaining item."),
            ex("Insertion sort", "let a=[3,1,2];\nfor(let i=1;i<a.length;i++){let key=a[i],j=i-1;while(j>=0&&a[j]>key){a[j+1]=a[j];j--;}a[j+1]=key;}\nconsole.log(a);", "[1,2,3]", "Inserts values into a sorted prefix.")
        ]),

    topic("Recursion",
        "Recursive functions solve problems by calling themselves on smaller inputs.",
        [
            ex("Factorial", "function fact(n){return n<=1?1:n*fact(n-1);}\nconsole.log(fact(5));", 120, "Calculates factorial recursively."),
            ex("Fibonacci", "function fib(n){return n<2?n:fib(n-1)+fib(n-2);}\nconsole.log(fib(6));", 8, "Calculates a small Fibonacci value."),
            ex("Recursive sum", "function sum(n){return n===0?0:n+sum(n-1);}\nconsole.log(sum(5));", 15, "Sums positive integers.")
        ]),

    topic("Algorithm Complexity",
        "Complexity describes how resource requirements grow with input size.",
        [
            print("O(1)", "[10,20,30][0]", 10, "Accesses one array position."),
            ex("O(n)", "let s=0;for(const n of [1,2,3])s+=n;console.log(s);", 6, "Visits each input item once."),
            ex("O(n squared)", "let count=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)count++;console.log(count);", 9, "Visits every pair of positions.")
        ])
], "Advanced");

// ==================================================
// CHAPTER 30 - PRACTICE AND MINI PROJECTS
// ==================================================

const chapter30 = chapter(30, "Practice Programs and Mini Projects", [

    topic("Number Programs",
        "Number programs combine arithmetic, loops and conditions.",
        [
            ex("Prime check", "let n=7,prime=n>=2;for(let i=2;i*i<=n;i++)if(n%i===0)prime=false;console.log(prime);", true, "Tests divisibility."),
            ex("Factorial", "let f=1;for(let i=1;i<=5;i++)f*=i;console.log(f);", 120, "Multiplies consecutive integers."),
            ex("Digit sum", 'console.log([...String(123)].reduce((s,n)=>s+Number(n),0));', 6, "Adds digits.")
        ]),

    topic("String Programs",
        "String programs combine text-processing operations.",
        [
            print("Palindrome", '"madam"==="madam".split("").reverse().join("")', true, "Checks reversed text."),
            print("Reverse string", '"CodeBook".split("").reverse().join("")', "kooBedoC", "Reverses ASCII text."),
            print("Vowel count", '("CodeBook".match(/[aeiou]/gi)||[]).length', 4, "Counts vowels."),
            print("Word count", '"Learn JavaScript Today".trim().split(/\\s+/).length', 3, "Counts whitespace-separated words.")
        ]),

    topic("Array Programs",
        "Array programs solve common collection-processing tasks.",
        [
            print("Remove duplicates", "[...new Set([1,2,2,3])]", "[1,2,3]", "Keeps unique values."),
            print("Maximum", "Math.max(...[10,30,20])", 30, "Finds the largest number."),
            print("Average", "[10,20,30].reduce((a,b)=>a+b,0)/3", 20, "Calculates the mean."),
            print("Second largest", "[...new Set([10,30,20])].sort((a,b)=>b-a)[1]", 20, "Finds the second distinct largest value.")
        ]),

    topic("Calculator Projects",
        "Calculator interfaces read input and display computed results.",
        [
            browser("Addition calculator",
                '<input id="a" type="number" value="10"><input id="b" type="number" value="20"><button id="btn">Add</button><p id="out"></p>',
                'document.querySelector("#btn").onclick=()=>{let a=Number(document.querySelector("#a").value);let b=Number(document.querySelector("#b").value);document.querySelector("#out").textContent=a+b;};',
                "30 after clicking Add.", "Reads two inputs and adds them."),
            browser("Counter",
                '<button id="btn">Increase</button><p id="out">0</p>',
                'let count=0;document.querySelector("#btn").onclick=()=>document.querySelector("#out").textContent=++count;',
                "Counter increases on each click.", "Maintains counter state."),
            browser("Temperature converter",
                '<input id="c" type="number" value="0"><button id="btn">Convert</button><p id="out"></p>',
                'document.querySelector("#btn").onclick=()=>{let c=Number(document.querySelector("#c").value);document.querySelector("#out").textContent=c*9/5+32;};',
                "32 for zero Celsius.", "Converts Celsius to Fahrenheit.")
        ]),

    topic("Interactive Website Projects",
        "DOM and event handling can create interactive interface components.",
        [
            browser("To-do list",
                '<input id="task"><button id="add">Add</button><ul id="list"></ul>',
                'document.querySelector("#add").onclick=()=>{let input=document.querySelector("#task");if(!input.value.trim())return;let li=document.createElement("li");li.textContent=input.value;document.querySelector("#list").append(li);input.value="";};',
                "New task appears in the list.", "Creates list items from plain text."),
            browser("Theme switcher",
                '<button id="theme">Switch theme</button>',
                'let dark=false;document.querySelector("#theme").onclick=()=>{dark=!dark;document.body.style.background=dark?"#111827":"white";document.body.style.color=dark?"white":"black";};',
                "Switches between dark and light themes.", "Updates page colors."),
            browser("Live search",
                '<input id="search"><ul><li>Python</li><li>Java</li><li>JavaScript</li></ul>',
                'document.querySelector("#search").oninput=e=>{document.querySelectorAll("li").forEach(li=>li.hidden=!li.textContent.toLowerCase().includes(e.target.value.toLowerCase()));};',
                "Only matching items remain visible.", "Filters displayed content.")
        ]),

    topic("Complete Mini Projects",
        "Mini projects combine functions, state and user interaction.",
        [
            browser("Quiz application",
                '<h2>What is 5 + 5?</h2><button id="a">10</button><button id="b">15</button><p id="out"></p>',
                'document.querySelector("#a").onclick=()=>document.querySelector("#out").textContent="Correct";document.querySelector("#b").onclick=()=>document.querySelector("#out").textContent="Try again";',
                "Correct when 10 is selected.", "Checks a quiz answer."),
            browser("Student record",
                '<input id="name" placeholder="Sample name"><button id="add">Add</button><ul id="list"></ul>',
                'let students=[];document.querySelector("#add").onclick=()=>{let name=document.querySelector("#name").value.trim();if(!name)return;students.push(name);let list=document.querySelector("#list");list.replaceChildren();students.forEach(n=>{let li=document.createElement("li");li.textContent=n;list.append(li);});};',
                "Displays added sample student names.", "Stores and renders an in-memory collection."),
            browser("Digital clock",
                '<h2 id="clock"></h2>',
                'function update(){document.querySelector("#clock").textContent=new Date().toLocaleTimeString();}update();setInterval(update,1000);',
                "Current local time updated each second.", "Uses a repeating timer.")
        ])
], "Advanced");

// ==================================================
// COMPLETE JAVASCRIPT LESSON LIBRARY
// ==================================================

export const javascriptLessons = [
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

// ==================================================
// CHAPTER LIST
// ==================================================

export const javascriptChapters = [
    ...new Set(
        javascriptLessons.map(item => item.category)
    )
];

// ==================================================
// LIBRARY STATISTICS
// ==================================================

export const javascriptStatistics = {
    chapters: javascriptChapters.length,

    lessons: javascriptLessons.length,

    examples: javascriptLessons.reduce(
        (total, item) => total + item.examples.length,
        0
    ),

    duplicateIds:
        javascriptLessons.length -
        new Set(javascriptLessons.map(item => item.id)).size
};
