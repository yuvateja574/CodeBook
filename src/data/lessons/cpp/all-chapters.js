
/* =====================================================
   CODEBOOK - COMPLETE C++ PROGRAMMING LIBRARY
   25 CHAPTERS | 150 LESSONS
   Compatible with Notebook.jsx and ExampleViewer.jsx
   Standard: C++17 / C++20
===================================================== */

// =====================================================
// REUSABLE PROGRAM AND LESSON GENERATORS
// =====================================================

function program(body, headers = [], definitions = "") {
    const includes = [...new Set(["iostream", ...headers])]
        .map(h => `#include <${h}>`)
        .join("\n");

    return `${includes}

using namespace std;

${definitions ? definitions + "\n\n" : ""}int main() {
    ${body.replace(/\n/g, "\n    ")}

    return 0;
}`;
}

function ex(operator, syntax, body, output, working,
    headers = [], definitions = "",
    mistake = "Check syntax, types and valid input values.") {

    return {
        operator,
        title: operator,
        explanation: working,
        syntax,
        code: program(body, headers, definitions),
        output: String(output),
        working,
        mistake,
        practice: `Modify the ${operator} example and observe the result.`
    };
}

function chapter(number, category, level = "Beginner") {
    let count = 0;

    return function topic(title, explanation, examples, points = []) {
        count++;

        return {
            id: `cpp-${number}-${count}`,
            category,
            title,
            level,
            explanation,
            points: [
                explanation,
                ...points,
                "Study each individual example and its output."
            ],
            examples,
            interview: `Explain ${title} with a suitable C++ example.`,
            syntax: examples[0].syntax,
            code: examples[0].code,
            output: examples[0].output,
            practice: examples[0].practice
        };
    };
}

function binary(op, a, b, output, explanation) {
    return ex(
        op,
        `a ${op} b`,
        `int a = ${a}, b = ${b};\ncout << (a ${op} b);`,
        output,
        explanation
    );
}

// =====================================================
// CHAPTER 01 - C++ FUNDAMENTALS
// 6 LESSONS
// =====================================================

const t1 = chapter("01", "C++ Fundamentals");

const fundamentals = [

    t1("Introduction to C++",
        "C++ is a general-purpose language supporting procedural, object-oriented and generic programming.",
        [
            ex("Hello World", "cout << message;",
                'cout << "Hello, World!";',
                "Hello, World!",
                "The cout stream displays text on the console."),

            ex("Welcome", "cout << text;",
                'cout << "Welcome to CodeBook";',
                "Welcome to CodeBook",
                "A string literal is sent to the output stream.")
        ]),

    t1("Structure of a C++ Program",
        "A program contains headers, declarations, functions and executable statements.",
        [
            ex("main()", "int main()",
                'cout << "Program started";',
                "Program started",
                "Execution begins inside main.")
        ],
        ["iostream provides standard stream declarations.",
         "Returning zero indicates successful termination."]),

    t1("Compilation and Execution",
        "A compiler translates C++ source code into executable machine code.",
        [
            ex("Compilation", "g++ main.cpp -std=c++17 -o main",
                'cout << "Compilation successful";',
                "Compilation successful",
                "Compile the source file and execute the resulting program.")
        ],
        ["A compatible C++ compiler is required.",
         "Compilation and linking are separate stages."]),

    t1("Tokens and Keywords",
        "Tokens include keywords, identifiers, literals, operators and punctuation.",
        [
            ex("Tokens", "int number = 10;",
                "int number = 10;\ncout << number;",
                "10",
                "int is a keyword, number is an identifier and 10 is a literal.")
        ]),

    t1("Comments",
        "Comments document source code without affecting program execution.",
        [
            ex("//", "// Single-line comment",
                '// Display message\ncout << "Hello";',
                "Hello",
                "The single-line comment is ignored."),

            ex("/* */", "/* Block comment */",
                '/* Multiple\nlines */\ncout << "C++";',
                "C++",
                "A block comment can span several lines.")
        ]),

    t1("Namespaces",
        "Namespaces organize names and help prevent naming conflicts.",
        [
            ex("std", "std::cout",
                'std::cout << "Standard namespace";',
                "Standard namespace",
                "The scope resolution operator selects cout from std."),

            ex("Custom namespace", "namespace demo { }",
                "cout << demo::value;",
                "100",
                "The value belongs to the custom namespace.",
                [], "namespace demo { int value = 100; }")
        ])
];

// =====================================================
// CHAPTER 02 - VARIABLES AND DATA TYPES
// 6 LESSONS
// =====================================================

const t2 = chapter("02", "Variables and Data Types");

const dataTypes = [

    t2("Primitive Data Types",
        "Fundamental types represent integers, floating-point values, characters and Boolean values.",
        [
            ex("int", "int n = 25;",
                "int n = 25;\ncout << n;", "25",
                "int stores an integer."),

            ex("float", "float n = 3.5f;",
                "float n = 3.5f;\ncout << n;", "3.5",
                "float stores a floating-point value."),

            ex("double", "double n = 12.345;",
                "double n = 12.345;\ncout << n;", "12.345",
                "double provides floating-point precision."),

            ex("char", "char grade = 'A';",
                "char grade = 'A';\ncout << grade;", "A",
                "char represents a character value."),

            ex("bool", "bool valid = true;",
                "bool valid = true;\ncout << boolalpha << valid;",
                "true", "bool represents true or false.")
        ]),

    t2("Variables and Initialization",
        "Variables are named objects that hold values.",
        [
            ex("Declaration", "int n;",
                "int n;\nn = 20;\ncout << n;", "20",
                "The variable is assigned before being read."),

            ex("Initialization", "int n = 10;",
                "int n = 10;\ncout << n;", "10",
                "The variable receives an initial value."),

            ex("Brace initialization", "int n{30};",
                "int n{30};\ncout << n;", "30",
                "Brace initialization prevents many narrowing conversions.")
        ]),

    t2("Constants and Literals",
        "Constants restrict modification, while literals represent values directly.",
        [
            ex("const", "const int MAX = 100;",
                "const int MAX = 100;\ncout << MAX;", "100",
                "MAX cannot be reassigned."),

            ex("constexpr", "constexpr int n = 5 * 5;",
                "constexpr int n = 5 * 5;\ncout << n;", "25",
                "The initializer is a constant expression."),

            ex("Binary literal", "0b1010",
                "cout << 0b1010;", "10",
                "The binary literal represents decimal ten."),

            ex("Hexadecimal", "0xFF",
                "cout << 0xFF;", "255",
                "FF in hexadecimal equals 255.")
        ]),

    t2("Type Modifiers",
        "Type modifiers change integer type properties.",
        [
            ex("short", "short n = 100;",
                "short n = 100;\ncout << n;", "100",
                "short represents an integer type."),

            ex("long", "long n = 100000L;",
                "long n = 100000L;\ncout << n;", "100000",
                "long supports at least the required standard range."),

            ex("unsigned", "unsigned int n = 50;",
                "unsigned int n = 50;\ncout << n;", "50",
                "Unsigned integers represent non-negative values."),

            ex("long long", "long long n = 10000000000LL;",
                "long long n = 10000000000LL;\ncout << n;",
                "10000000000", "long long supports large integer values.")
        ]),

    t2("Type Conversion and Casting",
        "Conversions change values between compatible types.",
        [
            ex("Implicit", "double x = 10;",
                "double x = 10;\ncout << x;", "10",
                "The integer converts automatically to double."),

            ex("static_cast", "static_cast<double>(a)",
                "int a = 5, b = 2;\ncout << static_cast<double>(a) / b;",
                "2.5", "Casting enables floating-point division."),

            ex("Truncation", "static_cast<int>(3.9)",
                "cout << static_cast<int>(3.9);", "3",
                "Conversion to int discards the fractional part.")
        ]),

    t2("Auto, Decltype and Sizeof",
        "C++ supports type deduction and compile-time size queries.",
        [
            ex("auto", "auto n = 10;",
                "auto n = 10;\ncout << n;", "10",
                "The compiler deduces int."),

            ex("decltype", "decltype(a) b = 20;",
                "int a = 10;\ndecltype(a) b = 20;\ncout << b;",
                "20", "decltype obtains the declared type of a."),

            ex("sizeof", "sizeof(char)",
                "cout << sizeof(char);", "1",
                "A char occupies exactly one C++ byte.")
        ])
];

// =====================================================
// CHAPTER 03 - OPERATORS AND EXPRESSIONS
// 8 LESSONS
// =====================================================

const t3 = chapter("03", "Operators and Expressions");

const operators = [

    t3("Arithmetic Operators",
        "Arithmetic operators perform mathematical calculations.",
        [
            binary("+", 10, 3, 13, "Adds two operands."),
            binary("-", 10, 3, 7, "Subtracts the second operand."),
            binary("*", 10, 3, 30, "Multiplies two operands."),
            binary("/", 10, 3, 3, "Integer division truncates toward zero."),
            binary("%", 10, 3, 1, "Returns the integer remainder.")
        ]),

    t3("Relational Operators",
        "Relational operators compare values and produce Boolean results.",
        [
            binary("==", 10, 10, 1, "Checks equality."),
            binary("!=", 10, 5, 1, "Checks inequality."),
            binary(">", 10, 5, 1, "Checks greater than."),
            binary("<", 10, 5, 0, "Checks less than."),
            binary(">=", 10, 10, 1, "Checks greater than or equal."),
            binary("<=", 10, 5, 0, "Checks less than or equal.")
        ]),

    t3("Logical Operators",
        "Logical operators combine or negate conditions.",
        [
            binary("&&", 1, 0, 0, "Both conditions must be true."),
            binary("||", 1, 0, 1, "At least one condition must be true."),

            ex("!", "!a",
                "bool a = false;\ncout << !a;", "1",
                "Logical NOT reverses the truth value.")
        ]),

    t3("Assignment Operators",
        "Assignment operators store or update values.",
        [
            ["=", 5, 5],
            ["+=", 5, 15],
            ["-=", 5, 5],
            ["*=", 5, 50],
            ["/=", 5, 2],
            ["%=", 3, 1],
            ["&=", 3, 2],
            ["|=", 3, 11],
            ["^=", 3, 9],
            ["<<=", 1, 20],
            [">>=", 1, 5]
        ].map(([op, value, output]) =>
            ex(op, `a ${op} ${value};`,
                `int a = 10;\na ${op} ${value};\ncout << a;`,
                output, `The ${op} operator updates a.`)
        )),

    t3("Increment and Decrement",
        "Increment and decrement change a value by one.",
        [
            ["++a", "6 6"],
            ["a++", "5 6"],
            ["--a", "4 4"],
            ["a--", "5 4"]
        ].map(([op, output]) =>
            ex(op, op,
                `int a = 5;\nint b = ${op};\ncout << b << " " << a;`,
                output,
                "The first output is the expression result and the second is the updated value.")
        )),

    t3("Bitwise Operators",
        "Bitwise operators manipulate the binary representation of integers.",
        [
            binary("&", 5, 3, 1, "Bitwise AND."),
            binary("|", 5, 3, 7, "Bitwise OR."),
            binary("^", 5, 3, 6, "Bitwise XOR."),
            binary("<<", 5, 1, 10, "Left shift."),
            binary(">>", 5, 1, 2, "Right shift."),

            ex("~", "~value",
                "unsigned int n = 5;\ncout << ((~n) & 15u);",
                "10", "Complements the lowest four bits.")
        ]),

    t3("Conditional Operator",
        "The ternary operator selects one of two expressions.",
        [
            ex("?:", "condition ? a : b",
                "int a = 10, b = 20;\ncout << (a > b ? a : b);",
                "20", "The false condition selects b."),

            ex("Even or Odd", "n % 2 == 0 ? ... : ...",
                'int n = 7;\ncout << (n % 2 == 0 ? "Even" : "Odd");',
                "Odd", "The remainder determines the selected string.")
        ]),

    t3("Special Operators and Precedence",
        "Special operators access members, addresses and expression properties.",
        [
            ex("sizeof", "sizeof(char)",
                "cout << sizeof(char);", "1",
                "Returns the size in bytes."),

            ex("&", "&variable",
                "int n = 10;\nint* p = &n;\ncout << (p == &n);",
                "1", "Obtains the address of n."),

            ex("*", "*pointer",
                "int n = 10;\nint* p = &n;\ncout << *p;",
                "10", "Dereferences the pointer."),

            ex("::", "std::cout",
                'std::cout << "Scope";', "Scope",
                "Selects a name from a specified scope."),

            ex(".", "object.member",
                "struct Item { int value; };\nItem x{10};\ncout << x.value;",
                "10", "Accesses an object member."),

            ex("->", "pointer->member",
                "struct Item { int value; };\nItem x{20};\nItem* p = &x;\ncout << p->value;",
                "20", "Accesses a member through a pointer."),

            ex("Comma", "(a = 5, a + 2)",
                "int a = 0;\nint b = (a = 5, a + 2);\ncout << b;",
                "7", "Evaluates the left expression before the right."),

            ex("Precedence", "2 + 3 * 4",
                'cout << 2 + 3 * 4 << "\\n" << (2 + 3) * 4;',
                "14\n20", "Parentheses change expression grouping.")
        ])
];

// =====================================================
// CHAPTER 04 - INPUT AND OUTPUT
// 4 LESSONS
// =====================================================

const t4 = chapter("04", "Input and Output");

