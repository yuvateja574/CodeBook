export const pythonLessons = [
    {
        id: "py-intro",
        title: "Introduction to Python",
        category: "Python Fundamentals",
        level: "Beginner",

        explanation:
            "Python is a high-level, general-purpose programming language. It is widely used in web development, automation, artificial intelligence and data science.",

        points: [
            "Simple and readable syntax",
            "Dynamically typed language",
            "Supports object-oriented programming",
            "Large standard library",
            "Cross-platform support"
        ],

        syntax: 'print("message")',

        code: `print("Hello, World!")
print("Welcome to CodeBook")`,

        output: `Hello, World!
Welcome to CodeBook`,

        practice:
            "Write a Python program to display your name and branch."
    },

    {
        id: "py-variables",
        title: "Variables",
        category: "Python Fundamentals",
        level: "Beginner",

        explanation:
            "A variable is a name that refers to a value. Python does not require explicit variable type declarations.",

        points: [
            "Variable names are case-sensitive",
            "Names cannot start with a number",
            "Underscores are allowed",
            "Values can be reassigned"
        ],

        syntax: "variable_name = value",

        code: `name = "Alex"
age = 18
branch = "CSE"

print(name)
print(age)
print(branch)`,

        output: `Alex
18
CSE`,

        practice:
            "Create variables for a student name, roll number and branch."
    },

    {
        id: "py-datatypes",
        title: "Data Types",
        category: "Python Fundamentals",
        level: "Beginner",

        explanation:
            "Data types describe the kind of value represented by an object. Python provides several built-in data types.",

        points: [
            "int - Integer numbers",
            "float - Decimal numbers",
            "str - Text values",
            "bool - True or False",
            "list - Ordered mutable collection",
            "tuple - Ordered immutable collection",
            "dict - Key-value collection",
            "set - Collection of unique elements"
        ],

        syntax: "type(variable)",

        code: `a = 10
b = 3.14
c = "Python"
d = True

print(type(a))
print(type(b))
print(type(c))
print(type(d))`,

        output: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>`,

        practice:
            "Create four variables with different data types and display their types."
    },

    {
        id: "py-operators",
        title: "Operators",
        category: "Python Fundamentals",
        level: "Beginner",

        explanation:
            "Operators are symbols or keywords used to perform operations on values and variables.",

        points: [
            "Arithmetic: +, -, *, /, %, //, **",
            "Comparison: ==, !=, >, <, >=, <=",
            "Logical: and, or, not",
            "Assignment: =, +=, -=",
            "Membership: in, not in"
        ],

        syntax: "result = operand1 + operand2",

        code: `a = 10
b = 5

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a > b)`,

        output: `15
5
50
2.0
True`,

        practice:
            "Write a program to perform arithmetic operations on two numbers."
    },

    {
        id: "py-input",
        title: "Input and Output",
        category: "Python Fundamentals",
        level: "Beginner",

        explanation:
            "The input() function reads user input as a string. The print() function displays output.",

        points: [
            "input() accepts user input",
            "print() displays values",
            "int() converts suitable values into integers",
            "float() converts suitable values into floating-point numbers"
        ],

        syntax: `value = input("Enter value: ")
print(value)`,

        code: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

print("Sum:", a + b)`,

        output: `Enter first number: 10
Enter second number: 20
Sum: 30`,

        practice:
            "Accept two numbers from the user and display their product."
    },

    {
        id: "py-condition",
        title: "Conditional Statements",
        category: "Control Statements",
        level: "Beginner",

        explanation:
            "Conditional statements allow a program to execute different blocks of code based on conditions.",

        points: [
            "if checks a condition",
            "elif checks an alternative condition",
            "else executes when previous conditions are false",
            "Indentation defines code blocks"
        ],

        syntax: `if condition:
    statement
elif another_condition:
    statement
else:
    statement`,

        code: `number = 10

if number > 0:
    print("Positive")
elif number < 0:
    print("Negative")
else:
    print("Zero")`,

        output: "Positive",

        practice:
            "Write a program to check whether a number is even or odd."
    },

    {
        id: "py-for",
        title: "For Loop",
        category: "Control Statements",
        level: "Beginner",

        explanation:
            "A for loop iterates over the elements of an iterable such as a list, string or range.",

        points: [
            "Used for iteration",
            "range() generates a sequence of integers",
            "break exits a loop",
            "continue skips the current iteration"
        ],

        syntax: `for variable in iterable:
    statement`,

        code: `for i in range(1, 6):
    print(i)`,

        output: `1
2
3
4
5`,

        practice:
            "Print the multiplication table of 5 using a for loop."
    },

    {
        id: "py-while",
        title: "While Loop",
        category: "Control Statements",
        level: "Beginner",

        explanation:
            "A while loop repeatedly executes a block of code while its condition remains true.",

        points: [
            "Checks the condition before execution",
            "Useful for condition-based repetition",
            "Update the loop variable when necessary",
            "Avoid unintended infinite loops"
        ],

        syntax: `while condition:
    statement`,

        code: `i = 1

while i <= 5:
    print(i)
    i += 1`,

        output: `1
2
3
4
5`,

        practice:
            "Find the sum of numbers from 1 to 10 using a while loop."
    },

    {
        id: "py-list",
        title: "Lists",
        category: "Data Collections",
        level: "Beginner",

        explanation:
            "A list is an ordered, mutable collection that can contain multiple values.",

        points: [
            "Created using square brackets",
            "Supports indexing",
            "Allows duplicate values",
            "Elements can be modified",
            "Supports append() and remove()"
        ],

        syntax: "items = [value1, value2, value3]",

        code: `numbers = [10, 20, 30]

numbers.append(40)

print(numbers)
print(numbers[0])
print(len(numbers))`,

        output: `[10, 20, 30, 40]
10
4`,

        practice:
            "Create a list of five numbers and calculate their sum."
    },

    {
        id: "py-functions",
        title: "Functions",
        category: "Functions and OOP",
        level: "Beginner",

        explanation:
            "A function is a reusable block of code that performs a specific task.",

        points: [
            "Defined using the def keyword",
            "Can accept parameters",
            "Can return a value",
            "Reduces code repetition",
            "Improves modularity"
        ],

        syntax: `def function_name(parameters):
    return value`,

        code: `def add(a, b):
    return a + b

result = add(10, 20)

print(result)`,

        output: "30",

        practice:
            "Create a function to calculate the square of a number."
    },

    {
        id: "py-oop",
        title: "Classes and Objects",
        category: "Functions and OOP",
        level: "Intermediate",

        explanation:
            "A class defines attributes and behavior. An object is an instance of a class.",

        points: [
            "class defines a class",
            "Objects are instances of classes",
            "__init__ initializes new instances",
            "self refers to the current instance"
        ],

        syntax: `class ClassName:
    def __init__(self):
        pass`,

        code: `class Student:
    def __init__(self, name):
        self.name = name

    def display(self):
        print(self.name)

student = Student("Alex")
student.display()`,

        output: "Alex",

        practice:
            "Create a Student class with name and roll number attributes."
    },

    {
        id: "py-exceptions",
        title: "Exception Handling",
        category: "Functions and OOP",
        level: "Intermediate",

        explanation:
            "Exception handling allows programs to respond to runtime errors in a controlled manner.",

        points: [
            "try contains code that may raise an exception",
            "except handles specified exceptions",
            "else runs if no exception occurs",
            "finally executes when leaving the try statement"
        ],

        syntax: `try:
    statement
except Exception:
    statement`,

        code: `try:
    result = 10 / 0
    print(result)
except ZeroDivisionError:
    print("Cannot divide by zero")`,

        output: "Cannot divide by zero",

        practice:
            "Handle invalid integer input using try and except."
    }
];