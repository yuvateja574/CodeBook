function example(
    operator,
    title,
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
        title,
        explanation,
        syntax,
        code,
        output,
        working,
        mistake,
        practice
    };
}

function createLesson(
    id,
    title,
    explanation,
    points,
    examples,
    interview,
    level = "Beginner"
) {
    return {
        id,
        title,
        category: "Functions",
        level,
        explanation,
        points,
        syntax: examples[0].syntax,
        code: examples[0].code,
        output: examples[0].output,
        practice: examples[0].practice,
        examples,
        interview
    };
}

// ========================================
// TOPIC 1: FUNCTION FUNDAMENTALS
// ========================================

const fundamentalExamples = [

    example(
        "def",
        "Defining a Function",
        "A function is a reusable block of code that performs a specific task.",
        "def function_name():",
        `def greet():
    print("Welcome to Python")

greet()`,
        `Welcome to Python`,
        "The def keyword defines the function. Calling greet() executes its body.",
        "Do not forget the colon and indentation.",
        "Create a function that displays your name."
    ),

    example(
        "Call",
        "Calling a Function Multiple Times",
        "A function can be called repeatedly without rewriting its code.",
        "function_name()",
        `def welcome():
    print("Welcome to CodeBook")

welcome()
welcome()
welcome()`,
        `Welcome to CodeBook
Welcome to CodeBook
Welcome to CodeBook`,
        "Each function call executes the same function body.",
        "Writing the function name without parentheses does not call it.",
        "Call a greeting function five times."
    ),

    example(
        "Built-in",
        "Built-in Functions",
        "Python provides built-in functions that can be used directly.",
        "len(), max(), min(), sum()",
        `numbers = [10, 20, 30]

print(len(numbers))
print(max(numbers))
print(min(numbers))
print(sum(numbers))`,
        `3
30
10
60`,
        "Each built-in function performs a predefined operation.",
        "Avoid using built-in function names as variable names.",
        "Calculate the length and sum of a list."
    ),

    example(
        "Docstring",
        "Function Documentation",
        "A docstring describes the purpose of a function.",
        'def function_name():\\n    """Description"""',
        `def greet():
    """Displays a welcome message."""
    print("Hello")

greet()
print(greet.__doc__)`,
        `Hello
Displays a welcome message.`,
        "The first string inside the function becomes its docstring.",
        "A normal comment is not stored in __doc__.",
        "Write a documented function for addition."
    )

];

// ========================================
// TOPIC 2: PARAMETERS AND ARGUMENTS
// ========================================

const parameterExamples = [

    example(
        "Parameter",
        "Function with One Parameter",
        "A parameter is a variable declared in a function definition.",
        "def function_name(parameter):",
        `def greet(name):
    print("Hello", name)

greet("Ravi")`,
        `Hello Ravi`,
        "The argument Ravi is assigned to the parameter name.",
        "Required parameters must receive arguments.",
        "Create a function that accepts a city name."
    ),

    example(
        "Multiple",
        "Multiple Parameters",
        "A function can receive multiple input values.",
        "def function_name(a, b):",
        `def add(a, b):
    print(a + b)

add(10, 20)`,
        `30`,
        "The values 10 and 20 are assigned to a and b.",
        "The number of required arguments must match the function definition.",
        "Create a multiplication function."
    ),

    example(
        "Positional",
        "Positional Arguments",
        "Positional arguments are assigned according to their order.",
        "function_name(value1, value2)",
        `def subtract(a, b):
    print(a - b)

subtract(20, 10)
subtract(10, 20)`,
        `10
-10`,
        "Changing argument order changes the subtraction result.",
        "The order of positional arguments is important.",
        "Create a division function using positional arguments."
    ),

    example(
        "/",
        "Positional-Only Parameters",
        "Parameters before / must be supplied positionally.",
        "def function_name(a, b, /):",
        `def multiply(a, b, /):
    return a * b

print(multiply(5, 4))`,
        `20`,
        "The arguments are assigned by position.",
        "multiply(a=5, b=4) is invalid for positional-only parameters.",
        "Create a positional-only addition function."
    )

];