const inputOutput = [

    t4("Cout Output Stream",
        "cout writes formatted data to standard output.",
        [
            ex("cout", "cout << value;",
                'cout << "Hello C++";', "Hello C++",
                "The insertion operator sends data to cout."),

            ex("Multiple values", "cout << a << b;",
                'cout << 10 << " " << 20;', "10 20",
                "Several insertion operations can be chained."),

            ex("endl", "cout << endl;",
                'cout << "Hello" << endl << "World";',
                "Hello\nWorld",
                "endl inserts a newline and flushes the stream.")
        ]),

    t4("Cin Input Stream",
        "cin reads formatted values from standard input.",
        [
            ex("Integer", "cin >> n;",
                "int n;\nif (cin >> n) cout << n;",
                "Input: 25\nOutput: 25",
                "The extraction operator reads an integer."),

            ex("Multiple inputs", "cin >> a >> b;",
                "int a, b;\nif (cin >> a >> b) cout << a + b;",
                "Input: 10 20\nOutput: 30",
                "Two integers are extracted and added.")
        ]),

    t4("Getline Function",
        "getline reads an entire line including spaces.",
        [
            ex("getline()", "getline(cin, text);",
                "string text;\nif (getline(cin, text)) cout << text;",
                "Input: Hello C++\nOutput: Hello C++",
                "The complete input line is stored.",
                ["string"])
        ]),

    t4("Output Formatting",
        "Stream manipulators control the presentation of output.",
        [
            ex("setprecision()", "setprecision(2)",
                "cout << fixed << setprecision(2) << 3.14159;",
                "3.14", "Displays two decimal places.",
                ["iomanip"]),

            ex("setw()", "setw(5)",
                'cout << "|" << setw(5) << 10 << "|";',
                "|   10|", "Sets a minimum field width.",
                ["iomanip"]),

            ex("setfill()", "setfill('0')",
                "cout << setfill('0') << setw(5) << 25;",
                "00025", "Pads the field with zeros.",
                ["iomanip"]),

            ex("boolalpha", "cout << boolalpha",
                "cout << boolalpha << true;",
                "true", "Displays Boolean values as words.")
        ])
];

// =====================================================
// CHAPTER 05 - CONDITIONAL STATEMENTS
// 5 LESSONS
// =====================================================

const t5 = chapter("05", "Conditional Statements");

const conditions = [

    t5("If Statement",
        "The if statement executes code when its condition is true.",
        [
            ex("if", "if (condition) { }",
                'int n = 10;\nif (n > 0) cout << "Positive";',
                "Positive", "The condition evaluates to true.")
        ]),

    t5("If Else Statement",
        "If else selects one of two branches.",
        [
            ex("if-else", "if (condition) { } else { }",
                'int n = 7;\nif (n % 2 == 0) cout << "Even";\nelse cout << "Odd";',
                "Odd", "The false condition selects else.")
        ]),

    t5("Else If Ladder",
        "An else-if ladder checks conditions in order.",
        [
            ex("else if", "else if (condition)",
                'int marks = 85;\nif (marks >= 90) cout << "A+";\nelse if (marks >= 80) cout << "A";\nelse cout << "B";',
                "A", "The first matching branch executes.")
        ]),

    t5("Nested If",
        "Nested conditions place an if statement inside another.",
        [
            ex("Nested", "if (a) { if (b) { } }",
                'int n = 12;\nif (n > 0) {\n    if (n % 2 == 0) cout << "Positive Even";\n}',
                "Positive Even", "Both conditions are true.")
        ]),

    t5("Switch Statement",
        "Switch selects a branch using an integral or enumeration value.",
        [
            ex("case", "switch (value)",
                'int day = 2;\nswitch(day) {\ncase 1: cout << "Monday"; break;\ncase 2: cout << "Tuesday"; break;\ndefault: cout << "Invalid";\n}',
                "Tuesday", "Case two matches."),

            ex("default", "default: statements;",
                'int n = 9;\nswitch(n) {\ncase 1: cout << "One"; break;\ndefault: cout << "Other";\n}',
                "Other", "No case matches.")
        ])
];

// =====================================================
// CHAPTER 06 - LOOPS AND CONTROL STATEMENTS
// 6 LESSONS
// =====================================================

const t6 = chapter("06", "Loops and Control Statements");

const loops = [

    t6("For Loop",
        "A for loop combines initialization, condition and update.",
        [
            ex("Ascending", "for (int i=1; i<=5; i++)",
                'for(int i=1;i<=5;i++) cout << i << " ";',
                "1 2 3 4 5", "The counter increases."),

            ex("Descending", "for (int i=5; i>=1; i--)",
                'for(int i=5;i>=1;i--) cout << i << " ";',
                "5 4 3 2 1", "The counter decreases.")
        ]),

    t6("While Loop",
        "A while loop checks its condition before each iteration.",
        [
            ex("while", "while (condition)",
                'int i=1;\nwhile(i<=5) { cout << i << " "; i++; }',
                "1 2 3 4 5", "The loop stops when i exceeds five.")
        ]),

    t6("Do While Loop",
        "A do-while loop executes at least once.",
        [
            ex("do-while", "do { } while(condition);",
                'int i=1;\ndo { cout << i << " "; i++; } while(i<=3);',
                "1 2 3", "The condition is checked after the body.")
        ]),

    t6("Nested Loops",
        "An inner loop executes for each outer-loop iteration.",
        [
            ex("Triangle", "for (...) { for (...) { } }",
                'for(int i=1;i<=3;i++) {\n    for(int j=1;j<=i;j++) cout << "*";\n    cout << "\\n";\n}',
                "*\n**\n***", "The inner loop controls the row length.")
        ]),

    t6("Range-Based For Loop",
        "Range-based loops traverse elements directly.",
        [
            ex("Array", "for (int n : array)",
                'int a[]={10,20,30};\nfor(int n:a) cout << n << " ";',
                "10 20 30", "Each element is copied into n."),

            ex("Reference", "for (auto& n : array)",
                'int a[]={1,2,3};\nfor(auto& n:a) n*=2;\nfor(int n:a) cout << n << " ";',
                "2 4 6", "References allow modification of original elements.")
        ]),

    t6("Break, Continue and Goto",
        "Control statements change the normal flow of execution.",
        [
            ex("break", "break;",
                'for(int i=1;i<=5;i++) {\n    if(i==3) break;\n    cout << i << " ";\n}',
                "1 2", "Terminates the loop."),

            ex("continue", "continue;",
                'for(int i=1;i<=5;i++) {\n    if(i==3) continue;\n    cout << i << " ";\n}',
                "1 2 4 5", "Skips one iteration."),

            ex("goto", "goto finish;",
                'goto finish;\ncout << "Skipped";\nfinish:\ncout << "Completed";',
                "Completed", "Transfers control to a label.")
        ])
];

// =====================================================
// CHAPTER 07 - ARRAYS
// 6 LESSONS
// =====================================================

const t7 = chapter("07", "Arrays");

const arrays = [

    t7("Array Fundamentals",
        "Arrays contain a fixed number of elements of the same type.",
        [
            ex("Creation", "int a[3] = {10,20,30};",
                "int a[3]={10,20,30};\ncout << a[0];",
                "10", "Index zero accesses the first element.")
        ]),

    t7("Array Initialization",
        "Initializer lists provide starting values.",
        [
            ex("Complete", "int a[]={1,2,3};",
                "int a[]={1,2,3};\ncout << a[2];",
                "3", "The array length is deduced."),

            ex("Partial", "int a[5]={1,2};",
                "int a[5]={1,2};\ncout << a[4];",
                "0", "Remaining elements are zero-initialized.")
        ]),

    t7("Array Traversal",
        "Traversal visits array elements in sequence.",
        [
            ex("Forward", "for(int i=0;i<n;i++)",
                'int a[]={10,20,30};\nfor(int i=0;i<3;i++) cout << a[i] << " ";',
                "10 20 30", "Visits every valid index."),

            ex("Reverse", "for(int i=n-1;i>=0;i--)",
                'int a[]={10,20,30};\nfor(int i=2;i>=0;i--) cout << a[i] << " ";',
                "30 20 10", "Visits elements in reverse order.")
        ]),

    t7("Array Calculations",
        "Array elements can be processed to calculate statistics.",
        [
            ex("Sum", "sum += value;",
                "int a[]={10,20,30},sum=0;\nfor(int n:a) sum+=n;\ncout << sum;",
                "60", "Accumulates all values."),

            ex("Average", "sum / count",
                "int a[]={10,20,30},sum=0;\nfor(int n:a) sum+=n;\ncout << sum/3.0;",
                "20", "Divides the total by the element count."),

            ex("Maximum", "max_element(begin(a),end(a))",
                "int a[]={10,50,20};\ncout << *max_element(begin(a),end(a));",
                "50", "Finds the largest element.",
                ["algorithm","iterator"])
        ]),

    t7("Two-Dimensional Arrays",
        "Two-dimensional arrays organize elements into rows and columns.",
        [
            ex("Matrix", "int a[2][2];",
                'int a[2][2]={{1,2},{3,4}};\nfor(auto& row:a) {\n    for(int n:row) cout << n << " ";\n    cout << "\\n";\n}',
                "1 2\n3 4", "Nested loops traverse the matrix.")
        ]),

    t7("Standard Array Container",
        "std::array provides a fixed-size container with STL-compatible methods.",
        [
            ex("size()", "a.size()",
                "array<int,3> a{10,20,30};\ncout << a.size();",
                "3", "Returns the element count.", ["array"]),

            ex("at()", "a.at(1)",
                "array<int,3> a{10,20,30};\ncout << a.at(1);",
                "20", "Accesses an element with bounds checking.", ["array"]),

            ex("fill()", "a.fill(5);",
                'array<int,3> a{};\na.fill(5);\nfor(int n:a) cout << n << " ";',
                "5 5 5", "Assigns a value to every element.", ["array"]),

            ex("front()", "a.front()",
                "array<int,3> a{10,20,30};\ncout << a.front();",
                "10", "Returns the first element.", ["array"]),

            ex("back()", "a.back()",
                "array<int,3> a{10,20,30};\ncout << a.back();",
                "30", "Returns the last element.", ["array"])
        ])
];

// =====================================================
// CHAPTER 08 - STRINGS AND STRING METHODS
// 8 LESSONS
// =====================================================

const t8 = chapter("08", "Strings and String Methods");

function strEx(name, syntax, body, output, working) {
    return ex(name, syntax, body, output, working, ["string"]);
}

