
/* =====================================================
   CODEBOOK - COMPLETE C PROGRAMMING LIBRARY
   20 CHAPTERS | 120 LESSONS
   Compatible with Notebook.jsx and ExampleViewer.jsx
===================================================== */

// Reusable C program generator

function program(body, headers = ["stdio.h"]) {
    return `${headers.map(h => `#include <${h}>`).join("\n")}

int main(void) {
    ${body.replace(/\n/g, "\n    ")}

    return 0;
}`;
}

// Individual example generator

function ex(
    operator,
    explanation,
    syntax,
    code,
    output,
    working,
    mistake,
    practice
) {
    return {
        operator,
        title: operator,
        explanation,
        syntax,
        code,
        output,
        working,
        mistake,
        practice
    };
}

// Lesson generator

function lesson(
    id,
    category,
    title,
    explanation,
    points,
    examples,
    interview,
    level = "Beginner"
) {
    return {
        id: `c-${id}`,
        category,
        title,
        level,
        explanation,
        points,
        examples,
        interview,
        syntax: examples[0].syntax,
        code: examples[0].code,
        output: examples[0].output,
        practice: examples[0].practice
    };
}

// Short lesson helper

function topic(id, category, title, description, syntax,
    code, output, working, mistake, practice,
    level = "Beginner") {

    return lesson(
        id,
        category,
        title,
        description,
        [description, working, mistake],
        [
            ex(title, description, syntax,
                code, output, working, mistake, practice)
        ],
        `Explain ${title} with an example.`,
        level
    );
}

// =====================================================
// CHAPTER 01 - C PROGRAMMING FUNDAMENTALS
// 8 LESSONS
// =====================================================

const ch1 = "C Programming Fundamentals";

const fundamentals = [

    topic(
        "introduction", ch1,
        "Introduction to C",
        "C is a general-purpose procedural programming language developed by Dennis Ritchie.",
        "int main(void) { return 0; }",
        program('printf("Hello, World!\\n");'),
        "Hello, World!",
        "Execution begins inside the main function.",
        "C is case-sensitive.",
        "Display your name and college."
    ),

    topic(
        "structure", ch1,
        "Structure of a C Program",
        "A C program contains declarations, functions and executable statements.",
        "#include <stdio.h>\nint main(void)",
        program('printf("CodeBook\\n");'),
        "CodeBook",
        "The header provides the declaration of printf.",
        "Statements normally require semicolons.",
        "Write a program displaying three messages."
    ),

    topic(
        "compilation", ch1,
        "Compilation and Execution",
        "C source code is translated and linked into an executable program.",
        "gcc main.c -o main",
        program('printf("Compilation successful\\n");'),
        "Compilation successful",
        "Preprocessing, compilation, assembly and linking produce an executable.",
        "A compatible C compiler must be installed.",
        "Compile a simple C program."
    ),

    topic(
        "tokens", ch1,
        "Tokens in C",
        "Tokens are lexical units such as keywords, identifiers, constants and operators.",
        "int number = 10;",
        program('int number = 10;\nprintf("%d", number);'),
        "10",
        "int is a keyword, number is an identifier and 10 is a constant.",
        "Identifiers cannot contain spaces.",
        "Identify the tokens in a declaration."
    ),

    topic(
        "keywords", ch1,
        "Keywords and Identifiers",
        "Keywords have reserved meanings, while identifiers name program entities.",
        "int student_marks;",
        program('int student_marks = 95;\nprintf("%d", student_marks);'),
        "95",
        "The identifier stores a student mark.",
        "Reserved keywords cannot be used as variable names.",
        "Create five valid identifiers."
    ),

    lesson(
        "comments", ch1,
        "Comments in C",
        "Comments document source code and are not executed.",
        [
            "Single-line comments begin with //.",
            "Block comments use /* and */.",
            "Block comments cannot be nested."
        ],
        [
            ex(
                "//", "Single-line comment.",
                "// comment",
                program('// Display message\nprintf("Hello");'),
                "Hello",
                "The comment is ignored during translation.",
                "Do not place required code after //.",
                "Add comments to a program."
            ),
            ex(
                "/* */", "Multiline comment.",
                "/* comment */",
                program('/* This is\n   a comment */\nprintf("C Programming");'),
                "C Programming",
                "The block comment spans multiple lines.",
                "Always close block comments.",
                "Document a calculation."
            )
        ],
        "Differentiate single-line and block comments."
    ),

    lesson(
        "escape-sequences", ch1,
        "Escape Sequences",
        "Escape sequences represent special characters inside literals.",
        ["\\n creates a newline.", "\\t creates a tab.", "\\\\ represents a backslash."],
        [
            ex("\\n", "Newline character.", "\\n",
                program('printf("Hello\\nWorld");'),
                "Hello\nWorld",
                "The cursor moves to the next line.",
                "Use a backslash, not a forward slash.",
                "Display three separate lines."),

            ex("\\t", "Horizontal tab.", "\\t",
                program('printf("A\\tB");'),
                "A\tB",
                "A tab separates the characters.",
                "Tab width depends on the terminal.",
                "Display tab-separated values."),

            ex("\\\\", "Literal backslash.", "\\\\",
                program('printf("A\\\\B");'),
                "A\\B",
                "Two backslashes represent one backslash.",
                "Escape literal backslashes.",
                "Display a sample file path."),

            ex('\\"', "Double quotation mark.", '\\"',
                program('printf("\\"Hello\\"");'),
                '"Hello"',
                "Escaping preserves quotation marks.",
                "Unescaped quotes may terminate the string.",
                "Print a quoted message.")
        ],
        "What are escape sequences?"
    ),

    topic(
        "first-program", ch1,
        "Writing Your First C Program",
        "A basic program combines declarations, calculations and output.",
        "result = a + b;",
        program('int a = 10, b = 20;\nint result = a + b;\nprintf("Sum = %d", result);'),
        "Sum = 30",
        "The two integers are added and displayed.",
        "Use the correct printf format.",
        "Calculate the product of two numbers."
    )
];

// =====================================================
// CHAPTER 02 - DATA TYPES AND VARIABLES
// 6 LESSONS
// =====================================================

const ch2 = "Data Types and Variables";

const dataTypes = [

    lesson(
        "primitive-types", ch2,
        "Basic Data Types",
        "Data types determine the kind of values a variable can represent.",
        ["int stores integers.", "float and double store floating-point values.", "char stores character values."],
        [
            ex("int", "Integer value.", "int n = 25;",
                program('int n = 25;\nprintf("%d", n);'),
                "25", "An integer is stored.",
                "Integer types have finite ranges.", "Store your roll number."),

            ex("float", "Floating-point value.", "float x = 3.5f;",
                program('float x = 3.5f;\nprintf("%.2f", x);'),
                "3.50", "The format prints two decimal places.",
                "Floating-point values can be approximate.", "Store a decimal value."),

            ex("double", "Double precision value.", "double x = 12.345;",
                program('double x = 12.345;\nprintf("%.3f", x);'),
                "12.345", "double provides floating-point precision.",
                "Use correct format specifiers.", "Display a decimal to four places."),

            ex("char", "Character value.", "char grade = 'A';",
                program("char grade = 'A';\nprintf(\"%c\", grade);"),
                "A", "The character is displayed.",
                "Use single quotes for character constants.", "Display a grade."),

            ex("_Bool", "Boolean value.", "_Bool valid = 1;",
                program('_Bool valid = 1;\nprintf("%d", valid);'),
                "1", "Boolean values represent zero or one.",
                "Nonzero values convert to one.", "Store a false value.")
        ],
        "Explain the basic data types in C."
    ),

    topic(
        "variables", ch2,
        "Variable Declaration and Initialization",
        "Variables are named objects that store values.",
        "int age = 18;",
        program('int a = 10;\nint b = 20;\nprintf("%d", a + b);'),
        "30",
        "The initialized variables are added.",
        "Do not read uninitialized automatic variables.",
        "Declare and initialize three variables."
    ),

    lesson(
        "constants", ch2,
        "Constants and Literals",
        "Constants represent values that do not change through ordinary assignment.",
        ["const restricts modification.", "Macros can represent constants.", "Literals appear directly in source code."],
        [
            ex("const", "Read-only qualified object.", "const int MAX = 100;",
                program('const int MAX = 100;\nprintf("%d", MAX);'),
                "100", "MAX is initialized once.",
                "Do not assign another value to MAX.", "Declare a constant."),

            ex("#define", "Macro constant.", "#define PI 3.14",
                '#include <stdio.h>\n#define PI 3.14\nint main(void) {\n    printf("%.2f", PI);\n    return 0;\n}',
                "3.14", "The macro is replaced during preprocessing.",
                "Do not add an unnecessary semicolon.", "Define a maximum value.")
        ],
        "Differentiate const and #define."
    ),

    topic(
        "type-modifiers", ch2,
        "Type Modifiers",
        "signed, unsigned, short and long modify integer type properties.",
        "unsigned int n = 100;",
        program('unsigned int n = 100;\nlong int m = 1000L;\nprintf("%u %ld", n, m);'),
        "100 1000",
        "Different integer types represent different ranges.",
        "Use matching format specifiers.",
        "Declare unsigned and long variables."
    ),

    lesson(
        "conversion", ch2,
        "Type Conversion and Type Casting",
        "Values may be converted implicitly or explicitly between compatible types.",
        ["Implicit conversions occur automatically.", "Explicit casts use a type name.", "Conversions can lose information."],
        [
            ex("Implicit", "Integer to double.", "double x = 10;",
                program('double x = 10;\nprintf("%.1f", x);'),
                "10.0", "The integer converts to double.",
                "Conversions may change precision.", "Convert an integer to float."),

            ex("Explicit", "Explicit floating-point division.", "(double)a / b",
                program('int a = 5, b = 2;\nprintf("%.1f", (double)a / b);'),
                "2.5", "Casting changes the arithmetic type.",
                "Casting after integer division cannot restore the fraction.", "Calculate a decimal average.")
        ],
        "Differentiate implicit and explicit conversion."
    ),

    topic(
        "sizeof", ch2,
        "Sizeof Operator",
        "sizeof reports the size of a type or object in bytes.",
        "sizeof(type)",
        program('printf("%zu", sizeof(char));'),
        "1",
        "The size of char is always one C byte.",
        "Other type sizes depend on the implementation.",
        "Display the sizes of int, float and double."
    )
];

// =====================================================
// CHAPTER 03 - OPERATORS AND EXPRESSIONS
// 8 LESSONS
// =====================================================

const ch3 = "Operators and Expressions";

function binaryExample(symbol, a, b, output, description) {
    return ex(
        symbol,
        description,
        `a ${symbol} b`,
        program(`int a = ${a}, b = ${b};\nprintf("%d", a ${symbol} b);`),
        output,
        `The ${symbol} operator evaluates the two operands.`,
        "Check operand types and valid input ranges.",
        `Try the ${symbol} operator with different values.`
    );
}

const operators = [

    lesson(
        "arithmetic", ch3,
        "Arithmetic Operators",
        "Arithmetic operators perform mathematical calculations.",
        ["Addition and subtraction combine values.", "Division of integers truncates toward zero.", "The remainder operator requires integer operands."],
        [
            binaryExample("+", 10, 3, "13", "Addition"),
            binaryExample("-", 10, 3, "7", "Subtraction"),
            binaryExample("*", 10, 3, "30", "Multiplication"),
            binaryExample("/", 10, 3, "3", "Integer division"),
            binaryExample("%", 10, 3, "1", "Remainder")
        ],
        "Explain all arithmetic operators."
    ),

    lesson(
        "relational", ch3,
        "Relational Operators",
        "Relational operators compare values and produce zero or one.",
        ["True is represented by 1.", "False is represented by 0.", "Equality uses ==."],
        [
            binaryExample("==", 10, 10, "1", "Equal to"),
            binaryExample("!=", 10, 5, "1", "Not equal to"),
            binaryExample(">", 10, 5, "1", "Greater than"),
            binaryExample("<", 10, 5, "0", "Less than"),
            binaryExample(">=", 10, 10, "1", "Greater than or equal"),
            binaryExample("<=", 10, 5, "0", "Less than or equal")
        ],
        "What is the difference between = and ==?"
    ),

    lesson(
        "logical", ch3,
        "Logical Operators",
        "Logical operators combine or invert truth conditions.",
        ["&& represents logical AND.", "|| represents logical OR.", "! represents logical NOT."],
        [
            binaryExample("&&", 1, 0, "0", "Logical AND"),
            binaryExample("||", 1, 0, "1", "Logical OR"),
            ex("!", "Logical NOT.", "!a",
                program('int a = 0;\nprintf("%d", !a);'),
                "1", "Zero becomes true when negated.",
                "Do not confuse ! with bitwise ~.",
                "Negate a true condition.")
        ],
        "Explain logical operators and short-circuit evaluation."
    ),

    lesson(
        "assignment", ch3,
        "Assignment Operators",
        "Assignment operators store or update values.",
        ["= assigns a value.", "Compound assignments combine an operation and assignment."],
        [
            ["=", 5, "5"],
            ["+=", 5, "15"],
            ["-=", 5, "5"],
            ["*=", 5, "50"],
            ["/=", 5, "2"],
            ["%=", 3, "1"],
            ["&=", 3, "2"],
            ["|=", 3, "11"],
            ["^=", 3, "9"],
            ["<<=", 1, "20"],
            [">>=", 1, "5"]
        ].map(([op, value, output]) =>
            ex(op, `Assignment using ${op}.`,
                `a ${op} ${value};`,
                program(`int a = 10;\na ${op} ${value};\nprintf("%d", a);`),
                output,
                "The operation updates the stored value.",
                "Avoid division by zero and invalid shifts.",
                `Practice ${op} with another value.`)
        ),
        "What are compound assignment operators?"
    ),

    lesson(
        "increment-decrement", ch3,
        "Increment and Decrement Operators",
        "Increment and decrement change a value by one.",
        ["Prefix changes the value before producing it.", "Postfix produces the old value."],
        [
            ["++a", "6 6"],
            ["a++", "5 6"],
            ["--a", "4 4"],
            ["a--", "5 4"]
        ].map(([expression, output]) =>
            ex(expression, "Increment or decrement expression.",
                expression,
                program(`int a = 5;\nint result = ${expression};\nprintf("%d %d", result, a);`),
                output,
                "The expression result and updated variable are displayed.",
                "Avoid unsequenced modifications of the same variable.",
                "Compare prefix and postfix behavior.")
        ),
        "Differentiate prefix and postfix operators."
    ),

    topic(
        "ternary", ch3,
        "Conditional Operator",
        "The conditional operator selects one of two expressions.",
        "condition ? value1 : value2",
        program('int a = 10, b = 20;\nint max = a > b ? a : b;\nprintf("%d", max);'),
        "20",
        "The false condition selects b.",
        "Avoid unnecessarily complicated nested conditional expressions.",
        "Find the smaller of two numbers."
    ),

    lesson(
        "bitwise-intro", ch3,
        "Bitwise Operators",
        "Bitwise operators manipulate individual bits of integer values.",
        ["& performs AND.", "| performs OR.", "^ performs XOR.", "~ complements bits."],
        [
            binaryExample("&", 5, 3, "1", "Bitwise AND"),
            binaryExample("|", 5, 3, "7", "Bitwise OR"),
            binaryExample("^", 5, 3, "6", "Bitwise XOR"),
            binaryExample("<<", 5, 1, "10", "Left shift"),
            binaryExample(">>", 5, 1, "2", "Right shift"),
            ex("~", "Bitwise complement.", "~value",
                program('unsigned int value = 5;\nprintf("%u", (~value) & 15u);'),
                "10", "The low four bits of 0101 become 1010.",
                "The full complement depends on integer width.",
                "Complement the low four bits of another value.")
        ],
        "Differentiate logical and bitwise operators."
    ),

    topic(
        "precedence", ch3,
        "Operator Precedence and Associativity",
        "Precedence and associativity determine how expressions are grouped.",
        "a + b * c",
        program('printf("%d\\n", 2 + 3 * 4);\nprintf("%d", (2 + 3) * 4);'),
        "14\n20",
        "Multiplication binds more tightly than addition.",
        "Precedence does not generally determine evaluation order.",
        "Evaluate expressions using parentheses."
    )
];

// =====================================================
// CHAPTER 04 - INPUT AND OUTPUT
// 5 LESSONS
// =====================================================

const ch4 = "Input and Output Functions";

const inputOutput = [

    lesson(
        "printf", ch4,
        "Printf Function",
        "printf displays formatted output.",
        ["%d prints int.", "%f prints double.", "%c prints a character.", "%s prints a string."],
        [
            ex("%d", "Integer output.", 'printf("%d", n);',
                program('printf("%d", 100);'),
                "100", "The integer is formatted as decimal.",
                "Match the argument type.", "Display an integer."),

            ex("%f", "Decimal output.", 'printf("%.2f", n);',
                program('printf("%.2f", 3.14159);'),
                "3.14", "Two decimal places are displayed.",
                "Formatting does not change the stored value.", "Display a price."),

            ex("%c", "Character output.", 'printf("%c", c);',
                program("printf(\"%c\", 'A');"),
                "A", "The character is displayed.",
                "Use a valid character value.", "Display a grade."),

            ex("%s", "String output.", 'printf("%s", text);',
                program('printf("%s", "CodeBook");'),
                "CodeBook", "The string is printed until its null terminator.",
                "Use a valid null-terminated string.", "Display a subject name.")
        ],
        "Explain printf format specifiers."
    ),

    lesson(
        "scanf", ch4,
        "Scanf Function",
        "scanf reads formatted input and returns the number of successful assignments.",
        ["Use addresses for ordinary numeric variables.", "Check the return value.", "Limit string input width."],
        [
            ex("%d", "Read an integer.", 'scanf("%d", &n);',
                program('int n;\nif (scanf("%d", &n) == 1)\n    printf("%d", n);'),
                "Input: 25\nOutput: 25",
                "The input is converted and stored in n.",
                "Do not omit the address operator.", "Read two integers."),

            ex("%f", "Read a float.", 'scanf("%f", &n);',
                program('float n;\nif (scanf("%f", &n) == 1)\n    printf("%.2f", n);'),
                "Input: 3.5\nOutput: 3.50",
                "scanf converts input into a float.",
                "Use %lf when reading a double.", "Read a decimal value."),

            ex("%s", "Read a word safely.", 'scanf("%19s", text);',
                program('char text[20];\nif (scanf("%19s", text) == 1)\n    printf("%s", text);'),
                "Input: Python\nOutput: Python",
                "The width limits input to fit the array.",
                "scanf %s stops at whitespace.", "Read a short subject name.")
        ],
        "Why is & used in scanf?"
    ),

    lesson(
        "character-io", ch4,
        "Getchar and Putchar",
        "Character I/O functions read and write individual characters.",
        ["getchar returns int.", "putchar writes a character.", "EOF indicates end-of-file or input failure."],
        [
            ex("getchar()", "Read one character.", "int c = getchar();",
                program('int c = getchar();\nif (c != EOF)\n    printf("%c", c);'),
                "Input: A\nOutput: A",
                "The input character is read and displayed.",
                "Store getchar results in int to distinguish EOF.", "Read a letter."),

            ex("putchar()", "Write one character.", "putchar(c);",
                program("putchar('C');"),
                "C", "The character is sent to standard output.",
                "putchar writes one character at a time.", "Print three characters.")
        ],
        "Differentiate getchar and putchar."
    ),

    lesson(
        "string-io", ch4,
        "Fgets and Puts",
        "fgets reads bounded text, while puts writes a string followed by a newline.",
        ["fgets limits the number of characters read.", "puts adds a newline.", "Never use the removed gets function."],
        [
            ex("fgets()", "Read a line.", "fgets(text, sizeof text, stdin);",
                program('char text[50];\nif (fgets(text, sizeof text, stdin))\n    printf("%s", text);'),
                "Input: Hello C\nOutput: Hello C",
                "The input line is stored in a bounded array.",
                "fgets may retain the newline.", "Read a full name."),

            ex("puts()", "Display a string.", "puts(text);",
                program('puts("Learn C Programming");'),
                "Learn C Programming",
                "puts writes the text and a newline.",
                "The argument must be a valid string.", "Display two messages.")
        ],
        "Why is fgets preferred over gets?"
    ),

    topic(
        "formatted-output", ch4,
        "Width and Precision",
        "Format specifications control output width, alignment and precision.",
        'printf("%8.2f", value);',
        program('printf("|%8.2f|", 12.5);'),
        "|   12.50|",
        "The value occupies at least eight character positions.",
        "Field width is a minimum, not a maximum.",
        "Display a formatted marks table."
    )
];

// =====================================================
// CHAPTER 05 - CONDITIONAL STATEMENTS
// 5 LESSONS
// =====================================================

const ch5 = "Conditional Statements";

const conditions = [

    topic(
        "if", ch5,
        "If Statement",
        "An if statement executes a block when its condition is nonzero.",
        "if (condition) { statements; }",
        program('int n = 10;\nif (n > 0) {\n    printf("Positive");\n}'),
        "Positive",
        "The condition is true.",
        "Do not place an accidental semicolon after if.",
        "Check whether a number is even."
    ),

    topic(
        "if-else", ch5,
        "If Else Statement",
        "An if-else statement selects between two blocks.",
        "if (condition) { } else { }",
        program('int n = 7;\nif (n % 2 == 0)\n    printf("Even");\nelse\n    printf("Odd");'),
        "Odd",
        "The remainder is nonzero, so else executes.",
        "Use == for equality comparisons.",
        "Check pass or fail."
    ),

    topic(
        "else-if", ch5,
        "Else If Ladder",
        "An else-if ladder checks multiple conditions in sequence.",
        "if (a) { } else if (b) { } else { }",
        program('int marks = 85;\nif (marks >= 90)\n    printf("A+");\nelse if (marks >= 80)\n    printf("A");\nelse\n    printf("B");'),
        "A",
        "The first matching branch executes.",
        "Order overlapping conditions carefully.",
        "Create a grading program."
    ),

    topic(
        "nested-if", ch5,
        "Nested If Statements",
        "Nested if statements place one condition inside another.",
        "if (a) { if (b) { } }",
        program('int n = 12;\nif (n > 0) {\n    if (n % 2 == 0)\n        printf("Positive Even");\n}'),
        "Positive Even",
        "Both conditions must be true.",
        "Use braces to make nesting clear.",
        "Find the largest of three numbers."
    ),

    lesson(
        "switch", ch5,
        "Switch Statement",
        "switch selects a branch using an integer-compatible controlling expression.",
        ["case labels are integer constant expressions.", "break exits the switch.", "default handles unmatched values."],
        [
            ex("case", "Select a matching case.",
                "switch (n) { case 1: break; }",
                program('int day = 2;\nswitch (day) {\ncase 1: puts("Monday"); break;\ncase 2: puts("Tuesday"); break;\ndefault: puts("Invalid");\n}'),
                "Tuesday", "Case 2 matches.",
                "Omitting break may cause fall-through.",
                "Display all seven weekdays."),

            ex("default", "Handle unmatched values.",
                "default: statements;",
                program('int n = 5;\nswitch (n) {\ncase 1: puts("One"); break;\ndefault: puts("Other");\n}'),
                "Other", "No case matches, so default executes.",
                "Case labels must be unique.",
                "Create a menu-driven calculator.")
        ],
        "Differentiate switch and if-else."
    )
];

// =====================================================
// CHAPTER 06 - LOOPS AND CONTROL STATEMENTS
// 7 LESSONS
// =====================================================

const ch6 = "Loops and Control Statements";

const loops = [

    topic(
        "for", ch6,
        "For Loop",
        "A for loop combines initialization, condition and update.",
        "for (int i = 0; i < n; i++)",
        program('for (int i = 1; i <= 5; i++)\n    printf("%d ", i);'),
        "1 2 3 4 5",
        "The counter increases after each iteration.",
        "Check loop boundaries.",
        "Display numbers from 1 to 20."
    ),

    topic(
        "while", ch6,
        "While Loop",
        "A while loop repeats while its condition remains true.",
        "while (condition) { statements; }",
        program('int i = 1;\nwhile (i <= 5) {\n    printf("%d ", i);\n    i++;\n}'),
        "1 2 3 4 5",
        "The condition is checked before each iteration.",
        "Update the loop variable.",
        "Calculate the sum of ten numbers."
    ),

    topic(
        "do-while", ch6,
        "Do While Loop",
        "A do-while loop executes its body before checking the condition.",
        "do { statements; } while (condition);",
        program('int i = 1;\ndo {\n    printf("%d ", i);\n    i++;\n} while (i <= 3);'),
        "1 2 3",
        "The loop executes at least once.",
        "Include the final semicolon.",
        "Create a repeating menu."
    ),

    topic(
        "nested-loops", ch6,
        "Nested Loops",
        "A nested loop executes an inner loop for each outer iteration.",
        "for (...) { for (...) { } }",
        program('for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        printf("*");\n    printf("\\n");\n}'),
        "*\n**\n***",
        "The inner loop controls the stars in each row.",
        "Use separate loop variables.",
        "Print a square pattern."
    ),

    topic(
        "break", ch6,
        "Break Statement",
        "break exits the nearest enclosing loop or switch.",
        "break;",
        program('for (int i = 1; i <= 10; i++) {\n    if (i == 4) break;\n    printf("%d ", i);\n}'),
        "1 2 3",
        "The loop stops when i equals four.",
        "break does not automatically exit every nested loop.",
        "Stop a loop when a target is found."
    ),

    topic(
        "continue", ch6,
        "Continue Statement",
        "continue skips the remaining statements of the current loop iteration.",
        "continue;",
        program('for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    printf("%d ", i);\n}'),
        "1 2 4 5",
        "The third iteration skips printf.",
        "In while loops, ensure updates are not accidentally skipped.",
        "Display only odd numbers."
    ),

    topic(
        "goto", ch6,
        "Goto Statement",
        "goto transfers control to a label within the same function.",
        "goto label;",
        program('goto finish;\nprintf("Skipped");\nfinish:\nprintf("Completed");'),
        "Completed",
        "Execution jumps directly to the label.",
        "Prefer structured control flow for ordinary programs.",
        "Compare goto with a conditional statement."
    )
];

// =====================================================
// CHAPTER 07 - ARRAYS
// 7 LESSONS
// =====================================================

const ch7 = "Arrays";

const arrays = [

    topic(
        "array-intro", ch7,
        "Introduction to Arrays",
        "An array stores a fixed number of elements of the same type.",
        "int arr[5];",
        program('int arr[5] = {10, 20, 30, 40, 50};\nprintf("%d", arr[0]);'),
        "10",
        "Array indexing starts at zero.",
        "Never access outside array boundaries.",
        "Create an array of five marks."
    ),

    topic(
        "array-initialization", ch7,
        "Array Initialization",
        "Array elements can be initialized using an initializer list.",
        "int arr[3] = {1, 2, 3};",
        program('int arr[4] = {10, 20};\nprintf("%d %d", arr[2], arr[3]);'),
        "0 0",
        "Remaining elements are initialized to zero.",
        "Uninitialized automatic arrays are different.",
        "Initialize an array of six integers."
    ),

    topic(
        "array-traversal", ch7,
        "Array Traversal",
        "Traversal visits each array element.",
        "for (int i = 0; i < size; i++)",
        program('int a[] = {10, 20, 30};\nfor (int i = 0; i < 3; i++)\n    printf("%d ", a[i]);'),
        "10 20 30",
        "The index visits every element.",
        "The final valid index is size minus one.",
        "Display an array in reverse order."
    ),

    topic(
        "array-sum", ch7,
        "Array Sum and Average",
        "Array elements can be accumulated to calculate statistics.",
        "sum += arr[i];",
        program('int a[] = {10, 20, 30};\nint sum = 0;\nfor (int i = 0; i < 3; i++) sum += a[i];\nprintf("Sum: %d\\nAverage: %.1f", sum, sum / 3.0);'),
        "Sum: 60\nAverage: 20.0",
        "Each element contributes to the total.",
        "Initialize the accumulator and avoid division by zero.",
        "Calculate average marks."
    ),

    topic(
        "array-search", ch7,
        "Searching Arrays",
        "Linear search checks elements until the target is found.",
        "if (arr[i] == target)",
        program('int a[] = {10, 20, 30};\nint index = -1;\nfor (int i = 0; i < 3; i++) {\n    if (a[i] == 20) {\n        index = i;\n        break;\n    }\n}\nprintf("%d", index);'),
        "1",
        "The target occurs at index one.",
        "Handle the case where no match exists.",
        "Search for an absent element."
    ),

    topic(
        "array-2d", ch7,
        "Two-Dimensional Arrays",
        "Two-dimensional arrays organize elements into rows and columns.",
        "int matrix[2][2];",
        program('int a[2][2] = {{1, 2}, {3, 4}};\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++)\n        printf("%d ", a[i][j]);\n    printf("\\n");\n}'),
        "1 2\n3 4",
        "Nested loops visit rows and columns.",
        "Check both dimensions.",
        "Display a 3 by 3 matrix."
    ),

    topic(
        "matrix-addition", ch7,
        "Matrix Operations",
        "Matrix addition combines corresponding elements of equally sized matrices.",
        "c[i][j] = a[i][j] + b[i][j];",
        program('int a[2][2] = {{1,2},{3,4}};\nint b[2][2] = {{5,6},{7,8}};\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++)\n        printf("%d ", a[i][j] + b[i][j]);\n    printf("\\n");\n}'),
        "6 8\n10 12",
        "Elements at corresponding positions are added.",
        "Matrix addition requires equal dimensions.",
        "Implement matrix subtraction.",
        "Intermediate"
    )
];

// =====================================================
// CHAPTER 08 - STRINGS AND STRING FUNCTIONS
// 8 LESSONS
// =====================================================

const ch8 = "Strings and String Functions";

const strings = [

    topic(
        "string-intro", ch8,
        "Introduction to Strings",
        "A C string is a sequence of characters terminated by a null character.",
        'char text[] = "Hello";',
        program('char text[] = "Hello";\nprintf("%s", text);'),
        "Hello",
        "The compiler includes the null terminator.",
        "Allocate space for the terminating null character.",
        "Store and display a name."
    ),

    topic(
        "string-traversal", ch8,
        "String Traversal",
        "Strings can be traversed character by character.",
        "while (text[i] != '\\0')",
        program('char text[] = "C";\nfor (int i = 0; text[i] != \'\\0\'; i++)\n    printf("%c", text[i]);'),
        "C",
        "Traversal stops at the null terminator.",
        "Do not read beyond the allocated array.",
        "Display every character on a new line."
    ),

    lesson(
        "string-length", ch8,
        "String Length",
        "strlen returns the number of characters before the null terminator.",
        ["strlen is declared in string.h.", "The terminator is excluded.", "The return type is size_t."],
        [
            ex("strlen()", "Calculate string length.", "strlen(text)",
                program('printf("%zu", strlen("Hello"));', ["stdio.h", "string.h"]),
                "5", "Five characters precede the terminator.",
                "Pass a valid null-terminated string.", "Find the length of a name."),

            ex("Manual", "Calculate length using a loop.", "while (text[i])",
                program('char text[] = "Hello";\nint i = 0;\nwhile (text[i] != \'\\0\') i++;\nprintf("%d", i);'),
                "5", "The counter advances until the terminator.",
                "Ensure the string is terminated.", "Implement your own length function.")
        ],
        "How does strlen differ from sizeof?"
    ),

    lesson(
        "string-copy", ch8,
        "String Copy Functions",
        "String copy functions transfer character data into another array.",
        ["strcpy copies a complete string.", "strncpy copies up to a specified count.", "Destination capacity must be sufficient."],
        [
            ex("strcpy()", "Copy a string.", "strcpy(dest, source);",
                program('char dest[20];\nstrcpy(dest, "Hello");\nprintf("%s", dest);', ["stdio.h", "string.h"]),
                "Hello", "The characters and terminator are copied.",
                "The destination must be large enough.", "Copy a subject name."),

            ex("strncpy()", "Bounded character copying.", "strncpy(dest, source, n);",
                program('char dest[6];\nstrncpy(dest, "Programming", 5);\ndest[5] = \'\\0\';\nprintf("%s", dest);', ["stdio.h", "string.h"]),
                "Progr", "Five characters are copied and explicitly terminated.",
                "strncpy does not always append a terminator.", "Copy the first three characters.")
        ],
        "Differentiate strcpy and strncpy."
    ),

    lesson(
        "string-concat", ch8,
        "String Concatenation",
        "Concatenation appends characters to an existing string.",
        ["strcat appends a complete string.", "strncat appends at most a specified number of characters."],
        [
            ex("strcat()", "Join two strings.", "strcat(dest, source);",
                program('char text[30] = "Hello ";\nstrcat(text, "C");\nprintf("%s", text);', ["stdio.h", "string.h"]),
                "Hello C", "The second string is appended.",
                "Reserve enough destination space.", "Join two words."),

            ex("strncat()", "Append limited characters.", "strncat(dest, source, n);",
                program('char text[20] = "Hello ";\nstrncat(text, "World", 3);\nprintf("%s", text);', ["stdio.h", "string.h"]),
                "Hello Wor", "Only three source characters are appended.",
                "The count is not the destination capacity.", "Append two characters.")
        ],
        "What is string concatenation?"
    ),

    lesson(
        "string-compare", ch8,
        "String Comparison",
        "String comparison functions compare character sequences lexicographically.",
        ["strcmp compares strings.", "strncmp compares at most n characters.", "Zero indicates equality."],
        [
            ex("strcmp()", "Compare complete strings.", "strcmp(a, b)",
                program('printf("%d", strcmp("C", "C") == 0);', ["stdio.h", "string.h"]),
                "1", "The strings are equal.",
                "Do not assume strcmp returns only -1, 0 or 1.", "Compare two words."),

            ex("strncmp()", "Compare prefixes.", "strncmp(a, b, n)",
                program('printf("%d", strncmp("Code", "Coding", 3) == 0);', ["stdio.h", "string.h"]),
                "1", "The first three characters match.",
                "Choose the comparison length carefully.", "Compare two prefixes.")
        ],
        "Why should strings not be compared using ==?"
    ),

    lesson(
        "string-search", ch8,
        "String Searching and Tokenization",
        "String library functions locate characters, substrings and tokens.",
        ["strchr finds a character.", "strrchr finds its last occurrence.", "strstr finds a substring.", "strtok splits mutable strings."],
        [
            ex("strchr()", "Find a character.", "strchr(text, c)",
                program('const char *p = strchr("Hello", \'l\');\nif (p) printf("%s", p);', ["stdio.h", "string.h"]),
                "llo", "The pointer refers to the first matching character.",
                "Check for NULL.", "Find a character in a word."),

            ex("strrchr()", "Find the last occurrence.", "strrchr(text, c)",
                program('const char *p = strrchr("Hello", \'l\');\nif (p) printf("%s", p);', ["stdio.h", "string.h"]),
                "lo", "The last matching character is located.",
                "Check for NULL.", "Find the last occurrence of a letter."),

            ex("strstr()", "Find a substring.", "strstr(text, word)",
                program('const char *p = strstr("Learn C", "C");\nif (p) printf("%s", p);', ["stdio.h", "string.h"]),
                "C", "The substring is found.",
                "A missing substring produces NULL.", "Search a sentence."),

            ex("strtok()", "Split a mutable string.", "strtok(text, delimiters)",
                program('char text[] = "C,Java,Python";\nchar *p = strtok(text, ",");\nwhile (p) {\n    puts(p);\n    p = strtok(NULL, ",");\n}', ["stdio.h", "string.h"]),
                "C\nJava\nPython", "The delimiters separate tokens.",
                "strtok modifies its input array.", "Split a list of subjects.")
        ],
        "Explain common string searching functions."
    ),

    lesson(
        "character-functions", ch8,
        "Character Handling Functions",
        "The ctype.h library classifies and converts character values.",
        ["isalpha checks letters.", "isdigit checks digits.", "toupper and tolower convert case."],
        [
            ...[
                ["isalpha", "A"],
                ["isdigit", "5"],
                ["isalnum", "B"],
                ["islower", "a"],
                ["isupper", "A"],
                ["isspace", " "],
                ["isxdigit", "F"],
                ["ispunct", "!"],
                ["isprint", "A"],
                ["isgraph", "A"],
                ["isblank", " "]
            ].map(([fn, char]) =>
                ex(`${fn}()`, `Character classification using ${fn}.`,
                    `${fn}(character)`,
                    program(`printf("%d", ${fn}('${char}') != 0);`, ["stdio.h", "ctype.h"]),
                    "1",
                    "A nonzero result indicates a matching classification.",
                    "Pass EOF or a value representable as unsigned char.",
                    `Test ${fn} with another character.`)
            ),

            ex("toupper()", "Convert to uppercase.", "toupper(c)",
                program("printf(\"%c\", toupper('a'));", ["stdio.h", "ctype.h"]),
                "A", "The lowercase character becomes uppercase.",
                "Not every character has an uppercase form.", "Convert a letter."),

            ex("tolower()", "Convert to lowercase.", "tolower(c)",
                program("printf(\"%c\", tolower('A'));", ["stdio.h", "ctype.h"]),
                "a", "The uppercase character becomes lowercase.",
                "Use valid character arguments.", "Convert a word using a loop.")
        ],
        "What is the purpose of ctype.h?"
    )
];

// =====================================================
// CHAPTER 09 - FUNCTIONS
// 7 LESSONS
// =====================================================

const ch9 = "Functions";

const functions = [

    topic(
        "function-intro", ch9,
        "Introduction to Functions",
        "Functions divide programs into reusable units.",
        "return_type function_name(parameters)",
        '#include <stdio.h>\nvoid greet(void) {\n    puts("Hello");\n}\nint main(void) {\n    greet();\n    return 0;\n}',
        "Hello",
        "main calls the greet function.",
        "Declare a function before calling it.",
        "Create a welcome function."
    ),

    topic(
        "function-prototype", ch9,
        "Function Declaration and Prototype",
        "A function prototype declares its return type and parameter types.",
        "int add(int, int);",
        '#include <stdio.h>\nint add(int, int);\nint main(void) {\n    printf("%d", add(10,20));\n    return 0;\n}\nint add(int a, int b) {\n    return a+b;\n}',
        "30",
        "The prototype allows type checking before the definition.",
        "The declaration and definition must agree.",
        "Create a multiplication prototype."
    ),

    topic(
        "function-arguments", ch9,
        "Function Arguments and Parameters",
        "Arguments supply values to function parameters.",
        "function(argument);",
        '#include <stdio.h>\nvoid display(int n) {\n    printf("%d", n);\n}\nint main(void) {\n    display(50);\n    return 0;\n}',
        "50",
        "The argument initializes the parameter.",
        "Supply the correct number and types of arguments.",
        "Pass two numbers to a function."
    ),

    topic(
        "function-return", ch9,
        "Return Values",
        "A return statement transfers control and optionally returns a value.",
        "return expression;",
        '#include <stdio.h>\nint square(int n) {\n    return n*n;\n}\nint main(void) {\n    printf("%d", square(5));\n    return 0;\n}',
        "25",
        "The calculated square is returned to main.",
        "Return an appropriate value from non-void functions.",
        "Create a cube function."
    ),

    topic(
        "function-value", ch9,
        "Call by Value",
        "C passes function arguments by value.",
        "void change(int n)",
        '#include <stdio.h>\nvoid change(int n) {\n    n = 100;\n}\nint main(void) {\n    int n = 10;\n    change(n);\n    printf("%d", n);\n    return 0;\n}',
        "10",
        "The function changes only its local parameter.",
        "Changing a copied integer does not change the caller's variable.",
        "Demonstrate pass by value."
    ),

    topic(
        "function-pointer-argument", ch9,
        "Passing Addresses to Functions",
        "Passing a pointer allows a function to access a caller's object.",
        "void change(int *p)",
        '#include <stdio.h>\nvoid change(int *p) {\n    *p = 100;\n}\nint main(void) {\n    int n = 10;\n    change(&n);\n    printf("%d", n);\n    return 0;\n}',
        "100",
        "Dereferencing the pointer modifies the original object.",
        "C still passes the pointer itself by value.",
        "Swap two integers using pointers.",
        "Intermediate"
    ),

    topic(
        "function-arrays", ch9,
        "Passing Arrays to Functions",
        "Array parameters are adjusted to pointer parameters.",
        "void display(const int a[], int n)",
        '#include <stdio.h>\nvoid display(const int a[], int n) {\n    for (int i=0; i<n; i++) printf("%d ", a[i]);\n}\nint main(void) {\n    int a[] = {1,2,3};\n    display(a,3);\n    return 0;\n}',
        "1 2 3",
        "The function accesses elements through a pointer.",
        "Pass the array length separately.",
        "Calculate array sum using a function.",
        "Intermediate"
    )
];

// =====================================================
// CHAPTER 10 - RECURSION
// 5 LESSONS
// =====================================================

const ch10 = "Recursion";

const recursion = [

    topic(
        "recursion-intro", ch10,
        "Introduction to Recursion",
        "Recursion occurs when a function calls itself.",
        "function(n - 1);",
        '#include <stdio.h>\nvoid count(int n) {\n    if (n <= 0) return;\n    printf("%d ", n);\n    count(n-1);\n}\nint main(void) {\n    count(3);\n    return 0;\n}',
        "3 2 1",
        "Each call reduces n until the base case.",
        "Include a terminating condition.",
        "Display numbers from 10 to 1."
    ),

    topic(
        "factorial", ch10,
        "Recursive Factorial",
        "Factorial multiplies positive integers from one through n.",
        "return n * factorial(n - 1);",
        '#include <stdio.h>\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n-1);\n}\nint main(void) {\n    printf("%d", factorial(5));\n    return 0;\n}',
        "120",
        "Multiplication occurs as recursive calls return.",
        "Use non-negative inputs small enough to avoid overflow.",
        "Calculate factorial of six."
    ),

    topic(
        "fibonacci", ch10,
        "Recursive Fibonacci",
        "Each Fibonacci number is the sum of the preceding two numbers.",
        "fib(n-1) + fib(n-2)",
        '#include <stdio.h>\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n-1)+fib(n-2);\n}\nint main(void) {\n    printf("%d", fib(7));\n    return 0;\n}',
        "13",
        "The sequence is calculated using smaller recursive calls.",
        "Naive recursion becomes inefficient for large inputs.",
        "Display the first seven Fibonacci numbers."
    ),

    topic(
        "recursive-gcd", ch10,
        "Recursive GCD",
        "The Euclidean algorithm calculates the greatest common divisor.",
        "gcd(b, a % b)",
        '#include <stdio.h>\nint gcd(int a,int b) {\n    if (b == 0) return a;\n    return gcd(b,a%b);\n}\nint main(void) {\n    printf("%d", gcd(48,18));\n    return 0;\n}',
        "6",
        "The remainder decreases until it reaches zero.",
        "Use non-negative inputs in this implementation.",
        "Calculate the GCD of 24 and 36."
    ),

    topic(
        "recursion-stack", ch10,
        "Recursion and Call Stack",
        "Recursive calls retain execution state until they return.",
        "function(n - 1);",
        '#include <stdio.h>\nvoid trace(int n) {\n    if(n == 0) return;\n    printf("Enter %d\\n",n);\n    trace(n-1);\n    printf("Exit %d\\n",n);\n}\nint main(void) {\n    trace(2);\n    return 0;\n}',
        "Enter 2\nEnter 1\nExit 1\nExit 2",
        "Calls return in reverse order.",
        "Excessive recursion can exhaust stack space.",
        "Trace the function with n equal to three.",
        "Intermediate"
    )
];

// =====================================================
// CHAPTER 11 - POINTERS
// 8 LESSONS
// =====================================================

const ch11 = "Pointers";

const pointers = [

    topic(
        "pointer-intro", ch11,
        "Introduction to Pointers",
        "A pointer stores an address of an object or function.",
        "int *p = &n;",
        program('int n = 10;\nint *p = &n;\nprintf("%d", *p);'),
        "10",
        "The pointer refers to n.",
        "Initialize pointers before using them.",
        "Create a pointer to an integer.",
        "Intermediate"
    ),

    lesson(
        "pointer-operators", ch11,
        "Address and Dereference Operators",
        "The address operator obtains an address and dereferencing accesses the pointed-to object.",
        ["& obtains an address.", "* accesses an object through a valid pointer."],
        [
            ex("&", "Obtain an address.", "&n",
                program('int n = 10;\nint *p = &n;\nprintf("%d", p == &n);'),
                "1", "Both expressions represent the same address.",
                "Not every expression has an address.", "Obtain an object's address."),

            ex("*", "Dereference a pointer.", "*p",
                program('int n = 10;\nint *p = &n;\n*p = 20;\nprintf("%d", n);'),
                "20", "The original object is modified.",
                "Never dereference an invalid pointer.", "Modify an integer using a pointer.")
        ],
        "Differentiate & and *.",
        "Intermediate"
    ),

    topic(
        "null-pointer", ch11,
        "Null Pointers",
        "A null pointer does not point to an accessible object.",
        "int *p = NULL;",
        program('int *p = NULL;\nif (p == NULL) puts("Null pointer");'),
        "Null pointer",
        "The pointer is checked before use.",
        "Never dereference a null pointer.",
        "Check a pointer before accessing it.",
        "Intermediate"
    ),

    topic(
        "pointer-arithmetic", ch11,
        "Pointer Arithmetic",
        "Pointer arithmetic moves between elements of an array.",
        "p + 1",
        program('int a[] = {10,20,30};\nint *p = a;\nprintf("%d", *(p+1));'),
        "20",
        "Adding one advances to the next integer element.",
        "Stay within the array or its permitted one-past position.",
        "Access the third array element.",
        "Intermediate"
    ),

    topic(
        "pointer-arrays", ch11,
        "Pointers and Arrays",
        "Array expressions often convert to pointers to their first elements.",
        "*(arr + i)",
        program('int a[] = {1,2,3};\nfor (int i=0; i<3; i++)\n    printf("%d ", *(a+i));'),
        "1 2 3",
        "Pointer arithmetic accesses successive elements.",
        "Arrays and pointers are not identical types.",
        "Traverse an array using a pointer.",
        "Intermediate"
    ),

    topic(
        "double-pointer", ch11,
        "Pointer to Pointer",
        "A pointer to pointer stores the address of another pointer.",
        "int **q = &p;",
        program('int n = 50;\nint *p = &n;\nint **q = &p;\nprintf("%d", **q);'),
        "50",
        "Two dereferences reach the integer.",
        "Each pointer in the chain must be valid.",
        "Modify a value through a double pointer.",
        "Intermediate"
    ),

    topic(
        "void-pointer", ch11,
        "Void Pointers",
        "A void pointer can hold an address of an object of any object type.",
        "void *p = &n;",
        program('int n = 25;\nvoid *p = &n;\nprintf("%d", *(int *)p);'),
        "25",
        "The pointer is converted back to an appropriate object pointer.",
        "Standard C does not support dereferencing void pointers directly.",
        "Store the address of a double.",
        "Intermediate"
    ),

    topic(
        "function-pointer", ch11,
        "Function Pointers",
        "Function pointers refer to functions with compatible signatures.",
        "int (*p)(int, int);",
        '#include <stdio.h>\nint add(int a,int b) { return a+b; }\nint main(void) {\n    int (*p)(int,int) = add;\n    printf("%d", p(10,20));\n    return 0;\n}',
        "30",
        "The function is called through its pointer.",
        "Function pointer types must be compatible.",
        "Create a pointer to a multiplication function.",
        "Advanced"
    )
];

// =====================================================
// CHAPTER 12 - STRUCTURES
// 6 LESSONS
// =====================================================

const ch12 = "Structures";

const structures = [

    topic(
        "struct-intro", ch12,
        "Introduction to Structures",
        "Structures group related members that may have different types.",
        "struct Student { int id; };",
        program('struct Student {\n    int id;\n    float marks;\n};\nstruct Student s = {101, 90.5f};\nprintf("%d %.1f", s.id, s.marks);'),
        "101 90.5",
        "The structure stores an ID and marks.",
        "Include a semicolon after the structure definition.",
        "Create a Product structure."
    ),

    topic(
        "struct-members", ch12,
        "Accessing Structure Members",
        "The dot operator accesses members of a structure object.",
        "object.member",
        program('struct Student { int marks; };\nstruct Student s;\ns.marks = 95;\nprintf("%d", s.marks);'),
        "95",
        "The marks member is assigned and displayed.",
        "Use a valid member name.",
        "Store multiple student details."
    ),

    topic(
        "struct-array", ch12,
        "Array of Structures",
        "An array of structures stores multiple records of the same structure type.",
        "struct Student students[2];",
        program('struct Student { int id; int marks; };\nstruct Student s[] = {{101,90},{102,95}};\nfor(int i=0;i<2;i++)\n    printf("%d %d\\n",s[i].id,s[i].marks);'),
        "101 90\n102 95",
        "Each array element represents one record.",
        "Check array boundaries.",
        "Store five product records.",
        "Intermediate"
    ),

    topic(
        "nested-struct", ch12,
        "Nested Structures",
        "A structure can contain another structure as a member.",
        "object.inner.member",
        program('struct Date { int day, month, year; };\nstruct Student { int id; struct Date date; };\nstruct Student s = {101,{20,12,2026}};\nprintf("%d-%d-%d",s.date.day,s.date.month,s.date.year);'),
        "20-12-2026",
        "The date is stored as a nested structure.",
        "Use the correct member access sequence.",
        "Create an employee structure containing an address.",
        "Intermediate"
    ),

    topic(
        "struct-pointer", ch12,
        "Pointers to Structures",
        "The arrow operator accesses a member through a structure pointer.",
        "pointer->member",
        program('struct Student { int marks; };\nstruct Student s = {90};\nstruct Student *p = &s;\np->marks = 95;\nprintf("%d",p->marks);'),
        "95",
        "The pointer modifies the structure member.",
        "Use a valid pointer before accessing members.",
        "Update a product price using a pointer.",
        "Intermediate"
    ),

    topic(
        "struct-typedef", ch12,
        "Typedef with Structures",
        "typedef creates an alternative name for an existing type.",
        "typedef struct { int id; } Student;",
        program('typedef struct {\n    int id;\n    int marks;\n} Student;\nStudent s = {101,90};\nprintf("%d %d",s.id,s.marks);'),
        "101 90",
        "Student becomes a convenient type name.",
        "typedef does not create a distinct incompatible type.",
        "Create a typedef for Product."
    )
];

// =====================================================
// CHAPTER 13 - UNIONS AND ENUMERATIONS
// 4 LESSONS
// =====================================================

const ch13 = "Unions and Enumerations";

const unions = [

    topic(
        "union-intro", ch13,
        "Introduction to Unions",
        "Union members share overlapping storage.",
        "union Data { int i; float f; };",
        program('union Data { int i; float f; };\nunion Data d;\nd.i = 10;\nprintf("%d",d.i);'),
        "10",
        "The integer member is stored and read.",
        "Reading a different member may reinterpret the representation.",
        "Create a union with three members.",
        "Intermediate"
    ),

    topic(
        "union-struct", ch13,
        "Structure vs Union",
        "Structure members have separate storage, while union members overlap.",
        "struct S { int a; int b; };",
        program('struct S { int a; int b; };\nunion U { int a; int b; };\nprintf("%d", sizeof(struct S) >= sizeof(union U));'),
        "1",
        "The structure accommodates both integer members.",
        "Exact sizes depend on alignment and padding.",
        "Compare structure and union sizes.",
        "Intermediate"
    ),

    topic(
        "enum-intro", ch13,
        "Enumerations",
        "An enumeration defines named integer constants.",
        "enum Day { MON, TUE, WED };",
        program('enum Day { MON, TUE, WED };\nenum Day today = TUE;\nprintf("%d",(int)today);'),
        "1",
        "Default enumerator values begin at zero.",
        "Do not assume an enum's storage size.",
        "Create an enumeration for weekdays."
    ),

    topic(
        "enum-custom", ch13,
        "Custom Enumeration Values",
        "Enumerators can be assigned explicit integer values.",
        "enum Status { FAIL=0, PASS=1 };",
        program('enum Status { PENDING=10, SUCCESS=20 };\nprintf("%d",SUCCESS);'),
        "20",
        "SUCCESS has an explicitly assigned value.",
        "Choose values appropriate for the application.",
        "Create an enumeration for menu options."
    )
];

// =====================================================
// CHAPTER 14 - DYNAMIC MEMORY ALLOCATION
// 5 LESSONS
// =====================================================

const ch14 = "Dynamic Memory Allocation";

const memory = [

    topic(
        "dynamic-memory", ch14,
        "Dynamic Memory Fundamentals",
        "Dynamic allocation obtains storage during program execution.",
        "malloc(number_of_bytes)",
        program('int *p = malloc(sizeof *p);\nif (!p) return 1;\n*p = 50;\nprintf("%d",*p);\nfree(p);', ["stdio.h","stdlib.h"]),
        "50",
        "Memory is allocated, used and released.",
        "Always check allocation success.",
        "Allocate memory for an integer.",
        "Intermediate"
    ),

    topic(
        "malloc", ch14,
        "Malloc Function",
        "malloc allocates a block of uninitialized storage.",
        "int *p = malloc(n * sizeof *p);",
        program('int *p = malloc(3 * sizeof *p);\nif (!p) return 1;\nfor(int i=0;i<3;i++) p[i]=i+1;\nfor(int i=0;i<3;i++) printf("%d ",p[i]);\nfree(p);', ["stdio.h","stdlib.h"]),
        "1 2 3",
        "The allocated array is initialized before reading.",
        "Do not read uninitialized allocated memory.",
        "Allocate five integers.",
        "Intermediate"
    ),

    topic(
        "calloc", ch14,
        "Calloc Function",
        "calloc allocates storage for multiple elements and initializes its bytes to zero.",
        "calloc(count, element_size)",
        program('int *p = calloc(3,sizeof *p);\nif (!p) return 1;\nfor(int i=0;i<3;i++) printf("%d ",p[i]);\nfree(p);', ["stdio.h","stdlib.h"]),
        "0 0 0",
        "The allocated integer elements begin at zero.",
        "Check the returned pointer.",
        "Allocate ten zero-initialized integers.",
        "Intermediate"
    ),

    topic(
        "realloc", ch14,
        "Realloc Function",
        "realloc changes the size of an allocated block and may move it.",
        "temporary = realloc(pointer, new_size);",
        program('int *p = malloc(2*sizeof *p);\nif (!p) return 1;\np[0]=10; p[1]=20;\nint *temp = realloc(p,3*sizeof *p);\nif (!temp) { free(p); return 1; }\np=temp;\np[2]=30;\nprintf("%d %d %d",p[0],p[1],p[2]);\nfree(p);', ["stdio.h","stdlib.h"]),
        "10 20 30",
        "The allocation grows while preserving existing elements.",
        "Do not overwrite the original pointer before checking success.",
        "Expand a dynamic array.",
        "Advanced"
    ),

    topic(
        "free", ch14,
        "Free and Memory Management",
        "free releases storage obtained through dynamic allocation.",
        "free(pointer);",
        program('int *p = malloc(sizeof *p);\nif (!p) return 1;\n*p=10;\nfree(p);\np=NULL;\nputs("Memory released");', ["stdio.h","stdlib.h"]),
        "Memory released",
        "The allocated block is released.",
        "Avoid double free, memory leaks and use-after-free.",
        "Allocate and release an array.",
        "Intermediate"
    )
];

// =====================================================
// CHAPTER 15 - FILE HANDLING
// 6 LESSONS
// =====================================================

const ch15 = "File Handling";

const files = [

    lesson(
        "file-intro", ch15,
        "File Handling Fundamentals",
        "Files allow programs to store information persistently.",
        ["FILE represents a stream.", "fopen opens a file.", "fclose closes a stream."],
        [
            ex("fopen()", "Open a practice file.", 'fopen("cb_practice.txt","w")',
                program('FILE *f = fopen("cb_practice.txt","w");\nif (!f) return 1;\nputs("File opened");\nfclose(f);'),
                "File opened",
                "A practice file is opened for writing.",
                "Write mode truncates existing files.",
                "Create a dedicated practice file."),

            ex("fclose()", "Close a file.", "fclose(f);",
                program('FILE *f = tmpfile();\nif (!f) return 1;\nif (fclose(f)==0) puts("File closed");'),
                "File closed",
                "The temporary stream is closed.",
                "Do not reuse a closed stream.",
                "Open and close a temporary file.")
        ],
        "Explain fopen and fclose.",
        "Intermediate"
    ),

    lesson(
        "file-modes", ch15,
        "File Opening Modes",
        "File modes determine the permitted operations on a stream.",
        ["r reads.", "w creates or truncates.", "a appends.", "+ permits reading and writing.", "b selects binary mode."],
        [
            ex("w", "Write mode.", 'fopen("cb_practice.txt","w")',
                program('FILE *f=fopen("cb_practice.txt","w");\nif(!f) return 1;\nfputs("Hello",f);\nfclose(f);\nputs("Saved");'),
                "Saved", "The practice file is written.",
                "Existing contents are replaced.", "Write a practice note."),

            ex("a", "Append mode.", 'fopen("cb_practice.txt","a")',
                program('FILE *f=fopen("cb_practice.txt","a");\nif(!f) return 1;\nfputs("\\nC Programming",f);\nfclose(f);\nputs("Appended");'),
                "Appended", "New content is added at the end.",
                "Repeated execution adds repeated content.", "Append a subject name."),

            ex("r", "Read mode.", 'fopen("cb_practice.txt","r")',
                program('FILE *f=fopen("cb_practice.txt","r");\nif(!f) { puts("File not found"); return 1; }\nputs("File available");\nfclose(f);'),
                "File available (if previously created)",
                "An existing practice file is opened.",
                "Read mode fails if the file cannot be opened.", "Read a practice file.")
        ],
        "Explain common file modes.",
        "Intermediate"
    ),

    lesson(
        "file-character", ch15,
        "Character and String File Operations",
        "Character and string functions transfer text through streams.",
        ["fputc writes a character.", "fgetc reads a character.", "fputs writes text.", "fgets reads bounded text."],
        [
            ex("fputc()", "Write a character.", "fputc(c,f);",
                program("FILE *f=tmpfile();\nif(!f) return 1;\nfputc('A',f);\nrewind(f);\nprintf(\"%c\",fgetc(f));\nfclose(f);"),
                "A", "A character is written and read back.",
                "Check stream errors in production code.", "Write a letter."),

            ex("fgetc()", "Read a character.", "int c=fgetc(f);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("ABC",f);\nrewind(f);\nint c=fgetc(f);\nif(c!=EOF) printf("%c",c);\nfclose(f);'),
                "A", "The first character is retrieved.",
                "Store the result in int.", "Read all characters."),

            ex("fputs()", "Write text.", "fputs(text,f);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("Hello",f);\nrewind(f);\nchar s[20];\nif(fgets(s,sizeof s,f)) puts(s);\nfclose(f);'),
                "Hello", "Text is written to the stream.",
                "fputs does not automatically add a newline.", "Write a subject name."),

            ex("fgets()", "Read bounded text.", "fgets(buffer,size,f);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("CodeBook",f);\nrewind(f);\nchar s[20];\nif(fgets(s,sizeof s,f)) puts(s);\nfclose(f);'),
                "CodeBook", "The buffer receives the text.",
                "Check the return value.", "Read a line of text.")
        ],
        "Explain character and string file operations.",
        "Intermediate"
    ),

    lesson(
        "file-formatted", ch15,
        "Formatted File Operations",
        "fprintf and fscanf transfer formatted data through files.",
        ["fprintf writes formatted data.", "fscanf reads formatted data.", "Return values should be checked."],
        [
            ex("fprintf()", "Write formatted data.", 'fprintf(f,"%d",n);',
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfprintf(f,"%d",90);\nrewind(f);\nchar s[20];\nif(fgets(s,sizeof s,f)) puts(s);\nfclose(f);'),
                "90", "An integer is formatted as text.",
                "Match format specifiers to argument types.", "Save marks."),

            ex("fscanf()", "Read formatted data.", 'fscanf(f,"%d",&n);',
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("95",f);\nrewind(f);\nint n;\nif(fscanf(f,"%d",&n)==1) printf("%d",n);\nfclose(f);'),
                "95", "Text is converted into an integer.",
                "Check successful assignment count.", "Read two integers.")
        ],
        "Differentiate fprintf and fscanf.",
        "Intermediate"
    ),

    lesson(
        "file-binary", ch15,
        "Binary File Operations",
        "Binary operations transfer blocks of bytes.",
        ["fwrite writes elements.", "fread reads elements.", "Both return element counts."],
        [
            ex("fwrite()", "Write binary data.", "fwrite(&n,sizeof n,1,f);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nint n=100;\nprintf("%zu",fwrite(&n,sizeof n,1,f));\nfclose(f);'),
                "1", "One integer element is written.",
                "Binary representations may not be portable.", "Write an integer array."),

            ex("fread()", "Read binary data.", "fread(&n,sizeof n,1,f);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nint n=100,result;\nfwrite(&n,sizeof n,1,f);\nrewind(f);\nif(fread(&result,sizeof result,1,f)==1) printf("%d",result);\nfclose(f);'),
                "100", "The stored representation is read back.",
                "Check the number of elements read.", "Read an integer array.")
        ],
        "Differentiate text and binary files.",
        "Advanced"
    ),

    lesson(
        "file-position", ch15,
        "Random File Access",
        "File positioning functions change or inspect the stream position.",
        ["fseek changes position.", "ftell reports position.", "rewind returns to the beginning."],
        [
            ex("fseek()", "Move to a byte position.", "fseek(f,2,SEEK_SET);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("ABCDE",f);\nif(fseek(f,2,SEEK_SET)==0) printf("%c",fgetc(f));\nfclose(f);'),
                "C", "Reading starts at position two.",
                "Check fseek success.", "Read the fourth character."),

            ex("ftell()", "Inspect stream position.", "ftell(f)",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("ABC",f);\nprintf("%ld",ftell(f));\nfclose(f);'),
                "3", "Three bytes have been written.",
                "ftell can return -1L on failure.", "Inspect another position."),

            ex("rewind()", "Return to the beginning.", "rewind(f);",
                program('FILE *f=tmpfile();\nif(!f) return 1;\nfputs("ABC",f);\nrewind(f);\nprintf("%c",fgetc(f));\nfclose(f);'),
                "A", "The position returns to the beginning.",
                "Use a seekable stream.", "Read a file twice.")
        ],
        "Explain fseek, ftell and rewind.",
        "Advanced"
    )
];

// =====================================================
// CHAPTER 16 - PREPROCESSOR DIRECTIVES
// 5 LESSONS
// =====================================================

const ch16 = "Preprocessor Directives";

const preprocessor = [

    topic(
        "include", ch16,
        "Include Directive",
        "#include incorporates header contents during preprocessing.",
        "#include <stdio.h>",
        program('puts("Header included");'),
        "Header included",
        "The header supplies standard I/O declarations.",
        "Include the appropriate header for each library function.",
        "Include math.h."
    ),

    topic(
        "define", ch16,
        "Object-Like Macros",
        "#define creates a macro replacement.",
        "#define MAX 100",
        '#include <stdio.h>\n#define MAX 100\nint main(void) {\n    printf("%d",MAX);\n    return 0;\n}',
        "100",
        "MAX is replaced with its replacement tokens.",
        "Macros do not behave exactly like typed variables.",
        "Define a constant for array capacity."
    ),

    topic(
        "function-macro", ch16,
        "Function-Like Macros",
        "Function-like macros substitute arguments into replacement tokens.",
        "#define SQUARE(x) ((x)*(x))",
        '#include <stdio.h>\n#define SQUARE(x) ((x)*(x))\nint main(void) {\n    printf("%d",SQUARE(5));\n    return 0;\n}',
        "25",
        "The macro expands into a multiplication expression.",
        "Do not pass side-effecting expressions such as i++.",
        "Create a simple arithmetic macro.",
        "Intermediate"
    ),

    lesson(
        "conditional-compilation", ch16,
        "Conditional Compilation",
        "Conditional directives include source code based on preprocessing conditions.",
        ["#if checks a preprocessing expression.", "#ifdef checks macro existence.", "#ifndef checks absence."],
        [
            ex("#if", "Conditional preprocessing.", "#if expression",
                '#include <stdio.h>\n#define VERSION 2\nint main(void) {\n#if VERSION == 2\n    puts("Version 2");\n#else\n    puts("Other version");\n#endif\n    return 0;\n}',
                "Version 2", "Only the selected branch is compiled.",
                "Close conditional directives with #endif.", "Create a version flag."),

            ex("#ifdef", "Check macro existence.", "#ifdef DEBUG",
                '#include <stdio.h>\n#define DEBUG\nint main(void) {\n#ifdef DEBUG\n    puts("Debug mode");\n#endif\n    return 0;\n}',
                "Debug mode", "The macro is defined.",
                "A macro defined as zero still exists.", "Create a feature flag."),

            ex("#ifndef", "Check macro absence.", "#ifndef NAME",
                '#include <stdio.h>\n#ifndef LIMIT\n#define LIMIT 10\n#endif\nint main(void) {\n    printf("%d",LIMIT);\n    return 0;\n}',
                "10", "The default macro is defined.",
                "Keep conditional directives balanced.", "Define a default setting.")
        ],
        "Explain conditional compilation.",
        "Intermediate"
    ),

    topic(
        "header-guards", ch16,
        "Header Guards",
        "Header guards prevent repeated processing of header contents.",
        "#ifndef MY_HEADER_H\n#define MY_HEADER_H\n#endif",
        '#include <stdio.h>\n#ifndef CB_HEADER_H\n#define CB_HEADER_H\n#define VALUE 10\n#endif\nint main(void) {\n    printf("%d",VALUE);\n    return 0;\n}',
        "10",
        "The guarded definitions are processed once.",
        "Use unique guard names.",
        "Create a guarded custom header.",
        "Intermediate"
    )
];

// =====================================================
// CHAPTER 17 - STORAGE CLASSES
// 4 LESSONS
// =====================================================

const ch17 = "Storage Classes";

const storage = [

    topic(
        "auto", ch17,
        "Automatic Storage",
        "Ordinary local variables generally have automatic storage duration.",
        "auto int n = 10;",
        program('auto int n = 10;\nprintf("%d",n);'),
        "10",
        "The local object exists during its block execution.",
        "Initialize automatic variables before reading them.",
        "Declare local variables."
    ),

    topic(
        "static", ch17,
        "Static Storage",
        "A static local object retains its stored value between function calls.",
        "static int count = 0;",
        '#include <stdio.h>\nvoid counter(void) {\n    static int count=0;\n    printf("%d ",++count);\n}\nint main(void) {\n    counter(); counter(); counter();\n    return 0;\n}',
        "1 2 3",
        "The same object is used on each call.",
        "Static local state is shared across calls.",
        "Create a function call counter.",
        "Intermediate"
    ),

    topic(
        "extern", ch17,
        "Extern Declaration",
        "extern can declare an object defined elsewhere.",
        "extern int number;",
        '#include <stdio.h>\nint number=100;\nint main(void) {\n    extern int number;\n    printf("%d",number);\n    return 0;\n}',
        "100",
        "The declaration refers to the existing definition.",
        "Provide the required external definition.",
        "Share a variable between source files.",
        "Intermediate"
    ),

    topic(
        "register", ch17,
        "Register Storage Class",
        "In C17, register declares an automatic object with restrictions on taking its address.",
        "register int i;",
        program('register int i=5;\nprintf("%d",i);'),
        "5",
        "The variable is used like an ordinary local integer.",
        "The compiler need not place it in a CPU register.",
        "Use register in a simple loop."
    )
];

// =====================================================
// CHAPTER 18 - BITWISE OPERATIONS
// 4 LESSONS
// =====================================================

const ch18 = "Bitwise Operations";

const bitwise = [

    topic(
        "set-bit", ch18,
        "Setting a Bit",
        "Bitwise OR can set selected bits using a mask.",
        "value | (1u << position)",
        program('unsigned int n=8;\nn |= 1u << 1;\nprintf("%u",n);'),
        "10",
        "The mask sets bit one.",
        "Use valid shift counts.",
        "Set bit zero of an integer.",
        "Intermediate"
    ),

    topic(
        "clear-bit", ch18,
        "Clearing a Bit",
        "Bitwise AND with a complemented mask clears selected bits.",
        "value & ~(1u << position)",
        program('unsigned int n=15;\nn &= ~(1u << 2);\nprintf("%u",n);'),
        "11",
        "The mask clears bit two.",
        "Use unsigned values for predictable bit manipulation.",
        "Clear bit zero.",
        "Intermediate"
    ),

    topic(
        "toggle-bit", ch18,
        "Toggling a Bit",
        "Bitwise XOR flips bits selected by a mask.",
        "value ^ (1u << position)",
        program('unsigned int n=5;\nn ^= 1u << 1;\nprintf("%u",n);'),
        "7",
        "Bit one changes from zero to one.",
        "Toggling twice restores the original bit.",
        "Toggle bit zero.",
        "Intermediate"
    ),

    topic(
        "check-bit", ch18,
        "Checking a Bit",
        "Bitwise AND tests whether a selected bit is set.",
        "(value & mask) != 0",
        program('unsigned int n=10;\nprintf("%d",(n & (1u<<1)) != 0);'),
        "1",
        "The selected bit is nonzero.",
        "Use parentheses around the bitwise expression.",
        "Check whether bit two is set.",
        "Intermediate"
    )
];

// =====================================================
// CHAPTER 19 - ADVANCED C PROGRAMMING
// 6 LESSONS
// =====================================================

const ch19 = "Advanced C Programming";

const advanced = [

    topic(
        "command-line", ch19,
        "Command Line Arguments",
        "main can receive arguments supplied when a program starts.",
        "int main(int argc, char *argv[])",
        '#include <stdio.h>\nint main(int argc,char *argv[]) {\n    if(argc>1) printf("%s",argv[1]);\n    else puts("No argument");\n    return 0;\n}',
        "Example command: main.exe Hello\nOutput: Hello",
        "argv[1] contains the first user-supplied argument.",
        "Check argc before accessing arguments.",
        "Display two command line arguments.",
        "Advanced"
    ),

    topic(
        "linked-list", ch19,
        "Introduction to Linked Lists",
        "A linked list connects nodes using pointers.",
        "struct Node { int data; struct Node *next; };",
        program('struct Node { int data; struct Node *next; };\nstruct Node second={20,NULL};\nstruct Node first={10,&second};\nstruct Node *p=&first;\nwhile(p) {\n    printf("%d ",p->data);\n    p=p->next;\n}'),
        "10 20",
        "Each node points to the next node.",
        "Ensure linked nodes remain valid during traversal.",
        "Create a three-node linked list.",
        "Advanced"
    ),

    topic(
        "stack", ch19,
        "Stack Implementation",
        "A stack follows the last-in, first-out principle.",
        "stack[++top] = value;",
        program('int stack[5];\nint top=-1;\nstack[++top]=10;\nstack[++top]=20;\nif(top>=0) printf("%d",stack[top--]);'),
        "20",
        "The most recently inserted element is removed first.",
        "Check capacity before pushing and emptiness before popping.",
        "Implement bounded push and pop functions.",
        "Advanced"
    ),

    topic(
        "queue", ch19,
        "Queue Implementation",
        "A queue follows the first-in, first-out principle.",
        "queue[rear++] = value;",
        program('int queue[5];\nint front=0,rear=0;\nqueue[rear++]=10;\nqueue[rear++]=20;\nif(front<rear) printf("%d",queue[front++]);'),
        "10",
        "The earliest inserted element is removed first.",
        "This simple queue does not reuse removed positions.",
        "Implement a bounded circular queue.",
        "Advanced"
    ),

    topic(
        "qsort", ch19,
        "Sorting with Qsort",
        "qsort sorts an array using a comparison function.",
        "qsort(array,count,size,compare);",
        '#include <stdio.h>\n#include <stdlib.h>\nint compare(const void *a,const void *b) {\n    int x=*(const int *)a;\n    int y=*(const int *)b;\n    return (x>y)-(x<y);\n}\nint main(void) {\n    int a[]={30,10,20};\n    qsort(a,3,sizeof a[0],compare);\n    for(int i=0;i<3;i++) printf("%d ",a[i]);\n    return 0;\n}',
        "10 20 30",
        "The comparison function determines ordering.",
        "Avoid subtraction-based comparisons that can overflow.",
        "Sort an array in descending order.",
        "Advanced"
    ),

    topic(
        "error-handling", ch19,
        "Error Handling and Assertions",
        "C programs detect failures using return values, error indicators and assertions.",
        "if (result == NULL) { ... }",
        program('FILE *f=tmpfile();\nif(!f) {\n    perror("Temporary file");\n    return 1;\n}\nputs("Operation successful");\nfclose(f);'),
        "Operation successful",
        "The return value is checked before using the stream.",
        "Assertions must not replace essential runtime error handling.",
        "Check the result of a memory allocation.",
        "Advanced"
    )
];

// =====================================================
// CHAPTER 20 - PRACTICE PROGRAMS AND MINI PROJECTS
// 6 LESSONS
// =====================================================

const ch20 = "Practice Programs and Mini Projects";

const practice = [

    lesson(
        "number-programs", ch20,
        "Number-Based Programs",
        "Number programs strengthen arithmetic, loops and conditional logic.",
        ["Use remainder to inspect digits.", "Use loops for repeated calculations.", "Validate input ranges."],
        [
            ex("Prime", "Check whether a number is prime.", "n % i == 0",
                program('int n=17,prime=n>=2;\nfor(int i=2;i<=n/i;i++) {\n    if(n%i==0) { prime=0; break; }\n}\nputs(prime?"Prime":"Not prime");'),
                "Prime", "No divisor is found.",
                "Numbers below two are not prime.", "Check whether 29 is prime."),

            ex("Palindrome", "Check a numeric palindrome.", "reverse == original",
                program('int n=121,temp=n,rev=0;\nwhile(temp>0) {\n    rev=rev*10+temp%10;\n    temp/=10;\n}\nputs(rev==n?"Palindrome":"Not palindrome");'),
                "Palindrome", "The reversed digits match the original.",
                "Use values small enough to avoid overflow.", "Check 12321."),

            ex("Armstrong", "Check a three-digit Armstrong number.", "sum += digit*digit*digit;",
                program('int n=153,temp=n,sum=0;\nwhile(temp>0) {\n    int d=temp%10;\n    sum+=d*d*d;\n    temp/=10;\n}\nputs(sum==n?"Armstrong":"Not Armstrong");'),
                "Armstrong", "The sum of the cubed digits equals 153.",
                "This example is intended for three-digit numbers.", "Check 370."),

            ex("Digit Sum", "Calculate the sum of digits.", "sum += n%10;",
                program('int n=12345,sum=0;\nwhile(n>0) {\n    sum+=n%10;\n    n/=10;\n}\nprintf("%d",sum);'),
                "15", "Each digit contributes to the total.",
                "Handle negative inputs separately.", "Find the digit sum of 9876.")
        ],
        "Explain how remainder is used in digit processing."
    ),

    lesson(
        "pattern-programs", ch20,
        "Pattern Printing Programs",
        "Nested loops generate rows and columns of text.",
        ["Outer loops control rows.", "Inner loops control columns."],
        [
            ex("Triangle", "Increasing star triangle.", "for (j=1;j<=i;j++)",
                program('for(int i=1;i<=4;i++) {\n    for(int j=1;j<=i;j++) printf("*");\n    puts("");\n}'),
                "*\n**\n***\n****",
                "Each row contains one more star.",
                "Use correct loop bounds.", "Print six rows."),

            ex("Square", "Square pattern.", "for (j=0;j<n;j++)",
                program('for(int i=0;i<3;i++) {\n    for(int j=0;j<3;j++) printf("*");\n    puts("");\n}'),
                "***\n***\n***",
                "Every row contains three stars.",
                "Print a newline after each row.", "Print a 5 by 5 square."),

            ex("Pyramid", "Centered pyramid.", "2*i-1",
                program('int n=3;\nfor(int i=1;i<=n;i++) {\n    for(int j=0;j<n-i;j++) printf(" ");\n    for(int j=0;j<2*i-1;j++) printf("*");\n    puts("");\n}'),
                "  *\n ***\n*****",
                "Spaces center the increasing rows.",
                "Check the spacing calculation.", "Create a five-row pyramid."),

            ex("Numbers", "Number triangle.", "printf(\"%d\",j);",
                program('for(int i=1;i<=3;i++) {\n    for(int j=1;j<=i;j++) printf("%d",j);\n    puts("");\n}'),
                "1\n12\n123",
                "Each row displays consecutive integers.",
                "Use separators for multi-digit numbers.", "Print five rows.")
        ],
        "How do nested loops generate patterns?"
    ),

    lesson(
        "search-sort", ch20,
        "Searching and Sorting Programs",
        "Searching locates values and sorting arranges them.",
        ["Linear search scans elements.", "Binary search requires sorted input.", "Bubble sort compares adjacent values."],
        [
            ex("Linear Search", "Find an element sequentially.", "if(a[i]==target)",
                program('int a[]={10,20,30},index=-1;\nfor(int i=0;i<3;i++) {\n    if(a[i]==20) { index=i; break; }\n}\nprintf("%d",index);'),
                "1", "The target is found at index one.",
                "Handle absent targets.", "Search for 30."),

            ex("Binary Search", "Search sorted data.", "mid=low+(high-low)/2;",
                program('int a[]={10,20,30,40,50};\nint low=0,high=4,index=-1;\nwhile(low<=high) {\n    int mid=low+(high-low)/2;\n    if(a[mid]==40) { index=mid; break; }\n    if(a[mid]<40) low=mid+1;\n    else high=mid-1;\n}\nprintf("%d",index);'),
                "3", "The search interval is repeatedly reduced.",
                "Input must be sorted.", "Search for 50."),

            ex("Bubble Sort", "Sort using adjacent swaps.", "if(a[j]>a[j+1])",
                program('int a[]={40,10,30,20};\nfor(int i=0;i<3;i++) {\n    for(int j=0;j<3-i;j++) {\n        if(a[j]>a[j+1]) {\n            int t=a[j]; a[j]=a[j+1]; a[j+1]=t;\n        }\n    }\n}\nfor(int i=0;i<4;i++) printf("%d ",a[i]);'),
                "10 20 30 40",
                "Larger values move toward the end.",
                "Avoid accessing beyond the array.", "Sort five numbers.")
        ],
        "Compare linear search and binary search.",
        "Intermediate"
    ),

    topic(
        "calculator-project", ch20,
        "Calculator Mini Project",
        "A calculator combines arithmetic operations and selection statements.",
        "switch (operator)",
        program('double a=20,b=5,result;\nchar op=\'+\';\nswitch(op) {\ncase \'+\': result=a+b; break;\ncase \'-\': result=a-b; break;\ncase \'*\': result=a*b; break;\ncase \'/\':\n    if(b==0) return 1;\n    result=a/b; break;\ndefault: return 1;\n}\nprintf("%.2f",result);'),
        "25.00",
        "The selected operation calculates the result.",
        "Handle invalid operators and division by zero.",
        "Extend the calculator to accept user input.",
        "Intermediate"
    ),

    topic(
        "student-project", ch20,
        "Student Management Mini Project",
        "Student records can be represented using structures and arrays.",
        "struct Student students[3];",
        program('struct Student {\n    int id;\n    char name[20];\n    int marks;\n};\nstruct Student s[]={{101,"Ravi",90},{102,"Anu",95}};\nfor(int i=0;i<2;i++)\n    printf("%d %s %d\\n",s[i].id,s[i].name,s[i].marks);'),
        "101 Ravi 90\n102 Anu 95",
        "Each structure represents a student record.",
        "Validate IDs, names and marks when accepting input.",
        "Add search, update and average calculation functions.",
        "Intermediate"
    ),

    topic(
        "inventory-project", ch20,
        "Inventory Management Mini Project",
        "Inventory programs combine structures, calculations and record processing.",
        "struct Product { ... };",
        program('struct Product {\n    char name[20];\n    int quantity;\n    double price;\n};\nstruct Product p[]={{"Mouse",5,500},{"Keyboard",3,1000}};\ndouble total=0;\nfor(int i=0;i<2;i++) {\n    total+=p[i].quantity*p[i].price;\n    printf("%s: %d\\n",p[i].name,p[i].quantity);\n}\nprintf("Total: %.2f",total);'),
        "Mouse: 5\nKeyboard: 3\nTotal: 5500.00",
        "The program calculates the combined inventory value.",
        "Validate quantities and prices.",
        "Add product search and stock update functions.",
        "Advanced"
    )
];

// =====================================================
// EXPORT ALL 20 CHAPTERS
// =====================================================

export const cLessons = [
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
    ...structures,
    ...unions,
    ...memory,
    ...files,
    ...preprocessor,
    ...storage,
    ...bitwise,
    ...advanced,
    ...practice
];