// ========================================
// TOPIC 3: KEYWORD AND DEFAULT ARGUMENTS
// ========================================

const keywordExamples = [

    example(
        "Keyword",
        "Keyword Arguments",
        "Keyword arguments identify parameters by name.",
        "function_name(parameter=value)",
        `def student(name, branch):
    print(name, branch)

student(branch="CSE", name="Ravi")`,
        `Ravi CSE`,
        "Python assigns arguments using their parameter names.",
        "Keyword names must match valid function parameters.",
        "Display employee details using keyword arguments."
    ),

    example(
        "Default",
        "Default Arguments",
        "Default parameters provide values when arguments are omitted.",
        "def function_name(parameter=value):",
        `def greet(name="Student"):
    print("Hello", name)

greet()
greet("Ravi")`,
        `Hello Student
Hello Ravi`,
        "The first call uses the default value. The second overrides it.",
        "Avoid using mutable objects as default arguments.",
        "Create a function with a default country name."
    ),

    example(
        "*",
        "Keyword-Only Parameters",
        "Parameters after a standalone * must be supplied by keyword.",
        "def function_name(a, *, b):",
        `def student(name, *, branch):
    print(name, branch)

student("Ravi", branch="CSE")`,
        `Ravi CSE`,
        "The branch argument must be explicitly named.",
        "student('Ravi', 'CSE') would raise TypeError.",
        "Create a function with a keyword-only marks parameter."
    ),

    example(
        "Mixed",
        "Combining Argument Types",
        "Functions can combine positional-only, regular and keyword-only parameters.",
        "def function_name(a, /, b, *, c=0):",
        `def calculate(a, /, b, *, c=0):
    return a + b + c

print(calculate(10, 20))
print(calculate(10, b=20, c=30))`,
        `30
60`,
        "a is positional-only, b is flexible and c is keyword-only.",
        "Follow the parameter restrictions when calling the function.",
        "Create a function combining three parameter types."
    )

];

// ========================================
// TOPIC 4: VARIABLE-LENGTH ARGUMENTS
// ========================================

const variableExamples = [

    example(
        "*args",
        "Variable-Length Positional Arguments",
        "*args collects additional positional arguments into a tuple.",
        "def function_name(*args):",
        `def total(*numbers):
    print(numbers)
    print(sum(numbers))

total(10, 20, 30, 40)`,
        `(10, 20, 30, 40)
100`,
        "All supplied positional arguments are collected into a tuple.",
        "The name args is conventional, but the * is essential.",
        "Create a function that adds any number of values."
    ),

    example(
        "**kwargs",
        "Variable-Length Keyword Arguments",
        "**kwargs collects additional keyword arguments into a dictionary.",
        "def function_name(**kwargs):",
        `def student(**details):
    for key, value in details.items():
        print(key, ":", value)

student(name="Ravi", branch="CSE", marks=90)`,
        `name : Ravi
branch : CSE
marks : 90`,
        "Named arguments are collected as key-value pairs.",
        "**kwargs does not collect ordinary positional arguments.",
        "Create a function accepting flexible product details."
    ),

    example(
        "Combined",
        "Combining Args and Kwargs",
        "A function can accept variable positional and keyword arguments together.",
        "def function_name(*args, **kwargs):",
        `def display(*args, **kwargs):
    print(args)
    print(kwargs)

display(10, 20, name="Ravi", marks=90)`,
        `(10, 20)
{'name': 'Ravi', 'marks': 90}`,
        "Positional values form a tuple and keyword values form a dictionary.",
        "**kwargs must appear at the end of the parameter list.",
        "Create a flexible student information function."
    ),

    example(
        "Unpack",
        "Argument Unpacking",
        "The * and ** operators unpack collections into function arguments.",
        "function_name(*sequence, **dictionary)",
        `def student(name, marks):
    print(name, marks)

values = ("Ravi", 90)
details = {"name": "Anu", "marks": 95}

student(*values)
student(**details)`,
        `Ravi 90
Anu 95`,
        "The tuple supplies positional arguments and the dictionary supplies keyword arguments.",
        "Dictionary keys must match accepted parameter names.",
        "Call an addition function using an unpacked list."
    )

];

