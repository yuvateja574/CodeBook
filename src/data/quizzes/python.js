import { createQuestions } from "./questionFactory.js";

const beginner = [

    [
        "Python Basics",
        "Which function displays output?",
        ["input()", "print()", "show()", "display()"],
        1,
        "print() displays output on the console."
    ],

    [
        "Variables",
        "Which is a valid Python variable name?",
        ["2name", "first-name", "first_name", "class"],
        2,
        "Variable names can contain underscores but cannot start with a digit or use reserved keywords."
    ],

    [
        "Data Types",
        "What is the type of 10?",
        ["float", "str", "bool", "int"],
        3,
        "Whole numbers are represented using int."
    ],

    [
        "Data Types",
        "What is the type of 3.14?",
        ["float", "int", "str", "list"],
        0,
        "Decimal numbers are commonly represented using float."
    ],

    [
        "Strings",
        "What is len('Python')?",
        ["5", "6", "7", "8"],
        1,
        "Python contains six characters."
    ],

    [
        "Operators",
        "Which operator performs exponentiation?",
        ["^", "*", "**", "//"],
        2,
        "** raises a number to a power."
    ],

    [
        "Operators",
        "What is 10 % 3?",
        ["3", "0", "2", "1"],
        3,
        "The modulus operator returns the remainder."
    ],

    [
        "Operators",
        "What is 10 // 3?",
        ["3", "3.33", "4", "1"],
        0,
        "Floor division rounds the quotient down."
    ],

    [
        "Input",
        "Which function accepts keyboard input?",
        ["scan()", "input()", "read()", "get()"],
        1,
        "input() reads a line of user input."
    ],

    [
        "Conditions",
        "Which keyword starts a conditional statement?",
        ["when", "switch", "if", "condition"],
        2,
        "if executes a block when its condition is true."
    ],

    [
        "Loops",
        "Which loop repeats while a condition is true?",
        ["repeat", "foreach", "do", "while"],
        3,
        "A while loop continues while its condition is true."
    ],

    [
        "Loops",
        "What does break do inside a loop?",
        ["Exits the loop", "Restarts the loop", "Skips one value", "Ends Python"],
        0,
        "break exits the innermost enclosing loop."
    ],

    [
        "Loops",
        "What does continue do?",
        ["Ends the program", "Skips to the next iteration", "Stops the loop", "Creates a loop"],
        1,
        "continue skips the remaining statements in the current iteration."
    ],

    [
        "Lists",
        "Which brackets create a list?",
        ["()", "{}", "[]", "<>"],
        2,
        "Lists are created using square brackets."
    ],

    [
        "Lists",
        "Which method adds one item to the end of a list?",
        ["push()", "add()", "insertEnd()", "append()"],
        3,
        "append() adds one element to the end of a list."
    ],

    [
        "Tuples",
        "Which collection is immutable?",
        ["Tuple", "List", "Set", "Dictionary"],
        0,
        "Tuple elements cannot be reassigned."
    ],

    [
        "Dictionaries",
        "A dictionary stores data as what?",
        ["Only numbers", "Key-value pairs", "Only strings", "Only indexes"],
        1,
        "Dictionaries associate keys with values."
    ],

    [
        "Sets",
        "Which collection automatically removes duplicate elements?",
        ["List", "Tuple", "Set", "String"],
        2,
        "A set contains unique hashable elements."
    ],

    [
        "Functions",
        "Which keyword defines a function?",
        ["function", "func", "define", "def"],
        3,
        "def introduces a function definition."
    ],

    [
        "Comments",
        "Which symbol begins a Python comment?",
        ["#", "//", "/*", "--"],
        0,
        "A hash symbol begins a comment outside a string."
    ]

];

