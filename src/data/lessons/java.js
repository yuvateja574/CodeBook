
/* =====================================================
   CODEBOOK - COMPLETE JAVA PROGRAMMING LIBRARY
   25 Chapters | 150 Lessons
   ===================================================== */

// =====================================================
// REUSABLE EXAMPLE AND LESSON GENERATORS
// =====================================================

function program(body, imports = "") {
    return `${imports ? imports + "\n\n" : ""}public class Main {
    public static void main(String[] args) {
${body.split("\n").map(line => "        " + line).join("\n")}
    }
}`;
}

function ex(
    operator,
    explanation,
    syntax,
    body,
    output,
    imports = "",
    fullProgram = false
) {
    return {
        operator,
        title: operator,
        explanation,
        syntax,
        code: fullProgram ? body : program(body, imports),
        output: String(output),
        working: explanation,
        mistake: "Check the syntax, data types and required imports before compiling.",
        practice: `Modify the ${operator} example using different values and predict the output.`
    };
}

function full(title, explanation, syntax, code, output) {
    return ex(title, explanation, syntax, code, output, "", true);
}

function printExample(title, explanation, expression, output) {
    return ex(
        title,
        explanation,
        expression,
        `System.out.println(${expression});`,
        output
    );
}

function lesson(title, explanation, examples, points = []) {
    return {
        title,
        explanation,
        examples,
        points: points.length ? points : [
            explanation,
            "Java is case-sensitive.",
            "Study the syntax and individual examples.",
            "Practice the concept using different inputs."
        ]
    };
}

function chapter(number, category, lessons, level = "Beginner") {
    return lessons.map((item, index) => ({
        id: `java-${number}-${index + 1}`,
        title: item.title,
        category,
        level,
        explanation: item.explanation,
        points: item.points,
        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,
        examples: item.examples,
        interview: `Explain ${item.title} in Java with a suitable example.`
    }));
}

// =====================================================
// CHAPTER 1 - JAVA FUNDAMENTALS
// =====================================================

const chapter01 = chapter(1, "01. Java Fundamentals", [

    lesson("Introduction to Java",
        "Java is a class-based programming language that runs compiled bytecode on a Java Virtual Machine.",
        [
            ex("Hello World",
                "The main method is the entry point of a Java application.",
                "public static void main(String[] args)",
                'System.out.println("Hello World");',
                "Hello World"),

            ex("Welcome Program",
                "println displays text followed by a new line.",
                "System.out.println(message);",
                'System.out.println("Welcome to CodeBook");',
                "Welcome to CodeBook")
        ]),

    lesson("Java Program Structure",
        "A Java program contains classes, methods and statements.",
        [
            ex("Main Class",
                "The public class Main contains the main method.",
                "public class Main",
                'System.out.println("Java Program");',
                "Java Program"),

            ex("Statements",
                "Most Java statements end with a semicolon.",
                "statement;",
                'int x = 10;\nSystem.out.println(x);',
                "10")
        ]),

    lesson("Compilation and Execution",
        "javac compiles source code into bytecode and java launches the application.",
        [
            ex("Compile and Run",
                "Save the program as Main.java, run javac Main.java and then java Main.",
                "javac Main.java\njava Main",
                'System.out.println("Compiled Successfully");',
                "Compiled Successfully")
        ]),

    lesson("Java Comments",
        "Comments document code and are ignored during normal execution.",
        [
            ex("//",
                "Single-line comments begin with two slashes.",
                "// comment",
                '// Display a message\nSystem.out.println("Java");',
                "Java"),

            ex("/* */",
                "Block comments can span multiple lines.",
                "/* comment */",
                '/* This is a\nmultiline comment */\nSystem.out.println("CodeBook");',
                "CodeBook"),

            ex("/** */",
                "Documentation comments can be processed by Javadoc.",
                "/** Documentation */",
                '/** Example documentation */\nSystem.out.println("Documentation");',
                "Documentation")
        ]),

    lesson("Keywords and Identifiers",
        "Keywords have predefined meanings. Identifiers name variables, classes and methods.",
        [
            ex("Identifier",
                "A variable name cannot begin with a digit.",
                "int variableName;",
                "int studentMarks = 90;\nSystem.out.println(studentMarks);",
                "90"),

            ex("Keyword",
                "The final keyword prevents reassignment of a variable.",
                "final int NAME = value;",
                "final int MAX = 100;\nSystem.out.println(MAX);",
                "100")
        ]),

    lesson("Escape Sequences",
        "Escape sequences represent special characters inside strings.",
        [
            printExample("\\n", "Creates a new line.", '"Hello\\nJava"', "Hello\nJava"),
            printExample("\\t", "Inserts a tab.", '"Name\\tMarks"', "Name\tMarks"),
            printExample('\\"', "Displays quotation marks.", '"\\"Java\\""', '"Java"'),
            printExample("\\\\", "Displays a backslash.", '"C:\\\\Java"', "C:\\Java")
        ])

]);

// =====================================================
// CHAPTER 2 - VARIABLES AND DATA TYPES
// =====================================================

const chapter02 = chapter(2, "02. Variables and Data Types", [

    lesson("Variables",
        "Variables store values of declared data types.",
        [
            ex("Declaration", "Declare a variable before using it.",
                "int age;",
                "int age;\nage = 18;\nSystem.out.println(age);", "18"),

            ex("Initialization", "Declaration and assignment can occur together.",
                "int x = 10;",
                "int x = 10;\nSystem.out.println(x);", "10"),

            ex("Reassignment", "A non-final variable can receive another compatible value.",
                "x = value;",
                "int x = 10;\nx = 20;\nSystem.out.println(x);", "20")
        ]),

    lesson("Integer Data Types",
        "Java provides byte, short, int and long integer types.",
        [
            ex("byte", "An 8-bit signed integer.", "byte x = 100;",
                "byte x = 100;\nSystem.out.println(x);", "100"),

            ex("short", "A 16-bit signed integer.", "short x = 20000;",
                "short x = 20000;\nSystem.out.println(x);", "20000"),

            ex("int", "A 32-bit signed integer.", "int x = 50000;",
                "int x = 50000;\nSystem.out.println(x);", "50000"),

            ex("long", "A 64-bit signed integer.", "long x = 9000000000L;",
                "long x = 9000000000L;\nSystem.out.println(x);", "9000000000")
        ]),

    lesson("Floating Point Data Types",
        "Float and double represent floating-point numbers.",
        [
            ex("float", "A 32-bit floating-point type.",
                "float x = 5.5f;",
                "float x = 5.5f;\nSystem.out.println(x);", "5.5"),

            ex("double", "A 64-bit floating-point type.",
                "double x = 3.14159;",
                "double x = 3.14159;\nSystem.out.println(x);", "3.14159")
        ]),

    lesson("Character and Boolean",
        "char represents a UTF-16 code unit, while boolean represents true or false.",
        [
            ex("char", "Character literals use single quotes.",
                "char grade = 'A';",
                "char grade = 'A';\nSystem.out.println(grade);", "A"),

            ex("boolean", "Boolean variables store true or false.",
                "boolean passed = true;",
                "boolean passed = true;\nSystem.out.println(passed);", "true")
        ]),

    lesson("Reference Types",
        "Reference variables refer to objects or arrays and may contain null.",
        [
            ex("String", "String represents text.",
                'String name = "Java";',
                'String name = "Java";\nSystem.out.println(name);', "Java"),

            ex("Array", "Arrays contain elements of a compatible type.",
                "int[] a = {1, 2, 3};",
                "int[] a = {1, 2, 3};\nSystem.out.println(a[0]);", "1"),

            ex("null", "null indicates the absence of an object reference.",
                "String s = null;",
                "String s = null;\nSystem.out.println(s == null);", "true")
        ]),

    lesson("Type Casting and Constants",
        "Type casting converts values between compatible types.",
        [
            ex("Widening", "An int can be converted automatically to double.",
                "double d = integer;",
                "int n = 10;\ndouble d = n;\nSystem.out.println(d);", "10.0"),

            ex("Narrowing", "An explicit cast from double to int discards the fractional part.",
                "(int) value",
                "double d = 9.8;\nint n = (int)d;\nSystem.out.println(n);", "9"),

            ex("final", "A final variable cannot be reassigned.",
                "final int MAX = 100;",
                "final int MAX = 100;\nSystem.out.println(MAX);", "100"),

            ex("var", "Java 10 and later support local variable type inference.",
                "var x = 10;",
                "var x = 10;\nSystem.out.println(x);", "10")
        ])

]);

// =====================================================
// CHAPTER 3 - OPERATORS AND EXPRESSIONS
// =====================================================

const arithmeticExamples = [
    ["+", "Addition", "10 + 3", "13"],
    ["-", "Subtraction", "10 - 3", "7"],
    ["*", "Multiplication", "10 * 3", "30"],
    ["/", "Integer division", "10 / 3", "3"],
    ["%", "Remainder", "10 % 3", "1"]
].map(([op, desc, expression, output]) =>
    printExample(op, desc, expression, output)
);

const comparisonExamples = [
    ["==", "Equal to", "10 == 10", "true"],
    ["!=", "Not equal to", "10 != 5", "true"],
    [">", "Greater than", "10 > 5", "true"],
    ["<", "Less than", "10 < 5", "false"],
    [">=", "Greater than or equal", "10 >= 10", "true"],
    ["<=", "Less than or equal", "5 <= 10", "true"]
].map(([op, desc, expression, output]) =>
    printExample(op, desc, expression, output)
);

const assignmentExamples = [
    ["=", 3, 3],
    ["+=", 3, 13],
    ["-=", 3, 7],
    ["*=", 3, 30],
    ["/=", 3, 3],
    ["%=", 3, 1],
    ["&=", 3, 2],
    ["|=", 3, 11],
    ["^=", 3, 9],
    ["<<=", 1, 20],
    [">>=", 1, 5],
    [">>>=", 1, 5]
].map(([op, value, output]) =>
    ex(op,
        `The ${op} operator assigns or updates a variable.`,
        `x ${op} ${value};`,
        `int x = 10;\nx ${op} ${value};\nSystem.out.println(x);`,
        output)
);

const bitwiseExamples = [
    ["&", "Bitwise AND", "6 & 3", "2"],
    ["|", "Bitwise OR", "6 | 3", "7"],
    ["^", "Bitwise XOR", "6 ^ 3", "5"],
    ["~", "Bitwise complement", "~6", "-7"],
    ["<<", "Left shift", "6 << 1", "12"],
    [">>", "Signed right shift", "6 >> 1", "3"],
    [">>>", "Unsigned right shift", "-8 >>> 1", "2147483644"]
].map(([op, desc, expression, output]) =>
    printExample(op, desc, expression, output)
);

const chapter03 = chapter(3, "03. Operators and Expressions", [

    lesson("Arithmetic Operators",
        "Arithmetic operators perform mathematical calculations.",
        arithmeticExamples),

    lesson("Relational Operators",
        "Relational operators compare values and return boolean results.",
        comparisonExamples),

    lesson("Assignment Operators",
        "Assignment operators assign and modify variable values.",
        assignmentExamples),

    lesson("Logical Operators",
        "Logical operators combine boolean expressions.",
        [
            printExample("&&", "Logical AND requires both conditions to be true.",
                "10 > 5 && 8 > 3", "true"),

            printExample("||", "Logical OR requires at least one true condition.",
                "10 < 5 || 8 > 3", "true"),

            printExample("!", "Logical NOT reverses a boolean value.",
                "!true", "false"),

            printExample("&", "Boolean AND evaluates both operands.",
                "true & false", "false"),

            printExample("|", "Boolean OR evaluates both operands.",
                "true | false", "true"),

            printExample("^", "Boolean XOR is true when operands differ.",
                "true ^ false", "true")
        ]),

    lesson("Unary Operators",
        "Unary operators work on one operand.",
        [
            printExample("Unary +", "Preserves a numeric value.", "+10", "10"),
            printExample("Unary -", "Negates a numeric value.", "-10", "-10"),

            ex("++x", "Pre-increment increases before returning the value.",
                "++x",
                "int x = 5;\nSystem.out.println(++x);", "6"),

            ex("x++", "Post-increment returns the old value first.",
                "x++",
                "int x = 5;\nSystem.out.println(x++);\nSystem.out.println(x);", "5\n6"),

            ex("--x", "Pre-decrement decreases before returning the value.",
                "--x",
                "int x = 5;\nSystem.out.println(--x);", "4"),

            ex("x--", "Post-decrement returns the old value first.",
                "x--",
                "int x = 5;\nSystem.out.println(x--);\nSystem.out.println(x);", "5\n4")
        ]),

    lesson("Bitwise and Special Operators",
        "Bitwise operators manipulate integer bits. Other operators support conditional selection and type checking.",
        [
            ...bitwiseExamples,

            printExample("?:", "The ternary operator selects one of two expressions.",
                '10 > 5 ? "Yes" : "No"', "Yes"),

            ex("instanceof", "Checks whether an object is compatible with a type.",
                "object instanceof String",
                'Object obj = "Java";\nSystem.out.println(obj instanceof String);',
                "true"),

            printExample("Precedence", "Multiplication has higher precedence than addition.",
                "2 + 3 * 4", "14"),

            printExample("Parentheses", "Parentheses explicitly control evaluation order.",
                "(2 + 3) * 4", "20")
        ])

]);

// =====================================================
// CHAPTER 4 - INPUT AND OUTPUT
// =====================================================