const strings = [

    t8("String Fundamentals",
        "std::string represents a dynamically sized character sequence.",
        [
            strEx("Creation", 'string s="Hello";',
                'string s="Hello";\ncout << s;',
                "Hello", "Creates a string object."),

            strEx("Concatenation", "a + b",
                'string a="Hello ",b="C++";\ncout << a+b;',
                "Hello C++", "Combines two strings."),

            strEx("Repeated characters", "string(5,'A')",
                "string s(5,'A');\ncout << s;",
                "AAAAA", "Creates five repeated characters.")
        ]),

    t8("String Size and Capacity",
        "String methods report or manage the size of a character sequence.",
        [
            strEx("length()", "s.length()",
                'string s="Hello";\ncout << s.length();',
                "5", "Returns the character count."),

            strEx("size()", "s.size()",
                'string s="CodeBook";\ncout << s.size();',
                "8", "Returns the string size."),

            strEx("empty()", "s.empty()",
                "string s;\ncout << boolalpha << s.empty();",
                "true", "Checks whether the string has no characters."),

            strEx("capacity()", "s.capacity()",
                'string s="Hello";\ncout << (s.capacity()>=s.size());',
                "1", "Capacity is at least the current size."),

            strEx("reserve()", "s.reserve(100);",
                "string s;\ns.reserve(100);\ncout << (s.capacity()>=100);",
                "1", "Requests sufficient storage."),

            strEx("resize()", "s.resize(3);",
                'string s="Hello";\ns.resize(3);\ncout << s;',
                "Hel", "Changes the number of characters."),

            strEx("max_size()", "s.max_size()",
                "string s;\ncout << (s.max_size()>0);",
                "1", "Reports an implementation-dependent maximum."),

            strEx("shrink_to_fit()", "s.shrink_to_fit();",
                'string s="Hello";\ns.reserve(100);\ns.shrink_to_fit();\ncout << s;',
                "Hello", "Requests reduced unused capacity.")
        ]),

    t8("String Element Access",
        "Characters can be accessed by position.",
        [
            strEx("[]", "s[0]",
                'string s="Hello";\ncout << s[0];',
                "H", "Accesses the first character."),

            strEx("at()", "s.at(1)",
                'string s="Hello";\ncout << s.at(1);',
                "e", "Provides checked access."),

            strEx("front()", "s.front()",
                'string s="Hello";\ncout << s.front();',
                "H", "Returns the first character."),

            strEx("back()", "s.back()",
                'string s="Hello";\ncout << s.back();',
                "o", "Returns the last character."),

            strEx("data()", "s.data()",
                'string s="Hello";\ncout << s.data();',
                "Hello", "Returns a pointer to the character storage."),

            strEx("c_str()", "s.c_str()",
                'string s="Hello";\ncout << s.c_str();',
                "Hello", "Provides a null-terminated character sequence.")
        ]),

    t8("Adding and Assigning Strings",
        "String modifiers add or replace stored characters.",
        [
            strEx("append()", "s.append(text);",
                'string s="Hello ";\ns.append("C++");\ncout << s;',
                "Hello C++", "Appends another string."),

            strEx("push_back()", "s.push_back('!');",
                'string s="Hello";\ns.push_back(\'!\');\ncout << s;',
                "Hello!", "Appends one character."),

            strEx("insert()", "s.insert(position,text);",
                'string s="Hllo";\ns.insert(1,"e");\ncout << s;',
                "Hello", "Inserts text at the given position."),

            strEx("assign()", "s.assign(text);",
                'string s="Old";\ns.assign("New");\ncout << s;',
                "New", "Replaces the string contents."),

            strEx("+=", "s += text;",
                'string s="Code";\ns+="Book";\ncout << s;',
                "CodeBook", "Appends characters using an operator.")
        ]),

    t8("Removing and Replacing Strings",
        "String modifiers remove or replace character ranges.",
        [
            strEx("erase()", "s.erase(1,2);",
                'string s="Hello";\ns.erase(1,2);\ncout << s;',
                "Hlo", "Removes two characters starting at index one."),

            strEx("pop_back()", "s.pop_back();",
                'string s="Hello!";\ns.pop_back();\ncout << s;',
                "Hello", "Removes the final character."),

            strEx("clear()", "s.clear();",
                'string s="Hello";\ns.clear();\ncout << s.size();',
                "0", "Removes all characters."),

            strEx("replace()", "s.replace(0,3,text);",
                'string s="Old Book";\ns.replace(0,3,"New");\ncout << s;',
                "New Book", "Replaces the selected character range."),

            strEx("swap()", "a.swap(b);",
                'string a="One",b="Two";\na.swap(b);\ncout << a;',
                "Two", "Exchanges the contents of two strings.")
        ]),

    t8("String Searching",
        "Search methods locate characters and substrings.",
        [
            strEx("find()", "s.find(text)",
                'string s="Hello World";\ncout << s.find("World");',
                "6", "Finds the first matching substring."),

            strEx("rfind()", "s.rfind(text)",
                'string s="abcabc";\ncout << s.rfind("abc");',
                "3", "Finds the last matching substring."),

            strEx("find_first_of()", "s.find_first_of(chars)",
                'string s="Hello";\ncout << s.find_first_of("aeiou");',
                "1", "Finds the first character from a set."),

            strEx("find_last_of()", "s.find_last_of(chars)",
                'string s="Hello";\ncout << s.find_last_of("aeiou");',
                "4", "Finds the last matching character."),

            strEx("find_first_not_of()", "s.find_first_not_of(chars)",
                'string s="aaabc";\ncout << s.find_first_not_of("a");',
                "3", "Finds the first character outside the set."),

            strEx("find_last_not_of()", "s.find_last_not_of(chars)",
                'string s="abcaa";\ncout << s.find_last_not_of("a");',
                "2", "Finds the last character outside the set."),

            strEx("npos", "s.find(text)==string::npos",
                'string s="Hello";\ncout << (s.find("XYZ")==string::npos);',
                "1", "Checks whether a search failed.")
        ]),

    t8("Substring and Comparison",
        "String operations extract and compare character sequences.",
        [
            strEx("substr()", "s.substr(0,4)",
                'string s="CodeBook";\ncout << s.substr(0,4);',
                "Code", "Extracts a substring."),

            strEx("compare()", "a.compare(b)",
                'string a="Hello",b="Hello";\ncout << a.compare(b);',
                "0", "Zero indicates equal strings."),

            strEx("copy()", "s.copy(buffer,count,pos)",
                'string s="Hello";\nchar b[4]{};\ns.copy(b,3,0);\ncout << b;',
                "Hel", "Copies characters into a destination buffer."),

            strEx("starts_with() C++20", "s.starts_with(text)",
                'string s="CodeBook";\ncout << s.starts_with("Code");',
                "1", "Checks the string prefix."),

            strEx("ends_with() C++20", "s.ends_with(text)",
                'string s="CodeBook";\ncout << s.ends_with("Book");',
                "1", "Checks the string suffix.")
        ]),

    t8("String Conversion Functions",
        "Standard functions convert between numeric values and strings.",
        [
            strEx("to_string()", "to_string(100)",
                "cout << to_string(100);",
                "100", "Converts an integer to text."),

            strEx("stoi()", "stoi(text)",
                'cout << stoi("123")+1;',
                "124", "Converts text to int."),

            strEx("stol()", "stol(text)",
                'cout << stol("10000");',
                "10000", "Converts text to long."),

            strEx("stoll()", "stoll(text)",
                'cout << stoll("10000000000");',
                "10000000000", "Converts text to long long."),

            strEx("stof()", "stof(text)",
                'cout << stof("3.5");',
                "3.5", "Converts text to float."),

            strEx("stod()", "stod(text)",
                'cout << stod("12.75");',
                "12.75", "Converts text to double."),

            strEx("stold()", "stold(text)",
                'cout << stold("2.5");',
                "2.5", "Converts text to long double."),

            strEx("stoul()", "stoul(text)",
                'cout << stoul("100");',
                "100", "Converts text to unsigned long."),

            strEx("stoull()", "stoull(text)",
                'cout << stoull("10000000000");',
                "10000000000", "Converts text to unsigned long long.")
        ])
];

// =====================================================
// CHAPTER 09 - FUNCTIONS
// 7 LESSONS
// =====================================================

const t9 = chapter("09", "Functions");

const functions = [

    t9("Function Fundamentals",
        "Functions divide programs into reusable units.",
        [
            ex("Function", "void greet()",
                "greet();", "Hello",
                "main calls the greet function.",
                [], 'void greet(){ cout << "Hello"; }')
        ]),

    t9("Parameters and Arguments",
        "Parameters receive values supplied by function calls.",
        [
            ex("Parameters", "int add(int a,int b)",
                "cout << add(10,20);", "30",
                "Arguments initialize the parameters.",
                [], "int add(int a,int b){ return a+b; }")
        ]),

    t9("Return Values",
        "Functions return results to their callers.",
        [
            ex("return", "return n*n;",
                "cout << square(5);", "25",
                "The function returns the square.",
                [], "int square(int n){ return n*n; }")
        ]),

    t9("Pass by Value",
        "Value parameters receive copies of arguments.",
        [
            ex("Value", "void change(int n)",
                "int n=10;\nchange(n);\ncout << n;",
                "10", "Only the copied parameter changes.",
                [], "void change(int n){ n=100; }")
        ]),

    t9("Pass by Reference",
        "Reference parameters provide access to the original object.",
        [
            ex("Reference", "void change(int& n)",
                "int n=10;\nchange(n);\ncout << n;",
                "100", "The original integer changes.",
                [], "void change(int& n){ n=100; }")
        ]),

    t9("Default Arguments",
        "Default arguments supply values when callers omit arguments.",
        [
            ex("Default", "int add(int a,int b=5)",
                "cout << add(10);", "15",
                "The second argument defaults to five.",
                [], "int add(int a,int b=5){ return a+b; }")
        ]),

    t9("Function Overloading and Inline Functions",
        "Overloading provides multiple signatures, while inline supports special definition rules.",
        [
            ex("Overloading", "add(int,int), add(double,double)",
                'cout << add(2,3) << "\\n" << add(2.5,3.5);',
                "5\n6", "Overload resolution selects a compatible function.",
                [], "int add(int a,int b){return a+b;}\ndouble add(double a,double b){return a+b;}"),

            ex("inline", "inline int square(int n)",
                "cout << square(4);", "16",
                "inline does not guarantee machine-code inlining.",
                [], "inline int square(int n){return n*n;}")
        ])
];

// =====================================================
// CHAPTER 10 - RECURSION
// 4 LESSONS
// =====================================================

const t10 = chapter("10", "Recursion", "Intermediate");

const recursion = [

    t10("Recursion Fundamentals",
        "A recursive function calls itself until a base case is reached.",
        [
            ex("Countdown", "count(n-1);",
                "count(3);", "3 2 1",
                "Each call decreases n.",
                [], 'void count(int n){if(n<=0)return;cout<<n<<" ";count(n-1);}')
        ]),

    t10("Recursive Factorial",
        "Factorial multiplies the positive integers up to n.",
        [
            ex("Factorial", "n*fact(n-1)",
                "cout << fact(5);", "120",
                "Recursive results are multiplied while returning.",
                [], "int fact(int n){return n<=1?1:n*fact(n-1);}")
        ]),

    t10("Recursive Fibonacci",
        "Each Fibonacci number is the sum of its two predecessors.",
        [
            ex("Fibonacci", "fib(n-1)+fib(n-2)",
                "cout << fib(7);", "13",
                "Smaller recursive calls calculate the result.",
                [], "int fib(int n){return n<=1?n:fib(n-1)+fib(n-2);}")
        ]),

    t10("Recursive GCD",
        "The Euclidean algorithm calculates the greatest common divisor.",
        [
            ex("GCD", "gcd(b,a%b)",
                "cout << gcdValue(48,18);", "6",
                "The remainder decreases until it reaches zero.",
                [], "int gcdValue(int a,int b){return b==0?a:gcdValue(b,a%b);}")
        ])
];

// =====================================================
// CHAPTER 11 - POINTERS AND REFERENCES
// 7 LESSONS
// =====================================================

const t11 = chapter("11", "Pointers and References", "Intermediate");

const pointers = [

    t11("Pointer Fundamentals",
        "Pointers represent addresses of objects or functions.",
        [
            ex("Pointer", "int* p=&n;",
                "int n=10;\nint* p=&n;\ncout << *p;",
                "10", "Dereferencing accesses n.")
        ]),

    t11("Address and Dereference",
        "Address and dereference operators connect pointers to objects.",
        [
            ex("&", "&n",
                "int n=10;\nint* p=&n;\ncout << (p==&n);",
                "1", "Obtains the address."),

            ex("*", "*p=20;",
                "int n=10;\nint* p=&n;\n*p=20;\ncout << n;",
                "20", "Modifies the original object.")
        ]),

    t11("Null Pointers",
        "nullptr represents a null pointer value.",
        [
            ex("nullptr", "int* p=nullptr;",
                'int* p=nullptr;\nif(!p) cout << "Null";',
                "Null", "The pointer is checked before use.")
        ]),

    t11("Pointer Arithmetic",
        "Pointer arithmetic moves between elements of the same array.",
        [
            ex("Addition", "*(p+1)",
                "int a[]={10,20,30};\nint* p=a;\ncout << *(p+1);",
                "20", "Advances to the next element."),

            ex("Subtraction", "p-1",
                "int a[]={10,20,30};\nint* p=&a[2];\ncout << *(p-1);",
                "20", "Moves to the preceding element.")
        ]),

    t11("Double Pointers",
        "A pointer can refer to another pointer.",
        [
            ex("**", "int** q=&p;",
                "int n=50;\nint* p=&n;\nint** q=&p;\ncout << **q;",
                "50", "Two dereferences reach the integer.")
        ]),

    t11("References",
        "A reference acts as an alias for an existing object.",
        [
            ex("Reference", "int& r=n;",
                "int n=10;\nint& r=n;\nr=30;\ncout << n;",
                "30", "Changing the reference changes n."),

            ex("const reference", "const int& r=n;",
                "int n=10;\nconst int& r=n;\ncout << r;",
                "10", "The reference provides read-only access.")
        ]),

    t11("Function Pointers",
        "Function pointers refer to functions with compatible signatures.",
        [
            ex("Function pointer", "int (*p)(int,int)",
                "int (*p)(int,int)=add;\ncout << p(10,20);",
                "30", "Calls add through a pointer.",
                [], "int add(int a,int b){return a+b;}")
        ])
];

// =====================================================
// CHAPTER 12 - CLASSES AND OBJECTS
// 8 LESSONS
// =====================================================

const t12 = chapter("12", "Classes and Objects", "Intermediate");

const classes = [

    t12("Introduction to OOP",
        "Object-oriented programming organizes state and behavior into objects.",
        [
            ex("Object", "Student s;",
                "Student s;\ns.display();", "Student",
                "An object invokes its member function.",
                [], 'class Student{public:void display(){cout<<"Student";}};')
        ]),

    t12("Class Declaration",
        "A class defines members and their access permissions.",
        [
            ex("class", "class Student { };",
                "Student s;\ns.id=101;\ncout << s.id;",
                "101", "The class defines an integer member.",
                [], "class Student{public:int id;};")
        ]),

    t12("Creating Objects",
        "Objects are instances of class types.",
        [
            ex("Multiple objects", "Student a,b;",
                'Student a{101},b{102};\ncout << a.id << " " << b.id;',
                "101 102", "Each object has its own member value.",
                [], "struct Student{int id;};")
        ]),

    t12("Access Specifiers",
        "public, private and protected control member accessibility.",
        [
            ex("public", "public: int n;",
                "Demo d;\ncout << d.n;", "10",
                "Public members are accessible from outside.",
                [], "class Demo{public:int n=10;};"),

            ex("private", "private: int n;",
                "Demo d;\ncout << d.get();", "20",
                "A public member function accesses private state.",
                [], "class Demo{private:int n=20;public:int get(){return n;}};"),

            ex("protected", "protected: int n;",
                "Child c;\ncout << c.get();", "30",
                "A derived class accesses a protected member.",
                [], "class Base{protected:int n=30;};\nclass Child:public Base{public:int get(){return n;}};")
        ]),

    t12("Member Functions",
        "Member functions implement behavior associated with a class.",
        [
            ex("Method", "void display()",
                "Student s;\ns.display();", "Hello",
                "Calls a member function.",
                [], 'class Student{public:void display(){cout<<"Hello";}};')
        ]),

    t12("This Pointer",
        "this points to the current object in a non-static member function.",
        [
            ex("this", "this->value=value;",
                "Demo d;\nd.set(50);\ncout << d.value;",
                "50", "Distinguishes a member from a parameter.",
                [], "class Demo{public:int value=0;void set(int value){this->value=value;}};")
        ]),

    t12("Static Members",
        "Static data members belong to the class rather than individual objects.",
        [
            ex("Static variable", "inline static int count=0;",
                "Demo a,b;\ncout << Demo::count;",
                "2", "Both objects update the shared counter.",
                [], "class Demo{public:inline static int count=0;Demo(){count++;}};"),

            ex("Static function", "static int get()",
                "cout << Demo::get();", "100",
                "Calls a function without creating an object.",
                [], "class Demo{public:static int get(){return 100;}};")
        ]),

    t12("Friend Functions",
        "A friend function can access private and protected class members.",
        [
            ex("friend", "friend int get(Demo);",
                "Demo d;\ncout << get(d);", "50",
                "Friendship grants access to private state.",
                [], "class Demo{int n=50;friend int get(Demo);};\nint get(Demo d){return d.n;}")
        ])
];