// ========================================
// TOPIC 5: RETURN STATEMENTS
// ========================================

const returnExamples = [

    example(
        "return",
        "Returning a Value",
        "The return statement sends a result back to the caller.",
        "return expression",
        `def add(a, b):
    return a + b

result = add(10, 20)

print(result)`,
        `30`,
        "The calculated value is returned and stored in result.",
        "print() displays a value but does not return that value.",
        "Return the square of a number."
    ),

    example(
        "Multiple",
        "Returning Multiple Values",
        "Python can return multiple values packed into a tuple.",
        "return value1, value2",
        `def calculate(a, b):
    return a + b, a - b

total, difference = calculate(20, 10)

print(total)
print(difference)`,
        `30
10`,
        "The returned tuple is unpacked into two variables.",
        "The number of unpacking variables must match the returned values.",
        "Return the minimum and maximum of a list."
    ),

    example(
        "None",
        "Functions Without Return",
        "A function without an explicit return value returns None.",
        "def function_name():",
        `def greet():
    print("Hello")

result = greet()

print(result)`,
        `Hello
None`,
        "The function displays Hello and implicitly returns None.",
        "Printing a result is not equivalent to returning it.",
        "Create a function that prints a message without returning a value."
    ),

    example(
        "Early Return",
        "Conditional Return",
        "A return statement immediately ends the current function call.",
        "if condition:\\n    return value",
        `def check(number):
    if number < 0:
        return "Negative"

    if number == 0:
        return "Zero"

    return "Positive"

print(check(-5))
print(check(0))
print(check(10))`,
        `Negative
Zero
Positive`,
        "The first applicable return statement ends the function.",
        "Statements after an unconditional return are unreachable.",
        "Return whether a student passed or failed."
    )

];

// ========================================
// TOPIC 6: VARIABLE SCOPE
// ========================================

const scopeExamples = [

    example(
        "Local",
        "Local Variables",
        "A local variable is defined inside a function.",
        "def function_name():",
        `def display():
    number = 10
    print(number)

display()`,
        `10`,
        "The variable number belongs to the function's local scope.",
        "A local variable is normally unavailable outside its function.",
        "Create a function containing a local variable."
    ),

    example(
        "Global",
        "Reading Global Variables",
        "A global variable is defined at module level and can be read inside functions.",
        "variable = value",
        `name = "CodeBook"

def display():
    print(name)

display()
print(name)`,
        `CodeBook
CodeBook`,
        "The function reads the variable from the global scope.",
        "Assigning to the same name inside a function normally creates a local variable.",
        "Read a global course name inside a function."
    ),

    example(
        "global",
        "Global Keyword",
        "The global keyword allows a function to reassign a global variable.",
        "global variable_name",
        `count = 0

def increase():
    global count
    count += 1

increase()
increase()

print(count)`,
        `2`,
        "Both function calls modify the module-level count.",
        "Avoid unnecessary global state in large applications.",
        "Create a simple global counter."
    ),

    example(
        "nonlocal",
        "Nonlocal Keyword",
        "The nonlocal keyword allows reassignment of a variable in an enclosing function.",
        "nonlocal variable_name",
        `def outer():
    count = 0

    def inner():
        nonlocal count
        count += 1

    inner()
    inner()

    print(count)

outer()`,
        `2`,
        "The inner function modifies count in the enclosing function.",
        "nonlocal requires an existing binding in an enclosing function scope.",
        "Create a nested function that updates an enclosing variable."
    )

];

// ========================================
// TOPIC 7: LAMBDA FUNCTIONS
// ========================================