const chapter04 = chapter(4, "04. Input and Output", [

    lesson("Print Methods",
        "System.out provides methods for displaying output.",
        [
            ex("print()", "Displays output without a new line.",
                "System.out.print(value);",
                'System.out.print("Hello ");\nSystem.out.print("Java");', "Hello Java"),

            ex("println()", "Displays output followed by a new line.",
                "System.out.println(value);",
                'System.out.println("Hello");\nSystem.out.println("Java");', "Hello\nJava"),

            ex("printf()", "Displays formatted output.",
                'System.out.printf("%d", value);',
                'System.out.printf("Marks: %d", 90);', "Marks: 90")
        ]),

    lesson("Scanner Input",
        "Scanner reads tokens and lines from an input source.",
        [
            ex("nextInt()", "Reads an integer.",
                "scanner.nextInt();",
                'Scanner sc = new Scanner("25");\nSystem.out.println(sc.nextInt());\nsc.close();',
                "25", "import java.util.Scanner;"),

            ex("nextDouble()", "Reads a double value.",
                "scanner.nextDouble();",
                'Scanner sc = new Scanner("12.5").useLocale(Locale.US);\nSystem.out.println(sc.nextDouble());\nsc.close();',
                "12.5", "import java.util.*;"),

            ex("next()", "Reads the next token.",
                "scanner.next();",
                'Scanner sc = new Scanner("Hello Java");\nSystem.out.println(sc.next());\nsc.close();',
                "Hello", "import java.util.Scanner;"),

            ex("nextLine()", "Reads the remainder of the current line.",
                "scanner.nextLine();",
                'Scanner sc = new Scanner("Hello Java");\nSystem.out.println(sc.nextLine());\nsc.close();',
                "Hello Java", "import java.util.Scanner;"),

            ex("nextBoolean()", "Reads a boolean token.",
                "scanner.nextBoolean();",
                'Scanner sc = new Scanner("true");\nSystem.out.println(sc.nextBoolean());\nsc.close();',
                "true", "import java.util.Scanner;")
        ]),

    lesson("Keyboard Input",
        "Scanner can read input entered through System.in.",
        [
            ex("User Name", "Enter Java when the program requests input.",
                "new Scanner(System.in)",
                'Scanner sc = new Scanner(System.in);\nString name = sc.nextLine();\nSystem.out.println("Hello " + name);',
                "Hello Java", "import java.util.Scanner;"),

            ex("Two Numbers", "Enter 10 and 20 separated by whitespace.",
                "scanner.nextInt()",
                "Scanner sc = new Scanner(System.in);\nint a = sc.nextInt();\nint b = sc.nextInt();\nSystem.out.println(a + b);",
                "30", "import java.util.Scanner;")
        ]),

    lesson("BufferedReader",
        "BufferedReader efficiently reads text from a character stream.",
        [
            full("readLine()", "Reads one line of text.",
                "reader.readLine();",
                `import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(
            new StringReader("Java Programming")
        );
        System.out.println(br.readLine());
        br.close();
    }
}`, "Java Programming")
        ]),

    lesson("Formatted Output",
        "Format specifiers control how values are displayed.",
        [
            ex("%d", "Formats an integer.", "%d",
                'System.out.printf("%d", 100);', "100"),

            ex("%f", "Formats a floating-point number.", "%.2f",
                'System.out.printf(java.util.Locale.US, "%.2f", 12.345);', "12.35"),

            ex("%s", "Formats a string.", "%s",
                'System.out.printf("%s", "Java");', "Java"),

            ex("%c", "Formats a character.", "%c",
                'System.out.printf("%c", \'A\');', "A"),

            ex("%b", "Formats a boolean value.", "%b",
                'System.out.printf("%b", true);', "true")
        ]),

    lesson("Command Line Arguments",
        "Arguments supplied when launching a Java application are stored in args.",
        [
            ex("args", "Run java Main Java to supply an argument.",
                "args[0]",
                'System.out.println(args.length > 0 ? args[0] : "No arguments");',
                "Java"),

            ex("Argument Count", "Run java Main A B C.",
                "args.length",
                "System.out.println(args.length);", "3")
        ])

]);

// =====================================================
// CHAPTER 5 - CONDITIONAL STATEMENTS
// =====================================================

const chapter05 = chapter(5, "05. Conditional Statements", [

    lesson("Simple if Statement",
        "The if block executes when its condition is true.",
        [
            ex("Positive Number", "Checks whether a number is positive.",
                "if (condition) { }",
                'int n = 10;\nif (n > 0) {\n    System.out.println("Positive");\n}', "Positive"),

            ex("Marks", "Checks whether marks satisfy a condition.",
                "if (marks >= 40)",
                'int marks = 80;\nif (marks >= 40) System.out.println("Pass");', "Pass")
        ]),

    lesson("if-else Statement",
        "The if-else statement selects between two blocks.",
        [
            ex("Even or Odd", "Uses the remainder operator to check parity.",
                "if (...) { } else { }",
                'int n = 8;\nif (n % 2 == 0) System.out.println("Even");\nelse System.out.println("Odd");', "Even"),

            ex("Pass or Fail", "Selects the result based on marks.",
                "if (marks >= 40)",
                'int marks = 30;\nif (marks >= 40) System.out.println("Pass");\nelse System.out.println("Fail");', "Fail")
        ]),

    lesson("else-if Ladder",
        "An else-if ladder checks multiple conditions in order.",
        [
            ex("Grades", "The first matching condition determines the grade.",
                "if (...) { } else if (...) { } else { }",
                'int marks = 85;\nif (marks >= 90) System.out.println("A+");\nelse if (marks >= 80) System.out.println("A");\nelse System.out.println("B");', "A")
        ]),

    lesson("Nested if",
        "An if statement can appear inside another if statement.",
        [
            ex("Largest Number", "Nested comparisons find the largest value.",
                "if (condition) { if (condition) { } }",
                "int a = 10, b = 20, c = 15;\nif (a > b) {\n    System.out.println(a > c ? a : c);\n} else {\n    System.out.println(b > c ? b : c);\n}", "20")
        ]),

    lesson("Switch Statement",
        "Switch selects a branch based on a matching case.",
        [
            ex("switch", "break prevents fall-through into the next case.",
                "switch (value) { case 1: break; default: }",
                'int day = 2;\nswitch (day) {\n    case 1: System.out.println("Monday"); break;\n    case 2: System.out.println("Tuesday"); break;\n    default: System.out.println("Other");\n}', "Tuesday"),

            ex("Switch Expression", "Modern switch expressions can return values.",
                "case value -> result;",
                'int day = 1;\nString result = switch(day) {\n    case 1 -> "Monday";\n    case 2 -> "Tuesday";\n    default -> "Other";\n};\nSystem.out.println(result);', "Monday")
        ]),

    lesson("Ternary and Combined Conditions",
        "Conditional expressions and logical operators simplify decisions.",
        [
            printExample("Maximum", "Selects the larger value.", "10 > 20 ? 10 : 20", "20"),

            ex("Leap Year", "Applies Gregorian leap-year rules.",
                "(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)",
                'int year = 2024;\nboolean leap = year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);\nSystem.out.println(leap ? "Leap Year" : "Not Leap Year");', "Leap Year")
        ])

]);

// =====================================================
// CHAPTER 6 - LOOPS AND CONTROL STATEMENTS
// =====================================================

const chapter06 = chapter(6, "06. Loops and Control Statements", [

    lesson("For Loop",
        "A for loop repeats code using initialization, condition and update.",
        [
            ex("Counting", "Prints numbers from 1 to 5.",
                "for (int i = 1; i <= 5; i++)",
                "for (int i = 1; i <= 5; i++) System.out.println(i);", "1\n2\n3\n4\n5"),

            ex("Sum", "Accumulates numbers in a variable.",
                "sum += i;",
                "int sum = 0;\nfor (int i = 1; i <= 5; i++) sum += i;\nSystem.out.println(sum);", "15")
        ]),

    lesson("While Loop",
        "A while loop checks its condition before every iteration.",
        [
            ex("while", "Repeats while i is less than or equal to 3.",
                "while (condition) { }",
                "int i = 1;\nwhile (i <= 3) {\n    System.out.println(i);\n    i++;\n}", "1\n2\n3")
        ]),

    lesson("Do-While Loop",
        "A do-while loop executes its body at least once.",
        [
            ex("do-while", "The condition is checked after the loop body.",
                "do { } while (condition);",
                "int i = 1;\ndo {\n    System.out.println(i);\n    i++;\n} while (i <= 3);", "1\n2\n3")
        ]),

    lesson("Enhanced For Loop",
        "An enhanced for loop traverses arrays and iterable collections.",
        [
            ex("for-each", "Reads every element in an array.",
                "for (int n : array)",
                "int[] a = {10, 20, 30};\nfor (int n : a) System.out.println(n);", "10\n20\n30")
        ]),

    lesson("Nested Loops",
        "Nested loops place one loop inside another.",
        [
            ex("Square Pattern", "The inner loop prints each row.",
                "for (...) { for (...) { } }",
                'for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) System.out.print("*");\n    System.out.println();\n}', "***\n***\n***"),

            ex("Triangle Pattern", "The number of columns increases each row.",
                "for (int j = 0; j < i; j++)",
                'for (int i = 1; i <= 3; i++) {\n    for (int j = 0; j < i; j++) System.out.print("*");\n    System.out.println();\n}', "*\n**\n***")
        ]),

    lesson("Break and Continue",
        "break terminates a loop, while continue skips the current iteration.",
        [
            ex("break", "Stops the loop when i equals 3.",
                "break;",
                "for (int i = 1; i <= 5; i++) {\n    if (i == 3) break;\n    System.out.println(i);\n}", "1\n2"),

            ex("continue", "Skips the value 3.",
                "continue;",
                "for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    System.out.println(i);\n}", "1\n2\n4\n5"),

            ex("Labeled break", "Exits the specified outer loop.",
                "break outer;",
                "outer: for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 2) break outer;\n        System.out.println(j);\n    }\n}", "0\n1")
        ])

]);

// =====================================================
// CHAPTER 7 - ARRAYS
// =====================================================

const chapter07 = chapter(7, "07. Arrays", [

    lesson("Array Fundamentals",
        "An array stores a fixed number of elements of a compatible type.",
        [
            ex("Declaration", "Creates an integer array of length 3.",
                "int[] a = new int[3];",
                "int[] a = new int[3];\nSystem.out.println(a.length);", "3"),

            ex("Initialization", "Initializes an array with values.",
                "int[] a = {10, 20, 30};",
                "int[] a = {10, 20, 30};\nSystem.out.println(a[0]);", "10")
        ]),

    lesson("Array Access and Modification",
        "Array indexing begins at zero.",
        [
            ex("Access", "Reads the second element.",
                "array[index]",
                "int[] a = {10, 20, 30};\nSystem.out.println(a[1]);", "20"),

            ex("Update", "Replaces an existing element.",
                "array[index] = value;",
                "int[] a = {10, 20, 30};\na[1] = 99;\nSystem.out.println(a[1]);", "99"),

            ex("length", "Returns the number of array elements.",
                "array.length",
                "int[] a = {1, 2, 3};\nSystem.out.println(a.length);", "3")
        ]),

    lesson("Array Traversal",
        "Loops can process every array element.",
        [
            ex("Indexed Loop", "Uses an index to access each value.",
                "for (int i = 0; i < a.length; i++)",
                "int[] a = {10, 20, 30};\nfor (int i = 0; i < a.length; i++) System.out.println(a[i]);", "10\n20\n30"),

            ex("Array Sum", "Adds every element.",
                "sum += value;",
                "int[] a = {10, 20, 30};\nint sum = 0;\nfor (int n : a) sum += n;\nSystem.out.println(sum);", "60")
        ]),

    lesson("Multidimensional Arrays",
        "Java represents multidimensional arrays as arrays of arrays.",
        [
            ex("2D Array", "Accesses an element using row and column indices.",
                "int[][] a = {{1, 2}, {3, 4}};",
                "int[][] a = {{1, 2}, {3, 4}};\nSystem.out.println(a[1][0]);", "3"),

            ex("Jagged Array", "Rows may have different lengths.",
                "int[][] a = {{1}, {2, 3}};",
                "int[][] a = {{1}, {2, 3}};\nSystem.out.println(a[1].length);", "2")
        ]),

    lesson("Arrays Utility Methods",
        "The Arrays class provides static array-processing methods.",
        [
            ex("sort()", "Sorts an array in ascending order.",
                "Arrays.sort(a);",
                "int[] a = {3, 1, 2};\nArrays.sort(a);\nSystem.out.println(Arrays.toString(a));",
                "[1, 2, 3]", "import java.util.Arrays;"),

            ex("binarySearch()", "Searches a sorted array.",
                "Arrays.binarySearch(a, key);",
                "int[] a = {10, 20, 30};\nSystem.out.println(Arrays.binarySearch(a, 20));",
                "1", "import java.util.Arrays;"),

            ex("fill()", "Assigns the same value to all elements.",
                "Arrays.fill(a, value);",
                "int[] a = new int[3];\nArrays.fill(a, 7);\nSystem.out.println(Arrays.toString(a));",
                "[7, 7, 7]", "import java.util.Arrays;"),

            ex("copyOf()", "Copies an array to a specified length.",
                "Arrays.copyOf(a, length)",
                "int[] a = {1, 2, 3};\nSystem.out.println(Arrays.toString(Arrays.copyOf(a, 2)));",
                "[1, 2]", "import java.util.Arrays;"),

            ex("copyOfRange()", "Copies a selected range.",
                "Arrays.copyOfRange(a, start, end)",
                "int[] a = {1, 2, 3, 4};\nSystem.out.println(Arrays.toString(Arrays.copyOfRange(a, 1, 3)));",
                "[2, 3]", "import java.util.Arrays;"),

            ex("equals()", "Compares array contents.",
                "Arrays.equals(a, b)",
                "System.out.println(Arrays.equals(new int[]{1, 2}, new int[]{1, 2}));",
                "true", "import java.util.Arrays;"),

            ex("toString()", "Returns a readable array representation.",
                "Arrays.toString(a)",
                "System.out.println(Arrays.toString(new int[]{1, 2, 3}));",
                "[1, 2, 3]", "import java.util.Arrays;")
        ]),

    lesson("Array Searching and Applications",
        "Arrays can be used for searching and statistical calculations.",
        [
            ex("Linear Search", "Checks elements sequentially.",
                "if (a[i] == key)",
                "int[] a = {10, 20, 30};\nfor (int i = 0; i < a.length; i++) {\n    if (a[i] == 20) {\n        System.out.println(i);\n        break;\n    }\n}", "1"),

            ex("Maximum", "Tracks the largest encountered value.",
                "max = Math.max(max, n);",
                "int[] a = {12, 50, 25};\nint max = a[0];\nfor (int n : a) max = Math.max(max, n);\nSystem.out.println(max);", "50")
        ])

]);