// =====================================================
// CHAPTER 13 - CONSTRUCTORS AND DESTRUCTORS
// 6 LESSONS
// =====================================================

const t13 = chapter("13", "Constructors and Destructors", "Intermediate");

const constructors = [

    t13("Default Constructor",
        "A default constructor can initialize an object without arguments.",
        [
            ex("Default", "Demo()",
                "Demo d;\ncout << d.n;", "10",
                "The constructor initializes n.",
                [], "class Demo{public:int n;Demo():n(10){}};")
        ]),

    t13("Parameterized Constructor",
        "Parameterized constructors receive initialization arguments.",
        [
            ex("Parameterized", "Demo(int x)",
                "Demo d(50);\ncout << d.n;", "50",
                "The argument initializes the member.",
                [], "class Demo{public:int n;Demo(int x):n(x){}};")
        ]),

    t13("Copy Constructor",
        "A copy constructor initializes an object from another object.",
        [
            ex("Copy", "Demo(const Demo& other)",
                "Demo a(25);\nDemo b(a);\ncout << b.n;",
                "25", "The new object copies the member.",
                [], "class Demo{public:int n;Demo(int x):n(x){}Demo(const Demo& d):n(d.n){}};")
        ]),

    t13("Move Constructor",
        "Move constructors can transfer resources from another object.",
        [
            ex("Move", "Demo(Demo&& other)",
                "Demo a(50);\nDemo b(move(a));\ncout << b.n;",
                "50", "The move constructor transfers the stored value.",
                ["utility"],
                "class Demo{public:int n;Demo(int x):n(x){}Demo(Demo&& d) noexcept:n(d.n){d.n=0;}};")
        ]),

    t13("Constructor Overloading",
        "A class can define multiple constructor signatures.",
        [
            ex("Overloaded constructors", "Demo(), Demo(int)",
                'Demo a,b(20);\ncout << a.n << " " << b.n;',
                "0 20", "Different arguments select different constructors.",
                [], "class Demo{public:int n;Demo():n(0){}Demo(int x):n(x){}};")
        ]),

    t13("Destructor",
        "A destructor runs when an object's lifetime ends.",
        [
            ex("Destructor", "~Demo()",
                '{ Demo d; }\ncout << "Finished";',
                "Destroyed\nFinished",
                "The destructor runs when the block ends.",
                [], 'class Demo{public:~Demo(){cout<<"Destroyed\\n";}};')
        ])
];

// =====================================================
// CHAPTER 14 - INHERITANCE
// 6 LESSONS
// =====================================================

const t14 = chapter("14", "Inheritance", "Intermediate");

const inheritance = [

    t14("Single Inheritance",
        "A derived class inherits from one base class.",
        [
            ex("Single", "class Child:public Base",
                "Child c;\nc.show();", "Base",
                "The child uses an inherited member.",
                [], 'class Base{public:void show(){cout<<"Base";}};\nclass Child:public Base{};')
        ]),

    t14("Multilevel Inheritance",
        "A class inherits through a chain of base classes.",
        [
            ex("Multilevel", "class C:public B",
                "C obj;\ncout << obj.n;", "10",
                "C inherits a member originally defined in A.",
                [], "class A{public:int n=10;};\nclass B:public A{};\nclass C:public B{};")
        ]),

    t14("Multiple Inheritance",
        "A derived class can inherit from multiple base classes.",
        [
            ex("Multiple", "class C:public A,public B",
                "C obj;\ncout << obj.a+obj.b;", "30",
                "Members from both bases are accessible.",
                [], "class A{public:int a=10;};\nclass B{public:int b=20;};\nclass C:public A,public B{};")
        ]),

    t14("Hierarchical Inheritance",
        "Multiple derived classes share a common base class.",
        [
            ex("Hierarchical", "class B:public A",
                'B b;\nC c;\ncout << b.n << " " << c.n;',
                "10 10", "Both derived classes inherit from A.",
                [], "class A{public:int n=10;};\nclass B:public A{};\nclass C:public A{};")
        ]),

    t14("Hybrid and Virtual Inheritance",
        "Virtual inheritance can provide one shared base subobject in a diamond hierarchy.",
        [
            ex("Virtual base", "class B:virtual public A",
                "D d;\ncout << d.n;", "50",
                "Virtual inheritance avoids duplicate A subobjects.",
                [], "class A{public:int n=50;};\nclass B:virtual public A{};\nclass C:virtual public A{};\nclass D:public B,public C{};")
        ]),

    t14("Inheritance Access Modes",
        "Public, protected and private inheritance affect accessibility.",
        [
            ex("Public", "class B:public A",
                "B b;\ncout << b.n;", "10",
                "A public base member remains public.",
                [], "class A{public:int n=10;};\nclass B:public A{};"),

            ex("Protected", "class B:protected A",
                "B b;\ncout << b.get();", "20",
                "The inherited member is accessed through a public method.",
                [], "class A{public:int n=20;};\nclass B:protected A{public:int get(){return n;}};"),

            ex("Private", "class B:private A",
                "B b;\ncout << b.get();", "30",
                "The inherited public member becomes private in B.",
                [], "class A{public:int n=30;};\nclass B:private A{public:int get(){return n;}};")
        ])
];

// =====================================================
// CHAPTER 15 - POLYMORPHISM
// 6 LESSONS
// =====================================================

const t15 = chapter("15", "Polymorphism", "Intermediate");

const polymorphism = [

    t15("Compile-Time Polymorphism",
        "Compile-time polymorphism selects behavior during compilation.",
        [
            ex("Overloading", "show(int), show(double)",
                'show(10);\ncout << "\\n";\nshow(3.5);',
                "Integer\nDouble",
                "Argument types determine the selected overload.",
                [], 'void show(int){cout<<"Integer";}\nvoid show(double){cout<<"Double";}')
        ]),

    t15("Runtime Polymorphism",
        "Runtime polymorphism selects virtual function behavior using the dynamic object type.",
        [
            ex("Runtime", "Base* p=&child;",
                "Child c;\nBase* p=&c;\np->show();",
                "Child", "Virtual dispatch selects Child::show.",
                [], 'class Base{public:virtual void show(){cout<<"Base";}virtual ~Base()=default;};\nclass Child:public Base{public:void show() override{cout<<"Child";}};')
        ]),

    t15("Virtual Functions",
        "Virtual functions support dynamic dispatch.",
        [
            ex("virtual", "virtual void show()",
                "Derived d;\nBase& b=d;\nb.show();",
                "Derived", "The reference preserves dynamic dispatch.",
                [], 'class Base{public:virtual void show(){cout<<"Base";}virtual ~Base()=default;};\nclass Derived:public Base{public:void show() override{cout<<"Derived";}};')
        ]),

    t15("Function Overriding",
        "A derived class can override a compatible virtual base function.",
        [
            ex("override", "void show() override",
                "Child c;\nc.show();", "Overridden",
                "override enables compiler checking of the declaration.",
                [], 'class Base{public:virtual void show(){}virtual ~Base()=default;};\nclass Child:public Base{public:void show() override{cout<<"Overridden";}};')
        ]),

    t15("Pure Virtual Functions",
        "A pure virtual function can make a class abstract.",
        [
            ex("Pure virtual", "virtual void draw()=0;",
                "Circle c;\nc.draw();", "Circle",
                "The concrete class implements the required operation.",
                [], 'class Shape{public:virtual void draw()=0;virtual ~Shape()=default;};\nclass Circle:public Shape{public:void draw() override{cout<<"Circle";}};')
        ]),

    t15("Virtual Destructors",
        "Virtual destructors allow correct destruction through base pointers.",
        [
            ex("virtual destructor", "virtual ~Base()",
                "Base* p=new Child;\ndelete p;",
                "Child\nBase", "Derived destruction occurs before base destruction.",
                [], 'class Base{public:virtual ~Base(){cout<<"Base\\n";}};\nclass Child:public Base{public:~Child(){cout<<"Child\\n";}};')
        ])
];

// =====================================================
// CHAPTER 16 - ENCAPSULATION AND ABSTRACTION
// 4 LESSONS
// =====================================================

const t16 = chapter("16", "Encapsulation and Abstraction", "Intermediate");

const encapsulation = [

    t16("Encapsulation",
        "Encapsulation combines state and operations behind a controlled interface.",
        [
            ex("Encapsulation", "private: int value;",
                "Counter c;\nc.increment();\ncout << c.get();",
                "1", "Private state is updated through a public method.",
                [], "class Counter{int n=0;public:void increment(){n++;}int get()const{return n;}};")
        ]),

    t16("Getters and Setters",
        "Getters read state and setters provide controlled modification.",
        [
            ex("Getter", "int get() const",
                "Demo d;\ncout << d.get();", "10",
                "Returns the private member.",
                [], "class Demo{int n=10;public:int get()const{return n;}};"),

            ex("Setter", "void set(int value)",
                "Demo d;\nd.set(50);\ncout << d.get();",
                "50", "The setter validates and stores the value.",
                [], "class Demo{int n=0;public:void set(int x){if(x>=0)n=x;}int get()const{return n;}};")
        ]),

    t16("Data Abstraction",
        "Abstraction exposes useful operations while hiding implementation details.",
        [
            ex("Abstraction", "calculator.add(a,b)",
                "Calculator c;\ncout << c.add(10,20);",
                "30", "The caller uses the public interface.",
                [], "class Calculator{public:int add(int a,int b){return a+b;}};")
        ]),

    t16("Abstract Classes and Interfaces",
        "Abstract base classes define operations required from concrete implementations.",
        [
            ex("Interface", "virtual int value()=0;",
                "Item i;\nInterface& ref=i;\ncout << ref.value();",
                "100", "The concrete implementation supplies behavior.",
                [], "class Interface{public:virtual int value()=0;virtual ~Interface()=default;};\nclass Item:public Interface{public:int value()override{return 100;}};")
        ])
];

// =====================================================
// CHAPTER 17 - OPERATOR OVERLOADING
// 5 LESSONS
// =====================================================

const t17 = chapter("17", "Operator Overloading", "Advanced");

const overloading = [

    t17("Binary Arithmetic Overloading",
        "Operators can be defined for user-defined types.",
        [
            ["+",15],["-",5],["*",50],["/",2],["%",0]
        ].map(([op,result]) =>
            ex(op, `Number operator${op}(const Number& b)`,
                `Number a{10},b{5};\nNumber c=a${op}b;\ncout << c.n;`,
                result, `The overloaded ${op} calculates a new Number.`,
                [], `struct Number{int n;Number operator${op}(const Number& b)const{return {n${op}b.n};}};`)
        )),

    t17("Unary Operator Overloading",
        "Unary overloads define operations on a single object.",
        [
            ex("Unary -", "Number operator-() const",
                "Number a{10};\ncout << (-a).n;", "-10",
                "Returns a negated object.",
                [], "struct Number{int n;Number operator-()const{return {-n};}};"),

            ex("Prefix ++", "Number& operator++()",
                "Number a{10};\n++a;\ncout << a.n;", "11",
                "Increments the object.",
                [], "struct Number{int n;Number& operator++(){++n;return *this;}};"),

            ex("Postfix ++", "Number operator++(int)",
                'Number a{10};\nNumber b=a++;\ncout << b.n << " " << a.n;',
                "10 11", "Returns the previous value.",
                [], "struct Number{int n;Number operator++(int){Number old=*this;n++;return old;}};")
        ]),

    t17("Comparison Operator Overloading",
        "Comparison overloads define relationships between objects.",
        [
            ["==",0],["!=",1],["<",1],[">",0],["<=",1],[">=",0]
        ].map(([op,result]) =>
            ex(op, `bool operator${op}(const Number& b) const`,
                `Number a{10},b{20};\ncout << (a${op}b);`,
                result, "Compares the stored integer values.",
                [], `struct Number{int n;bool operator${op}(const Number& b)const{return n${op}b.n;}};`)
        )),

    t17("Stream Operator Overloading",
        "Stream overloads provide formatted input and output for objects.",
        [
            ex("<<", "ostream& operator<<(ostream&,const Item&)",
                "Item i{100};\ncout << i;", "100",
                "Writes the object member to the stream.",
                [], "struct Item{int n;};\nostream& operator<<(ostream& out,const Item& i){return out<<i.n;}"),

            ex(">>", "istream& operator>>(istream&,Item&)",
                "Item i{};\nif(cin>>i) cout<<i.n;",
                "Input: 25\nOutput: 25",
                "Reads a value into the object.",
                [], "struct Item{int n;};\nistream& operator>>(istream& in,Item& i){return in>>i.n;}")
        ]),

    t17("Subscript and Function Call Overloading",
        "Special overloads allow objects to behave like containers or callable functions.",
        [
            ex("[]", "int& operator[](int i)",
                "Data d;\ncout << d[1];", "20",
                "Returns an element from the object.",
                [], "struct Data{int a[3]={10,20,30};int& operator[](int i){return a[i];}};"),

            ex("()", "int operator()(int n)",
                "Square s;\ncout << s(5);", "25",
                "Makes the object callable.",
                [], "struct Square{int operator()(int n)const{return n*n;}};")
        ])
];