const lambdaExamples = [

    example(
        "lambda",
        "Basic Lambda Function",
        "A lambda expression creates a small anonymous function.",
        "lambda parameter: expression",
        `square = lambda x: x ** 2

print(square(5))`,
        `25`,
        "The lambda expression calculates and returns the square.",
        "A lambda body contains a single expression.",
        "Create a lambda function that calculates a cube."
    ),

    example(
        "Multiple",
        "Lambda with Multiple Arguments",
        "Lambda functions can accept multiple parameters.",
        "lambda a, b: expression",
        `add = lambda a, b: a + b

print(add(10, 20))`,
        `30`,
        "The expression adds the two supplied arguments.",
        "Separate lambda parameters using commas.",
        "Create a lambda function for multiplication."
    ),

    example(
        "Condition",
        "Conditional Lambda",
        "A lambda can use a conditional expression.",
        "lambda x: value1 if condition else value2",
        `check = lambda x: (
    "Even" if x % 2 == 0 else "Odd"
)

print(check(10))
print(check(7))`,
        `Even
Odd`,
        "The conditional expression selects a result.",
        "A normal multi-line if statement cannot be used as a lambda body.",
        "Create a lambda that checks positive and negative numbers."
    ),

    example(
        "Sorting",
        "Sorting with Lambda",
        "Lambda functions can define custom sorting keys.",
        "sorted(iterable, key=lambda x: expression)",
        `students = [
    ("Ravi", 80),
    ("Anu", 95),
    ("Kiran", 85)
]

result = sorted(
    students,
    key=lambda x: x[1],
    reverse=True
)

print(result)`,
        `[('Anu', 95), ('Kiran', 85), ('Ravi', 80)]`,
        "Students are sorted by marks in descending order.",
        "The key function must return suitable comparison values.",
        "Sort products according to price."
    )

];

// ========================================
// TOPIC 8: HIGHER-ORDER FUNCTIONS
// ========================================

const higherOrderExamples = [

    example(
        "Reference",
        "Functions as Objects",
        "Python functions can be assigned to variables.",
        "new_name = function_name",
        `def greet():
    return "Hello"

message = greet

print(message())`,
        `Hello`,
        "Both names refer to the same function object.",
        "Using greet() during assignment stores its result instead.",
        "Assign an addition function to another variable."
    ),

    example(
        "Argument",
        "Passing Functions as Arguments",
        "A higher-order function can accept another function as an argument.",
        "function_name(other_function, value)",
        `def square(x):
    return x ** 2

def apply(func, value):
    return func(value)

print(apply(square, 6))`,
        `36`,
        "The apply function receives square and calls it with 6.",
        "Pass square without parentheses when passing the function itself.",
        "Pass a cube function to apply()."
    ),

    example(
        "Return Function",
        "Returning a Function",
        "A function can create and return another function.",
        "return inner_function",
        `def create_greeting():
    def greet():
        return "Welcome"

    return greet

message = create_greeting()

print(message())`,
        `Welcome`,
        "The outer function returns the inner function object.",
        "Returning greet() would return the string instead.",
        "Create a function that returns another function."
    ),

    example(
        "Closure",
        "Function Closures",
        "A closure retains access to variables from its enclosing function.",
        "def outer(value):",
        `def multiplier(factor):
    def multiply(number):
        return number * factor

    return multiply

double = multiplier(2)
triple = multiplier(3)

print(double(10))
print(triple(10))`,
        `20
30`,
        "Each returned function retains its own factor value.",
        "Closures capture variable bindings, not necessarily frozen copies of values.",
        "Create a closure that adds a fixed number."
    )

];

// ========================================
// TOPIC 9: MAP, FILTER AND REDUCE
// ========================================