// =====================================================
// CHAPTER 8 - STRINGS AND STRING METHODS
// =====================================================

function stringExample(name, description, expression, output) {
    return printExample(name, description, expression, output);
}

const chapter08 = chapter(8, "08. Strings and String Methods", [

    lesson("String Fundamentals",
        "String objects represent immutable sequences of characters.",
        [
            printExample("String Literal", "Creates a string literal.", '"Java"', "Java"),
            printExample("new String()", "Creates a String object.", 'new String("Java")', "Java"),
            printExample("Concatenation", "The plus operator joins strings.", '"Hello " + "Java"', "Hello Java"),

            ex("Immutability", "String methods do not modify the original string.",
                "String result = s.toUpperCase();",
                'String s = "java";\ns.toUpperCase();\nSystem.out.println(s);', "java")
        ]),

    lesson("String Access and Extraction",
        "String methods access characters and extract portions of text.",
        [
            stringExample("length()", "Returns the number of UTF-16 code units.", '"Java".length()', "4"),
            stringExample("charAt()", "Returns a character at an index.", '"Java".charAt(1)', "a"),
            stringExample("substring(start)", "Extracts text from an index.", '"Programming".substring(3)', "gramming"),
            stringExample("substring(start,end)", "Extracts a range excluding the end index.", '"Programming".substring(0, 7)', "Program"),
            stringExample("subSequence()", "Returns a character subsequence.", '"Java".subSequence(1, 3)', "av"),
            stringExample("codePointAt()", "Returns the Unicode code point at an index.", '"ABC".codePointAt(0)', "65"),
            stringExample("codePointBefore()", "Returns the code point before an index.", '"ABC".codePointBefore(2)', "66"),
            stringExample("codePointCount()", "Counts Unicode code points in a range.", '"Java".codePointCount(0, 4)', "4")
        ]),

    lesson("String Comparison and Searching",
        "Comparison and search methods inspect string contents.",
        [
            stringExample("equals()", "Compares string contents.", '"Java".equals("Java")', "true"),
            stringExample("equalsIgnoreCase()", "Compares text ignoring case.", '"Java".equalsIgnoreCase("JAVA")', "true"),
            stringExample("compareTo()", "Performs lexicographic comparison.", '"A".compareTo("B")', "-1"),
            stringExample("compareToIgnoreCase()", "Compares lexicographically ignoring case.", '"java".compareToIgnoreCase("JAVA")', "0"),
            stringExample("contains()", "Checks for a character sequence.", '"Java Programming".contains("Java")', "true"),
            stringExample("startsWith()", "Checks a prefix.", '"Java".startsWith("Ja")', "true"),
            stringExample("endsWith()", "Checks a suffix.", '"Java".endsWith("va")', "true"),
            stringExample("indexOf()", "Finds the first occurrence.", '"banana".indexOf("a")', "1"),
            stringExample("lastIndexOf()", "Finds the last occurrence.", '"banana".lastIndexOf("a")', "5"),
            stringExample("matches()", "Checks whether the entire string matches a regular expression.", '"123".matches("[0-9]+")', "true"),
            stringExample("contentEquals()", "Compares character sequence contents.", '"Java".contentEquals(new StringBuilder("Java"))', "true"),
            stringExample("regionMatches()", "Compares selected string regions.", '"Java".regionMatches(0, "JavaScript", 0, 4)', "true")
        ]),

    lesson("String Modification Methods",
        "String transformation methods return new string values.",
        [
            stringExample("toUpperCase()", "Converts text to uppercase.", '"java".toUpperCase(java.util.Locale.ROOT)', "JAVA"),
            stringExample("toLowerCase()", "Converts text to lowercase.", '"JAVA".toLowerCase(java.util.Locale.ROOT)', "java"),
            stringExample("trim()", "Removes leading and trailing characters up to U+0020.", '"  Java  ".trim()', "Java"),
            stringExample("strip()", "Removes leading and trailing whitespace.", '"  Java  ".strip()', "Java"),
            stringExample("stripLeading()", "Removes leading whitespace.", '"  Java".stripLeading()', "Java"),
            stringExample("stripTrailing()", "Removes trailing whitespace.", '"Java  ".stripTrailing()', "Java"),
            stringExample("replace()", "Replaces literal text.", '"Java".replace("Java", "Python")', "Python"),
            stringExample("replaceAll()", "Replaces every regex match.", '"a1b2".replaceAll("[0-9]", "")', "ab"),
            stringExample("replaceFirst()", "Replaces the first regex match.", '"banana".replaceFirst("a", "o")', "bonana"),
            stringExample("concat()", "Joins two strings.", '"Hello ".concat("Java")', "Hello Java"),
            stringExample("repeat()", "Repeats a string.", '"Java ".repeat(2)', "Java Java ")
        ]),

    lesson("String Conversion and Utility Methods",
        "Utility methods convert, validate, split and format strings.",
        [
            stringExample("isEmpty()", "Checks whether length is zero.", '"".isEmpty()', "true"),
            stringExample("isBlank()", "Checks for empty or whitespace-only text.", '"   ".isBlank()', "true"),
            stringExample("valueOf()", "Converts a value to a string.", 'String.valueOf(123)', "123"),
            stringExample("join()", "Joins strings with a delimiter.", 'String.join("-", "A", "B", "C")', "A-B-C"),
            stringExample("split()", "Splits text using a regular expression.", 'java.util.Arrays.toString("A,B,C".split(","))', "[A, B, C]"),
            stringExample("toCharArray()", "Converts a string into a character array.", 'java.util.Arrays.toString("Java".toCharArray())', "[J, a, v, a]"),
            stringExample("getBytes()", "Encodes a string into bytes.", 'java.util.Arrays.toString("AB".getBytes(java.nio.charset.StandardCharsets.UTF_8))', "[65, 66]"),
            stringExample("format()", "Creates formatted text.", 'String.format("Marks: %d", 90)', "Marks: 90"),
            stringExample("formatted()", "Formats the current string.", '"Name: %s".formatted("Java")', "Name: Java"),
            stringExample("lines()", "Returns a stream of lines.", '"A\\nB\\nC".lines().count()', "3"),
            stringExample("intern()", "Returns the canonical pooled string.", 'new String("Java").intern() == "Java"', "true"),
            stringExample("hashCode()", "Returns a string hash code.", '"A".hashCode()', "65")
        ]),

    lesson("StringBuilder and StringBuffer",
        "These classes provide mutable character sequences. StringBuffer synchronizes individual operations.",
        [
            printExample("append()", "Adds text to the end.", 'new StringBuilder("Java").append(" Programming")', "Java Programming"),
            printExample("insert()", "Inserts text at an index.", 'new StringBuilder("Jva").insert(1, "a")', "Java"),
            printExample("delete()", "Removes a range.", 'new StringBuilder("Java123").delete(4, 7)', "Java"),
            printExample("deleteCharAt()", "Removes one character.", 'new StringBuilder("JJava").deleteCharAt(0)', "Java"),
            printExample("replace()", "Replaces a selected range.", 'new StringBuilder("Java").replace(0, 4, "Python")', "Python"),
            printExample("reverse()", "Reverses the character sequence.", 'new StringBuilder("Java").reverse()', "avaJ"),
            printExample("capacity()", "Returns the current storage capacity.", 'new StringBuilder(20).capacity()', "20"),
            printExample("length()", "Returns the current sequence length.", 'new StringBuilder("Java").length()', "4"),

            ex("setCharAt()", "Replaces a character.",
                "builder.setCharAt(index, character);",
                'StringBuilder sb = new StringBuilder("java");\nsb.setCharAt(0, \'J\');\nSystem.out.println(sb);', "Java"),

            ex("setLength()", "Changes the sequence length.",
                "builder.setLength(length);",
                'StringBuilder sb = new StringBuilder("Java123");\nsb.setLength(4);\nSystem.out.println(sb);', "Java"),

            ex("ensureCapacity()", "Ensures sufficient storage capacity.",
                "builder.ensureCapacity(100);",
                "StringBuilder sb = new StringBuilder();\nsb.ensureCapacity(100);\nSystem.out.println(sb.capacity() >= 100);", "true"),

            printExample("toString()", "Creates an immutable String.", 'new StringBuilder("Java").toString()', "Java"),
            printExample("StringBuffer", "Creates a mutable synchronized character sequence.", 'new StringBuffer("Hello").append(" Java")', "Hello Java")
        ])

]);

// =====================================================
// CHAPTER 9 - METHODS AND PARAMETERS
// =====================================================

function methodExample(title, description, methods, body, output) {
    return full(title, description, methods,
        `public class Main {
${methods}

    public static void main(String[] args) {
${body.split("\n").map(line => "        " + line).join("\n")}
    }
}`, output);
}

const chapter09 = chapter(9, "09. Methods and Parameters", [

    lesson("Method Declaration and Calling",
        "A method is a named block of reusable code.",
        [
            methodExample("Method Call", "Invokes a static method.",
                '    static void greet() {\n        System.out.println("Hello Java");\n    }',
                "greet();", "Hello Java")
        ]),

    lesson("Parameters and Arguments",
        "Parameters receive values supplied as arguments.",
        [
            methodExample("One Parameter", "Passes a value to a method.",
                "    static void display(int n) {\n        System.out.println(n);\n    }",
                "display(25);", "25"),

            methodExample("Multiple Parameters", "Passes two values.",
                "    static void add(int a, int b) {\n        System.out.println(a + b);\n    }",
                "add(10, 20);", "30")
        ]),

    lesson("Return Values",
        "A return statement can send a result back to the caller.",
        [
            methodExample("return", "Returns an integer result.",
                "    static int square(int n) {\n        return n * n;\n    }",
                "System.out.println(square(5));", "25"),

            methodExample("void", "A void method returns no value.",
                '    static void show() {\n        System.out.println("Java");\n    }',
                "show();", "Java")
        ]),

    lesson("Method Overloading",
        "Overloaded methods share a name but have different parameter lists.",
        [
            methodExample("Overloading", "The compiler selects a compatible overload.",
                "    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }",
                "System.out.println(add(2, 3));\nSystem.out.println(add(2.5, 3.5));", "5\n6.0")
        ]),

    lesson("Variable Arguments",
        "Varargs allow a method to accept a variable number of arguments.",
        [
            methodExample("varargs", "The values parameter behaves as an array.",
                "    static int sum(int... values) {\n        int total = 0;\n        for (int n : values) total += n;\n        return total;\n    }",
                "System.out.println(sum(1, 2, 3, 4));", "10")
        ]),

    lesson("Recursion and Pass-by-Value",
        "Java passes arguments by value. Recursive methods call themselves.",
        [
            methodExample("Recursion", "Computes factorial using a base case.",
                "    static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }",
                "System.out.println(factorial(5));", "120"),

            methodExample("Pass-by-Value", "Changing a primitive parameter does not change the caller's variable.",
                "    static void change(int n) { n = 99; }",
                "int x = 10;\nchange(x);\nSystem.out.println(x);", "10")
        ])

]);

// =====================================================
// CHAPTER 10 - CLASSES AND OBJECTS
// =====================================================

const chapter10 = chapter(10, "10. Classes and Objects", [

    lesson("Class Declaration",
        "A class defines the fields and methods of its objects.",
        [
            full("class", "Defines a Student class.",
                "class Student { }",
                `class Student {
    String name = "Alex";
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.name);
    }
}`, "Alex")
        ]),

    lesson("Object Creation",
        "The new operator creates a class instance.",
        [
            full("new", "Creates two independent objects.",
                "Student s = new Student();",
                `class Student {
    int marks;
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student();
        a.marks = 80;
        b.marks = 90;
        System.out.println(a.marks);
        System.out.println(b.marks);
    }
}`, "80\n90")
        ]),

    lesson("Instance Variables",
        "Each object has its own instance field values.",
        [
            full("Instance Field", "Assigns a field belonging to an object.",
                "object.field = value;",
                `class Box {
    int size;
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        b.size = 20;
        System.out.println(b.size);
    }
}`, "20")
        ]),

    lesson("Instance Methods",
        "Instance methods operate on objects.",
        [
            full("Instance Method", "Invokes a method using an object.",
                "object.method();",
                `class Student {
    void study() {
        System.out.println("Studying Java");
    }
}

public class Main {
    public static void main(String[] args) {
        new Student().study();
    }
}`, "Studying Java")
        ]),

    lesson("Static Members",
        "Static members belong to the class rather than individual instances.",
        [
            full("static Variable", "Shares a counter between objects.",
                "static int count;",
                `class Student {
    static int count = 0;
    Student() { count++; }
}

public class Main {
    public static void main(String[] args) {
        new Student();
        new Student();
        System.out.println(Student.count);
    }
}`, "2"),

            methodExample("static Method", "Calls a method without creating an instance.",
                '    static void show() { System.out.println("Static"); }',
                "Main.show();", "Static")
        ]),

    lesson("Object References",
        "Multiple reference variables can refer to the same object.",
        [
            full("Reference Assignment", "Both variables refer to the same Box.",
                "Box b = a;",
                `class Box {
    int value = 10;
}

public class Main {
    public static void main(String[] args) {
        Box a = new Box();
        Box b = a;
        b.value = 50;
        System.out.println(a.value);
    }
}`, "50")
        ])

]);

// =====================================================
// CHAPTER 11 - CONSTRUCTORS AND KEYWORDS
// =====================================================