// =====================================================
// CHAPTER 18 - TEMPLATES
// 5 LESSONS
// =====================================================

const t18 = chapter("18", "Templates", "Advanced");

const templates = [

    t18("Function Templates",
        "Function templates describe functions for multiple types.",
        [
            ex("int", "template<typename T>",
                "cout << add(10,20);", "30",
                "The compiler deduces int.",
                [], "template<typename T>T add(T a,T b){return a+b;}"),

            ex("double", "add<double>(a,b)",
                "cout << add<double>(2.5,3.5);", "6",
                "The explicit template argument selects double.",
                [], "template<typename T>T add(T a,T b){return a+b;}")
        ]),

    t18("Class Templates",
        "Class templates define families of class types.",
        [
            ex("Class template", "Box<int>",
                "Box<int> b{100};\ncout << b.value;",
                "100", "Instantiates Box with int.",
                [], "template<typename T>struct Box{T value;};")
        ]),

    t18("Multiple Template Parameters",
        "Templates may accept several independent types.",
        [
            ex("Multiple types", "Pair<int,double>",
                'Pair<int,double> p{10,3.5};\ncout << p.a << " " << p.b;',
                "10 3.5", "Each template parameter selects a different type.",
                [], "template<typename A,typename B>struct Pair{A a;B b;};")
        ]),

    t18("Template Specialization",
        "Specialization provides an implementation for a specific template argument.",
        [
            ex("Specialization", "template<>",
                "cout << TypeName<int>::get();",
                "Integer", "The specialized class is selected.",
                [], 'template<typename T>struct TypeName{static const char* get(){return "Other";}};\ntemplate<>struct TypeName<int>{static const char* get(){return "Integer";}};')
        ]),

    t18("Variadic Templates",
        "Variadic templates accept a variable number of template arguments.",
        [
            ex("Parameter pack", "template<typename... T>",
                "cout << sum(1,2,3,4);", "10",
                "A C++17 fold expression adds all arguments.",
                [], "template<typename... T>auto sum(T... n){return (n+...);}")
        ])
];

// =====================================================
// CHAPTER 19 - EXCEPTION HANDLING
// 5 LESSONS
// =====================================================

const t19 = chapter("19", "Exception Handling", "Intermediate");

const exceptions = [

    t19("Exception Fundamentals",
        "Exceptions communicate failures to suitable handlers.",
        [
            ex("Exception", "throw runtime_error(message);",
                'try{throw runtime_error("Error");}\ncatch(const exception& e){cout<<e.what();}',
                "Error", "The handler receives the exception.",
                ["stdexcept"])
        ]),

    t19("Try, Throw and Catch",
        "try protects a block, throw raises an exception and catch handles it.",
        [
            ex("try", "try { statements; }",
                'try{cout<<"Success";}\ncatch(...){cout<<"Error";}',
                "Success", "No exception is raised."),

            ex("throw", "throw 10;",
                "try{throw 10;}\ncatch(int n){cout<<n;}",
                "10", "An integer exception is caught."),

            ex("catch", "catch(const exception& e)",
                'try{throw runtime_error("Invalid");}\ncatch(const exception& e){cout<<e.what();}',
                "Invalid", "The exception message is displayed.",
                ["stdexcept"])
        ]),

    t19("Multiple Catch Blocks",
        "Different handlers can process different exception types.",
        [
            ex("Multiple catch", "catch(int), catch(double)",
                'try{throw 3.5;}\ncatch(int){cout<<"Integer";}\ncatch(double){cout<<"Double";}',
                "Double", "The matching handler is selected.")
        ]),

    t19("Standard Exceptions",
        "The standard library provides exception classes for common failures.",
        [
            ex("runtime_error", "runtime_error(message)",
                'try{throw runtime_error("Runtime error");}\ncatch(const exception& e){cout<<e.what();}',
                "Runtime error", "Handles a runtime failure.",
                ["stdexcept"]),

            ex("invalid_argument", "invalid_argument(message)",
                'try{throw invalid_argument("Invalid input");}\ncatch(const exception& e){cout<<e.what();}',
                "Invalid input", "Represents an invalid argument.",
                ["stdexcept"]),

            ex("out_of_range", "out_of_range(message)",
                'try{throw out_of_range("Invalid index");}\ncatch(const exception& e){cout<<e.what();}',
                "Invalid index", "Represents an out-of-range operation.",
                ["stdexcept"])
        ]),

    t19("Custom Exceptions",
        "User-defined exception types represent application-specific failures.",
        [
            ex("Custom exception", "class MyError:public exception",
                "try{throw MyError();}\ncatch(const exception& e){cout<<e.what();}",
                "Custom error", "The overridden what function supplies a message.",
                ["exception"],
                'class MyError:public exception{public:const char* what()const noexcept override{return "Custom error";}};')
        ])
];

// =====================================================
// CHAPTER 20 - FILE HANDLING
// 5 LESSONS
// =====================================================

const t20 = chapter("20", "File Handling", "Intermediate");

const files = [

    t20("File Stream Fundamentals",
        "fstream provides stream classes for persistent file operations.",
        [
            ex("ofstream", "ofstream file(filename);",
                'ofstream f("cb_cpp_practice.txt");\nif(f) cout<<"File opened";',
                "File opened", "Opens a practice file for writing.",
                ["fstream"]),

            ex("is_open()", "file.is_open()",
                'ofstream f("cb_cpp_practice.txt");\ncout << f.is_open();',
                "1", "Checks whether the file is associated with a stream.",
                ["fstream"]),

            ex("close()", "file.close();",
                'ofstream f("cb_cpp_practice.txt");\nf.close();\ncout << !f.is_open();',
                "1", "Closes the associated file.",
                ["fstream"])
        ]),

    t20("Writing Files",
        "Output file streams store data in files.",
        [
            ex("Write", "file << text;",
                'ofstream f("cb_cpp_practice.txt");\nif(f){f<<"Hello C++";f.close();if(f)cout<<"Saved";}',
                "Saved", "Writes text to a dedicated practice file.",
                ["fstream"])
        ]),

    t20("Reading Files",
        "Input file streams retrieve stored data.",
        [
            ex("ifstream", "ifstream file(filename);",
                '{ofstream f("cb_cpp_practice.txt");f<<"Hello";}\nifstream f("cb_cpp_practice.txt");\nstring s;\nif(f>>s)cout<<s;',
                "Hello", "Creates and reads a sample file.",
                ["fstream","string"]),

            ex("getline()", "getline(file,text)",
                '{ofstream f("cb_cpp_practice.txt");f<<"Hello C++";}\nifstream f("cb_cpp_practice.txt");\nstring s;\nif(getline(f,s))cout<<s;',
                "Hello C++", "Reads a complete line.",
                ["fstream","string"])
        ]),

    t20("File Opening Modes",
        "Opening modes control reading, writing, appending and positioning.",
        [
            ex("ios::out", "ofstream f(name,ios::out);",
                'ofstream f("cb_cpp_practice.txt",ios::out);\nif(f)cout<<"Write mode";',
                "Write mode", "Opens a file for output.",
                ["fstream"]),

            ex("ios::app", "ofstream f(name,ios::app);",
                'ofstream f("cb_cpp_practice.txt",ios::app);\nif(f){f<<"New line\\n";cout<<"Appended";}',
                "Appended", "Adds data at the end.",
                ["fstream"]),

            ex("ios::in", "ifstream f(name,ios::in);",
                '{ofstream f("cb_cpp_practice.txt");f<<"C++";}\nifstream f("cb_cpp_practice.txt",ios::in);\nif(f)cout<<"Read mode";',
                "Read mode", "Opens an existing file for reading.",
                ["fstream"]),

            ex("ios::binary", "ofstream f(name,ios::binary);",
                'ofstream f("cb_cpp_practice.bin",ios::binary);\nif(f)cout<<"Binary mode";',
                "Binary mode", "Disables text-mode transformations.",
                ["fstream"]),

            ex("ios::trunc", "ofstream f(name,ios::trunc);",
                'ofstream f("cb_cpp_practice.txt",ios::trunc);\nif(f)cout<<"Empty file";',
                "Empty file", "Truncates the dedicated practice file.",
                ["fstream"]),

            ex("ios::ate", "ifstream f(name,ios::ate);",
                '{ofstream f("cb_cpp_practice.txt");f<<"ABC";}\nifstream f("cb_cpp_practice.txt",ios::ate|ios::binary);\nif(f)cout<<f.tellg();',
                "3", "Initially positions the stream at the end.",
                ["fstream"])
        ]),

    t20("Binary Operations and File Positioning",
        "Streams can transfer bytes and reposition within seekable files.",
        [
            ex("write()", "file.write(buffer,size);",
                'ofstream f("cb_cpp_practice.bin",ios::binary);\nf.write("ABC",3);\nif(f)cout<<"Written";',
                "Written", "Writes three bytes.",
                ["fstream"]),

            ex("read()", "file.read(buffer,size);",
                '{ofstream f("cb_cpp_practice.bin",ios::binary);f.write("ABC",3);}\nifstream f("cb_cpp_practice.bin",ios::binary);\nchar b[4]{};\nif(f.read(b,3))cout<<b;',
                "ABC", "Reads three bytes into a buffer.",
                ["fstream"]),

            ex("seekg()", "file.seekg(position);",
                '{ofstream f("cb_cpp_practice.txt");f<<"ABCDE";}\nifstream f("cb_cpp_practice.txt",ios::binary);\nf.seekg(2);\nchar c;\nif(f.get(c))cout<<c;',
                "C", "Moves the input position.",
                ["fstream"]),

            ex("tellg()", "file.tellg()",
                '{ofstream f("cb_cpp_practice.txt");f<<"ABC";}\nifstream f("cb_cpp_practice.txt",ios::binary);\nf.seekg(0,ios::end);\ncout<<f.tellg();',
                "3", "Reports the input position.",
                ["fstream"]),

            ex("seekp()", "file.seekp(position);",
                '{ofstream f("cb_cpp_practice.txt",ios::binary);f<<"ABC";f.seekp(1);f<<"X";}\nifstream f("cb_cpp_practice.txt");\nstring s;\nf>>s;\ncout<<s;',
                "AXC", "Moves the output position.",
                ["fstream","string"]),

            ex("tellp()", "file.tellp()",
                'ofstream f("cb_cpp_practice.txt",ios::binary);\nf<<"ABC";\ncout<<f.tellp();',
                "3", "Reports the output position.",
                ["fstream"])
        ])
];

// =====================================================
// CHAPTER 21 - STL CONTAINERS
// 10 LESSONS
// =====================================================

const t21 = chapter("21", "STL Containers", "Advanced");

function vectorEx(name, syntax, body, output, working) {
    return ex(name, syntax, body, output, working, ["vector"]);
}