const functionalExamples = [

    example(
        "map()",
        "Map Function",
        "map() applies a function to every element of an iterable.",
        "map(function, iterable)",
        `numbers = [1, 2, 3, 4, 5]

result = map(
    lambda x: x ** 2,
    numbers
)

print(list(result))`,
        `[1, 4, 9, 16, 25]`,
        "The lambda function squares each number.",
        "map() returns an iterator in Python 3.",
        "Use map() to calculate cubes."
    ),

    example(
        "filter()",
        "Filter Function",
        "filter() retains elements that satisfy a condition.",
        "filter(function, iterable)",
        `numbers = [1, 2, 3, 4, 5, 6]

result = filter(
    lambda x: x % 2 == 0,
    numbers
)

print(list(result))`,
        `[2, 4, 6]`,
        "Only numbers satisfying the even-number condition are retained.",
        "filter() selects elements rather than transforming them.",
        "Filter numbers greater than 10."
    ),

    example(
        "reduce()",
        "Reduce Function",
        "reduce() repeatedly combines elements into one result.",
        "reduce(function, iterable)",
        `from functools import reduce

numbers = [10, 20, 30, 40]

result = reduce(
    lambda a, b: a + b,
    numbers
)

print(result)`,
        `100`,
        "The function combines the numbers until one accumulated result remains.",
        "reduce() must be imported from functools.",
        "Use reduce() to calculate the product of a list."
    ),

    example(
        "Combined",
        "Combining Map, Filter and Reduce",
        "Functional operations can be combined into a data-processing pipeline.",
        "reduce(function, map(function, filter(function, data)))",
        `from functools import reduce

numbers = [1, 2, 3, 4, 5, 6]

even = filter(
    lambda x: x % 2 == 0,
    numbers
)

squares = map(
    lambda x: x ** 2,
    even
)

total = reduce(
    lambda a, b: a + b,
    squares,
    0
)

print(total)`,
        `56`,
        "Even numbers are selected, squared and added together.",
        "Iterators are consumed as their elements are processed.",
        "Calculate the sum of cubes of odd numbers."
    )

];

// ========================================
// TOPIC 10: PRACTICAL FUNCTION PROGRAMS
// ========================================

const practicalExamples = [

    example(
        "Calculator",
        "Function-Based Calculator",
        "Separate functions can organize arithmetic operations.",
        "def operation(a, b):",
        `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return "Cannot divide by zero"

    return a / b

print(add(20, 10))
print(subtract(20, 10))
print(multiply(20, 10))
print(divide(20, 10))`,
        `30
10
200
2.0`,
        "Each function performs one arithmetic operation.",
        "Always handle division by zero.",
        "Extend the calculator with modulus and exponentiation."
    ),

    example(
        "Factorial",
        "Factorial Using a Function",
        "A function can calculate factorial using iteration.",
        "def factorial(n):",
        `def factorial(n):
    if n < 0:
        return "Invalid input"

    result = 1

    for i in range(1, n + 1):
        result *= i

    return result

print(factorial(5))
print(factorial(0))`,
        `120
1`,
        "The loop multiplies integers from 1 through n.",
        "Factorial is defined here for non-negative integers.",
        "Calculate factorials from 1 to 10."
    ),

    example(
        "Prime",
        "Prime Number Function",
        "A function can determine whether an integer is prime.",
        "def is_prime(n):",
        `def is_prime(n):
    if n < 2:
        return False

    i = 2

    while i * i <= n:
        if n % i == 0:
            return False

        i += 1

    return True

print(is_prime(7))
print(is_prime(10))`,
        `True
False`,
        "The function checks possible divisors up to the square root.",
        "Numbers smaller than 2 are not prime.",
        "Display all prime numbers between 1 and 100."
    ),

    example(
        "Student Report",
        "Student Grade Function",
        "Functions can organize calculations and decision-making.",
        "def calculate_grade(marks):",
        `def calculate_grade(marks):
    if marks >= 90:
        return "A+"
    elif marks >= 80:
        return "A"
    elif marks >= 70:
        return "B"
    elif marks >= 60:
        return "C"
    elif marks >= 40:
        return "D"

    return "Fail"

def student_report(name, marks):
    average = sum(marks) / len(marks)

    print("Name:", name)
    print("Average:", average)
    print("Grade:", calculate_grade(average))

student_report("Ravi", [90, 85, 95])`,
        `Name: Ravi
Average: 90.0
Grade: A+`,
        "One function calculates the grade and another prepares the report.",
        "Validate marks and ensure the marks list is not empty.",
        "Create a report for three students."
    )

];

// ========================================
// EXPORT ALL FUNCTION LESSONS
// ========================================

