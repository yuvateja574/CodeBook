export const fundamentalsLessons = [

    // Topic 1: Python Installation and Execution

    {
        id: "py-installation",

        title: "Python Installation and Execution",

        category: "Python Fundamentals",

        level: "Beginner",

        explanation:
            "Python programs are executed using the Python interpreter. Python can be used through an interactive terminal, an IDE such as VS Code, or a Python script file with the .py extension.",

        points: [
            "Python can be downloaded from python.org.",
            "Python source files use the .py extension.",
            "The Python interpreter executes Python code.",
            "Use python --version to check the installed version.",
            "On Windows, the py command may also be available.",
            "VS Code supports Python development through extensions.",
            "Python supports interactive and script execution modes."
        ],

        syntax: `python --version
python filename.py`,

        code: `# Save this file as hello.py

print("Python is working")
print("Welcome to CodeBook")

# Run in terminal:
# python hello.py`,

        output: `Python is working
Welcome to CodeBook`,

        practice:
            "Create a Python file named student.py and display your name, branch and college."
    },

    // Topic 2: Syntax and Indentation

    {
        id: "py-syntax-indentation",

        title: "Python Syntax and Indentation",

        category: "Python Fundamentals",

        level: "Beginner",

        explanation:
            "Python syntax defines the rules for writing valid Python programs. Unlike many other languages, Python uses indentation to define blocks of code instead of curly braces.",

        points: [
            "Python is case-sensitive.",
            "Indentation defines blocks of code.",
            "Four spaces are recommended for indentation.",
            "Statements usually end with a newline.",
            "A colon introduces blocks such as if and for.",
            "Incorrect indentation can cause IndentationError.",
            "Avoid mixing tabs and spaces."
        ],

        syntax: `if condition:
    statement1
    statement2`,

        code: `number = 20

if number > 10:
    print("Number is greater than 10")
    print("Inside the if block")

print("Outside the if block")`,

        output: `Number is greater than 10
Inside the if block
Outside the if block`,

        practice:
            "Write a Python program using an if statement with two correctly indented print statements."
    },

    // Topic 3: Keywords and Identifiers

    {
        id: "py-keywords-identifiers",

        title: "Keywords and Identifiers",

        category: "Python Fundamentals",

        level: "Beginner",

        explanation:
            "Keywords are reserved words that have special meanings in Python. Identifiers are names used to identify variables, functions, classes and other program elements.",

        points: [
            "Examples of keywords: if, else, for, while and def.",
            "Reserved keywords cannot be used as ordinary identifiers.",
            "Identifiers can contain letters, digits and underscores.",
            "Identifiers cannot begin with a digit.",
            "Identifiers are case-sensitive.",
            "Spaces and most special symbols are not allowed.",
            "Meaningful identifier names improve readability."
        ],

        syntax: `student_name = "Alex"
roll_number = 101
_marks = 90`,

        code: `import keyword

student_name = "Alex"
roll_number = 101

print(student_name)
print(roll_number)

print(keyword.iskeyword("if"))
print(keyword.iskeyword("student_name"))`,

        output: `Alex
101
True
False`,

        practice:
            "Create five valid identifiers and use keyword.iskeyword() to check whether they are reserved keywords."
    },

    // Topic 4: Comments and Docstrings

    {
        id: "py-comments-docstrings",

        title: "Comments and Docstrings",

        category: "Python Fundamentals",

        level: "Beginner",

        explanation:
            "Comments explain source code and are ignored during normal program execution. Docstrings document modules, functions and classes and can be accessed through the __doc__ attribute.",

        points: [
            "Single-line comments begin with the # symbol.",
            "Multiple comment lines can use # on each line.",
            "Docstrings commonly use triple quotation marks.",
            "A function docstring is its first statement.",
            "Comments improve program readability.",
            "Docstrings help document reusable code.",
            "Triple-quoted strings are not automatically comments."
        ],

        syntax: `# Single-line comment

def function_name():
    """Function documentation."""
    pass`,

        code: `# This function adds two numbers

def add(a, b):
    """Returns the sum of two numbers."""
    return a + b

print(add(10, 20))
print(add.__doc__)`,

        output: `30
Returns the sum of two numbers.`,

        practice:
            "Create a function that multiplies two numbers. Add a comment and a function docstring."
    },

    // Topic 5: Type Conversion

    {
        id: "py-type-conversion",

        title: "Type Conversion",

        category: "Python Fundamentals",

        level: "Beginner",

        explanation:
            "Type conversion changes a value from one data type to another. Python supports implicit conversion in certain operations and explicit conversion using built-in functions.",

        points: [
            "Implicit conversion occurs automatically in certain operations.",
            "Explicit conversion is requested by the programmer.",
            "int() converts suitable values into integers.",
            "float() converts suitable values into floating-point numbers.",
            "str() converts values into strings.",
            "bool() converts values according to their truth value.",
            "Invalid conversions may raise ValueError or TypeError.",
            "Converting a float to int truncates its fractional part."
        ],

        syntax: `int(value)
float(value)
str(value)
bool(value)`,

        code: `a = "100"
b = 10.5
c = 25

print(int(a))
print(int(b))
print(float(c))
print(str(c))
print(bool(1))
print(bool(0))

# Implicit conversion
result = 10 + 2.5

print(result)
print(type(result))`,

        output: `100
10
25.0
25
True
False
12.5
<class 'float'>`,

        practice:
            "Accept two numbers as strings, convert them into integers and display their sum."
    }

];