const containers = [

    t21("Vector",
        "A vector is a dynamically sized contiguous sequence container.",
        [
            vectorEx("push_back()", "v.push_back(30);",
                "vector<int> v{10,20};\nv.push_back(30);\ncout<<v.back();",
                "30", "Appends an element."),

            vectorEx("emplace_back()", "v.emplace_back(30);",
                "vector<int> v{10,20};\nv.emplace_back(30);\ncout<<v.back();",
                "30", "Constructs an element at the end."),

            vectorEx("pop_back()", "v.pop_back();",
                "vector<int> v{10,20,30};\nv.pop_back();\ncout<<v.back();",
                "20", "Removes the last element."),

            vectorEx("insert()", "v.insert(v.begin(),5);",
                "vector<int> v{10,20};\nv.insert(v.begin(),5);\ncout<<v.front();",
                "5", "Inserts an element."),

            vectorEx("emplace()", "v.emplace(v.begin(),5);",
                "vector<int> v{10,20};\nv.emplace(v.begin(),5);\ncout<<v.front();",
                "5", "Constructs an element at a position."),

            vectorEx("erase()", "v.erase(v.begin());",
                "vector<int> v{10,20};\nv.erase(v.begin());\ncout<<v.front();",
                "20", "Removes the selected element."),

            vectorEx("clear()", "v.clear();",
                "vector<int> v{10,20};\nv.clear();\ncout<<v.size();",
                "0", "Removes all elements."),

            vectorEx("size()", "v.size()",
                "vector<int> v{1,2,3};\ncout<<v.size();",
                "3", "Returns the element count."),

            vectorEx("empty()", "v.empty()",
                "vector<int> v;\ncout<<boolalpha<<v.empty();",
                "true", "Checks whether the vector is empty."),

            vectorEx("at()", "v.at(1)",
                "vector<int> v{10,20};\ncout<<v.at(1);",
                "20", "Provides checked element access."),

            vectorEx("[]", "v[0]",
                "vector<int> v{10,20};\ncout<<v[0];",
                "10", "Accesses an element by index."),

            vectorEx("front()", "v.front()",
                "vector<int> v{10,20};\ncout<<v.front();",
                "10", "Returns the first element."),

            vectorEx("back()", "v.back()",
                "vector<int> v{10,20};\ncout<<v.back();",
                "20", "Returns the last element."),

            vectorEx("resize()", "v.resize(5);",
                "vector<int> v{1,2};\nv.resize(5);\ncout<<v.size();",
                "5", "Changes the element count."),

            vectorEx("reserve()", "v.reserve(100);",
                "vector<int> v;\nv.reserve(100);\ncout<<(v.capacity()>=100);",
                "1", "Requests storage capacity."),

            vectorEx("capacity()", "v.capacity()",
                "vector<int> v{1,2,3};\ncout<<(v.capacity()>=v.size());",
                "1", "Reports allocated element capacity."),

            vectorEx("assign()", "v.assign(3,7);",
                'vector<int> v;\nv.assign(3,7);\nfor(int n:v)cout<<n<<" ";',
                "7 7 7", "Replaces the contents."),

            vectorEx("swap()", "a.swap(b);",
                "vector<int> a{10},b{20};\na.swap(b);\ncout<<a[0];",
                "20", "Exchanges two vectors."),

            vectorEx("data()", "v.data()",
                "vector<int> v{10,20};\ncout<<*v.data();",
                "10", "Returns a pointer to contiguous storage."),

            vectorEx("shrink_to_fit()", "v.shrink_to_fit();",
                "vector<int> v{1,2};\nv.reserve(100);\nv.shrink_to_fit();\ncout<<v.size();",
                "2", "Requests reduced unused capacity.")
        ]),

    t21("List",
        "std::list is a doubly linked sequence container.",
        [
            ...[
                ["push_back","l.push_back(30);","30","cout<<l.back();"],
                ["push_front","l.push_front(5);","5","cout<<l.front();"],
                ["emplace_back","l.emplace_back(30);","30","cout<<l.back();"],
                ["emplace_front","l.emplace_front(5);","5","cout<<l.front();"],
                ["pop_back","l.pop_back();","10","cout<<l.back();"],
                ["pop_front","l.pop_front();","20","cout<<l.front();"],
                ["remove","l.remove(10);","20","cout<<l.front();"],
                ["clear","l.clear();","0","cout<<l.size();"],
                ["reverse","l.reverse();","20","cout<<l.front();"],
                ["insert","l.insert(l.begin(),5);","5","cout<<l.front();"],
                ["erase","l.erase(l.begin());","20","cout<<l.front();"],
                ["resize","l.resize(5);","5","cout<<l.size();"]
            ].map(([name,operation,output,print]) =>
                ex(name+"()",operation,
                    `list<int> l{10,20};\n${operation}\n${print}`,
                    output,`Demonstrates list::${name}.`,["list"])),

            ex("sort()", "l.sort();",
                'list<int> l{30,10,20};\nl.sort();\nfor(int n:l)cout<<n<<" ";',
                "10 20 30", "Sorts the list.", ["list"]),

            ex("unique()", "l.unique();",
                "list<int> l{1,1,2,2};\nl.unique();\ncout<<l.size();",
                "2", "Removes consecutive duplicates.", ["list"]),

            ex("merge()", "a.merge(b);",
                'list<int> a{1,3},b{2,4};\na.merge(b);\nfor(int n:a)cout<<n<<" ";',
                "1 2 3 4", "Merges sorted lists.", ["list"]),

            ex("splice()", "a.splice(a.end(),b);",
                'list<int> a{1,2},b{3,4};\na.splice(a.end(),b);\nfor(int n:a)cout<<n<<" ";',
                "1 2 3 4", "Transfers nodes between lists.", ["list"])
        ]),

    t21("Deque",
        "A deque supports efficient insertion and removal at both ends.",
        [
            ...[
                ["push_front","d.push_front(5);","5","d.front()"],
                ["push_back","d.push_back(30);","30","d.back()"],
                ["pop_front","d.pop_front();","20","d.front()"],
                ["pop_back","d.pop_back();","10","d.back()"],
                ["emplace_front","d.emplace_front(5);","5","d.front()"],
                ["emplace_back","d.emplace_back(30);","30","d.back()"],
                ["insert","d.insert(d.begin(),5);","5","d.front()"],
                ["erase","d.erase(d.begin());","20","d.front()"],
                ["clear","d.clear();","0","d.size()"],
                ["resize","d.resize(5);","5","d.size()"]
            ].map(([name,operation,output,result]) =>
                ex(name+"()",operation,
                    `deque<int> d{10,20};\n${operation}\ncout<<${result};`,
                    output,`Demonstrates deque::${name}.`,["deque"])),

            ex("at()", "d.at(1)",
                "deque<int> d{10,20};\ncout<<d.at(1);",
                "20", "Provides checked access.", ["deque"])
        ]),

    t21("Stack",
        "A stack follows the last-in, first-out principle.",
        [
            ...[
                ["push","s.push(30);","30","s.top()"],
                ["pop","s.pop();","10","s.top()"],
                ["top","","20","s.top()"],
                ["size","","2","s.size()"],
                ["empty","","0","s.empty()"],
                ["emplace","s.emplace(40);","40","s.top()"]
            ].map(([name,operation,output,result]) =>
                ex(name+"()",`s.${name}()`,
                    `stack<int> s;\ns.push(10);s.push(20);\n${operation}\ncout<<${result};`,
                    output,`Demonstrates stack::${name}.`,["stack"]))
        ]),

    t21("Queue",
        "A queue follows the first-in, first-out principle.",
        [
            ...[
                ["push","q.push(30);","30","q.back()"],
                ["pop","q.pop();","20","q.front()"],
                ["front","","10","q.front()"],
                ["back","","20","q.back()"],
                ["size","","2","q.size()"],
                ["empty","","0","q.empty()"],
                ["emplace","q.emplace(40);","40","q.back()"]
            ].map(([name,operation,output,result]) =>
                ex(name+"()",`q.${name}()`,
                    `queue<int> q;\nq.push(10);q.push(20);\n${operation}\ncout<<${result};`,
                    output,`Demonstrates queue::${name}.`,["queue"]))
        ]),

    t21("Priority Queue",
        "A priority queue exposes its highest-priority element.",
        [
            ...[
                ["push","q.push(50);","50","q.top()"],
                ["pop","q.pop();","10","q.top()"],
                ["top","","30","q.top()"],
                ["size","","2","q.size()"],
                ["empty","","0","q.empty()"],
                ["emplace","q.emplace(40);","40","q.top()"]
            ].map(([name,operation,output,result]) =>
                ex(name+"()",`q.${name}()`,
                    `priority_queue<int> q;\nq.push(10);q.push(30);\n${operation}\ncout<<${result};`,
                    output,`Demonstrates priority_queue::${name}.`,["queue"])),

            ex("Min heap", "priority_queue<int,vector<int>,greater<int>>",
                "priority_queue<int,vector<int>,greater<int>> q;\nq.push(30);q.push(10);q.push(20);\ncout<<q.top();",
                "10", "A custom comparator exposes the smallest element.",
                ["queue","vector","functional"])
        ]),

    t21("Set",
        "A set stores unique elements in sorted order.",
        [
            ...[
                ["insert","s.insert(30);","3","s.size()"],
                ["emplace","s.emplace(30);","3","s.size()"],
                ["erase","s.erase(10);","1","s.size()"],
                ["count","","1","s.count(10)"],
                ["find","","1","s.find(20)!=s.end()"],
                ["lower_bound","","20","*s.lower_bound(15)"],
                ["upper_bound","","20","*s.upper_bound(10)"],
                ["clear","s.clear();","0","s.size()"],
                ["size","","2","s.size()"],
                ["empty","","0","s.empty()"],
                ["contains C++20","","1","s.contains(10)"]
            ].map(([name,operation,output,result]) =>
                ex(name+"()",operation||result,
                    `set<int> s{10,20};\n${operation}\ncout<<(${result});`,
                    output,`Demonstrates the ${name} operation.`,["set"]))
        ]),

    t21("Multiset and Unordered Set",
        "Multiset permits duplicates, while unordered_set uses hashing.",
        [
            ex("multiset insert()", "s.insert(10);",
                "multiset<int> s{10};\ns.insert(10);\ncout<<s.count(10);",
                "2", "Duplicate values are permitted.", ["set"]),

            ex("multiset erase()", "s.erase(10);",
                "multiset<int> s{10,10,20};\ns.erase(10);\ncout<<s.size();",
                "1", "Removes all elements matching the key.", ["set"]),

            ex("unordered_set insert()", "s.insert(20);",
                "unordered_set<int> s{10};\ns.insert(20);\ncout<<s.size();",
                "2", "Adds a unique key.", ["unordered_set"]),

            ex("unordered_set find()", "s.find(20)",
                "unordered_set<int> s{10,20};\ncout<<(s.find(20)!=s.end());",
                "1", "Finds a key without requiring sorted order.",
                ["unordered_set"]),

            ex("unordered_set count()", "s.count(10)",
                "unordered_set<int> s{10,20};\ncout<<s.count(10);",
                "1", "Checks the number of matching keys.",
                ["unordered_set"])
        ]),

    t21("Map",
        "A map stores key-value pairs ordered by unique keys.",
        [
            ...[
                ["insert",'m.insert({3,"C"});',"3","m.size()"],
                ["emplace",'m.emplace(3,"C");',"3","m.size()"],
                ["try_emplace",'m.try_emplace(3,"C");',"C","m.at(3)"],
                ["insert_or_assign",'m.insert_or_assign(1,"X");',"X","m.at(1)"],
                ["erase","m.erase(1);","1","m.size()"],
                ["at","","A","m.at(1)"],
                ["operator[]",'m[1]="X";',"X","m[1]"],
                ["find","","1","m.find(2)!=m.end()"],
                ["count","","1","m.count(1)"],
                ["lower_bound","","2","m.lower_bound(2)->first"],
                ["upper_bound","","2","m.upper_bound(1)->first"],
                ["clear","m.clear();","0","m.size()"],
                ["size","","2","m.size()"],
                ["empty","","0","m.empty()"],
                ["contains C++20","","1","m.contains(1)"]
            ].map(([name,operation,output,result]) =>
                ex(name,operation||result,
                    `map<int,string> m{{1,"A"},{2,"B"}};\n${operation}\ncout<<(${result});`,
                    output,`Demonstrates map ${name}.`,["map","string"]))
        ]),

    t21("Multimap and Unordered Map",
        "Multimap allows duplicate keys, while unordered_map uses hash-based lookup.",
        [
            ex("multimap insert()", 'm.insert({1,"B"});',
                'multimap<int,string> m{{1,"A"}};\nm.insert({1,"B"});\ncout<<m.count(1);',
                "2", "Multiple values can share one key.",
                ["map","string"]),

            ex("equal_range()", "m.equal_range(1)",
                'multimap<int,string> m{{1,"A"},{1,"B"}};\nauto r=m.equal_range(1);\nfor(auto i=r.first;i!=r.second;++i)cout<<i->second;',
                "AB", "Traverses entries matching a key.",
                ["map","string"]),

            ex("unordered_map []", "m[key]=value;",
                'unordered_map<string,int> m;\nm["C++"]=100;\ncout<<m["C++"];',
                "100", "Associates a value with a key.",
                ["unordered_map","string"]),

            ex("unordered_map at()", "m.at(key)",
                'unordered_map<string,int> m{{"A",10}};\ncout<<m.at("A");',
                "10", "Accesses an existing key.",
                ["unordered_map","string"]),

            ex("unordered_map erase()", "m.erase(key);",
                'unordered_map<string,int> m{{"A",10}};\nm.erase("A");\ncout<<m.size();',
                "0", "Removes a key-value pair.",
                ["unordered_map","string"])
        ])
];

// =====================================================
// CHAPTER 22 - STL ALGORITHMS AND ITERATORS
// 7 LESSONS
// =====================================================

const t22 = chapter("22", "STL Algorithms and Iterators", "Advanced");

function alg(name, syntax, body, output, working, extra=[]) {
    return ex(name,syntax,body,output,working,
        ["algorithm","vector",...extra]);
}