const chapter11 = chapter(11, "11. Constructors and Keywords", [

    lesson("Default Constructor",
        "Java supplies a default constructor when no constructor is declared.",
        [
            full("Default Constructor", "The integer field receives its default value.",
                "new Student();",
                `class Student {
    int marks;
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Student().marks);
    }
}`, "0")
        ]),

    lesson("No-Argument Constructor",
        "A no-argument constructor is explicitly declared without parameters.",
        [
            full("Constructor", "Runs during object creation.",
                "Student() { }",
                `class Student {
    Student() {
        System.out.println("Object Created");
    }
}

public class Main {
    public static void main(String[] args) {
        new Student();
    }
}`, "Object Created")
        ]),

    lesson("Parameterized Constructor",
        "A parameterized constructor initializes an object using arguments.",
        [
            full("Parameterized", "Initializes the marks field.",
                "Student(int m)",
                `class Student {
    int marks;
    Student(int m) { marks = m; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Student(95).marks);
    }
}`, "95")
        ]),

    lesson("Constructor Overloading",
        "A class may define constructors with different parameter lists.",
        [
            full("Overloading", "Selects constructors using arguments.",
                "Student()\nStudent(int n)",
                `class Student {
    int marks;
    Student() { marks = 0; }
    Student(int n) { marks = n; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Student().marks);
        System.out.println(new Student(90).marks);
    }
}`, "0\n90")
        ]),

    lesson("this Keyword",
        "this refers to the current object.",
        [
            full("this.field", "Distinguishes a field from a parameter.",
                "this.name = name;",
                `class Student {
    String name;
    Student(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Student("Alex").name);
    }
}`, "Alex"),

            full("this()", "Calls another constructor in the same class.",
                "this(value);",
                `class Box {
    int size;
    Box() { this(10); }
    Box(int size) { this.size = size; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Box().size);
    }
}`, "10")
        ]),

    lesson("final and super Keywords",
        "final restricts reassignment or inheritance. super accesses superclass members.",
        [
            ex("final", "Creates a constant variable.",
                "final int MAX = 100;",
                "final int MAX = 100;\nSystem.out.println(MAX);", "100"),

            full("super()", "Invokes a superclass constructor.",
                "super();",
                `class Parent {
    Parent() { System.out.println("Parent"); }
}

class Child extends Parent {
    Child() {
        super();
        System.out.println("Child");
    }
}

public class Main {
    public static void main(String[] args) {
        new Child();
    }
}`, "Parent\nChild")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 12 - INHERITANCE
// =====================================================

const chapter12 = chapter(12, "12. Inheritance", [

    lesson("Single Inheritance",
        "A subclass extends one direct superclass.",
        [
            full("extends", "The child inherits a method.",
                "class Child extends Parent",
                `class Parent {
    void show() { System.out.println("Parent Method"); }
}
class Child extends Parent {}

public class Main {
    public static void main(String[] args) {
        new Child().show();
    }
}`, "Parent Method")
        ]),

    lesson("Multilevel Inheritance",
        "A class may inherit through multiple levels.",
        [
            full("Multilevel", "Class C inherits from B and indirectly from A.",
                "class C extends B",
                `class A {
    void show() { System.out.println("Class A"); }
}
class B extends A {}
class C extends B {}

public class Main {
    public static void main(String[] args) {
        new C().show();
    }
}`, "Class A")
        ]),

    lesson("Hierarchical Inheritance",
        "Multiple subclasses may extend the same superclass.",
        [
            full("Hierarchy", "Both child classes inherit a common method.",
                "class B extends A\nclass C extends A",
                `class A {
    void show() { System.out.println("Common Method"); }
}
class B extends A {}
class C extends A {}

public class Main {
    public static void main(String[] args) {
        new B().show();
        new C().show();
    }
}`, "Common Method\nCommon Method")
        ]),

    lesson("Multiple Interfaces",
        "Java supports implementing multiple interfaces, but not extending multiple classes.",
        [
            full("implements", "One class implements two interfaces.",
                "class C implements A, B",
                `interface A { void first(); }
interface B { void second(); }

class C implements A, B {
    public void first() { System.out.println("A"); }
    public void second() { System.out.println("B"); }
}

public class Main {
    public static void main(String[] args) {
        C c = new C();
        c.first();
        c.second();
    }
}`, "A\nB")
        ]),

    lesson("Superclass Member Access",
        "super can access an accessible superclass member.",
        [
            full("super.method()", "Invokes the parent implementation.",
                "super.show();",
                `class Parent {
    void show() { System.out.println("Parent"); }
}

class Child extends Parent {
    void show() {
        super.show();
        System.out.println("Child");
    }
}

public class Main {
    public static void main(String[] args) {
        new Child().show();
    }
}`, "Parent\nChild")
        ]),

    lesson("IS-A and HAS-A Relationships",
        "Inheritance models an IS-A relationship, while composition models a HAS-A relationship.",
        [
            full("IS-A", "A Dog is an Animal.",
                "class Dog extends Animal",
                `class Animal {}
class Dog extends Animal {}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a instanceof Dog);
    }
}`, "true"),

            full("HAS-A", "A Car contains an Engine object.",
                "Engine engine = new Engine();",
                `class Engine {
    void start() { System.out.println("Engine Started"); }
}

class Car {
    Engine engine = new Engine();
}

public class Main {
    public static void main(String[] args) {
        new Car().engine.start();
    }
}`, "Engine Started")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 13 - POLYMORPHISM
// =====================================================

const chapter13 = chapter(13, "13. Polymorphism", [

    lesson("Compile-Time Polymorphism",
        "Method overloading is resolved using compile-time types.",
        [
            methodExample("Overloading", "Different parameters select different methods.",
                '    static void show(int n) { System.out.println("Integer"); }\n    static void show(String s) { System.out.println("String"); }',
                'show(10);\nshow("Java");', "Integer\nString")
        ]),

    lesson("Method Overriding",
        "A subclass can provide a new implementation of an inherited instance method.",
        [
            full("@Override", "Overrides an inherited method.",
                "@Override\nvoid sound()",
                `class Animal {
    void sound() { System.out.println("Animal"); }
}

class Dog extends Animal {
    @Override
    void sound() { System.out.println("Dog"); }
}

public class Main {
    public static void main(String[] args) {
        new Dog().sound();
    }
}`, "Dog")
        ]),

    lesson("Runtime Polymorphism",
        "Overridden instance methods are selected according to the runtime object.",
        [
            full("Dynamic Dispatch", "The reference type is Animal, but the object is Dog.",
                "Animal a = new Dog();",
                `class Animal {
    void sound() { System.out.println("Animal"); }
}
class Dog extends Animal {
    void sound() { System.out.println("Dog"); }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`, "Dog")
        ]),

    lesson("Upcasting",
        "A subclass reference can be assigned to a superclass variable.",
        [
            full("Upcasting", "Converts a Dog reference to Animal.",
                "Animal a = new Dog();",
                `class Animal {
    void eat() { System.out.println("Eating"); }
}
class Dog extends Animal {}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.eat();
    }
}`, "Eating")
        ]),

    lesson("Downcasting",
        "A compatible superclass reference can be cast to a subclass type.",
        [
            full("Downcasting", "Checks the runtime type before casting.",
                "if (a instanceof Dog)",
                `class Animal {}
class Dog extends Animal {
    void bark() { System.out.println("Bark"); }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        if (a instanceof Dog) {
            Dog d = (Dog)a;
            d.bark();
        }
    }
}`, "Bark")
        ]),

    lesson("Covariant Return Types",
        "An overriding method may return a subtype of the original reference return type.",
        [
            full("Covariant Return", "The child method returns Integer instead of Number.",
                "Integer getValue()",
                `class Parent {
    Number getValue() { return 10; }
}

class Child extends Parent {
    @Override
    Integer getValue() { return 20; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Child().getValue());
    }
}`, "20")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 14 - ABSTRACTION AND INTERFACES
// =====================================================

const chapter14 = chapter(14, "14. Abstraction and Interfaces", [

    lesson("Abstract Classes",
        "An abstract class cannot be instantiated directly.",
        [
            full("abstract class", "A concrete subclass extends an abstract class.",
                "abstract class Shape",
                `abstract class Shape {
    void display() { System.out.println("Shape"); }
}
class Circle extends Shape {}

public class Main {
    public static void main(String[] args) {
        new Circle().display();
    }
}`, "Shape")
        ]),

    lesson("Abstract Methods",
        "An abstract method declares behavior without providing its implementation.",
        [
            full("abstract method", "The subclass implements the abstract method.",
                "abstract void draw();",
                `abstract class Shape {
    abstract void draw();
}

class Circle extends Shape {
    void draw() { System.out.println("Circle"); }
}

public class Main {
    public static void main(String[] args) {
        new Circle().draw();
    }
}`, "Circle")
        ]),

    lesson("Interfaces",
        "An interface defines a contract implemented by classes.",
        [
            full("interface", "Implements an interface method.",
                "class Car implements Vehicle",
                `interface Vehicle {
    void start();
}

class Car implements Vehicle {
    public void start() {
        System.out.println("Car Started");
    }
}

public class Main {
    public static void main(String[] args) {
        new Car().start();
    }
}`, "Car Started")
        ]),

    lesson("Default Interface Methods",
        "A default interface method provides an implementation.",
        [
            full("default", "A class inherits a default method.",
                "default void show()",
                `interface A {
    default void show() {
        System.out.println("Default Method");
    }
}
class B implements A {}

public class Main {
    public static void main(String[] args) {
        new B().show();
    }
}`, "Default Method")
        ]),

    lesson("Static Interface Methods",
        "Static interface methods are called using the interface name.",
        [
            full("static", "Calls a static method declared in an interface.",
                "Utility.show();",
                `interface Utility {
    static void show() {
        System.out.println("Utility");
    }
}

public class Main {
    public static void main(String[] args) {
        Utility.show();
    }
}`, "Utility")
        ]),

    lesson("Functional Interfaces",
        "A functional interface has one abstract method and can be implemented using a lambda.",
        [
            full("@FunctionalInterface", "A lambda implements the calculate method.",
                "(a, b) -> a + b",
                `@FunctionalInterface
interface Calculator {
    int calculate(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Calculator c = (a, b) -> a + b;
        System.out.println(c.calculate(10, 20));
    }
}`, "30")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 15 - ENCAPSULATION AND ACCESS MODIFIERS
// =====================================================

const chapter15 = chapter(15, "15. Encapsulation and Access Modifiers", [

    lesson("Encapsulation",
        "Encapsulation groups data and behavior while controlling access to internal state.",
        [
            full("Private Field", "Accesses a private field through a method.",
                "private int marks;",
                `class Student {
    private int marks = 90;
    public int getMarks() { return marks; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Student().getMarks());
    }
}`, "90")
        ]),

    lesson("Getters and Setters",
        "Getters read fields and setters update fields through controlled methods.",
        [
            full("Getter", "Returns a private field.",
                "public int getValue()",
                `class Box {
    private int value = 10;
    public int getValue() { return value; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Box().getValue());
    }
}`, "10"),

            full("Setter", "Validates a value before assignment.",
                "public void setMarks(int marks)",
                `class Student {
    private int marks;
    public void setMarks(int marks) {
        if (marks >= 0 && marks <= 100)
            this.marks = marks;
    }
    public int getMarks() { return marks; }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setMarks(95);
        System.out.println(s.getMarks());
    }
}`, "95")
        ]),

    lesson("Public Access Modifier",
        "Public members can be accessed wherever their declaring type is accessible.",
        [
            full("public", "Accesses a public method.",
                "public void show()",
                `class Demo {
    public void show() { System.out.println("Public"); }
}

public class Main {
    public static void main(String[] args) {
        new Demo().show();
    }
}`, "Public")
        ]),

    lesson("Private Access Modifier",
        "Private members are accessible within their enclosing top-level class.",
        [
            full("private", "A public method accesses a private helper.",
                "private void secret()",
                `class Demo {
    private void secret() {
        System.out.println("Private Method");
    }
    public void show() { secret(); }
}

public class Main {
    public static void main(String[] args) {
        new Demo().show();
    }
}`, "Private Method")
        ]),

    lesson("Protected Access Modifier",
        "Protected members support package access and restricted subclass access.",
        [
            full("protected", "A subclass reads a protected field.",
                "protected int value;",
                `class Parent {
    protected int value = 50;
}

class Child extends Parent {
    void show() { System.out.println(value); }
}

public class Main {
    public static void main(String[] args) {
        new Child().show();
    }
}`, "50")
        ]),

    lesson("Package Access and Immutable Classes",
        "Members without an access modifier have package access. Immutable objects cannot change their state after creation.",
        [
            full("Package Access", "Accesses a member within the same package.",
                "int value = 10;",
                `class Demo {
    int value = 10;
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Demo().value);
    }
}`, "10"),

            full("Immutable Class", "Uses a private final field and no setter.",
                "final class Student",
                `final class Student {
    private final String name;
    Student(String name) { this.name = name; }
    public String getName() { return name; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Student("Alex").getName());
    }
}`, "Alex")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 16 - PACKAGES AND WRAPPER CLASSES
// =====================================================

const chapter16 = chapter(16, "16. Packages and Wrapper Classes", [

    lesson("Java Packages",
        "Packages organize related classes into namespaces.",
        [
            full("package", "Save as Main.java and compile with javac -d . Main.java. Run java codebook.Main.",
                "package codebook;",
                `package codebook;

public class Main {
    public static void main(String[] args) {
        System.out.println("CodeBook Package");
    }
}`, "CodeBook Package")
        ]),

    lesson("Import Statements",
        "Import declarations allow convenient use of types from other packages.",
        [
            ex("Single Import", "Imports the ArrayList class.",
                "import java.util.ArrayList;",
                'ArrayList<String> list = new ArrayList<>();\nlist.add("Java");\nSystem.out.println(list);',
                "[Java]", "import java.util.ArrayList;"),

            ex("Wildcard Import", "Imports accessible types from a package.",
                "import java.util.*;",
                "List<Integer> list = List.of(1, 2, 3);\nSystem.out.println(list);",
                "[1, 2, 3]", "import java.util.*;"),

            ex("Static Import", "Allows an accessible static member to be used directly.",
                "import static java.lang.Math.sqrt;",
                "System.out.println(sqrt(25));", "5.0",
                "import static java.lang.Math.sqrt;")
        ]),

    lesson("Wrapper Classes",
        "Wrapper classes represent primitive values as objects.",
        [
            printExample("Byte", "Wraps a byte.", 'Byte.valueOf((byte)10)', "10"),
            printExample("Short", "Wraps a short.", 'Short.valueOf((short)20)', "20"),
            printExample("Integer", "Wraps an int.", 'Integer.valueOf(100)', "100"),
            printExample("Long", "Wraps a long.", 'Long.valueOf(1000L)', "1000"),
            printExample("Float", "Wraps a float.", 'Float.valueOf(5.5f)', "5.5"),
            printExample("Double", "Wraps a double.", 'Double.valueOf(10.5)', "10.5"),
            printExample("Character", "Wraps a char.", "Character.valueOf('A')", "A"),
            printExample("Boolean", "Wraps a boolean.", "Boolean.valueOf(true)", "true")
        ]),

    lesson("Parsing and Conversion",
        "Wrapper methods convert strings and primitive values.",
        [
            printExample("parseInt()", "Parses an integer.", 'Integer.parseInt("123")', "123"),
            printExample("parseLong()", "Parses a long.", 'Long.parseLong("1000")', "1000"),
            printExample("parseDouble()", "Parses a double.", 'Double.parseDouble("5.5")', "5.5"),
            printExample("parseFloat()", "Parses a float.", 'Float.parseFloat("2.5")', "2.5"),
            printExample("parseBoolean()", "Parses a boolean.", 'Boolean.parseBoolean("true")', "true"),
            printExample("toString()", "Converts an integer to text.", "Integer.toString(100)", "100"),
            printExample("intValue()", "Extracts an integer value.", "Integer.valueOf(50).intValue()", "50")
        ]),

    lesson("Autoboxing and Unboxing",
        "Java automatically converts between primitive values and compatible wrapper objects.",
        [
            ex("Autoboxing", "Converts int to Integer.",
                "Integer n = 10;",
                "Integer n = 10;\nSystem.out.println(n);", "10"),

            ex("Unboxing", "Converts Integer to int.",
                "int x = object;",
                "Integer n = 20;\nint x = n;\nSystem.out.println(x);", "20")
        ]),

    lesson("Math and Character Methods",
        "Standard utility classes provide mathematical and character-processing methods.",
        [
            printExample("Math.abs()", "Returns an absolute value.", "Math.abs(-10)", "10"),
            printExample("Math.max()", "Returns the larger value.", "Math.max(10, 20)", "20"),
            printExample("Math.min()", "Returns the smaller value.", "Math.min(10, 20)", "10"),
            printExample("Math.sqrt()", "Returns a square root.", "Math.sqrt(25)", "5.0"),
            printExample("Math.pow()", "Raises a number to a power.", "Math.pow(2, 3)", "8.0"),
            printExample("Math.round()", "Rounds to the nearest integer.", "Math.round(5.6)", "6"),
            printExample("Math.ceil()", "Rounds upward.", "Math.ceil(5.2)", "6.0"),
            printExample("Math.floor()", "Rounds downward.", "Math.floor(5.9)", "5.0"),
            printExample("Math.sin()", "Returns the sine of an angle in radians.", "Math.sin(0)", "0.0"),
            printExample("Math.cos()", "Returns the cosine of an angle in radians.", "Math.cos(0)", "1.0"),
            printExample("Character.isDigit()", "Checks for a digit.", "Character.isDigit('5')", "true"),
            printExample("Character.isLetter()", "Checks for a letter.", "Character.isLetter('A')", "true"),
            printExample("Character.isWhitespace()", "Checks for whitespace.", "Character.isWhitespace(' ')", "true"),
            printExample("Character.toUpperCase()", "Converts a character to uppercase.", "Character.toUpperCase('a')", "A"),
            printExample("Character.toLowerCase()", "Converts a character to lowercase.", "Character.toLowerCase('A')", "a")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 17 - EXCEPTION HANDLING
// =====================================================

const chapter17 = chapter(17, "17. Exception Handling", [

    lesson("Introduction to Exceptions",
        "Exceptions represent abnormal conditions during program execution.",
        [
            ex("ArithmeticException", "Handles integer division by zero.",
                "catch (ArithmeticException e)",
                'try {\n    int zero = 0;\n    System.out.println(10 / zero);\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero");\n}', "Cannot divide by zero")
        ]),

    lesson("Try and Catch",
        "try contains operations that may fail, and catch handles matching exceptions.",
        [
            ex("NumberFormatException", "Handles invalid integer conversion.",
                "try { } catch (NumberFormatException e) { }",
                'try {\n    Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Invalid Number");\n}', "Invalid Number"),

            ex("ArrayIndexOutOfBoundsException", "Handles an invalid array index.",
                "catch (ArrayIndexOutOfBoundsException e)",
                'try {\n    int[] a = {1, 2};\n    System.out.println(a[5]);\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println("Invalid Index");\n}', "Invalid Index")
        ]),

    lesson("Finally Block",
        "A finally block normally executes when control leaves the associated try statement.",
        [
            ex("finally", "Runs after the try block.",
                "try { } finally { }",
                'try {\n    System.out.println("Try");\n} finally {\n    System.out.println("Finally");\n}', "Try\nFinally")
        ]),

    lesson("Throw and Throws",
        "throw raises an exception, while throws declares possible exceptions.",
        [
            ex("throw", "Explicitly throws an exception.",
                "throw new IllegalArgumentException();",
                'try {\n    throw new IllegalArgumentException("Invalid Value");\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}', "Invalid Value"),

            full("throws", "Declares a checked exception.",
                "static void test() throws Exception",
                `public class Main {
    static void test() throws Exception {
        throw new Exception("Example Error");
    }

    public static void main(String[] args) {
        try {
            test();
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}`, "Example Error")
        ]),

    lesson("Multiple Catch Blocks",
        "Different exception types can be handled separately or with multi-catch.",
        [
            ex("Multiple catch", "Selects the matching catch block.",
                "catch (Type1 e) { } catch (Type2 e) { }",
                'try {\n    Integer.parseInt("Java");\n} catch (NumberFormatException e) {\n    System.out.println("Number Error");\n} catch (ArithmeticException e) {\n    System.out.println("Arithmetic Error");\n}', "Number Error"),

            ex("Multi-catch", "Handles unrelated exception types in one block.",
                "catch (NumberFormatException | ArithmeticException e)",
                'try {\n    Integer.parseInt("abc");\n} catch (NumberFormatException | ArithmeticException e) {\n    System.out.println("Handled Error");\n}', "Handled Error")
        ]),

    lesson("Custom Exceptions and Resources",
        "Applications can define exception types and automatically close resources.",
        [
            full("Custom Exception", "Defines an application-specific checked exception.",
                "class InvalidMarksException extends Exception",
                `class InvalidMarksException extends Exception {
    InvalidMarksException(String message) {
        super(message);
    }
}

public class Main {
    public static void main(String[] args) {
        try {
            throw new InvalidMarksException("Invalid Marks");
        } catch (InvalidMarksException e) {
            System.out.println(e.getMessage());
        }
    }
}`, "Invalid Marks"),

            ex("Try-with-resources", "Automatically closes a Scanner.",
                "try (Scanner sc = ...) { }",
                'try (Scanner sc = new Scanner("Java")) {\n    System.out.println(sc.next());\n}',
                "Java", "import java.util.Scanner;")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 18 - COLLECTIONS FRAMEWORK
// =====================================================

function collectionExample(name, description, syntax, body, output) {
    return ex(name, description, syntax, body, output, "import java.util.*;");
}

function listExample(name, description, operation, output) {
    return collectionExample(
        name,
        description,
        operation,
        `ArrayList<Integer> list = new ArrayList<>(List.of(10, 20, 30));\n${operation}`,
        output
    );
}

function mapExample(name, description, operation, output) {
    return collectionExample(
        name,
        description,
        operation,
        `Map<String, Integer> map = new LinkedHashMap<>();\nmap.put("A", 10);\nmap.put("B", 20);\n${operation}`,
        output
    );
}

function setExample(name, description, operation, output) {
    return collectionExample(
        name,
        description,
        operation,
        `Set<Integer> set = new LinkedHashSet<>(List.of(10, 20, 30));\n${operation}`,
        output
    );
}

const chapter18 = chapter(18, "18. Collections Framework", [

    lesson("ArrayList and List Methods",
        "ArrayList is a resizable array implementation of List.",
        [
            listExample("add()", "Appends an element.", "list.add(40);\nSystem.out.println(list);", "[10, 20, 30, 40]"),
            listExample("add(index,value)", "Inserts an element.", "list.add(1, 15);\nSystem.out.println(list);", "[10, 15, 20, 30]"),
            listExample("addAll()", "Adds elements from another collection.", "list.addAll(List.of(40, 50));\nSystem.out.println(list);", "[10, 20, 30, 40, 50]"),
            listExample("get()", "Reads an element.", "System.out.println(list.get(1));", "20"),
            listExample("set()", "Replaces an element.", "list.set(1, 99);\nSystem.out.println(list);", "[10, 99, 30]"),
            listExample("remove(index)", "Removes an element by index.", "list.remove(1);\nSystem.out.println(list);", "[10, 30]"),
            listExample("remove(object)", "Removes a matching value.", "list.remove(Integer.valueOf(20));\nSystem.out.println(list);", "[10, 30]"),
            listExample("removeAll()", "Removes matching elements.", "list.removeAll(List.of(10, 30));\nSystem.out.println(list);", "[20]"),
            listExample("retainAll()", "Retains matching elements.", "list.retainAll(List.of(20, 30));\nSystem.out.println(list);", "[20, 30]"),
            listExample("removeIf()", "Removes elements matching a predicate.", "list.removeIf(n -> n > 15);\nSystem.out.println(list);", "[10]"),
            listExample("contains()", "Checks for an element.", "System.out.println(list.contains(20));", "true"),
            listExample("containsAll()", "Checks for multiple elements.", "System.out.println(list.containsAll(List.of(10, 20)));", "true"),
            listExample("indexOf()", "Finds the first matching index.", "System.out.println(list.indexOf(20));", "1"),
            listExample("lastIndexOf()", "Finds the last matching index.", "list.add(20);\nSystem.out.println(list.lastIndexOf(20));", "3"),
            listExample("size()", "Returns the element count.", "System.out.println(list.size());", "3"),
            listExample("isEmpty()", "Checks whether the list is empty.", "System.out.println(list.isEmpty());", "false"),
            listExample("clear()", "Removes every element.", "list.clear();\nSystem.out.println(list);", "[]"),
            listExample("sort()", "Sorts elements using a comparator.", "list.sort(Comparator.reverseOrder());\nSystem.out.println(list);", "[30, 20, 10]"),
            listExample("replaceAll()", "Transforms every element.", "list.replaceAll(n -> n * 2);\nSystem.out.println(list);", "[20, 40, 60]"),
            listExample("subList()", "Returns a view of a range.", "System.out.println(list.subList(0, 2));", "[10, 20]"),
            listExample("toArray()", "Converts the list to an array.", "System.out.println(Arrays.toString(list.toArray()));", "[10, 20, 30]"),
            listExample("forEach()", "Processes each element.", "list.forEach(System.out::println);", "10\n20\n30")
        ]),

    lesson("LinkedList and Deque Methods",
        "LinkedList implements List and Deque.",
        [
            collectionExample("addFirst()", "Adds an element at the front.", "list.addFirst(value);",
                "LinkedList<Integer> list = new LinkedList<>(List.of(20, 30));\nlist.addFirst(10);\nSystem.out.println(list);", "[10, 20, 30]"),

            collectionExample("addLast()", "Adds an element at the end.", "list.addLast(value);",
                "LinkedList<Integer> list = new LinkedList<>(List.of(10, 20));\nlist.addLast(30);\nSystem.out.println(list);", "[10, 20, 30]"),

            collectionExample("getFirst()", "Reads the first element.", "list.getFirst();",
                "LinkedList<Integer> list = new LinkedList<>(List.of(10, 20));\nSystem.out.println(list.getFirst());", "10"),

            collectionExample("getLast()", "Reads the last element.", "list.getLast();",
                "LinkedList<Integer> list = new LinkedList<>(List.of(10, 20));\nSystem.out.println(list.getLast());", "20"),

            collectionExample("removeFirst()", "Removes the first element.", "list.removeFirst();",
                "LinkedList<Integer> list = new LinkedList<>(List.of(10, 20));\nlist.removeFirst();\nSystem.out.println(list);", "[20]"),

            collectionExample("removeLast()", "Removes the last element.", "list.removeLast();",
                "LinkedList<Integer> list = new LinkedList<>(List.of(10, 20));\nlist.removeLast();\nSystem.out.println(list);", "[10]"),

            collectionExample("offerFirst()", "Offers an element at the front.", "deque.offerFirst(value);",
                "Deque<Integer> d = new ArrayDeque<>();\nd.offerFirst(10);\nSystem.out.println(d);", "[10]"),

            collectionExample("offerLast()", "Offers an element at the end.", "deque.offerLast(value);",
                "Deque<Integer> d = new ArrayDeque<>(List.of(10));\nd.offerLast(20);\nSystem.out.println(d);", "[10, 20]"),

            collectionExample("pollFirst()", "Removes and returns the first element.", "deque.pollFirst();",
                "Deque<Integer> d = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(d.pollFirst());", "10"),

            collectionExample("pollLast()", "Removes and returns the last element.", "deque.pollLast();",
                "Deque<Integer> d = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(d.pollLast());", "20"),

            collectionExample("peekFirst()", "Reads the first element without removing it.", "deque.peekFirst();",
                "Deque<Integer> d = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(d.peekFirst());", "10"),

            collectionExample("peekLast()", "Reads the last element without removing it.", "deque.peekLast();",
                "Deque<Integer> d = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(d.peekLast());", "20")
        ]),

    lesson("Set and Set Methods",
        "Sets contain no duplicate elements. LinkedHashSet preserves insertion order.",
        [
            setExample("add()", "Adds a unique element.", "set.add(40);\nSystem.out.println(set);", "[10, 20, 30, 40]"),
            setExample("remove()", "Removes an element.", "set.remove(20);\nSystem.out.println(set);", "[10, 30]"),
            setExample("contains()", "Checks membership.", "System.out.println(set.contains(20));", "true"),
            setExample("addAll()", "Performs a union-like operation.", "set.addAll(List.of(30, 40));\nSystem.out.println(set);", "[10, 20, 30, 40]"),
            setExample("retainAll()", "Performs an intersection-like operation.", "set.retainAll(List.of(20, 30, 40));\nSystem.out.println(set);", "[20, 30]"),
            setExample("removeAll()", "Performs a difference-like operation.", "set.removeAll(List.of(20, 30));\nSystem.out.println(set);", "[10]"),
            setExample("containsAll()", "Checks whether all specified elements are present.", "System.out.println(set.containsAll(List.of(10, 20)));", "true"),
            setExample("size()", "Returns the number of elements.", "System.out.println(set.size());", "3"),
            setExample("isEmpty()", "Checks whether the set is empty.", "System.out.println(set.isEmpty());", "false"),
            setExample("clear()", "Removes all elements.", "set.clear();\nSystem.out.println(set);", "[]"),

            collectionExample("HashSet", "Stores unique elements without guaranteeing iteration order.", "new HashSet<>()",
                "Set<Integer> s = new HashSet<>(List.of(1, 1, 2));\nSystem.out.println(s.size());", "2"),

            collectionExample("TreeSet", "Stores elements in sorted order.", "new TreeSet<>()",
                "Set<Integer> s = new TreeSet<>(List.of(30, 10, 20));\nSystem.out.println(s);", "[10, 20, 30]"),

            collectionExample("first()", "Returns the smallest element.", "set.first();",
                "TreeSet<Integer> s = new TreeSet<>(List.of(10, 20, 30));\nSystem.out.println(s.first());", "10"),

            collectionExample("last()", "Returns the largest element.", "set.last();",
                "TreeSet<Integer> s = new TreeSet<>(List.of(10, 20, 30));\nSystem.out.println(s.last());", "30"),

            collectionExample("higher()", "Returns the least element strictly greater than the argument.", "set.higher(20);",
                "TreeSet<Integer> s = new TreeSet<>(List.of(10, 20, 30));\nSystem.out.println(s.higher(20));", "30"),

            collectionExample("lower()", "Returns the greatest element strictly smaller than the argument.", "set.lower(20);",
                "TreeSet<Integer> s = new TreeSet<>(List.of(10, 20, 30));\nSystem.out.println(s.lower(20));", "10")
        ]),

    lesson("Map and Map Methods",
        "Maps associate unique keys with values.",
        [
            mapExample("put()", "Adds or updates an entry.", 'map.put("C", 30);\nSystem.out.println(map);', "{A=10, B=20, C=30}"),
            mapExample("get()", "Reads a value by key.", 'System.out.println(map.get("A"));', "10"),
            mapExample("getOrDefault()", "Returns a default for an absent key.", 'System.out.println(map.getOrDefault("C", 0));', "0"),
            mapExample("putIfAbsent()", "Adds a value if the key has no non-null value.", 'map.putIfAbsent("A", 99);\nSystem.out.println(map);', "{A=10, B=20}"),
            mapExample("putAll()", "Adds entries from another map.", 'map.putAll(Map.of("C", 30));\nSystem.out.println(map);', "{A=10, B=20, C=30}"),
            mapExample("remove()", "Removes an entry.", 'map.remove("A");\nSystem.out.println(map);', "{B=20}"),
            mapExample("replace()", "Replaces a value for an existing key.", 'map.replace("A", 99);\nSystem.out.println(map);', "{A=99, B=20}"),
            mapExample("replaceAll()", "Transforms every mapped value.", "map.replaceAll((k, v) -> v * 2);\nSystem.out.println(map);", "{A=20, B=40}"),
            mapExample("containsKey()", "Checks for a key.", 'System.out.println(map.containsKey("A"));', "true"),
            mapExample("containsValue()", "Checks for a value.", "System.out.println(map.containsValue(20));", "true"),
            mapExample("keySet()", "Returns a view of keys.", "System.out.println(map.keySet());", "[A, B]"),
            mapExample("values()", "Returns a view of values.", "System.out.println(map.values());", "[10, 20]"),
            mapExample("entrySet()", "Returns a view of entries.", "System.out.println(map.entrySet());", "[A=10, B=20]"),
            mapExample("size()", "Returns the number of entries.", "System.out.println(map.size());", "2"),
            mapExample("isEmpty()", "Checks whether the map is empty.", "System.out.println(map.isEmpty());", "false"),
            mapExample("clear()", "Removes all entries.", "map.clear();\nSystem.out.println(map);", "{}"),
            mapExample("compute()", "Computes a new value for a key.", 'map.compute("A", (k, v) -> v + 5);\nSystem.out.println(map);', "{A=15, B=20}"),
            mapExample("computeIfAbsent()", "Computes a value for an absent or null mapping.", 'map.computeIfAbsent("C", k -> 30);\nSystem.out.println(map);', "{A=10, B=20, C=30}"),
            mapExample("computeIfPresent()", "Updates an existing non-null mapping.", 'map.computeIfPresent("A", (k, v) -> v * 2);\nSystem.out.println(map);', "{A=20, B=20}"),
            mapExample("merge()", "Combines an existing value with a supplied value.", 'map.merge("A", 5, Integer::sum);\nSystem.out.println(map);', "{A=15, B=20}"),
            mapExample("forEach()", "Processes each entry.", 'map.forEach((k, v) -> System.out.println(k + ":" + v));', "A:10\nB:20")
        ]),

    lesson("Queue, PriorityQueue and Stack",
        "Queues process elements according to an ordering policy. Stacks use last-in-first-out ordering.",
        [
            collectionExample("offer()", "Inserts an element into a queue.", "queue.offer(value);",
                "Queue<Integer> q = new ArrayDeque<>();\nq.offer(10);\nq.offer(20);\nSystem.out.println(q);", "[10, 20]"),

            collectionExample("poll()", "Removes and returns the head or null.", "queue.poll();",
                "Queue<Integer> q = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(q.poll());", "10"),

            collectionExample("peek()", "Reads the head or null.", "queue.peek();",
                "Queue<Integer> q = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(q.peek());", "10"),

            collectionExample("element()", "Reads the head and throws if empty.", "queue.element();",
                "Queue<Integer> q = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(q.element());", "10"),

            collectionExample("remove()", "Removes the head and throws if empty.", "queue.remove();",
                "Queue<Integer> q = new ArrayDeque<>(List.of(10, 20));\nSystem.out.println(q.remove());", "10"),

            collectionExample("PriorityQueue", "Retrieves elements according to priority.", "new PriorityQueue<>()",
                "PriorityQueue<Integer> q = new PriorityQueue<>(List.of(30, 10, 20));\nSystem.out.println(q.poll());", "10"),

            collectionExample("push()", "Pushes an element onto a stack.", "stack.push(value);",
                "Deque<Integer> s = new ArrayDeque<>();\ns.push(10);\ns.push(20);\nSystem.out.println(s);", "[20, 10]"),

            collectionExample("pop()", "Removes the top stack element.", "stack.pop();",
                "Deque<Integer> s = new ArrayDeque<>();\ns.push(10);\ns.push(20);\nSystem.out.println(s.pop());", "20")
        ]),

    lesson("Iterators and Collections Utilities",
        "Iterators traverse collections, while Collections provides static utility methods.",
        [
            collectionExample("iterator()", "Creates an iterator.", "list.iterator();",
                "Iterator<Integer> it = List.of(10, 20).iterator();\nSystem.out.println(it.next());", "10"),

            collectionExample("hasNext()", "Checks whether another element exists.", "iterator.hasNext();",
                "Iterator<Integer> it = List.of(10).iterator();\nSystem.out.println(it.hasNext());", "true"),

            collectionExample("next()", "Returns the next element.", "iterator.next();",
                "Iterator<Integer> it = List.of(10, 20).iterator();\nit.next();\nSystem.out.println(it.next());", "20"),

            collectionExample("Iterator.remove()", "Removes the last returned element when supported.", "iterator.remove();",
                "List<Integer> a = new ArrayList<>(List.of(10, 20));\nIterator<Integer> it = a.iterator();\nit.next();\nit.remove();\nSystem.out.println(a);", "[20]"),

            listExample("Collections.sort()", "Sorts a list.", "Collections.sort(list, Collections.reverseOrder());\nSystem.out.println(list);", "[30, 20, 10]"),
            listExample("Collections.reverse()", "Reverses a list.", "Collections.reverse(list);\nSystem.out.println(list);", "[30, 20, 10]"),
            listExample("Collections.max()", "Finds the maximum element.", "System.out.println(Collections.max(list));", "30"),
            listExample("Collections.min()", "Finds the minimum element.", "System.out.println(Collections.min(list));", "10"),
            listExample("Collections.frequency()", "Counts matching elements.", "System.out.println(Collections.frequency(list, 20));", "1"),
            listExample("Collections.swap()", "Swaps two elements.", "Collections.swap(list, 0, 2);\nSystem.out.println(list);", "[30, 20, 10]"),
            listExample("Collections.fill()", "Replaces every element.", "Collections.fill(list, 5);\nSystem.out.println(list);", "[5, 5, 5]"),
            listExample("Collections.rotate()", "Rotates list elements.", "Collections.rotate(list, 1);\nSystem.out.println(list);", "[30, 10, 20]"),
            listExample("Collections.binarySearch()", "Searches a sorted list.", "System.out.println(Collections.binarySearch(list, 20));", "1")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 19 - GENERICS
// =====================================================

const chapter19 = chapter(19, "19. Generics", [

    lesson("Introduction to Generics",
        "Generics provide compile-time type safety for compatible reference types.",
        [
            collectionExample("Generic List", "Restricts list elements to String.",
                "List<String> list",
                'List<String> list = new ArrayList<>();\nlist.add("Java");\nSystem.out.println(list.get(0));', "Java")
        ]),

    lesson("Generic Classes",
        "Generic classes declare type parameters.",
        [
            full("Class<T>", "Stores a value of a chosen type.",
                "class Box<T>",
                `class Box<T> {
    T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}

public class Main {
    public static void main(String[] args) {
        Box<Integer> b = new Box<>(100);
        System.out.println(b.get());
    }
}`, "100")
        ]),

    lesson("Generic Methods",
        "A method can declare its own type parameters.",
        [
            methodExample("Generic Method", "Accepts arguments of different reference types.",
                "    static <T> void show(T value) {\n        System.out.println(value);\n    }",
                'show(100);\nshow("Java");', "100\nJava")
        ]),

    lesson("Bounded Type Parameters",
        "Bounds restrict the types accepted by a generic parameter.",
        [
            methodExample("extends Number", "Accepts Number and its subtypes.",
                "    static <T extends Number> double twice(T n) {\n        return n.doubleValue() * 2;\n    }",
                "System.out.println(twice(5));", "10.0")
        ]),

    lesson("Wildcards",
        "Wildcards represent unknown or bounded generic types.",
        [
            collectionExample("<?>", "Accepts lists of different element types.",
                "List<?> list",
                'List<?> list = List.of("Java", "Python");\nSystem.out.println(list.size());', "2"),

            collectionExample("<? extends Number>", "Reads values from a list of a Number subtype.",
                "List<? extends Number>",
                "List<? extends Number> list = List.of(10, 20);\nSystem.out.println(list.get(0));", "10"),

            collectionExample("<? super Integer>", "Allows insertion of Integer values.",
                "List<? super Integer>",
                "List<? super Integer> list = new ArrayList<Number>();\nlist.add(10);\nSystem.out.println(list);", "[10]")
        ]),

    lesson("Generic Interfaces and Type Erasure",
        "Generic interfaces define type-safe contracts. Java implements most generics through type erasure.",
        [
            full("Generic Interface", "Implements a generic interface using String.",
                "interface Container<T>",
                `interface Container<T> {
    T get();
}

class Text implements Container<String> {
    public String get() { return "Java"; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Text().get());
    }
}`, "Java"),

            collectionExample("Type Erasure", "Different ArrayList type arguments share the same runtime class.",
                "list.getClass()",
                "ArrayList<String> a = new ArrayList<>();\nArrayList<Integer> b = new ArrayList<>();\nSystem.out.println(a.getClass() == b.getClass());", "true")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 20 - FILE HANDLING
// =====================================================

function fileExample(title, description, syntax, body, output) {
    return full(title, description, syntax,
        `import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;

public class Main {
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("codebook-java-");
        Path file = dir.resolve("notes.txt");

        try {
${body.split("\n").map(line => "            " + line).join("\n")}
        } finally {
            Files.deleteIfExists(file);
            Files.deleteIfExists(dir);
        }
    }
}`, output);
}

const chapter20 = chapter(20, "20. File Handling", [

    lesson("Files and Paths",
        "Path represents a filesystem path. Files provides file operations.",
        [
            fileExample("createFile()", "Creates a file in a temporary directory.",
                "Files.createFile(file);",
                "Files.createFile(file);\nSystem.out.println(Files.exists(file));", "true"),

            fileExample("getFileName()", "Returns the filename component.",
                "file.getFileName()",
                "System.out.println(file.getFileName());", "notes.txt"),

            fileExample("exists()", "Checks whether a path exists.",
                "Files.exists(file)",
                "System.out.println(Files.exists(file));", "false")
        ]),

    lesson("Writing Text Files",
        "Java provides several methods for writing text.",
        [
            fileExample("writeString()", "Writes text using UTF-8 by default.",
                "Files.writeString(file, text);",
                'Files.writeString(file, "Java");\nSystem.out.println(Files.readString(file));', "Java"),

            fileExample("FileWriter", "Writes characters to a file.",
                "writer.write(text);",
                'try (FileWriter writer = new FileWriter(file.toFile())) {\n    writer.write("CodeBook");\n}\nSystem.out.println(Files.readString(file));', "CodeBook")
        ]),

    lesson("Reading Text Files",
        "Files and readers retrieve stored text.",
        [
            fileExample("readString()", "Reads the complete text.",
                "Files.readString(file)",
                'Files.writeString(file, "Java Programming");\nSystem.out.println(Files.readString(file));', "Java Programming"),

            fileExample("readAllLines()", "Reads lines into a list.",
                "Files.readAllLines(file)",
                'Files.writeString(file, "Java\\nPython");\nSystem.out.println(Files.readAllLines(file));', "[Java, Python]"),

            fileExample("FileReader", "Reads characters from a file.",
                "reader.read();",
                'Files.writeString(file, "A");\ntry (FileReader reader = new FileReader(file.toFile())) {\n    System.out.println((char)reader.read());\n}', "A")
        ]),

    lesson("Buffered Streams",
        "Buffered readers and writers reduce repeated underlying I/O operations.",
        [
            fileExample("BufferedWriter", "Writes buffered text.",
                "writer.write(text);",
                'try (BufferedWriter writer = Files.newBufferedWriter(file)) {\n    writer.write("Java");\n}\nSystem.out.println(Files.readString(file));', "Java"),

            fileExample("BufferedReader", "Reads buffered text line by line.",
                "reader.readLine()",
                'Files.writeString(file, "Java\\nPython");\ntry (BufferedReader reader = Files.newBufferedReader(file)) {\n    System.out.println(reader.readLine());\n}', "Java")
        ]),

    lesson("Byte Streams",
        "Byte streams process binary data.",
        [
            fileExample("FileOutputStream", "Writes byte values.",
                "stream.write(bytes);",
                'try (FileOutputStream out = new FileOutputStream(file.toFile())) {\n    out.write(new byte[]{65, 66});\n}\nSystem.out.println(Files.readString(file));', "AB"),

            fileExample("FileInputStream", "Reads byte values.",
                "stream.read();",
                'Files.writeString(file, "A");\ntry (FileInputStream in = new FileInputStream(file.toFile())) {\n    System.out.println(in.read());\n}', "65")
        ]),

    lesson("File Information and Management",
        "Files provides methods for inspecting and managing files.",
        [
            fileExample("size()", "Returns the file size in bytes.",
                "Files.size(file)",
                'Files.writeString(file, "Java");\nSystem.out.println(Files.size(file));', "4"),

            fileExample("isRegularFile()", "Checks whether a path refers to a regular file.",
                "Files.isRegularFile(file)",
                "Files.createFile(file);\nSystem.out.println(Files.isRegularFile(file));", "true"),

            fileExample("Append", "Appends text to an existing file.",
                "StandardOpenOption.APPEND",
                'Files.writeString(file, "Hello");\nFiles.writeString(file, " Java", StandardOpenOption.APPEND);\nSystem.out.println(Files.readString(file));', "Hello Java"),

            fileExample("deleteIfExists()", "Removes the temporary example file if present.",
                "Files.deleteIfExists(file);",
                "Files.createFile(file);\nSystem.out.println(Files.deleteIfExists(file));", "true")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 21 - MULTITHREADING
// =====================================================

const chapter21 = chapter(21, "21. Multithreading", [

    lesson("Thread Class",
        "A thread represents a separate path of execution.",
        [
            full("extends Thread", "Starts a worker thread and waits for completion.",
                "class Worker extends Thread",
                `class Worker extends Thread {
    public void run() {
        System.out.println("Worker Running");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Worker w = new Worker();
        w.start();
        w.join();
    }
}`, "Worker Running")
        ]),

    lesson("Runnable Interface",
        "Runnable represents a task that can be executed by a thread.",
        [
            full("Runnable", "Creates a thread from a Runnable task.",
                "new Thread(runnable)",
                `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Runnable task = () -> System.out.println("Task Running");
        Thread t = new Thread(task);
        t.start();
        t.join();
    }
}`, "Task Running")
        ]),

    lesson("Thread Methods",
        "Thread methods manage execution and inspect thread properties.",
        [
            ex("getName()", "Returns the thread name.",
                "thread.getName()",
                'Thread t = new Thread(() -> {}, "Worker");\nSystem.out.println(t.getName());', "Worker"),

            ex("setName()", "Changes the thread name.",
                "thread.setName(name);",
                'Thread t = new Thread();\nt.setName("CodeBook");\nSystem.out.println(t.getName());', "CodeBook"),

            ex("isAlive()", "Checks whether a thread has started and not terminated.",
                "thread.isAlive()",
                "Thread t = new Thread();\nSystem.out.println(t.isAlive());", "false"),

            ex("getState()", "Returns the current thread state.",
                "thread.getState()",
                "Thread t = new Thread();\nSystem.out.println(t.getState());", "NEW"),

            full("sleep()", "Pauses the current thread for a requested duration.",
                "Thread.sleep(milliseconds);",
                `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread.sleep(100);
        System.out.println("Completed");
    }
}`, "Completed"),

            full("join()", "Waits for another thread to terminate.",
                "thread.join();",
                `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("Worker"));
        t.start();
        t.join();
        System.out.println("Main");
    }
}`, "Worker\nMain")
        ]),

    lesson("Thread Synchronization",
        "Synchronization coordinates access to shared mutable state.",
        [
            full("synchronized", "Protects increments using the object's monitor.",
                "synchronized void increment()",
                `class Counter {
    int count = 0;
    synchronized void increment() { count++; }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();

        Runnable task = () -> {
            for (int i = 0; i < 1000; i++) c.increment();
        };

        Thread a = new Thread(task);
        Thread b = new Thread(task);

        a.start();
        b.start();
        a.join();
        b.join();

        System.out.println(c.count);
    }
}`, "2000")
        ]),

    lesson("ExecutorService and Callable",
        "Executors manage task execution. Callable can return a result.",
        [
            full("submit()", "Submits a task and retrieves its result.",
                "Future<Integer> result = executor.submit(task);",
                `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newSingleThreadExecutor();

        try {
            Callable<Integer> task = () -> 10 + 20;
            Future<Integer> result = executor.submit(task);
            System.out.println(result.get());
        } finally {
            executor.shutdown();
        }
    }
}`, "30")
        ]),

    lesson("Atomic Variables and Virtual Threads",
        "Atomic classes support atomic updates. Java 21 introduces finalized virtual threads.",
        [
            ex("AtomicInteger", "Performs an atomic increment.",
                "counter.incrementAndGet()",
                "AtomicInteger counter = new AtomicInteger(10);\nSystem.out.println(counter.incrementAndGet());",
                "11", "import java.util.concurrent.atomic.AtomicInteger;"),

            full("Virtual Thread", "Starts a virtual thread using Java 21 or later.",
                "Thread.startVirtualThread(task);",
                `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = Thread.startVirtualThread(
            () -> System.out.println("Virtual Thread")
        );
        t.join();
    }
}`, "Virtual Thread")
        ])

], "Advanced");

// =====================================================
// CHAPTER 22 - LAMBDA EXPRESSIONS AND STREAMS
// =====================================================

function streamExample(title, description, operation, output) {
    return ex(title, description, operation,
        `List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n${operation}`,
        output,
        "import java.util.*;\nimport java.util.stream.*;");
}

const chapter22 = chapter(22, "22. Lambda Expressions and Streams", [

    lesson("Lambda Expressions",
        "A lambda expression provides an implementation of a functional interface.",
        [
            ex("No Parameters", "Implements Runnable.",
                "() -> expression",
                'Runnable r = () -> System.out.println("Java");\nr.run();', "Java"),

            ex("One Parameter", "Transforms one value.",
                "x -> x * x",
                "Function<Integer, Integer> f = x -> x * x;\nSystem.out.println(f.apply(5));",
                "25", "import java.util.function.Function;"),

            ex("Two Parameters", "Combines two values.",
                "(a, b) -> a + b",
                "BinaryOperator<Integer> add = (a, b) -> a + b;\nSystem.out.println(add.apply(10, 20));",
                "30", "import java.util.function.BinaryOperator;")
        ]),

    lesson("Functional Interface Methods",
        "Standard functional interfaces represent common operations.",
        [
            ex("Predicate.test()", "Evaluates a condition.",
                "predicate.test(value)",
                "Predicate<Integer> p = n -> n > 10;\nSystem.out.println(p.test(20));",
                "true", "import java.util.function.Predicate;"),

            ex("Function.apply()", "Transforms an input into an output.",
                "function.apply(value)",
                "Function<Integer, Integer> f = n -> n * 2;\nSystem.out.println(f.apply(5));",
                "10", "import java.util.function.Function;"),

            ex("Consumer.accept()", "Consumes a value without returning a result.",
                "consumer.accept(value)",
                'Consumer<String> c = System.out::println;\nc.accept("Java");',
                "Java", "import java.util.function.Consumer;"),

            ex("Supplier.get()", "Supplies a result.",
                "supplier.get()",
                'Supplier<String> s = () -> "CodeBook";\nSystem.out.println(s.get());',
                "CodeBook", "import java.util.function.Supplier;")
        ]),

    lesson("Stream Creation",
        "A stream processes elements through a pipeline.",
        [
            streamExample("stream()", "Creates a sequential stream.",
                "System.out.println(numbers.stream().count());", "5"),

            ex("Stream.of()", "Creates a stream from supplied elements.",
                "Stream.of(values)",
                "System.out.println(Stream.of(10, 20, 30).count());",
                "3", "import java.util.stream.Stream;"),

            ex("IntStream.range()", "Creates a range excluding the end.",
                "IntStream.range(1, 5)",
                "System.out.println(IntStream.range(1, 5).sum());",
                "10", "import java.util.stream.IntStream;")
        ]),

    lesson("Intermediate Stream Operations",
        "Intermediate operations create new streams and are generally lazy.",
        [
            streamExample("filter()", "Retains matching elements.",
                "System.out.println(numbers.stream().filter(n -> n % 2 == 0).toList());", "[2, 4]"),

            streamExample("map()", "Transforms elements.",
                "System.out.println(numbers.stream().map(n -> n * 2).toList());", "[2, 4, 6, 8, 10]"),

            streamExample("flatMap()", "Flattens nested streams.",
                "System.out.println(Stream.of(List.of(1, 2), List.of(3, 4)).flatMap(List::stream).toList());", "[1, 2, 3, 4]"),

            streamExample("distinct()", "Removes duplicate elements.",
                "System.out.println(Stream.of(1, 1, 2, 3).distinct().toList());", "[1, 2, 3]"),

            streamExample("sorted()", "Sorts stream elements.",
                "System.out.println(Stream.of(3, 1, 2).sorted().toList());", "[1, 2, 3]"),

            streamExample("limit()", "Keeps at most the requested number of elements.",
                "System.out.println(numbers.stream().limit(3).toList());", "[1, 2, 3]"),

            streamExample("skip()", "Discards the requested number of initial elements.",
                "System.out.println(numbers.stream().skip(2).toList());", "[3, 4, 5]"),

            streamExample("takeWhile()", "Takes the longest matching prefix.",
                "System.out.println(numbers.stream().takeWhile(n -> n < 4).toList());", "[1, 2, 3]"),

            streamExample("dropWhile()", "Discards the longest matching prefix.",
                "System.out.println(numbers.stream().dropWhile(n -> n < 4).toList());", "[4, 5]")
        ]),

    lesson("Terminal Stream Operations",
        "Terminal operations consume a stream and produce a result or side effect.",
        [
            streamExample("forEach()", "Processes every element.",
                "numbers.stream().forEach(System.out::println);", "1\n2\n3\n4\n5"),

            streamExample("count()", "Counts elements.",
                "System.out.println(numbers.stream().count());", "5"),

            streamExample("reduce()", "Combines elements into one result.",
                "System.out.println(numbers.stream().reduce(0, Integer::sum));", "15"),

            streamExample("min()", "Finds the minimum element.",
                "System.out.println(numbers.stream().min(Integer::compareTo).orElse(0));", "1"),

            streamExample("max()", "Finds the maximum element.",
                "System.out.println(numbers.stream().max(Integer::compareTo).orElse(0));", "5"),

            streamExample("anyMatch()", "Checks whether any element matches.",
                "System.out.println(numbers.stream().anyMatch(n -> n > 4));", "true"),

            streamExample("allMatch()", "Checks whether every element matches.",
                "System.out.println(numbers.stream().allMatch(n -> n > 0));", "true"),

            streamExample("noneMatch()", "Checks whether no elements match.",
                "System.out.println(numbers.stream().noneMatch(n -> n < 0));", "true"),

            streamExample("findFirst()", "Returns the first element if present.",
                "System.out.println(numbers.stream().findFirst().orElse(0));", "1"),

            streamExample("toList()", "Collects elements into an unmodifiable list.",
                "System.out.println(numbers.stream().toList());", "[1, 2, 3, 4, 5]"),

            streamExample("collect()", "Collects elements using a collector.",
                "System.out.println(numbers.stream().collect(Collectors.toList()));", "[1, 2, 3, 4, 5]")
        ]),

    lesson("Method References and Collectors",
        "Method references refer to existing methods. Collectors aggregate stream results.",
        [
            streamExample("Method Reference", "Uses an existing static method.",
                "System.out.println(numbers.stream().map(String::valueOf).toList());", "[1, 2, 3, 4, 5]"),

            streamExample("joining()", "Joins text with a delimiter.",
                'System.out.println(Stream.of("A", "B", "C").collect(Collectors.joining("-")));', "A-B-C"),

            streamExample("summingInt()", "Calculates an integer sum.",
                "System.out.println(numbers.stream().collect(Collectors.summingInt(n -> n)));", "15"),

            streamExample("averagingInt()", "Calculates an average.",
                "System.out.println(numbers.stream().collect(Collectors.averagingInt(n -> n)));", "3.0"),

            streamExample("groupingBy()", "Groups elements by a classification function.",
                "System.out.println(numbers.stream().collect(Collectors.groupingBy(n -> n % 2, TreeMap::new, Collectors.toList())));", "{0=[2, 4], 1=[1, 3, 5]}")
        ])

], "Advanced");

// =====================================================
// CHAPTER 23 - JDBC AND DATABASE CONNECTIVITY
// =====================================================

const jdbcSetup = `String url = "jdbc:mysql://localhost:3306/codebook";
String user = System.getenv("CODEBOOK_DB_USER");
String password = System.getenv("CODEBOOK_DB_PASSWORD");`;

function jdbcExample(title, description, syntax, body, output) {
    return full(title, description, syntax,
        `import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        ${jdbcSetup.split("\n").join("\n        ")}

        try (Connection con = DriverManager.getConnection(
                url, user, password)) {
${body.split("\n").map(line => "            " + line).join("\n")}
        }
    }
}`, output);
}

const chapter23 = chapter(23, "23. JDBC and Database Connectivity", [

    lesson("Introduction to JDBC",
        "JDBC provides a standard Java API for communicating with relational databases. MySQL examples require Connector/J, a running local database and authorized credentials.",
        [
            jdbcExample("getConnection()", "Connects to a local MySQL database.",
                "DriverManager.getConnection(url, user, password)",
                'System.out.println("Connected Successfully");', "Connected Successfully")
        ]),

    lesson("Statement and Table Creation",
        "Statement executes SQL commands against a database.",
        [
            jdbcExample("createStatement()", "Creates a Statement and a practice table.",
                "con.createStatement();",
                'try (Statement st = con.createStatement()) {\n    st.executeUpdate("CREATE TABLE IF NOT EXISTS students (id INT PRIMARY KEY, name VARCHAR(100))");\n    System.out.println("Table Ready");\n}', "Table Ready")
        ]),

    lesson("PreparedStatement and Insert",
        "PreparedStatement uses parameters to separate SQL instructions from supplied values.",
        [
            jdbcExample("executeUpdate()", "Inserts a student record. Requires an unused ID.",
                "INSERT INTO students VALUES (?, ?)",
                'String sql = "INSERT INTO students (id, name) VALUES (?, ?)";\ntry (PreparedStatement ps = con.prepareStatement(sql)) {\n    ps.setInt(1, 101);\n    ps.setString(2, "Alex");\n    System.out.println(ps.executeUpdate());\n}', "1")
        ]),

    lesson("ResultSet and Select",
        "ResultSet provides access to rows returned by a query.",
        [
            jdbcExample("executeQuery()", "Reads student 101 after the insert example.",
                "ResultSet rs = ps.executeQuery();",
                'try (PreparedStatement ps = con.prepareStatement("SELECT id, name FROM students WHERE id = ?")) {\n    ps.setInt(1, 101);\n    try (ResultSet rs = ps.executeQuery()) {\n        while (rs.next()) {\n            System.out.println(rs.getInt("id") + " " + rs.getString("name"));\n        }\n    }\n}', "101 Alex")
        ]),

    lesson("Update and Delete Records",
        "Parameterized SQL statements modify specific database records.",
        [
            jdbcExample("UPDATE", "Updates the practice student record.",
                "UPDATE students SET name = ? WHERE id = ?",
                'try (PreparedStatement ps = con.prepareStatement("UPDATE students SET name = ? WHERE id = ?")) {\n    ps.setString(1, "Sam");\n    ps.setInt(2, 101);\n    System.out.println(ps.executeUpdate());\n}', "1"),

            jdbcExample("DELETE", "Removes only the specified practice record.",
                "DELETE FROM students WHERE id = ?",
                'try (PreparedStatement ps = con.prepareStatement("DELETE FROM students WHERE id = ?")) {\n    ps.setInt(1, 101);\n    System.out.println(ps.executeUpdate());\n}', "1")
        ]),

    lesson("Transactions",
        "Transactions group database operations into a unit of work.",
        [
            jdbcExample("commit()", "Commits a transaction.",
                "con.commit();",
                'con.setAutoCommit(false);\ntry {\n    con.commit();\n    System.out.println("Transaction Committed");\n} catch (SQLException e) {\n    con.rollback();\n    throw e;\n}', "Transaction Committed"),

            jdbcExample("rollback()", "Cancels uncommitted transactional changes.",
                "con.rollback();",
                'con.setAutoCommit(false);\ncon.rollback();\nSystem.out.println("Transaction Rolled Back");', "Transaction Rolled Back")
        ])

], "Advanced");

// =====================================================
// CHAPTER 24 - JVM, JDK, JRE AND MEMORY
// =====================================================

const chapter24 = chapter(24, "24. JVM, JDK, JRE and Memory Management", [

    lesson("Java Development Kit",
        "The JDK includes development tools such as javac, java and javadoc.",
        [
            ex("JDK Tools", "Compile with javac Main.java and execute with java Main.",
                "javac Main.java\njava Main",
                'System.out.println("JDK Example");', "JDK Example")
        ]),

    lesson("JRE and JVM",
        "The Java runtime provides libraries and a JVM that executes Java bytecode.",
        [
            ex("Runtime Information", "Reads the Java specification version.",
                'System.getProperty("java.specification.version")',
                'System.out.println(System.getProperty("java.specification.version"));',
                "21 (when running Java 21)")
        ]),

    lesson("Class Loader",
        "Class loaders locate and load class definitions into the JVM.",
        [
            ex("getClassLoader()", "Application classes normally use an application class loader.",
                "Main.class.getClassLoader()",
                "System.out.println(Main.class.getClassLoader() != null);", "true"),

            full("Class.forName()", "Loads a named class.",
                'Class.forName("java.lang.String")',
                `public class Main {
    public static void main(String[] args) throws ClassNotFoundException {
        Class<?> c = Class.forName("java.lang.String");
        System.out.println(c.getName());
    }
}`, "java.lang.String")
        ]),

    lesson("Stack and Heap Memory",
        "JVM stack frames contain local variables and operand stacks. Objects are conceptually allocated in heap memory.",
        [
            methodExample("Local Variables", "Each method invocation has its own local variables.",
                "    static void show() {\n        int x = 50;\n        System.out.println(x);\n    }",
                "show();", "50"),

            ex("Object Reference", "A reference provides access to an object.",
                "new String(value)",
                'String s = new String("Java");\nSystem.out.println(s);', "Java")
        ]),

    lesson("Garbage Collection",
        "Garbage collection can reclaim objects that are no longer reachable.",
        [
            ex("Unreachable Object", "Removing a reference can make an object eligible for collection.",
                "reference = null;",
                "Object obj = new Object();\nobj = null;\nSystem.out.println(obj == null);", "true"),

            ex("System.gc()", "Requests garbage collection without guaranteeing immediate execution.",
                "System.gc();",
                'System.gc();\nSystem.out.println("GC Requested");', "GC Requested")
        ]),

    lesson("Runtime Memory and Reflection",
        "Runtime and reflection APIs provide information about the execution environment and types.",
        [
            printExample("maxMemory()", "Checks whether the maximum heap size is positive.",
                "Runtime.getRuntime().maxMemory() > 0", "true"),

            printExample("totalMemory()", "Checks whether allocated heap memory is positive.",
                "Runtime.getRuntime().totalMemory() > 0", "true"),

            printExample("getName()", "Returns a class name.",
                "String.class.getName()", "java.lang.String"),

            printExample("getSimpleName()", "Returns the simple class name.",
                "String.class.getSimpleName()", "String"),

            printExample("isInterface()", "Checks whether a Class represents an interface.",
                "java.util.List.class.isInterface()", "true")
        ])

], "Advanced");

// =====================================================
// CHAPTER 25 - JAVA PRACTICE PROGRAMS
// =====================================================

const chapter25 = chapter(25, "25. Java Practice Programs", [

    lesson("Number Programs",
        "Practice arithmetic, conditions and number-processing algorithms.",
        [
            ex("Even or Odd", "Checks whether a number is divisible by two.",
                "n % 2 == 0",
                'int n = 12;\nSystem.out.println(n % 2 == 0 ? "Even" : "Odd");', "Even"),

            ex("Factorial", "Multiplies integers from 1 to n.",
                "factorial *= i;",
                "int factorial = 1;\nfor (int i = 1; i <= 5; i++) factorial *= i;\nSystem.out.println(factorial);", "120"),

            ex("Prime Number", "Checks divisibility up to the square root.",
                "i <= n / i",
                'int n = 17;\nboolean prime = n >= 2;\nfor (int i = 2; i <= n / i; i++) {\n    if (n % i == 0) {\n        prime = false;\n        break;\n    }\n}\nSystem.out.println(prime ? "Prime" : "Not Prime");', "Prime"),

            ex("Reverse Number", "Extracts digits using remainder and division.",
                "reverse = reverse * 10 + n % 10;",
                "int n = 1234, reverse = 0;\nwhile (n != 0) {\n    reverse = reverse * 10 + n % 10;\n    n /= 10;\n}\nSystem.out.println(reverse);", "4321"),

            ex("Sum of Digits", "Accumulates the digits of a number.",
                "sum += n % 10;",
                "int n = 1234, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\nSystem.out.println(sum);", "10")
        ]),

    lesson("Series and Pattern Programs",
        "Practice iteration through number series and text patterns.",
        [
            ex("Fibonacci Series", "Generates successive Fibonacci numbers.",
                "next = a + b;",
                "int a = 0, b = 1;\nfor (int i = 0; i < 6; i++) {\n    System.out.println(a);\n    int next = a + b;\n    a = b;\n    b = next;\n}", "0\n1\n1\n2\n3\n5"),

            ex("Multiplication Table", "Multiplies a number by consecutive integers.",
                "n * i",
                'int n = 5;\nfor (int i = 1; i <= 3; i++) {\n    System.out.println(n + " x " + i + " = " + n * i);\n}', "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15"),

            ex("Number Pattern", "Prints an increasing sequence on each row.",
                "Nested for loops",
                "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) System.out.print(j);\n    System.out.println();\n}", "1\n12\n123")
        ]),

    lesson("String Practice Programs",
        "Practice string processing and character manipulation.",
        [
            ex("Palindrome", "Compares text with its reversed form.",
                "s.equals(reverse)",
                'String s = "madam";\nString reverse = new StringBuilder(s).reverse().toString();\nSystem.out.println(s.equals(reverse));', "true"),

            ex("Vowel Count", "Counts English vowels in a string.",
                '"aeiou".indexOf(c) >= 0',
                'String s = "java";\nint count = 0;\nfor (char c : s.toCharArray()) {\n    if ("aeiou".indexOf(c) >= 0) count++;\n}\nSystem.out.println(count);', "2"),

            ex("Word Count", "Counts whitespace-separated words in nonempty text.",
                's.strip().split("\\\\s+")',
                'String s = "Java is easy";\nSystem.out.println(s.isBlank() ? 0 : s.strip().split("\\\\s+").length);', "3"),

            ex("Character Frequency", "Counts characters using a map.",
                "map.merge(c, 1, Integer::sum);",
                'Map<Character, Integer> map = new LinkedHashMap<>();\nfor (char c : "java".toCharArray()) map.merge(c, 1, Integer::sum);\nSystem.out.println(map);',
                "{j=1, a=2, v=1}", "import java.util.*;")
        ]),

    lesson("Array Practice Programs",
        "Practice sorting, searching and processing arrays.",
        [
            ex("Bubble Sort", "Repeatedly swaps adjacent elements that are out of order.",
                "if (a[j] > a[j + 1])",
                "int[] a = {5, 2, 4, 1};\nfor (int i = 0; i < a.length - 1; i++) {\n    for (int j = 0; j < a.length - i - 1; j++) {\n        if (a[j] > a[j + 1]) {\n            int temp = a[j];\n            a[j] = a[j + 1];\n            a[j + 1] = temp;\n        }\n    }\n}\nSystem.out.println(Arrays.toString(a));",
                "[1, 2, 4, 5]", "import java.util.Arrays;"),

            ex("Array Average", "Divides the sum by the number of elements.",
                "(double)sum / a.length",
                "int[] a = {10, 20, 30};\nint sum = 0;\nfor (int n : a) sum += n;\nSystem.out.println((double)sum / a.length);", "20.0"),

            ex("Remove Duplicates", "Uses a stream to retain distinct values.",
                "Arrays.stream(a).distinct()",
                "int[] a = {1, 1, 2, 3, 3};\nSystem.out.println(Arrays.toString(Arrays.stream(a).distinct().toArray()));",
                "[1, 2, 3]", "import java.util.Arrays;")
        ]),

    lesson("Object-Oriented Practice Programs",
        "Apply classes, encapsulation and constructors to simple applications.",
        [
            full("Student Management", "Stores and displays a student's details.",
                "class Student",
                `class Student {
    private String name;
    private int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    void display() {
        System.out.println(name + ": " + marks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Alex", 90);
        s.display();
    }
}`, "Alex: 90"),

            full("Rectangle Area", "Encapsulates rectangle dimensions.",
                "area = length * width;",
                `class Rectangle {
    private int length;
    private int width;

    Rectangle(int length, int width) {
        this.length = length;
        this.width = width;
    }

    int area() { return length * width; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Rectangle(10, 5).area());
    }
}`, "50")
        ]),

    lesson("Mini Projects",
        "Combine Java fundamentals into small applications.",
        [
            full("Calculator", "Uses a switch expression to select a calculation.",
                "switch (operator)",
                `public class Main {
    static double calculate(double a, double b, char op) {
        return switch (op) {
            case '+' -> a + b;
            case '-' -> a - b;
            case '*' -> a * b;
            case '/' -> {
                if (b == 0)
                    throw new IllegalArgumentException("Division by zero");
                yield a / b;
            }
            default -> throw new IllegalArgumentException("Invalid operator");
        };
    }

    public static void main(String[] args) {
        System.out.println(calculate(10, 5, '+'));
    }
}`, "15.0"),

            full("Student Grade System", "Calculates average marks and assigns a grade.",
                "average = total / count;",
                `public class Main {
    public static void main(String[] args) {
        int[] marks = {80, 90, 100};
        int total = 0;

        for (int n : marks) total += n;

        double average = (double)total / marks.length;

        String grade = average >= 90 ? "A" :
                       average >= 75 ? "B" :
                       average >= 40 ? "C" : "Fail";

        System.out.println("Average: " + average);
        System.out.println("Grade: " + grade);
    }
}`, "Average: 90.0\nGrade: A"),

            full("Simple Quiz Application", "Checks answers and calculates a score.",
                "if (answer.equals(correctAnswer))",
                `public class Main {
    public static void main(String[] args) {
        String[] questions = {
            "Java uses which virtual machine?",
            "Which keyword creates an object?"
        };

        String[] correct = {"JVM", "new"};
        String[] answers = {"JVM", "new"};

        int score = 0;

        for (int i = 0; i < questions.length; i++) {
            System.out.println(questions[i]);

            if (answers[i].equalsIgnoreCase(correct[i])) {
                score++;
            }
        }

        System.out.println("Score: " + score + "/2");
    }
}`, "Java uses which virtual machine?\nWhich keyword creates an object?\nScore: 2/2")
        ])

], "Advanced");

// =====================================================
// COMPLETE JAVA CHAPTER MANAGER
// =====================================================

export const javaLessons = [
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
    ...chapter25
];

export const javaChapters = [
    ...new Set(javaLessons.map(item => item.category))
];

export const javaStatistics = {
    chapters: javaChapters.length,
    lessons: javaLessons.length,
    examples: javaLessons.reduce(
        (total, item) => total + item.examples.length,
        0
    )
};