export const functionLessons = [

    createLesson(
        "py-function-fundamentals",
        "Function Fundamentals",
        "Functions divide programs into reusable blocks of code.",
        [
            "The def keyword defines a function.",
            "Functions execute when called.",
            "Functions reduce repeated code.",
            "Python provides built-in functions.",
            "Docstrings describe function behavior."
        ],
        fundamentalExamples,
        "What are the advantages of using functions?"
    ),

    createLesson(
        "py-function-parameters",
        "Parameters and Positional Arguments",
        "Parameters receive values supplied by function callers.",
        [
            "Parameters appear in function definitions.",
            "Arguments appear in function calls.",
            "Functions can accept multiple arguments.",
            "Positional argument order matters.",
            "The / symbol defines positional-only parameters."
        ],
        parameterExamples,
        "What is the difference between parameters and arguments?"
    ),

    createLesson(
        "py-function-keywords",
        "Keyword and Default Arguments",
        "Keyword and default arguments make function calls more flexible.",
        [
            "Keyword arguments identify parameters by name.",
            "Default arguments provide fallback values.",
            "Keyword-only parameters follow a standalone *.",
            "Different parameter types can be combined.",
            "Mutable default arguments should generally be avoided."
        ],
        keywordExamples,
        "What is the difference between positional and keyword arguments?"
    ),

    createLesson(
        "py-function-variable-arguments",
        "Variable-Length Arguments",
        "Variable-length arguments allow functions to accept flexible input.",
        [
            "*args collects positional arguments.",
            "**kwargs collects keyword arguments.",
            "*args produces a tuple.",
            "**kwargs produces a dictionary.",
            "Collections can be unpacked into function calls."
        ],
        variableExamples,
        "What is the difference between *args and **kwargs?",
        "Intermediate"
    ),

    createLesson(
        "py-function-return",
        "Return Statements",
        "Return statements send results back to the caller and end function execution.",
        [
            "return sends a value to the caller.",
            "Multiple values can be returned as a tuple.",
            "Functions without a return value return None.",
            "Returned values can be stored in variables.",
            "Conditional returns simplify function logic."
        ],
        returnExamples,
        "What is the difference between print() and return?"
    ),

    createLesson(
        "py-function-scope",
        "Variable Scope",
        "Variable scope determines where a name can be accessed.",
        [
            "Local variables belong to functions.",
            "Global variables belong to module scope.",
            "global allows reassignment of global names.",
            "nonlocal allows reassignment of enclosing names.",
            "Python follows the LEGB name lookup rule."
        ],
        scopeExamples,
        "Explain the LEGB rule in Python.",
        "Intermediate"
    ),

    createLesson(
        "py-function-lambda",
        "Lambda Functions",
        "Lambda expressions create small functions containing a single expression.",
        [
            "Lambda functions are anonymous functions.",
            "They can accept multiple arguments.",
            "They automatically return the expression result.",
            "They support conditional expressions.",
            "They are useful as short sorting and processing functions."
        ],
        lambdaExamples,
        "What is the difference between def and lambda?",
        "Intermediate"
    ),

    createLesson(
        "py-function-higher-order",
        "Higher-Order Functions",
        "Higher-order functions accept functions as arguments or return functions.",
        [
            "Functions are first-class objects.",
            "Functions can be assigned to variables.",
            "Functions can be passed as arguments.",
            "Functions can return other functions.",
            "Closures retain access to enclosing variables."
        ],
        higherOrderExamples,
        "What is a closure in Python?",
        "Advanced"
    ),

    createLesson(
        "py-function-functional",
        "Map, Filter and Reduce",
        "Functional programming operations transform, select and combine data.",
        [
            "map() transforms iterable elements.",
            "filter() selects matching elements.",
            "reduce() combines elements into one result.",
            "reduce() belongs to functools.",
            "Functional operations can form processing pipelines."
        ],
        functionalExamples,
        "Explain the differences between map(), filter() and reduce().",
        "Intermediate"
    ),

    createLesson(
        "py-function-practical",
        "Practical Function Programs",
        "Functions help organize real-world programs into smaller manageable tasks.",
        [
            "Functions simplify calculator programs.",
            "Functions support mathematical calculations.",
            "Functions can return Boolean results.",
            "Multiple functions can work together.",
            "Input validation improves program reliability."
        ],
        practicalExamples,
        "How do functions improve modularity and code reusability?",
        "Intermediate"
    )

];