const algorithms = [

    t22("Iterators",
        "Iterators represent positions in container ranges.",
        [
            ex("begin()", "v.begin()",
                "vector<int> v{10,20};\ncout<<*v.begin();",
                "10", "Returns the first position.", ["vector"]),

            ex("end()", "v.end()",
                "vector<int> v{10,20};\ncout<<(v.end()-v.begin());",
                "2", "Represents the position after the last element.", ["vector"]),

            ex("rbegin()", "v.rbegin()",
                "vector<int> v{10,20};\ncout<<*v.rbegin();",
                "20", "Starts reverse traversal.", ["vector"]),

            ex("rend()", "v.rend()",
                "vector<int> v{10,20};\ncout<<(v.rend()-v.rbegin());",
                "2", "Marks the end of reverse traversal.", ["vector"]),

            ex("cbegin()", "v.cbegin()",
                "vector<int> v{10,20};\ncout<<*v.cbegin();",
                "10", "Returns a constant iterator.", ["vector"]),

            ex("cend()", "v.cend()",
                "vector<int> v{10,20};\ncout<<(v.cend()-v.cbegin());",
                "2", "Returns a constant end iterator.", ["vector"]),

            ex("next()", "next(v.begin())",
                "vector<int> v{10,20};\ncout<<*next(v.begin());",
                "20", "Returns an advanced iterator.", ["vector","iterator"]),

            ex("prev()", "prev(v.end())",
                "vector<int> v{10,20};\ncout<<*prev(v.end());",
                "20", "Returns a preceding iterator.", ["vector","iterator"]),

            ex("advance()", "advance(it,2);",
                "vector<int> v{10,20,30};\nauto it=v.begin();\nadvance(it,2);\ncout<<*it;",
                "30", "Advances an iterator in place.", ["vector","iterator"]),

            ex("distance()", "distance(first,last)",
                "vector<int> v{10,20,30};\ncout<<distance(v.begin(),v.end());",
                "3", "Calculates the distance between positions.",
                ["vector","iterator"])
        ]),

    t22("Sorting Algorithms",
        "Sorting algorithms arrange elements according to an ordering.",
        [
            alg("sort()", "sort(v.begin(),v.end());",
                'vector<int> v{30,10,20};\nsort(v.begin(),v.end());\nfor(int n:v)cout<<n<<" ";',
                "10 20 30", "Sorts in ascending order."),

            alg("Descending sort", "sort(first,last,greater<int>());",
                'vector<int> v{10,30,20};\nsort(v.begin(),v.end(),greater<int>());\nfor(int n:v)cout<<n<<" ";',
                "30 20 10", "Uses a descending comparator.", ["functional"]),

            alg("stable_sort()", "stable_sort(first,last);",
                'vector<int> v{3,1,2};\nstable_sort(v.begin(),v.end());\nfor(int n:v)cout<<n<<" ";',
                "1 2 3", "Preserves relative order of equivalent elements."),

            alg("partial_sort()", "partial_sort(first,middle,last);",
                'vector<int> v{5,3,1,4,2};\npartial_sort(v.begin(),v.begin()+2,v.end());\ncout<<v[0]<<" "<<v[1];',
                "1 2", "Sorts the smallest selected prefix."),

            alg("is_sorted()", "is_sorted(first,last)",
                "vector<int> v{1,2,3};\ncout<<is_sorted(v.begin(),v.end());",
                "1", "Checks whether the range is sorted.")
        ]),

    t22("Searching Algorithms",
        "Search algorithms locate matching values and positions.",
        [
            alg("find()", "find(first,last,value)",
                "vector<int> v{10,20,30};\nauto it=find(v.begin(),v.end(),20);\ncout<<(it-v.begin());",
                "1", "Finds the first matching element."),

            alg("find_if()", "find_if(first,last,predicate)",
                "vector<int> v{1,3,4,6};\nauto it=find_if(v.begin(),v.end(),[](int n){return n%2==0;});\nif(it!=v.end())cout<<*it;",
                "4", "Finds the first element satisfying a predicate."),

            alg("binary_search()", "binary_search(first,last,value)",
                "vector<int> v{10,20,30};\ncout<<binary_search(v.begin(),v.end(),20);",
                "1", "Checks a sorted range for a value."),

            alg("lower_bound()", "lower_bound(first,last,value)",
                "vector<int> v{10,20,30};\ncout<<*lower_bound(v.begin(),v.end(),15);",
                "20", "Finds the first element not less than the target."),

            alg("upper_bound()", "upper_bound(first,last,value)",
                "vector<int> v{10,20,30};\ncout<<*upper_bound(v.begin(),v.end(),20);",
                "30", "Finds the first element greater than the target.")
        ]),

    t22("Counting and Numeric Algorithms",
        "Numeric and counting algorithms calculate properties of ranges.",
        [
            alg("count()", "count(first,last,value)",
                "vector<int> v{1,2,2,3};\ncout<<count(v.begin(),v.end(),2);",
                "2", "Counts matching elements."),

            alg("count_if()", "count_if(first,last,predicate)",
                "vector<int> v{1,2,3,4};\ncout<<count_if(v.begin(),v.end(),[](int n){return n%2==0;});",
                "2", "Counts elements satisfying a condition."),

            alg("accumulate()", "accumulate(first,last,0)",
                "vector<int> v{10,20,30};\ncout<<accumulate(v.begin(),v.end(),0);",
                "60", "Calculates a sum.", ["numeric"]),

            alg("iota()", "iota(first,last,start);",
                'vector<int> v(3);\niota(v.begin(),v.end(),5);\nfor(int n:v)cout<<n<<" ";',
                "5 6 7", "Fills a range with consecutive values.", ["numeric"]),

            alg("partial_sum()", "partial_sum(first,last,destination)",
                'vector<int> v{1,2,3};\npartial_sum(v.begin(),v.end(),v.begin());\nfor(int n:v)cout<<n<<" ";',
                "1 3 6", "Calculates running totals.", ["numeric"]),

            alg("inner_product()", "inner_product(first,last,other,0)",
                "vector<int> a{1,2},b{3,4};\ncout<<inner_product(a.begin(),a.end(),b.begin(),0);",
                "11", "Calculates the sum of pairwise products.", ["numeric"])
        ]),

    t22("Minimum and Maximum Algorithms",
        "Comparison algorithms locate extreme values.",
        [
            alg("min()", "min(a,b)",
                "cout<<min(10,20);", "10", "Returns the smaller value."),

            alg("max()", "max(a,b)",
                "cout<<max(10,20);", "20", "Returns the larger value."),

            alg("min_element()", "min_element(first,last)",
                "vector<int> v{30,10,20};\ncout<<*min_element(v.begin(),v.end());",
                "10", "Finds the smallest element."),

            alg("max_element()", "max_element(first,last)",
                "vector<int> v{30,10,20};\ncout<<*max_element(v.begin(),v.end());",
                "30", "Finds the largest element."),

            alg("minmax()", "minmax(a,b)",
                'auto p=minmax(10,20);\ncout<<p.first<<" "<<p.second;',
                "10 20", "Returns the minimum and maximum values."),

            alg("clamp()", "clamp(value,low,high)",
                "cout<<clamp(50,0,30);",
                "30", "Restricts a value to a specified interval.")
        ]),

    t22("Modifying Sequence Algorithms",
        "Modifying algorithms rearrange or transform ranges.",
        [
            alg("reverse()", "reverse(first,last);",
                'vector<int> v{1,2,3};\nreverse(v.begin(),v.end());\nfor(int n:v)cout<<n<<" ";',
                "3 2 1", "Reverses the element order."),

            alg("rotate()", "rotate(first,middle,last);",
                'vector<int> v{1,2,3};\nrotate(v.begin(),v.begin()+1,v.end());\nfor(int n:v)cout<<n<<" ";',
                "2 3 1", "Rotates the range."),

            alg("fill()", "fill(first,last,value);",
                'vector<int> v(3);\nfill(v.begin(),v.end(),7);\nfor(int n:v)cout<<n<<" ";',
                "7 7 7", "Assigns a value throughout the range."),

            alg("replace()", "replace(first,last,old,new);",
                'vector<int> v{1,2,1};\nreplace(v.begin(),v.end(),1,5);\nfor(int n:v)cout<<n<<" ";',
                "5 2 5", "Replaces matching values."),

            alg("transform()", "transform(first,last,dest,function);",
                'vector<int> v{1,2,3};\ntransform(v.begin(),v.end(),v.begin(),[](int n){return n*n;});\nfor(int n:v)cout<<n<<" ";',
                "1 4 9", "Applies a function to each element."),

            alg("copy()", "copy(first,last,destination);",
                'vector<int> a{1,2,3},b(3);\ncopy(a.begin(),a.end(),b.begin());\nfor(int n:b)cout<<n<<" ";',
                "1 2 3", "Copies a range."),

            alg("remove()", "v.erase(remove(...),v.end());",
                'vector<int> v{1,2,1,3};\nv.erase(remove(v.begin(),v.end(),1),v.end());\nfor(int n:v)cout<<n<<" ";',
                "2 3", "Combines remove with erase to delete matching elements."),

            alg("unique()", "v.erase(unique(...),v.end());",
                'vector<int> v{1,1,2,2,3};\nv.erase(unique(v.begin(),v.end()),v.end());\nfor(int n:v)cout<<n<<" ";',
                "1 2 3", "Removes consecutive duplicates."),

            alg("swap()", "swap(a,b);",
                'int a=10,b=20;\nswap(a,b);\ncout<<a<<" "<<b;',
                "20 10", "Exchanges two values.", ["utility"])
        ]),

    t22("Predicates and Set Algorithms",
        "Predicates test conditions and set algorithms combine sorted ranges.",
        [
            alg("all_of()", "all_of(first,last,predicate)",
                "vector<int> v{2,4,6};\ncout<<all_of(v.begin(),v.end(),[](int n){return n%2==0;});",
                "1", "Checks whether every element matches."),

            alg("any_of()", "any_of(first,last,predicate)",
                "vector<int> v{1,2,3};\ncout<<any_of(v.begin(),v.end(),[](int n){return n%2==0;});",
                "1", "Checks whether at least one element matches."),

            alg("none_of()", "none_of(first,last,predicate)",
                "vector<int> v{1,3,5};\ncout<<none_of(v.begin(),v.end(),[](int n){return n%2==0;});",
                "1", "Checks whether no elements match."),

            ...[
                ["set_union","1 2 3 4"],
                ["set_intersection","2 3"],
                ["set_difference","1"],
                ["set_symmetric_difference","1 4"],
                ["merge","1 2 2 3 3 4"]
            ].map(([name,output]) =>
                alg(name+"()",`${name}(first1,last1,first2,last2,out);`,
                    `vector<int> a{1,2,3},b{2,3,4},c;\n${name}(a.begin(),a.end(),b.begin(),b.end(),back_inserter(c));\nfor(int n:c)cout<<n<<" ";`,
                    output,`Applies ${name} to two sorted ranges.`,
                    ["iterator"]))
        ])
];

// =====================================================
// CHAPTER 23 - DYNAMIC MEMORY AND SMART POINTERS
// 5 LESSONS
// =====================================================

const t23 = chapter("23", "Dynamic Memory and Smart Pointers", "Advanced");

const memory = [

    t23("Dynamic Memory Allocation",
        "Dynamic allocation creates objects with dynamically managed lifetimes.",
        [
            ex("new", "int* p=new int(50);",
                "int* p=new int(50);\ncout<<*p;\ndelete p;",
                "50", "Allocates and initializes an integer."),

            ex("new[]", "int* p=new int[3];",
                'int* p=new int[3]{1,2,3};\nfor(int i=0;i<3;i++)cout<<p[i]<<" ";\ndelete[] p;',
                "1 2 3", "Allocates an array dynamically.")
        ]),

    t23("Memory Deallocation",
        "delete and delete[] release objects allocated with matching new expressions.",
        [
            ex("delete", "delete p;",
                'int* p=new int(10);\ndelete p;\np=nullptr;\ncout<<"Released";',
                "Released", "Releases one allocated object."),

            ex("delete[]", "delete[] p;",
                'int* p=new int[3]{};\ndelete[] p;\ncout<<"Array released";',
                "Array released", "Releases a dynamically allocated array.")
        ]),

    t23("Unique Pointer",
        "unique_ptr represents exclusive ownership of a dynamically allocated object.",
        [
            ex("make_unique()", "make_unique<int>(50)",
                "auto p=make_unique<int>(50);\ncout<<*p;",
                "50", "The smart pointer automatically manages the object.",
                ["memory"]),

            ex("get()", "p.get()",
                "auto p=make_unique<int>(20);\ncout<<*p.get();",
                "20", "Returns a non-owning raw pointer.", ["memory"]),

            ex("reset()", "p.reset();",
                "auto p=make_unique<int>(20);\np.reset();\ncout<<boolalpha<<(!p);",
                "true", "Destroys the owned object and clears ownership.",
                ["memory"]),

            ex("move()", "auto q=move(p);",
                "auto p=make_unique<int>(30);\nauto q=move(p);\ncout<<*q;",
                "30", "Transfers exclusive ownership.",
                ["memory","utility"]),

            ex("release()", "int* raw=p.release();",
                "auto p=make_unique<int>(40);\nint* raw=p.release();\ncout<<*raw;\ndelete raw;",
                "40", "Releases ownership without deleting the object.",
                ["memory"])
        ]),

    t23("Shared Pointer",
        "shared_ptr manages shared ownership using reference counting.",
        [
            ex("make_shared()", "make_shared<int>(100)",
                "auto p=make_shared<int>(100);\ncout<<*p;",
                "100", "Creates a shared object.", ["memory"]),

            ex("use_count()", "p.use_count()",
                "auto p=make_shared<int>(10);\nauto q=p;\ncout<<p.use_count();",
                "2", "Reports the number of shared owners.", ["memory"]),

            ex("reset()", "p.reset();",
                "auto p=make_shared<int>(10);\nauto q=p;\np.reset();\ncout<<q.use_count();",
                "1", "Removes one shared owner.", ["memory"])
        ]),

    t23("Weak Pointer and RAII",
        "weak_ptr observes shared objects without extending their lifetime, while RAII ties resource management to object lifetime.",
        [
            ex("lock()", "w.lock()",
                "auto p=make_shared<int>(50);\nweak_ptr<int> w=p;\nif(auto q=w.lock())cout<<*q;",
                "50", "Obtains temporary shared ownership.",
                ["memory"]),

            ex("expired()", "w.expired()",
                "auto p=make_shared<int>(50);\nweak_ptr<int> w=p;\np.reset();\ncout<<w.expired();",
                "1", "Checks whether the managed object has expired.",
                ["memory"]),

            ex("RAII", "auto p=make_unique<Resource>();",
                "{auto p=make_unique<Resource>();}",
                "Acquired\nReleased",
                "The destructor releases the resource at scope exit.",
                ["memory"],
                'struct Resource{Resource(){cout<<"Acquired\\n";}~Resource(){cout<<"Released\\n";}};')
        ])
];

// =====================================================
// CHAPTER 24 - MODERN AND ADVANCED C++
// 6 LESSONS
// =====================================================

const t24 = chapter("24", "Modern and Advanced C++", "Advanced");