const intermediate = [

    [
        "Strings",
        "What is 'Python'[0]?",
        ["y", "P", "n", "Error"],
        1,
        "Python indexing starts at zero."
    ],

    [
        "Strings",
        "What is 'Python'[-1]?",
        ["P", "o", "n", "Error"],
        2,
        "Index -1 accesses the last character."
    ],

    [
        "Slicing",
        "What is 'Python'[1:4]?",
        ["Pyt", "ytho", "tho", "yth"],
        3,
        "Slicing includes the start index and excludes the stop index."
    ],

    [
        "Lists",
        "What is [1, 2, 3] * 2?",
        ["[1, 2, 3, 1, 2, 3]", "[2, 4, 6]", "[1, 2, 3, 2]", "Error"],
        0,
        "Multiplying a list repeats its elements."
    ],

    [
        "List Comprehension",
        "What is [x*x for x in range(3)]?",
        ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 2]", "[0, 2, 4]"],
        1,
        "range(3) generates 0, 1 and 2, which are then squared."
    ],

    [
        "Functions",
        "What does return do?",
        ["Prints a value", "Defines a class", "Returns a result and exits a function", "Imports a module"],
        2,
        "return terminates a function call and optionally supplies a result."
    ],

    [
        "Functions",
        "What does *args collect?",
        ["Keyword arguments", "Global variables", "Return values", "Extra positional arguments"],
        3,
        "*args collects additional positional arguments into a tuple."
    ],

    [
        "Functions",
        "What does **kwargs collect?",
        ["Extra keyword arguments", "Positional arguments", "List elements", "Exceptions"],
        0,
        "**kwargs collects additional keyword arguments into a dictionary."
    ],

    [
        "Lambda",
        "Which keyword creates an anonymous function?",
        ["anonymous", "lambda", "defun", "func"],
        1,
        "lambda creates a function from a single expression."
    ],

    [
        "Modules",
        "Which keyword loads a module?",
        ["include", "require", "import", "using"],
        2,
        "import loads a module and binds a name."
    ],

    [
        "Exceptions",
        "Which block handles matching exceptions?",
        ["try", "finally", "throw", "except"],
        3,
        "except handles exceptions raised inside the associated try block."
    ],

    [
        "Exceptions",
        "Which block normally runs whether an exception occurs or not?",
        ["finally", "except", "else", "raise"],
        0,
        "finally is used for cleanup when leaving a try statement."
    ],

    [
        "File Handling",
        "Which mode opens a file for reading?",
        ["w", "r", "a", "x"],
        1,
        "The r mode opens an existing file for reading."
    ],

    [
        "File Handling",
        "Which mode appends content to a file?",
        ["r", "w", "a", "rb"],
        2,
        "The a mode writes new content at the end of a file."
    ],

    [
        "OOP",
        "Which keyword defines a class?",
        ["object", "struct", "define", "class"],
        3,
        "class introduces a class definition."
    ],

    [
        "OOP",
        "Which method initializes a new instance?",
        ["__init__()", "__start__()", "__main__()", "__class__()"],
        0,
        "__init__ initializes an instance after it is created."
    ],

    [
        "OOP",
        "What does self conventionally represent?",
        ["Parent class", "Current instance", "Global scope", "Module"],
        1,
        "self conventionally refers to the current instance."
    ],

    [
        "Inheritance",
        "Which syntax defines Child as a subclass of Parent?",
        ["class Child extends Parent:", "class Child: Parent", "class Child(Parent):", "class Child inherits Parent:"],
        2,
        "Base classes are listed in parentheses after the class name."
    ],

    [
        "Built-in Functions",
        "What does enumerate() provide?",
        ["Only values", "Sorted values", "Only indexes", "Index-value pairs"],
        3,
        "enumerate() yields a counter and each corresponding item."
    ],

    [
        "Built-in Functions",
        "What does zip() combine?",
        ["Items from multiple iterables", "Only integers", "Python files", "Class definitions"],
        0,
        "zip() groups corresponding items from iterables."
    ]

];

const advanced = [

    [
        "Generators",
        "Which keyword suspends a generator and produces a value?",
        ["return", "yield", "continue", "pass"],
        1,
        "yield produces a value while preserving generator execution state."
    ],

    [
        "Decorators",
        "Which symbol applies a decorator above a function definition?",
        ["#", "&", "@", "$"],
        2,
        "The @ syntax applies a decorator to a function or class."
    ],

    [
        "Iterators",
        "Which method retrieves the next iterator item?",
        ["__iter__()", "__get__()", "__call__()", "__next__()"],
        3,
        "__next__ returns the next item or raises StopIteration."
    ],

    [
        "Iterators",
        "Which exception indicates iterator exhaustion?",
        ["StopIteration", "IndexError", "ValueError", "RuntimeError"],
        0,
        "StopIteration signals that an iterator has no more items."
    ],

    [
        "Context Managers",
        "Which statement commonly manages resource cleanup?",
        ["try", "with", "import", "assert"],
        1,
        "with uses a context manager to handle entry and exit operations."
    ],

    [
        "Closures",
        "What is a closure?",
        ["A closed file", "A private class", "A function retaining access to enclosing variables", "A stopped thread"],
        2,
        "Closures retain access to variables from an enclosing function scope."
    ],

    [
        "Memory",
        "Which module provides deepcopy()?",
        ["memory", "sys", "clone", "copy"],
        3,
        "The copy module provides shallow and deep copying operations."
    ],

    [
        "Scope",
        "Which keyword allows reassignment of an enclosing function variable?",
        ["nonlocal", "global", "static", "extern"],
        0,
        "nonlocal refers to a binding in an enclosing function scope."
    ],

    [
        "OOP",
        "What does MRO stand for?",
        ["Memory Reference Object", "Method Resolution Order", "Module Runtime Operation", "Multiple Return Object"],
        1,
        "MRO determines the order used to search classes for attributes and methods."
    ],

    [
        "Asynchronous Programming",
        "Which keyword defines a native coroutine function?",
        ["await", "thread", "async def", "parallel"],
        2,
        "async def defines a coroutine function."
    ]

];

export const pythonQuestions = [

    ...createQuestions(
        "python",
        "beginner",
        beginner,
        1
    ),

    ...createQuestions(
        "python",
        "intermediate",
        intermediate,
        21
    ),

    ...createQuestions(
        "python",
        "advanced",
        advanced,
        41
    )

];