const modern = [

    t24("Lambda Expressions",
        "Lambda expressions create anonymous callable objects.",
        [
            ex("Basic lambda", "[](int n){return n*n;}",
                "auto square=[](int n){return n*n;};\ncout<<square(5);",
                "25", "The lambda returns the square."),

            ex("Capture by value", "[x]()",
                "int x=10;\nauto f=[x](){return x;};\nx=20;\ncout<<f();",
                "10", "The lambda stores a copy of x."),

            ex("Capture by reference", "[&x]()",
                "int x=10;\nauto f=[&x](){x++;};\nf();\ncout<<x;",
                "11", "The lambda modifies the original variable."),

            ex("Generic lambda", "[](auto a,auto b)",
                "auto add=[](auto a,auto b){return a+b;};\ncout<<add(2.5,3.5);",
                "6", "The parameter types are deduced.")
        ]),

    t24("Pair, Tuple and Structured Bindings",
        "Pairs and tuples group values of potentially different types.",
        [
            ex("pair", "pair<int,string>",
                'pair<int,string> p{101,"Ravi"};\ncout<<p.first<<" "<<p.second;',
                "101 Ravi", "Stores two related values.",
                ["utility","string"]),

            ex("make_pair()", "make_pair(a,b)",
                'auto p=make_pair(10,20);\ncout<<p.first<<" "<<p.second;',
                "10 20", "Deduces pair element types.", ["utility"]),

            ex("tuple", "tuple<int,double,string>",
                'tuple<int,double,string> t{1,3.5,"C++"};\ncout<<get<2>(t);',
                "C++", "Stores multiple typed values.",
                ["tuple","string"]),

            ex("get()", "get<0>(t)",
                "auto t=make_tuple(10,20,30);\ncout<<get<0>(t);",
                "10", "Accesses a tuple element.", ["tuple"]),

            ex("Structured binding", "auto [a,b]=pair;",
                'pair<int,int> p{10,20};\nauto [a,b]=p;\ncout<<a+b;',
                "30", "Introduces names for individual elements.",
                ["utility"])
        ]),

    t24("Optional, Variant and Any",
        "Modern utility types represent optional or dynamically selected values.",
        [
            ex("optional", "optional<int> n=10;",
                "optional<int> n=10;\ncout<<n.value();",
                "10", "Represents an optionally present integer.",
                ["optional"]),

            ex("value_or()", "n.value_or(100)",
                "optional<int> n;\ncout<<n.value_or(100);",
                "100", "Returns a fallback when no value is present.",
                ["optional"]),

            ex("has_value()", "n.has_value()",
                "optional<int> n=10;\ncout<<n.has_value();",
                "1", "Checks whether a value exists.",
                ["optional"]),

            ex("variant", "variant<int,string>",
                'variant<int,string> v="Hello";\ncout<<get<string>(v);',
                "Hello", "Stores one of the declared alternative types.",
                ["variant","string"]),

            ex("holds_alternative()", "holds_alternative<int>(v)",
                "variant<int,double> v=10;\ncout<<holds_alternative<int>(v);",
                "1", "Checks the active alternative.", ["variant"]),

            ex("any", "any a=100;",
                "any a=100;\ncout<<any_cast<int>(a);",
                "100", "Stores a value with runtime type information.",
                ["any"])
        ]),

    t24("Move Semantics and Rvalue References",
        "Move semantics allow resources to be transferred efficiently.",
        [
            ex("Rvalue reference", "int&& n=10;",
                "int&& n=10;\ncout<<n;",
                "10", "Binds an rvalue reference to a temporary integer."),

            ex("std::move()", "string b=move(a);",
                'string a="CodeBook";\nstring b=move(a);\ncout<<b;',
                "CodeBook", "Allows the destination to acquire the source resources.",
                ["string","utility"]),

            ex("std::forward()", "forward<T>(value)",
                "cout<<identity(50);",
                "50", "Preserves the value category during forwarding.",
                ["utility"],
                "template<typename T>auto identity(T&& n){return forward<T>(n);}")
        ]),

    t24("Multithreading Fundamentals",
        "Threads allow independent tasks to execute concurrently.",
        [
            ex("thread", "thread t(function);",
                'thread t([](){cout<<"Worker";});\nt.join();',
                "Worker", "Starts a thread and waits for completion.",
                ["thread"]),

            ex("join()", "t.join();",
                'thread t([](){cout<<"Task\\n";});\nt.join();\ncout<<"Completed";',
                "Task\nCompleted", "Waits before continuing.",
                ["thread"]),

            ex("mutex", "lock_guard<mutex> lock(m);",
                "mutex m;\nint n=0;\nauto task=[&](){lock_guard<mutex> lock(m);n++;};\nthread a(task),b(task);\na.join();b.join();\ncout<<n;",
                "2", "A mutex protects shared state.",
                ["thread","mutex"]),

            ex("atomic", "atomic<int> n{0};",
                "atomic<int> n{0};\nthread a([&](){n++;});\nthread b([&](){n++;});\na.join();b.join();\ncout<<n.load();",
                "2", "Atomic increments avoid a data race.",
                ["thread","atomic"])
        ]),

    t24("C++20 Concepts and Ranges",
        "C++20 provides template constraints and range-based algorithms.",
        [
            ex("Concepts C++20", "template<integral T>",
                "cout<<add(10,20);",
                "30", "The concept constrains arguments to integral types.",
                ["concepts"],
                "template<integral T>T add(T a,T b){return a+b;}"),

            ex("Ranges sort C++20", "ranges::sort(v);",
                'vector<int> v{3,1,2};\nranges::sort(v);\nfor(int n:v)cout<<n<<" ";',
                "1 2 3", "Sorts an entire range.",
                ["vector","algorithm"]),

            ex("Filter view C++20", "v | views::filter(predicate)",
                'vector<int> v{1,2,3,4};\nfor(int n:v|views::filter([](int x){return x%2==0;}))cout<<n<<" ";',
                "2 4", "Creates a lazy filtered view.",
                ["vector","ranges"]),

            ex("Transform view C++20", "v | views::transform(function)",
                'vector<int> v{1,2,3};\nfor(int n:v|views::transform([](int x){return x*x;}))cout<<n<<" ";',
                "1 4 9", "Creates a lazy transformed view.",
                ["vector","ranges"])
        ])
];

// =====================================================
// CHAPTER 25 - PRACTICE PROGRAMS AND MINI PROJECTS
// 5 LESSONS
// =====================================================

const t25 = chapter("25", "Practice Programs and Mini Projects", "Advanced");

const practice = [

    t25("Number-Based Programs",
        "Number programs develop arithmetic and problem-solving skills.",
        [
            ex("Prime number", "n%i==0",
                'int n=17;\nbool prime=n>=2;\nfor(int i=2;i<=n/i;i++)if(n%i==0){prime=false;break;}\ncout<<(prime?"Prime":"Not prime");',
                "Prime", "Checks for divisors."),

            ex("Palindrome", "reverse==original",
                'int n=121,t=n,r=0;\nwhile(t>0){r=r*10+t%10;t/=10;}\ncout<<(r==n?"Palindrome":"Not palindrome");',
                "Palindrome", "Compares reversed digits with the original."),

            ex("Armstrong", "sum+=d*d*d;",
                'int n=153,t=n,sum=0;\nwhile(t>0){int d=t%10;sum+=d*d*d;t/=10;}\ncout<<(sum==n?"Armstrong":"Not Armstrong");',
                "Armstrong", "Checks a three-digit Armstrong number."),

            ex("Digit sum", "sum+=n%10;",
                "int n=12345,sum=0;\nwhile(n>0){sum+=n%10;n/=10;}\ncout<<sum;",
                "15", "Adds the individual digits."),

            ex("Factorial", "result*=i;",
                "int result=1;\nfor(int i=1;i<=5;i++)result*=i;\ncout<<result;",
                "120", "Multiplies integers from one to five.")
        ]),

    t25("Pattern Printing Programs",
        "Nested loops generate visual patterns.",
        [
            ex("Triangle", "for(int j=1;j<=i;j++)",
                'for(int i=1;i<=4;i++){\nfor(int j=1;j<=i;j++)cout<<"*";\ncout<<"\\n";}',
                "*\n**\n***\n****", "Increases the number of stars per row."),

            ex("Square", "for(int j=0;j<3;j++)",
                'for(int i=0;i<3;i++){\nfor(int j=0;j<3;j++)cout<<"*";\ncout<<"\\n";}',
                "***\n***\n***", "Prints equal-length rows."),

            ex("Pyramid", "2*i-1",
                'for(int i=1;i<=3;i++){\nfor(int j=0;j<3-i;j++)cout<<" ";\nfor(int j=0;j<2*i-1;j++)cout<<"*";\ncout<<"\\n";}',
                "  *\n ***\n*****", "Uses spaces to center the stars."),

            ex("Number pattern", "cout<<j;",
                'for(int i=1;i<=3;i++){\nfor(int j=1;j<=i;j++)cout<<j;\ncout<<"\\n";}',
                "1\n12\n123", "Displays increasing number sequences.")
        ]),

    t25("Searching and Sorting Programs",
        "Searching locates elements while sorting arranges them.",
        [
            ex("Linear search", "if(a[i]==target)",
                "int a[]={10,20,30},index=-1;\nfor(int i=0;i<3;i++)if(a[i]==20){index=i;break;}\ncout<<index;",
                "1", "Checks elements sequentially."),

            ex("Binary search", "mid=low+(high-low)/2;",
                "int a[]={10,20,30,40,50};\nint low=0,high=4,index=-1;\nwhile(low<=high){int mid=low+(high-low)/2;if(a[mid]==40){index=mid;break;}if(a[mid]<40)low=mid+1;else high=mid-1;}\ncout<<index;",
                "3", "Repeatedly reduces the search interval."),

            ex("Bubble sort", "if(a[j]>a[j+1])",
                'int a[]={30,10,20};\nfor(int i=0;i<2;i++)for(int j=0;j<2-i;j++)if(a[j]>a[j+1])swap(a[j],a[j+1]);\nfor(int n:a)cout<<n<<" ";',
                "10 20 30", "Swaps adjacent out-of-order elements.",
                ["utility"]),

            ex("Selection sort", "swap(a[i],a[minIndex]);",
                'int a[]={30,10,20};\nfor(int i=0;i<2;i++){int m=i;for(int j=i+1;j<3;j++)if(a[j]<a[m])m=j;swap(a[i],a[m]);}\nfor(int n:a)cout<<n<<" ";',
                "10 20 30", "Selects the smallest remaining element.",
                ["utility"]),

            ex("Insertion sort", "a[j+1]=key;",
                'int a[]={30,10,20};\nfor(int i=1;i<3;i++){int key=a[i],j=i-1;while(j>=0&&a[j]>key){a[j+1]=a[j];j--;}a[j+1]=key;}\nfor(int n:a)cout<<n<<" ";',
                "10 20 30", "Inserts each element into the sorted prefix.")
        ]),

    t25("Student Management Mini Project",
        "A student management program combines classes, vectors and record processing.",
        [
            ex("Student records", "vector<Student> students;",
                'vector<Student> students{{101,"Ravi",90},{102,"Anu",95}};\nfor(const auto& s:students)cout<<s.id<<" "<<s.name<<" "<<s.marks<<"\\n";',
                "101 Ravi 90\n102 Anu 95",
                "Stores and displays multiple student records.",
                ["vector","string"],
                "struct Student{int id;string name;int marks;};"),

            ex("Search student", "find_if(first,last,predicate)",
                'vector<Student> students{{101,"Ravi"},{102,"Anu"}};\nauto it=find_if(students.begin(),students.end(),[](const Student& s){return s.id==102;});\nif(it!=students.end())cout<<it->name;',
                "Anu", "Finds a student using their ID.",
                ["vector","string","algorithm"],
                "struct Student{int id;string name;};"),

            ex("Average marks", "total/students.size()",
                "vector<int> marks{80,90,100};\nint total=accumulate(marks.begin(),marks.end(),0);\ncout<<static_cast<double>(total)/marks.size();",
                "90", "Calculates the average of sample marks.",
                ["vector","numeric"])
        ]),

    t25("Calculator and Inventory Mini Projects",
        "Mini projects combine functions, classes, containers and calculations.",
        [
            ex("Calculator", "switch(op)",
                'double a=20,b=5;\nchar op=\'+\';\nswitch(op){case \'+\':cout<<a+b;break;case \'-\':cout<<a-b;break;case \'*\':cout<<a*b;break;case \'/\':if(b!=0)cout<<a/b;else cout<<"Invalid division";break;default:cout<<"Invalid operator";}',
                "25", "Selects an arithmetic operation."),

            ex("Inventory", "vector<Product> products;",
                'vector<Product> products{{"Mouse",5,500},{"Keyboard",3,1000}};\ndouble total=0;\nfor(const auto& p:products){cout<<p.name<<": "<<p.quantity<<"\\n";total+=p.quantity*p.price;}\ncout<<"Total: "<<total;',
                "Mouse: 5\nKeyboard: 3\nTotal: 5500",
                "Calculates the total value of sample inventory.",
                ["vector","string"],
                "struct Product{string name;int quantity;double price;};"),

            ex("Quiz score", "if(answer==correct) score++;",
                'vector<char> correct{\'A\',\'B\',\'C\'},answers{\'A\',\'B\',\'A\'};\nint score=0;\nfor(size_t i=0;i<correct.size();i++)if(correct[i]==answers[i])score++;\ncout<<"Score: "<<score<<"/"<<correct.size();',
                "Score: 2/3", "Compares submitted answers with correct answers.",
                ["vector"])
        ])
];

// =====================================================
// EXPORT ALL 25 CHAPTERS
// =====================================================

export const cppLessons = [
    ...fundamentals,
    ...dataTypes,
    ...operators,
    ...inputOutput,
    ...conditions,
    ...loops,
    ...arrays,
    ...strings,
    ...functions,
    ...recursion,
    ...pointers,
    ...classes,
    ...constructors,
    ...inheritance,
    ...polymorphism,
    ...encapsulation,
    ...overloading,
    ...templates,
    ...exceptions,
    ...files,
    ...containers,
    ...algorithms,
    ...memory,
    ...modern,
    ...practice
];
