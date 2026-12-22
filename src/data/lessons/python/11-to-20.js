// =============================================
// CODEBOOK PYTHON LIBRARY
// CHAPTERS 11 TO 20
// =============================================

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

function lesson(
    id,
    category,
    title,
    explanation,
    points,
    examples,
    interview,
    level = "Intermediate"
) {
    return {
        id: "py-" + id,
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

// =============================================
// CHAPTER 11: RECURSION
// =============================================

const recursion = "Recursion";

const recursionLessons = [

    lesson(
        "recursion-intro",
        recursion,
        "Introduction to Recursion",
        "Recursion occurs when a function calls itself to solve a smaller version of a problem.",
        [
            "A recursive function calls itself.",
            "A base case stops recursion.",
            "The recursive case reduces the problem.",
            "Each call has its own local variables."
        ],
        [
            example(
                "Countdown",
                "Recursive Countdown",
                "Display numbers using recursive calls.",
                "function(n - 1)",
                `def countdown(n):
    if n <= 0:
        return

    print(n)
    countdown(n - 1)

countdown(5)`,
                `5
4
3
2
1`,
                "Each call decreases n until it reaches zero.",
                "Always include a stopping condition.",
                "Display numbers from 10 to 1."
            ),
            example(
                "Sum",
                "Recursive Sum",
                "Calculate the sum of natural numbers.",
                "return n + function(n - 1)",
                `def total(n):
    if n <= 0:
        return 0

    return n + total(n - 1)

print(total(5))`,
                "15",
                "Each call adds its number to the smaller sum.",
                "The argument must move toward the base case.",
                "Calculate the sum of the first 20 numbers."
            )
        ],
        "What is recursion?",
        "Beginner"
    ),

    lesson(
        "recursion-base-case",
        recursion,
        "Base Case and Recursive Case",
        "The base case terminates recursion, while the recursive case divides the problem.",
        [
            "The base case prevents infinite recursion.",
            "The recursive case reduces input.",
            "Both cases are important."
        ],
        [
            example(
                "Factorial",
                "Recursive Factorial",
                "Calculate factorial using recursion.",
                "n * factorial(n - 1)",
                `def factorial(n):
    if n < 0:
        raise ValueError("Invalid input")

    if n <= 1:
        return 1

    return n * factorial(n - 1)

print(factorial(5))
print(factorial(0))`,
                `120
1`,
                "The calls multiply values while returning from the base case.",
                "Factorial requires a non-negative integer.",
                "Calculate factorial of 7."
            ),
            example(
                "Power",
                "Recursive Exponentiation",
                "Calculate powers with repeated multiplication.",
                "a * power(a, n - 1)",
                `def power(a, n):
    if n == 0:
        return 1

    return a * power(a, n - 1)

print(power(2, 5))`,
                "32",
                "Each recursive call reduces the exponent.",
                "This implementation requires a non-negative integer exponent.",
                "Calculate 3 raised to power 4."
            )
        ],
        "Why is a base case necessary?"
    ),

    lesson(
        "recursion-stack",
        recursion,
        "Call Stack and Stack Unwinding",
        "Recursive calls create stack frames that are removed when the calls return.",
        [
            "Every call creates a stack frame.",
            "The base case begins the return process.",
            "Stack unwinding occurs in reverse call order."
        ],
        [
            example(
                "Stack",
                "Tracing Recursive Calls",
                "Observe function entry and exit.",
                "function(n - 1)",
                `def trace(n):
    if n == 0:
        return

    print("Enter", n)
    trace(n - 1)
    print("Exit", n)

trace(3)`,
                `Enter 3
Enter 2
Enter 1
Exit 1
Exit 2
Exit 3`,
                "Calls enter in descending order and return in ascending order.",
                "Deep recursion consumes stack space.",
                "Trace the function using n = 5."
            )
        ],
        "Explain stack unwinding."
    ),

    lesson(
        "recursion-applications",
        recursion,
        "Recursive Applications",
        "Recursion can solve mathematical and string-processing problems.",
        [
            "Fibonacci uses smaller sequence values.",
            "Strings can be processed recursively.",
            "Repeated recursive calculations can be inefficient."
        ],
        [
            example(
                "Fibonacci",
                "Recursive Fibonacci",
                "Calculate a Fibonacci number.",
                "fib(n - 1) + fib(n - 2)",
                `def fib(n):
    if n <= 1:
        return n

    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(7)])`,
                "[0, 1, 1, 2, 3, 5, 8]",
                "Each number is calculated from its previous two values.",
                "Naive Fibonacci recursion becomes slow for large inputs.",
                "Display the first eight Fibonacci numbers."
            ),
            example(
                "Reverse",
                "Recursive String Reversal",
                "Reverse a string using recursive slicing.",
                "reverse(s[1:]) + s[0]",
                `def reverse(s):
    if len(s) <= 1:
        return s

    return reverse(s[1:]) + s[0]

print(reverse("Python"))`,
                "nohtyP",
                "Each character is moved behind the reversed remainder.",
                "Handle empty strings in the base case.",
                "Reverse your name."
            ),
            example(
                "GCD",
                "Recursive Greatest Common Divisor",
                "Use the Euclidean algorithm.",
                "gcd(b, a % b)",
                `def gcd(a, b):
    if b == 0:
        return abs(a)

    return gcd(b, a % b)

print(gcd(48, 18))`,
                "6",
                "The remainder decreases until it becomes zero.",
                "Do not calculate a remainder when b is zero.",
                "Find the GCD of 24 and 36."
            )
        ],
        "Why is naive recursive Fibonacci inefficient?"
    ),

    lesson(
        "recursion-types",
        recursion,
        "Recursion Types and Limitations",
        "Recursion may be direct or indirect and is limited by available stack depth.",
        [
            "Direct recursion calls the same function.",
            "Indirect recursion involves multiple functions.",
            "Python has a recursion depth limit.",
            "Iteration can avoid recursive stack overhead."
        ],
        [
            example(
                "Indirect",
                "Indirect Recursion",
                "Two functions call each other.",
                "function_a() -> function_b()",
                `def even(n):
    if n == 0:
        return True

    return odd(n - 1)

def odd(n):
    if n == 0:
        return False

    return even(n - 1)

print(even(6))
print(odd(5))`,
                `True
True`,
                "The functions alternate until n reaches zero.",
                "This example requires non-negative integers.",
                "Test even(8) and odd(8)."
            ),
            example(
                "Iteration",
                "Iterative Alternative",
                "Replace recursive factorial with a loop.",
                "for i in range(1, n + 1):",
                `def factorial(n):
    result = 1

    for i in range(1, n + 1):
        result *= i

    return result

print(factorial(5))`,
                "120",
                "The loop calculates factorial without recursive calls.",
                "Validate negative inputs in production code.",
                "Compare iterative and recursive factorial."
            )
        ],
        "What is the difference between recursion and iteration?"
    )
];

// =============================================
// CHAPTER 12: OBJECT-ORIENTED PROGRAMMING
// =============================================

const oop = "Object-Oriented Programming";

const oopLessons = [

    lesson(
        "oop-classes",
        oop,
        "Classes and Objects",
        "A class defines the structure and behavior of objects.",
        [
            "A class is a blueprint.",
            "An object is a class instance.",
            "Objects contain attributes and methods."
        ],
        [
            example(
                "class",
                "Creating a Class",
                "Define a class and create an object.",
                "class ClassName:",
                `class Student:
    def display(self):
        print("Student object")

s = Student()
s.display()`,
                "Student object",
                "The Student class is instantiated and its method is called.",
                "Use parentheses when creating an instance.",
                "Create an Employee class."
            )
        ],
        "What is the difference between a class and an object?",
        "Beginner"
    ),

    lesson(
        "oop-constructor",
        oop,
        "Constructors and Initialization",
        "The __init__ method initializes newly created instances.",
        [
            "__init__ initializes attributes.",
            "self refers to the instance.",
            "Different instances can contain different values."
        ],
        [
            example(
                "__init__",
                "Parameterized Initialization",
                "Initialize student details.",
                "def __init__(self, name):",
                `class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s = Student("Ravi", 90)

print(s.name)
print(s.marks)`,
                `Ravi
90`,
                "The supplied arguments initialize instance attributes.",
                "__init__ must not return a non-None value.",
                "Create a Product class with name and price."
            ),
            example(
                "Default",
                "Default Initialization",
                "Use default parameter values.",
                "def __init__(self, name='Unknown'):",
                `class Student:
    def __init__(self, name="Unknown"):
        self.name = name

print(Student().name)
print(Student("Anu").name)`,
                `Unknown
Anu`,
                "The default is used when no name is supplied.",
                "Required arguments cannot be omitted.",
                "Create a class with default marks."
            )
        ],
        "What is the purpose of __init__?"
    ),

    lesson(
        "oop-attributes",
        oop,
        "Class and Instance Variables",
        "Class attributes are shared through the class, while instance attributes belong to individual objects.",
        [
            "Class variables belong to the class.",
            "Instance variables belong to objects.",
            "self accesses instance attributes."
        ],
        [
            example(
                "Variables",
                "Class and Instance Attributes",
                "Compare shared and individual attributes.",
                "self.name = name",
                `class Student:
    college = "ABC College"

    def __init__(self, name):
        self.name = name

a = Student("Ravi")
b = Student("Anu")

print(a.college)
print(a.name)
print(b.name)`,
                `ABC College
Ravi
Anu`,
                "Both instances access the class attribute but have separate names.",
                "Mutable class attributes may be shared unexpectedly.",
                "Create two employee objects."
            )
        ],
        "Differentiate class and instance variables."
    ),

    lesson(
        "oop-methods",
        oop,
        "Instance, Class and Static Methods",
        "Python supports different method types for different responsibilities.",
        [
            "Instance methods receive self.",
            "Class methods receive cls.",
            "Static methods receive neither automatically."
        ],
        [
            example(
                "Instance",
                "Instance Method",
                "Access instance information.",
                "def method(self):",
                `class Student:
    def __init__(self, name):
        self.name = name

    def display(self):
        return self.name

print(Student("Ravi").display())`,
                "Ravi",
                "The method reads the current instance.",
                "Include self in ordinary instance methods.",
                "Create a method displaying product price."
            ),
            example(
                "@classmethod",
                "Class Method",
                "Access a class attribute.",
                "@classmethod",
                `class Student:
    college = "ABC College"

    @classmethod
    def display(cls):
        return cls.college

print(Student.display())`,
                "ABC College",
                "cls refers to the class.",
                "Use the classmethod decorator.",
                "Create a class method that updates a class variable."
            ),
            example(
                "@staticmethod",
                "Static Method",
                "Define a utility inside a class.",
                "@staticmethod",
                `class Math:
    @staticmethod
    def add(a, b):
        return a + b

print(Math.add(10, 20))`,
                "30",
                "The utility does not require instance or class state.",
                "Static methods do not receive self automatically.",
                "Create a static multiplication method."
            )
        ],
        "Explain the three types of methods."
    ),

    lesson(
        "oop-single-inheritance",
        oop,
        "Single Inheritance",
        "A child class inherits behavior from one parent class.",
        [
            "Inheritance supports reuse.",
            "Child classes can add methods.",
            "Inherited methods remain accessible."
        ],
        [
            example(
                "Inheritance",
                "Single Inheritance",
                "Reuse a parent method.",
                "class Child(Parent):",
                `class Person:
    def speak(self):
        print("Hello")

class Student(Person):
    def study(self):
        print("Studying")

s = Student()
s.speak()
s.study()`,
                `Hello
Studying`,
                "Student inherits speak from Person.",
                "The parent class must be defined or imported.",
                "Create Animal and Dog classes."
            )
        ],
        "What is single inheritance?"
    ),

    lesson(
        "oop-inheritance-types",
        oop,
        "Types of Inheritance",
        "Python supports several inheritance structures.",
        [
            "Multiple inheritance uses multiple parents.",
            "Multilevel inheritance forms a chain.",
            "Hierarchical inheritance shares a parent.",
            "Hybrid inheritance combines structures."
        ],
        [
            example(
                "Multiple",
                "Multiple Inheritance",
                "Inherit from two parent classes.",
                "class C(A, B):",
                `class A:
    def first(self):
        print("A")

class B:
    def second(self):
        print("B")

class C(A, B):
    pass

obj = C()
obj.first()
obj.second()`,
                `A
B`,
                "C inherits methods from A and B.",
                "Conflicting methods follow method resolution order.",
                "Create a class with two parents."
            ),
            example(
                "Multilevel",
                "Multilevel Inheritance",
                "Create an inheritance chain.",
                "class C(B):",
                `class A:
    def display(self):
        print("Parent")

class B(A):
    pass

class C(B):
    pass

C().display()`,
                "Parent",
                "C inherits behavior through B.",
                "Avoid unnecessarily deep inheritance chains.",
                "Create a three-level hierarchy."
            ),
            example(
                "Hierarchical",
                "Hierarchical Inheritance",
                "Create multiple child classes.",
                "class Child(Parent):",
                `class Parent:
    def display(self):
        print("Parent method")

class A(Parent):
    pass

class B(Parent):
    pass

A().display()
B().display()`,
                `Parent method
Parent method`,
                "Both children inherit the same parent method.",
                "Child-specific behavior should be defined separately.",
                "Create two subclasses of Vehicle."
            ),
            example(
                "Hybrid",
                "Hybrid Inheritance",
                "Combine inheritance structures.",
                "class D(B, C):",
                `class A:
    def display(self):
        print("A")

class B(A):
    pass

class C(A):
    pass

class D(B, C):
    pass

D().display()
print([x.__name__ for x in D.mro()])`,
                `A
['D', 'B', 'C', 'A', 'object']`,
                "Python uses its method resolution order to search classes.",
                "Multiple inheritance can introduce design complexity.",
                "Inspect the MRO of another hierarchy."
            )
        ],
        "Explain different types of inheritance."
    ),

    lesson(
        "oop-super",
        oop,
        "Super and Method Overriding",
        "Child classes can override inherited behavior and use super() to delegate to the next class in the MRO.",
        [
            "Overriding replaces inherited behavior.",
            "super() supports cooperative inheritance.",
            "Parent initialization can be reused."
        ],
        [
            example(
                "Override",
                "Method Overriding",
                "Redefine an inherited method.",
                "def method(self):",
                `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    def sound(self):
        print("Bark")

Dog().sound()`,
                "Bark",
                "The child method overrides the inherited method.",
                "The method name must match.",
                "Override a Vehicle method."
            ),
            example(
                "super()",
                "Parent Initialization",
                "Reuse parent initialization.",
                "super().__init__(value)",
                `class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, marks):
        super().__init__(name)
        self.marks = marks

s = Student("Ravi", 90)

print(s.name, s.marks)`,
                "Ravi 90",
                "The parent initializes name and the child initializes marks.",
                "Call parent initialization when required.",
                "Extend an Employee class."
            )
        ],
        "What is the purpose of super()?"
    ),

    lesson(
        "oop-encapsulation",
        oop,
        "Encapsulation",
        "Encapsulation groups data and behavior and controls how state is accessed.",
        [
            "Public attributes are directly accessible.",
            "A leading underscore indicates internal use.",
            "Double underscores trigger name mangling."
        ],
        [
            example(
                "Private",
                "Name-Mangled Attributes",
                "Access internal data through methods.",
                "self.__attribute = value",
                `class Account:
    def __init__(self):
        self.__balance = 1000

    def get_balance(self):
        return self.__balance

a = Account()
print(a.get_balance())`,
                "1000",
                "The method provides access to the internal balance.",
                "Name mangling is not a security boundary.",
                "Create a class with an internal marks attribute."
            )
        ],
        "What is encapsulation?"
    ),

    lesson(
        "oop-polymorphism",
        oop,
        "Polymorphism",
        "Polymorphism allows different objects to support a common operation.",
        [
            "Different classes can provide the same method.",
            "Duck typing focuses on supported behavior.",
            "Operators can support different object types."
        ],
        [
            example(
                "Duck Typing",
                "Common Method Interface",
                "Call the same method on different objects.",
                "object.sound()",
                `class Dog:
    def sound(self):
        return "Bark"

class Cat:
    def sound(self):
        return "Meow"

for animal in [Dog(), Cat()]:
    print(animal.sound())`,
                `Bark
Meow`,
                "Each object provides its own sound behavior.",
                "Objects must support the requested operation.",
                "Create two classes with a display method."
            ),
            example(
                "Operator",
                "Operator Polymorphism",
                "Use the same operator with different types.",
                "a + b",
                `print(10 + 20)
print("Hello " + "Python")
print([1, 2] + [3, 4])`,
                `30
Hello Python
[1, 2, 3, 4]`,
                "Addition behaves differently depending on operand types.",
                "Not all operand combinations are supported.",
                "Demonstrate multiplication with strings and integers."
            )
        ],
        "Explain polymorphism with an example."
    ),

    lesson(
        "oop-abstraction",
        oop,
        "Abstraction and Abstract Classes",
        "Abstraction defines essential behavior while leaving implementation details to subclasses.",
        [
            "ABC supports abstract classes.",
            "abstractmethod defines required behavior.",
            "Incomplete abstract classes cannot be instantiated."
        ],
        [
            example(
                "ABC",
                "Abstract Class",
                "Define a required method.",
                "@abstractmethod",
                `from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def area(self):
        return 25

print(Square().area())`,
                "25",
                "Square implements the required area method.",
                "Implement all abstract methods before instantiation.",
                "Create an abstract Vehicle class."
            )
        ],
        "What is abstraction?",
        "Advanced"
    ),

    lesson(
        "oop-special-methods",
        oop,
        "Special Methods and Operator Overloading",
        "Special methods customize how objects behave with Python operations.",
        [
            "__str__ provides a readable representation.",
            "__len__ supports len().",
            "__add__ customizes addition."
        ],
        [
            example(
                "__str__",
                "String Representation",
                "Customize object display.",
                "def __str__(self):",
                `class Student:
    def __str__(self):
        return "Student: Ravi"

print(Student())`,
                "Student: Ravi",
                "print() uses the object's string representation.",
                "__str__ must return a string.",
                "Customize an Employee object's display."
            ),
            example(
                "__len__",
                "Custom Length",
                "Support the len() function.",
                "def __len__(self):",
                `class Group:
    def __init__(self):
        self.members = ["A", "B", "C"]

    def __len__(self):
        return len(self.members)

print(len(Group()))`,
                "3",
                "len() delegates to __len__.",
                "__len__ must return a non-negative integer.",
                "Create a collection class."
            ),
            example(
                "__add__",
                "Operator Overloading",
                "Customize addition for objects.",
                "def __add__(self, other):",
                `class Number:
    def __init__(self, value):
        self.value = value

    def __add__(self, other):
        return Number(self.value + other.value)

result = Number(10) + Number(20)

print(result.value)`,
                "30",
                "The + operator calls the custom addition method.",
                "Production methods should handle unsupported operand types.",
                "Overload addition for a Point class."
            )
        ],
        "What are special methods?",
        "Advanced"
    ),

    lesson(
        "oop-properties",
        oop,
        "Properties and Composition",
        "Properties manage attribute access, while composition combines objects.",
        [
            "Properties support controlled access.",
            "Setters can validate values.",
            "Composition represents a has-a relationship."
        ],
        [
            example(
                "@property",
                "Property Getter and Setter",
                "Validate attribute assignments.",
                "@property",
                `class Student:
    def __init__(self):
        self._marks = 0

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError("Invalid marks")

        self._marks = value

s = Student()
s.marks = 90

print(s.marks)`,
                "90",
                "The setter validates marks before storing them.",
                "Avoid assigning recursively to the property inside its setter.",
                "Create a validated price property."
            ),
            example(
                "Composition",
                "Object Composition",
                "Combine independent objects.",
                "self.component = Component()",
                `class Engine:
    def start(self):
        return "Engine started"

class Car:
    def __init__(self):
        self.engine = Engine()

    def start(self):
        return self.engine.start()

print(Car().start())`,
                "Engine started",
                "Car delegates behavior to its Engine object.",
                "Composition differs from inheritance.",
                "Create a Computer containing a Processor."
            )
        ],
        "What is the difference between composition and inheritance?"
    )
];

// =============================================
// CHAPTER 13: EXCEPTION HANDLING
// =============================================

const exceptions = "Exception Handling";

const exceptionLessons = [

    lesson(
        "exception-intro",
        exceptions,
        "Introduction to Exceptions",
        "Exceptions represent errors or unusual conditions during execution.",
        [
            "Exceptions interrupt normal execution.",
            "Different errors have different types.",
            "Exceptions can be handled."
        ],
        [
            example(
                "ZeroDivisionError",
                "Division Error",
                "Handle division by zero.",
                "except ZeroDivisionError:",
                `try:
    print(10 / 0)
except ZeroDivisionError:
    print("Cannot divide by zero")`,
                "Cannot divide by zero",
                "The matching handler catches the exception.",
                "Do not ignore unexpected errors silently.",
                "Handle division using different values."
            )
        ],
        "What is an exception?",
        "Beginner"
    ),

    lesson(
        "exception-try-except",
        exceptions,
        "Try and Except",
        "A try block contains operations that may raise exceptions.",
        [
            "try contains protected code.",
            "except handles matching exceptions.",
            "Execution can continue after handling."
        ],
        [
            example(
                "ValueError",
                "Handling Invalid Conversion",
                "Catch invalid numeric input.",
                "try: ... except ValueError:",
                `try:
    number = int("abc")
except ValueError:
    print("Invalid number")

print("Completed")`,
                `Invalid number
Completed`,
                "Invalid conversion raises ValueError.",
                "Catch specific exception types.",
                "Handle an invalid float conversion."
            )
        ],
        "Explain try and except."
    ),

    lesson(
        "exception-multiple",
        exceptions,
        "Multiple Exception Handlers",
        "Different handlers can respond to different error types.",
        [
            "Multiple except blocks are supported.",
            "Specific handlers should come first.",
            "Exception tuples can group types."
        ],
        [
            example(
                "Multiple",
                "Separate Exception Handlers",
                "Handle two possible errors.",
                "except ExceptionType:",
                `def calculate(value):
    try:
        print(10 / int(value))
    except ValueError:
        print("Invalid value")
    except ZeroDivisionError:
        print("Division by zero")

calculate("abc")
calculate("0")`,
                `Invalid value
Division by zero`,
                "Each error activates its matching handler.",
                "Avoid overly broad handlers.",
                "Add a TypeError handler."
            )
        ],
        "How are multiple exceptions handled?"
    ),

    lesson(
        "exception-else-finally",
        exceptions,
        "Else and Finally",
        "else executes after a successful try block, while finally performs cleanup.",
        [
            "else runs when try finishes without an exception.",
            "finally normally executes regardless of success.",
            "finally is useful for cleanup."
        ],
        [
            example(
                "else",
                "Successful Execution",
                "Run code after a successful operation.",
                "try: ... except: ... else:",
                `try:
    result = 10 / 2
except ZeroDivisionError:
    print("Error")
else:
    print(result)`,
                "5.0",
                "The successful calculation activates else.",
                "Do not put unrelated risky operations in the try block.",
                "Add a successful conversion example."
            ),
            example(
                "finally",
                "Cleanup Block",
                "Run cleanup after an exception.",
                "finally:",
                `try:
    print(10 / 0)
except ZeroDivisionError:
    print("Error")
finally:
    print("Cleanup")`,
                `Error
Cleanup`,
                "The finally block runs after exception handling.",
                "Avoid return statements in finally that suppress exceptions.",
                "Demonstrate finally after successful execution."
            )
        ],
        "Differentiate else and finally."
    ),

    lesson(
        "exception-raise",
        exceptions,
        "Raise and Assert",
        "raise explicitly signals an exception, while assert checks debugging assumptions.",
        [
            "raise creates or re-raises exceptions.",
            "assert checks a condition.",
            "Assertions can be disabled."
        ],
        [
            example(
                "raise",
                "Raising an Exception",
                "Reject invalid marks.",
                "raise ValueError(message)",
                `def validate(marks):
    if not 0 <= marks <= 100:
        raise ValueError("Invalid marks")

try:
    validate(120)
except ValueError as e:
    print(e)`,
                "Invalid marks",
                "The function explicitly signals invalid input.",
                "Choose an appropriate exception type.",
                "Validate a positive quantity."
            ),
            example(
                "assert",
                "Assertion Example",
                "Check an internal assumption.",
                "assert condition, message",
                `try:
    assert 2 + 2 == 5, "Unexpected result"
except AssertionError as e:
    print(e)`,
                "Unexpected result",
                "A false assertion raises AssertionError in normal execution.",
                "Do not rely on assertions for essential input validation.",
                "Write an assertion for a mathematical result."
            )
        ],
        "What is the difference between raise and assert?"
    ),

    lesson(
        "exception-custom",
        exceptions,
        "Custom Exceptions",
        "Custom exception classes represent application-specific errors.",
        [
            "Custom exceptions usually inherit Exception.",
            "They provide meaningful error categories.",
            "They can be raised and caught normally."
        ],
        [
            example(
                "Custom",
                "Creating a Custom Exception",
                "Represent invalid marks.",
                "class CustomError(Exception):",
                `class InvalidMarksError(Exception):
    pass

try:
    raise InvalidMarksError("Marks out of range")
except InvalidMarksError as e:
    print(e)`,
                "Marks out of range",
                "The custom class identifies a specific application error.",
                "Use descriptive exception names.",
                "Create an InvalidQuantityError class."
            )
        ],
        "Why are custom exceptions useful?"
    )
];

// =============================================
// CHAPTER 14: FILE HANDLING
// =============================================

const files = "File Handling";

const fileLessons = [

    lesson(
        "file-intro",
        files,
        "File Handling Fundamentals",
        "Files store information beyond the lifetime of a program.",
        [
            "open() opens a file.",
            "close() releases file resources.",
            "File modes control access.",
            "Use practice files for examples."
        ],
        [
            example(
                "open()",
                "Opening and Closing a File",
                "Create a practice file.",
                "open(filename, mode)",
                `file = open("practice.txt", "w", encoding="utf-8")
file.write("Hello Python")
file.close()

print("File saved")`,
                "File saved",
                "The file is opened, written and closed.",
                "The w mode overwrites an existing file.",
                "Create a new practice text file."
            )
        ],
        "What is file handling?",
        "Beginner"
    ),

    lesson(
        "file-reading",
        files,
        "Reading Files",
        "Python provides several methods for reading text files.",
        [
            "read() reads text.",
            "readline() reads one line.",
            "readlines() returns a list of lines."
        ],
        [
            example(
                "read()",
                "Reading Entire Content",
                "Read a practice file.",
                "file.read()",
                `with open("practice.txt", "w") as f:
    f.write("Python")

with open("practice.txt", "r") as f:
    print(f.read())`,
                "Python",
                "The first block creates content and the second reads it.",
                "Reading a missing file raises FileNotFoundError.",
                "Read a file containing your course name."
            ),
            example(
                "readline()",
                "Reading One Line",
                "Retrieve the first line.",
                "file.readline()",
                `with open("practice.txt", "w") as f:
    f.write("Python\\nJava")

with open("practice.txt") as f:
    print(f.readline().strip())`,
                "Python",
                "Only the first line is read.",
                "readline() may include a newline.",
                "Read the first two lines."
            ),
            example(
                "readlines()",
                "Reading All Lines",
                "Retrieve lines as a list.",
                "file.readlines()",
                `with open("practice.txt", "w") as f:
    f.write("Python\\nJava")

with open("practice.txt") as f:
    print(f.readlines())`,
                "['Python\\n', 'Java']",
                "Each line becomes a list element.",
                "Large files may require line-by-line iteration.",
                "Read three lines into a list."
            )
        ],
        "Differentiate read(), readline() and readlines()."
    ),

    lesson(
        "file-writing",
        files,
        "Writing and Appending Files",
        "Writing replaces or creates content, while appending adds content at the end.",
        [
            "w mode truncates existing files.",
            "a mode appends content.",
            "writelines() writes an iterable of strings."
        ],
        [
            example(
                "write()",
                "Writing Text",
                "Save text to a practice file.",
                "file.write(text)",
                `with open("practice.txt", "w") as f:
    f.write("CodeBook")

print("Saved")`,
                "Saved",
                "The write method stores the supplied text.",
                "write() expects a string in text mode.",
                "Save a short programming note."
            ),
            example(
                "Append",
                "Appending Text",
                "Add content to an existing file.",
                'open(filename, "a")',
                `with open("practice.txt", "w") as f:
    f.write("Python")

with open("practice.txt", "a") as f:
    f.write("\\nJava")

with open("practice.txt") as f:
    print(f.read())`,
                `Python
Java`,
                "Append mode adds text after existing content.",
                "Use a newline when separate lines are required.",
                "Append another subject."
            ),
            example(
                "writelines()",
                "Writing Multiple Lines",
                "Write a collection of strings.",
                "file.writelines(lines)",
                `with open("practice.txt", "w") as f:
    f.writelines(["Python\\n", "Java\\n"])

with open("practice.txt") as f:
    print(f.read(), end="")`,
                `Python
Java`,
                "Each string is written in sequence.",
                "writelines() does not automatically insert newlines.",
                "Write five subject names."
            )
        ],
        "What is the difference between write and append modes?"
    ),

    lesson(
        "file-modes",
        files,
        "File Modes and Binary Files",
        "File modes determine whether data is read, written or appended as text or bytes.",
        [
            "r reads existing files.",
            "w writes and truncates.",
            "a appends.",
            "x creates a new file exclusively.",
            "b enables binary mode."
        ],
        [
            example(
                "Binary",
                "Binary File Operations",
                "Write and read bytes.",
                'open(filename, "wb")',
                `with open("practice.bin", "wb") as f:
    f.write(b"Python")

with open("practice.bin", "rb") as f:
    print(f.read())`,
                "b'Python'",
                "Binary mode stores and retrieves bytes.",
                "Do not write ordinary strings directly in binary mode.",
                "Write a short byte sequence."
            )
        ],
        "Explain common file modes."
    ),

    lesson(
        "file-context",
        files,
        "Context Managers and File Position",
        "Context managers close files automatically, while seek and tell manage file position.",
        [
            "with handles resource cleanup.",
            "tell() reports the current position.",
            "seek() changes the position."
        ],
        [
            example(
                "with",
                "Automatic File Closing",
                "Use a context manager.",
                "with open(filename) as f:",
                `with open("practice.txt", "w") as f:
    f.write("Hello")

print(f.closed)`,
                "True",
                "The context manager closes the file after the block.",
                "Do not use a closed file for reading or writing.",
                "Write a file using with."
            ),
            example(
                "seek()",
                "Changing File Position",
                "Move to a specific byte position.",
                "file.seek(position)",
                `with open("practice.bin", "wb") as f:
    f.write(b"Python")

with open("practice.bin", "rb") as f:
    f.seek(2)
    print(f.read())`,
                "b'thon'",
                "Reading begins at byte position two.",
                "Text-mode seeking has additional restrictions.",
                "Read from byte position three."
            ),
            example(
                "tell()",
                "Current File Position",
                "Inspect the current byte position.",
                "file.tell()",
                `with open("practice.bin", "wb") as f:
    f.write(b"Python")

with open("practice.bin", "rb") as f:
    f.read(3)
    print(f.tell())`,
                "3",
                "Reading three bytes advances the position.",
                "Text-mode tell() values are not always simple character indexes.",
                "Read four bytes and inspect the position."
            )
        ],
        "Why is with preferred for file handling?"
    ),

    lesson(
        "file-csv",
        files,
        "CSV File Handling",
        "CSV files represent tabular information.",
        [
            "csv.writer writes rows.",
            "csv.reader reads rows.",
            "newline='' is recommended for CSV files."
        ],
        [
            example(
                "CSV Write",
                "Writing CSV Records",
                "Save student records.",
                "csv.writer(file)",
                `import csv

with open("students.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Name", "Marks"])
    writer.writerow(["Ravi", 90])

print("CSV saved")`,
                "CSV saved",
                "The writer stores values as CSV rows.",
                "Use a dedicated practice CSV file.",
                "Save three student records."
            ),
            example(
                "CSV Read",
                "Reading CSV Records",
                "Read rows from a CSV file.",
                "csv.reader(file)",
                `import csv
import io

data = io.StringIO("Name,Marks\\nRavi,90")

for row in csv.reader(data):
    print(row)`,
                `['Name', 'Marks']
['Ravi', '90']`,
                "Each row is returned as a list of strings.",
                "Numeric fields require conversion when needed.",
                "Read a CSV containing product records."
            )
        ],
        "What is a CSV file?"
    ),

    lesson(
        "file-json",
        files,
        "JSON File Handling",
        "JSON represents structured data in a portable text format.",
        [
            "json.dumps converts data to JSON text.",
            "json.loads parses JSON text.",
            "json.dump and json.load work with files."
        ],
        [
            example(
                "dumps()",
                "Python to JSON",
                "Serialize a dictionary.",
                "json.dumps(data)",
                `import json

student = {"name": "Ravi", "marks": 90}

print(json.dumps(student))`,
                '{"name": "Ravi", "marks": 90}',
                "The dictionary becomes JSON text.",
                "Not every Python object is JSON serializable.",
                "Convert a product dictionary to JSON."
            ),
            example(
                "loads()",
                "JSON to Python",
                "Parse JSON text.",
                "json.loads(text)",
                `import json

data = '{"name": "Ravi", "marks": 90}'
student = json.loads(data)

print(student["name"])`,
                "Ravi",
                "The JSON string becomes a Python dictionary.",
                "JSON property names require double quotes.",
                "Parse a JSON product record."
            ),
            example(
                "dump/load",
                "Saving and Reading JSON Files",
                "Store structured data in a file.",
                "json.dump(data, file)",
                `import json

with open("practice.json", "w") as f:
    json.dump({"marks": 90}, f)

with open("practice.json") as f:
    data = json.load(f)

print(data["marks"])`,
                "90",
                "The object is serialized and then reconstructed.",
                "Invalid JSON raises JSONDecodeError.",
                "Save and retrieve student information."
            )
        ],
        "Differentiate dump(), dumps(), load() and loads()."
    )
];

// =============================================
// CHAPTER 15: MODULES AND PACKAGES
// =============================================

const modules = "Modules and Packages";

const moduleLessons = [

    lesson(
        "module-intro",
        modules,
        "Introduction to Modules",
        "A module contains reusable Python definitions and statements.",
        [
            "Modules organize code.",
            "import loads a module.",
            "Modules provide reusable functionality."
        ],
        [
            example(
                "import",
                "Importing a Module",
                "Use the math module.",
                "import module_name",
                `import math

print(math.sqrt(25))`,
                "5.0",
                "The imported module provides sqrt().",
                "Do not name your own file math.py.",
                "Calculate the square root of 81."
            ),
            example(
                "from",
                "Selective Import",
                "Import one function.",
                "from module import function",
                `from math import factorial

print(factorial(5))`,
                "120",
                "factorial is imported directly into the namespace.",
                "Avoid unnecessary wildcard imports.",
                "Import ceil from math."
            ),
            example(
                "as",
                "Import Alias",
                "Give a module a shorter name.",
                "import module as alias",
                `import math as m

print(m.pow(2, 3))`,
                "8.0",
                "The alias m refers to the math module.",
                "Use the correct alias after importing.",
                "Import statistics using an alias."
            )
        ],
        "What is a Python module?",
        "Beginner"
    ),

    lesson(
        "module-custom",
        modules,
        "Creating Custom Modules",
        "Custom modules allow functions to be shared between Python files.",
        [
            "Create a Python source file.",
            "Define reusable functions.",
            "Import the module from another file."
        ],
        [
            example(
                "Custom",
                "Reusable Custom Module",
                "Create and import a practice module.",
                "import cb_practice_math",
                `from pathlib import Path

Path("cb_practice_math.py").write_text(
    "def add(a, b):\\n    return a + b\\n",
    encoding="utf-8"
)

import cb_practice_math

print(cb_practice_math.add(10, 20))`,
                "30",
                "A practice module is created and imported.",
                "Run this in a dedicated practice folder.",
                "Create a module containing subtraction."
            )
        ],
        "How do you create a custom module?"
    ),

    lesson(
        "module-math",
        modules,
        "Math and Statistics Modules",
        "Standard library modules provide mathematical and statistical operations.",
        [
            "math provides mathematical functions.",
            "statistics provides descriptive statistics.",
            "These modules require no external installation."
        ],
        [
            example(
                "math",
                "Mathematical Functions",
                "Use common math operations.",
                "math.function(value)",
                `import math

print(math.sqrt(36))
print(math.ceil(4.2))
print(math.floor(4.8))
print(math.factorial(5))
print(math.gcd(12, 18))`,
                `6.0
5
4
120
6`,
                "Each function performs a mathematical calculation.",
                "Check valid input domains.",
                "Practice five math functions."
            ),
            example(
                "statistics",
                "Statistical Functions",
                "Calculate mean, median and mode.",
                "statistics.mean(data)",
                `import statistics as s

data = [10, 20, 20, 30, 40]

print(s.mean(data))
print(s.median(data))
print(s.mode(data))`,
                `24
20
20`,
                "The functions summarize the supplied data.",
                "Empty data may raise StatisticsError.",
                "Analyze five student marks."
            )
        ],
        "What is the purpose of the math module?"
    ),

    lesson(
        "module-datetime-random",
        modules,
        "Datetime and Random Modules",
        "These modules support date calculations and pseudorandom operations.",
        [
            "datetime represents dates and times.",
            "timedelta represents durations.",
            "random supports pseudorandom selection."
        ],
        [
            example(
                "datetime",
                "Date Formatting",
                "Format a fixed date.",
                "date.strftime(format)",
                `from datetime import date

d = date(2026, 12, 20)

print(d.strftime("%d-%m-%Y"))`,
                "20-12-2026",
                "The format string controls date presentation.",
                "Use valid date values.",
                "Display a date in YYYY/MM/DD format."
            ),
            example(
                "timedelta",
                "Date Arithmetic",
                "Add days to a date.",
                "date + timedelta(days=n)",
                `from datetime import date, timedelta

d = date(2026, 12, 20)

print(d + timedelta(days=5))`,
                "2026-12-25",
                "The duration advances the date by five days.",
                "Use timedelta for date arithmetic.",
                "Calculate a date seven days later."
            ),
            example(
                "random",
                "Random Number Selection",
                "Generate a bounded random integer.",
                "random.randint(a, b)",
                `import random

number = random.randint(1, 10)

print(1 <= number <= 10)`,
                "True",
                "The selected integer is within the inclusive bounds.",
                "random is not intended for cryptographic security.",
                "Choose a random item from a list."
            )
        ],
        "What is the difference between date and timedelta?"
    ),

    lesson(
        "module-packages",
        modules,
        "Python Packages",
        "Packages organize related modules into namespaces.",
        [
            "Packages group modules.",
            "__init__.py identifies a regular package.",
            "Packages support structured imports."
        ],
        [
            example(
                "Package",
                "Importing a Package Module",
                "Use a module inside a standard package.",
                "from package.module import name",
                `from urllib.parse import urlparse

result = urlparse("https://example.com/docs")

print(result.scheme)
print(result.netloc)
print(result.path)`,
                `https
example.com
/docs`,
                "The package module parses a URL into components without making a network request.",
                "Parsing a URL does not verify the website.",
                "Parse another example URL."
            )
        ],
        "What is the difference between a module and a package?"
    ),

    lesson(
        "module-main",
        modules,
        "Main Guard and Module Inspection",
        "The main guard separates direct execution from module imports.",
        [
            "__name__ identifies the module context.",
            "__main__ identifies direct execution.",
            "dir() lists accessible attribute names."
        ],
        [
            example(
                "__main__",
                "Main Guard",
                "Run code only during direct execution.",
                'if __name__ == "__main__":',
                `def main():
    print("Program started")

if __name__ == "__main__":
    main()`,
                "Program started",
                "The main function runs when the file is executed directly.",
                "Imported modules normally have a different __name__.",
                "Create a main function for a calculator."
            ),
            example(
                "dir()",
                "Inspecting a Module",
                "Check available names.",
                "dir(module)",
                `import math

print("sqrt" in dir(math))
print("factorial" in dir(math))`,
                `True
True`,
                "The module exposes both function names.",
                "dir() is not a complete API documentation replacement.",
                "Inspect the statistics module."
            )
        ],
        "Why is the main guard used?"
    )
];

// =============================================
// CHAPTER 16: ADVANCED PYTHON
// =============================================

const advanced = "Advanced Python";

const advancedLessons = [

    lesson(
        "advanced-iterators",
        advanced,
        "Iterators",
        "An iterator provides elements one at a time.",
        [
            "iter() obtains an iterator.",
            "next() retrieves the next value.",
            "Exhausted iterators raise StopIteration."
        ],
        [
            example(
                "iter()",
                "Creating an Iterator",
                "Iterate over a list manually.",
                "iter(iterable)",
                `numbers = iter([10, 20, 30])

print(next(numbers))
print(next(numbers))
print(next(numbers))`,
                `10
20
30`,
                "Each next call advances the iterator.",
                "An exhausted iterator cannot provide more values.",
                "Create an iterator from a tuple."
            )
        ],
        "Differentiate iterable and iterator."
    ),

    lesson(
        "advanced-generators",
        advanced,
        "Generators and Yield",
        "Generators produce values lazily using yield.",
        [
            "yield suspends execution.",
            "Generators retain execution state.",
            "Generators can reduce memory usage."
        ],
        [
            example(
                "yield",
                "Generator Function",
                "Generate numbers lazily.",
                "yield value",
                `def numbers():
    for i in range(1, 4):
        yield i

for value in numbers():
    print(value)`,
                `1
2
3`,
                "Each yield produces one value.",
                "A generator is consumed as it is iterated.",
                "Generate squares using yield."
            ),
            example(
                "Expression",
                "Generator Expression",
                "Create a compact generator.",
                "(expression for item in iterable)",
                `squares = (x ** 2 for x in range(1, 4))

print(next(squares))
print(list(squares))`,
                `1
[4, 9]`,
                "The first value is consumed before the remaining values are collected.",
                "Generator expressions do not create lists immediately.",
                "Generate cubes lazily."
            )
        ],
        "What is the difference between yield and return?"
    ),

    lesson(
        "advanced-decorators",
        advanced,
        "Decorators",
        "Decorators wrap or transform functions and classes.",
        [
            "Decorators receive callable objects.",
            "A wrapper can extend behavior.",
            "The @ syntax applies a decorator."
        ],
        [
            example(
                "@",
                "Function Decorator",
                "Add behavior around a function.",
                "@decorator",
                `from functools import wraps

def decorate(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("Before")
        result = func(*args, **kwargs)
        print("After")
        return result

    return wrapper

@decorate
def greet():
    print("Hello")

greet()`,
                `Before
Hello
After`,
                "The wrapper executes around the original function.",
                "Preserve return values and metadata when appropriate.",
                "Create a decorator displaying a welcome message."
            )
        ],
        "What is a decorator?",
        "Advanced"
    ),

    lesson(
        "advanced-closures",
        advanced,
        "Closures",
        "A closure retains access to variables from its enclosing scope.",
        [
            "Closures use nested functions.",
            "Enclosing bindings remain accessible.",
            "Closures support function factories."
        ],
        [
            example(
                "Closure",
                "Function Factory",
                "Create customized addition functions.",
                "return inner",
                `def make_adder(amount):
    def add(number):
        return number + amount

    return add

add_five = make_adder(5)

print(add_five(10))`,
                "15",
                "The returned function retains access to amount.",
                "Closures capture bindings rather than always copying values.",
                "Create a multiplier closure."
            )
        ],
        "Explain a closure."
    ),

    lesson(
        "advanced-comprehensions",
        advanced,
        "Advanced Comprehensions",
        "Comprehensions construct collections using expressions and conditions.",
        [
            "Lists use square brackets.",
            "Sets use curly braces.",
            "Dictionaries use key-value expressions."
        ],
        [
            example(
                "Nested",
                "Nested List Comprehension",
                "Flatten a nested list.",
                "[x for row in matrix for x in row]",
                `matrix = [[1, 2], [3, 4]]

result = [
    x for row in matrix
    for x in row
]

print(result)`,
                "[1, 2, 3, 4]",
                "The nested loops visit each inner element.",
                "Keep the loop order correct.",
                "Flatten a three-row matrix."
            ),
            example(
                "Conditional",
                "Conditional Comprehension",
                "Transform values conditionally.",
                "[a if condition else b for x in data]",
                `numbers = [1, 2, 3, 4]

result = [
    "Even" if x % 2 == 0 else "Odd"
    for x in numbers
]

print(result)`,
                "['Odd', 'Even', 'Odd', 'Even']",
                "Each number is converted into a label.",
                "Do not confuse conditional expressions with filtering.",
                "Label positive and negative numbers."
            )
        ],
        "Explain nested comprehensions."
    ),

    lesson(
        "advanced-collections",
        advanced,
        "Collections Module",
        "The collections module provides specialized container types.",
        [
            "Counter counts occurrences.",
            "defaultdict supplies missing values.",
            "deque supports efficient operations at both ends.",
            "namedtuple creates named tuple fields."
        ],
        [
            example(
                "Counter",
                "Frequency Counting",
                "Count repeated characters.",
                "Counter(iterable)",
                `from collections import Counter

count = Counter("banana")

print(count["a"])
print(count["n"])`,
                `3
2`,
                "Counter stores occurrence counts.",
                "Missing Counter keys return zero.",
                "Count characters in a word."
            ),
            example(
                "defaultdict",
                "Default Dictionary",
                "Automatically initialize missing entries.",
                "defaultdict(factory)",
                `from collections import defaultdict

data = defaultdict(int)
data["Python"] += 1

print(data["Python"])
print(data["Java"])`,
                `1
0`,
                "The int factory supplies zero for missing keys.",
                "The factory must be callable or None.",
                "Count subject occurrences."
            ),
            example(
                "deque",
                "Double-Ended Queue",
                "Insert and remove values at both ends.",
                "deque(iterable)",
                `from collections import deque

q = deque([10, 20])
q.appendleft(5)
q.append(30)

print(list(q))
print(q.popleft())`,
                `[5, 10, 20, 30]
5`,
                "The deque supports operations at either end.",
                "Removing from an empty deque raises IndexError.",
                "Implement a simple queue."
            ),
            example(
                "namedtuple",
                "Named Tuple",
                "Access tuple fields using names.",
                "namedtuple(name, fields)",
                `from collections import namedtuple

Student = namedtuple("Student", ["name", "marks"])

s = Student("Ravi", 90)

print(s.name)
print(s.marks)`,
                `Ravi
90`,
                "The generated tuple class exposes named fields.",
                "Named tuples are immutable.",
                "Create a named tuple for a product."
            )
        ],
        "Explain Counter, defaultdict and deque."
    ),

    lesson(
        "advanced-itertools",
        advanced,
        "Itertools Module",
        "itertools provides efficient iterator-building tools.",
        [
            "chain combines iterables.",
            "combinations selects unordered groups.",
            "permutations produces ordered arrangements.",
            "product computes Cartesian products."
        ],
        [
            example(
                "chain()",
                "Combining Iterables",
                "Join multiple iterables.",
                "chain(a, b)",
                `from itertools import chain

print(list(chain([1, 2], [3, 4])))`,
                "[1, 2, 3, 4]",
                "The iterator visits each iterable sequentially.",
                "chain does not sort values.",
                "Combine three lists."
            ),
            example(
                "combinations()",
                "Combinations",
                "Select pairs without ordering.",
                "combinations(data, r)",
                `from itertools import combinations

print(list(combinations([1, 2, 3], 2)))`,
                "[(1, 2), (1, 3), (2, 3)]",
                "Each pair is selected according to input positions.",
                "Combinations do not include every ordering.",
                "Generate groups of three."
            ),
            example(
                "permutations()",
                "Permutations",
                "Generate ordered arrangements.",
                "permutations(data, r)",
                `from itertools import permutations

print(list(permutations([1, 2], 2)))`,
                "[(1, 2), (2, 1)]",
                "Different orders produce different arrangements.",
                "The number of permutations grows rapidly.",
                "Generate permutations of three letters."
            ),
            example(
                "product()",
                "Cartesian Product",
                "Generate all cross-collection pairs.",
                "product(a, b)",
                `from itertools import product

print(list(product([1, 2], ["A", "B"])))`,
                "[(1, 'A'), (1, 'B'), (2, 'A'), (2, 'B')]",
                "Every element of the first iterable is paired with every element of the second.",
                "Large products can generate many results.",
                "Combine two small sets of options."
            )
        ],
        "Differentiate combinations and permutations."
    ),

    lesson(
        "advanced-functools",
        advanced,
        "Functools Module",
        "functools provides tools for working with callable objects.",
        [
            "partial fixes selected arguments.",
            "lru_cache caches function results.",
            "wraps preserves wrapper metadata."
        ],
        [
            example(
                "partial()",
                "Partial Functions",
                "Preconfigure function arguments.",
                "partial(function, argument)",
                `from functools import partial

def multiply(a, b):
    return a * b

double = partial(multiply, 2)

print(double(10))`,
                "20",
                "The first argument is fixed to two.",
                "The remaining arguments must still be supplied.",
                "Create a triple function."
            ),
            example(
                "lru_cache",
                "Caching Function Results",
                "Reuse previously calculated results.",
                "@lru_cache(maxsize=None)",
                `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1:
        return n

    return fib(n - 1) + fib(n - 2)

print(fib(10))`,
                "55",
                "Previously calculated Fibonacci values are reused.",
                "Cached arguments must be hashable.",
                "Compare cached and uncached Fibonacci."
            )
        ],
        "How does function caching improve performance?"
    ),

    lesson(
        "advanced-dataclasses",
        advanced,
        "Dataclasses and Type Hints",
        "Dataclasses simplify data-oriented classes, while type hints document expected types.",
        [
            "@dataclass generates common methods.",
            "Type annotations describe expected types.",
            "Annotations are not automatic runtime validation."
        ],
        [
            example(
                "@dataclass",
                "Creating a Dataclass",
                "Define a structured record.",
                "@dataclass",
                `from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: int

print(Student("Ravi", 90))`,
                "Student(name='Ravi', marks=90)",
                "The decorator generates initialization and representation methods.",
                "Mutable defaults require appropriate default factories.",
                "Create a Product dataclass."
            ),
            example(
                "Type Hints",
                "Annotated Function",
                "Document parameter and return types.",
                "def function(a: int) -> int:",
                `def square(number: int) -> int:
    return number ** 2

print(square(5))`,
                "25",
                "Annotations describe the intended input and output types.",
                "Python does not automatically enforce ordinary annotations.",
                "Annotate an addition function."
            )
        ],
        "What are the advantages of dataclasses?"
    ),

    lesson(
        "advanced-context",
        advanced,
        "Custom Context Managers",
        "Context managers manage setup and cleanup around a block.",
        [
            "__enter__ performs setup.",
            "__exit__ performs cleanup.",
            "contextmanager supports generator-based contexts."
        ],
        [
            example(
                "Context",
                "Custom Context Manager",
                "Demonstrate setup and cleanup.",
                "with context:",
                `from contextlib import contextmanager

@contextmanager
def session():
    print("Start")

    try:
        yield
    finally:
        print("Finish")

with session():
    print("Working")`,
                `Start
Working
Finish`,
                "The context manager executes setup before the block and cleanup afterward.",
                "Use finally when cleanup must happen after errors.",
                "Create a context manager for a practice resource."
            )
        ],
        "How does a context manager work?",
        "Advanced"
    )
];

// =============================================
// CHAPTER 17: REGULAR EXPRESSIONS
// =============================================

const regex = "Regular Expressions";

const regexLessons = [

    lesson(
        "regex-intro",
        regex,
        "Introduction to Regular Expressions",
        "Regular expressions describe patterns used to search text.",
        [
            "The re module supports regular expressions.",
            "Patterns describe matching rules.",
            "Raw strings are useful for patterns."
        ],
        [
            example(
                "search()",
                "Searching for a Pattern",
                "Find a matching word.",
                "re.search(pattern, text)",
                `import re

result = re.search(r"Python", "Learn Python")

print(result.group())`,
                "Python",
                "The first matching substring is returned.",
                "search() returns None when no match exists.",
                "Search for a subject in a sentence."
            ),
            example(
                "match()",
                "Matching from the Beginning",
                "Check the start of a string.",
                "re.match(pattern, text)",
                `import re

print(bool(re.match(r"Python", "Python Course")))
print(bool(re.match(r"Python", "Learn Python")))`,
                `True
False`,
                "match() checks from the beginning.",
                "Use search() for matches elsewhere in the text.",
                "Compare match() and search()."
            )
        ],
        "Differentiate match() and search().",
        "Beginner"
    ),

    lesson(
        "regex-patterns",
        regex,
        "Metacharacters and Quantifiers",
        "Special regex symbols describe character classes and repetition.",
        [
            "\\d matches digits.",
            "\\w matches word characters.",
            "+ matches one or more repetitions.",
            "* matches zero or more repetitions.",
            "? matches zero or one repetition."
        ],
        [
            example(
                "\\d",
                "Digit Pattern",
                "Extract numeric groups.",
                'r"\\d+"',
                `import re

print(re.findall(r"\\d+", "A10 B20 C30"))`,
                "['10', '20', '30']",
                "The pattern matches consecutive digits.",
                "Use raw strings for backslash patterns.",
                "Extract marks from a sentence."
            ),
            example(
                "\\w",
                "Word Character Pattern",
                "Extract word groups.",
                'r"\\w+"',
                `import re

print(re.findall(r"\\w+", "Hello, Python!"))`,
                "['Hello', 'Python']",
                "The pattern matches groups of word characters.",
                "Word characters include digits and underscores.",
                "Extract words from a short paragraph."
            ),
            example(
                "{n}",
                "Fixed Repetition",
                "Match a fixed number of digits.",
                'r"\\d{4}"',
                `import re

print(re.findall(r"\\d{4}", "Years: 2025 and 2026"))`,
                "['2025', '2026']",
                "Each match contains exactly four digits.",
                "Use boundaries when matching complete numeric tokens.",
                "Find three-digit groups."
            )
        ],
        "What are regex quantifiers?"
    ),

    lesson(
        "regex-methods",
        regex,
        "Regular Expression Methods",
        "Regex methods support extraction, splitting and replacement.",
        [
            "findall returns all matches.",
            "split divides text using a pattern.",
            "sub replaces matches.",
            "finditer returns match objects."
        ],
        [
            example(
                "findall()",
                "Finding All Matches",
                "Extract every number.",
                "re.findall(pattern, text)",
                `import re

print(re.findall(r"\\d+", "10 apples and 20 oranges"))`,
                "['10', '20']",
                "All matching numeric groups are returned.",
                "Capturing groups can change the result structure.",
                "Extract all numbers from a string."
            ),
            example(
                "split()",
                "Pattern-Based Splitting",
                "Split on commas or spaces.",
                "re.split(pattern, text)",
                `import re

print(re.split(r"[, ]+", "Python, Java SQL"))`,
                "['Python', 'Java', 'SQL']",
                "Matching separators divide the string.",
                "Leading or trailing separators may create empty elements.",
                "Split a comma-separated subject list."
            ),
            example(
                "sub()",
                "Pattern Replacement",
                "Replace numeric groups.",
                "re.sub(pattern, replacement, text)",
                `import re

print(re.sub(r"\\d+", "X", "A123 B456"))`,
                "AX BX",
                "Each digit group is replaced with X.",
                "Replacement strings can have special escape behavior.",
                "Replace repeated spaces with one space."
            ),
            example(
                "finditer()",
                "Iterating Over Matches",
                "Inspect match positions.",
                "re.finditer(pattern, text)",
                `import re

for match in re.finditer(r"\\d+", "A10 B20"):
    print(match.group(), match.start())`,
                `10 1
20 5`,
                "Each match object provides text and position.",
                "finditer returns an iterator.",
                "Display the positions of all words."
            )
        ],
        "Explain findall(), split() and sub()."
    ),

    lesson(
        "regex-groups",
        regex,
        "Groups and Compiled Patterns",
        "Groups capture parts of matches, while compiled patterns support reuse.",
        [
            "Parentheses create capturing groups.",
            "group() retrieves captured text.",
            "compile() creates a pattern object."
        ],
        [
            example(
                "Groups",
                "Capturing Groups",
                "Extract parts of a date.",
                "match.group(number)",
                `import re

m = re.fullmatch(
    r"(\\d{2})-(\\d{2})-(\\d{4})",
    "20-12-2026"
)

print(m.group(1))
print(m.group(2))
print(m.group(3))`,
                `20
12
2026`,
                "Each group captures a separate date component.",
                "Pattern matching alone does not validate real calendar dates.",
                "Extract year, month and day."
            ),
            example(
                "compile()",
                "Compiled Pattern",
                "Reuse a pattern.",
                "re.compile(pattern)",
                `import re

pattern = re.compile(r"\\d+")

print(pattern.findall("A10 B20"))
print(pattern.findall("C30"))`,
                `['10', '20']
['30']`,
                "The same compiled pattern processes different strings.",
                "Choose the correct pattern flags.",
                "Compile a word-matching pattern."
            )
        ],
        "What is a capturing group?"
    ),

    lesson(
        "regex-validation",
        regex,
        "Regular Expression Validation",
        "Regular expressions can check whether text follows a specified format.",
        [
            "fullmatch checks the entire string.",
            "Character classes restrict accepted characters.",
            "Format validation has limitations."
        ],
        [
            example(
                "fullmatch()",
                "Student ID Validation",
                "Check a simple student ID format.",
                "re.fullmatch(pattern, text)",
                `import re

pattern = r"CSE[0-9]{3}"

print(bool(re.fullmatch(pattern, "CSE101")))
print(bool(re.fullmatch(pattern, "ABC101")))`,
                `True
False`,
                "Only strings matching the complete format are accepted.",
                "Format validation does not verify whether an ID exists.",
                "Validate an ID beginning with ECE."
            ),
            example(
                "Email Format",
                "Basic Email Format Check",
                "Check a simplified email structure.",
                "re.fullmatch(pattern, text)",
                `import re

pattern = r"[^@\\s]+@[^@\\s]+\\.[^@\\s]+"

print(bool(re.fullmatch(pattern, "a@example.com")))
print(bool(re.fullmatch(pattern, "invalid")))`,
                `True
False`,
                "The pattern checks a simplified address structure.",
                "This is not complete email validation.",
                "Test several example email formats."
            )
        ],
        "Why is fullmatch useful for validation?"
    )
];

// =============================================
// CHAPTER 18: MULTITHREADING AND MULTIPROCESSING
// =============================================

const threading = "Multithreading and Multiprocessing";

const threadingLessons = [

    lesson(
        "thread-intro",
        threading,
        "Introduction to Threads",
        "Threads allow multiple execution flows within a process.",
        [
            "Threads share process memory.",
            "start() begins a thread.",
            "join() waits for completion."
        ],
        [
            example(
                "Thread",
                "Creating a Thread",
                "Execute a function in a thread.",
                "threading.Thread(target=function)",
                `import threading

def task():
    print("Thread running")

t = threading.Thread(target=task)
t.start()
t.join()

print("Completed")`,
                `Thread running
Completed`,
                "The main thread waits for the worker to finish.",
                "Do not call the target while assigning it.",
                "Create a thread that displays a message."
            )
        ],
        "What is a thread?"
    ),

    lesson(
        "thread-arguments",
        threading,
        "Thread Arguments and Multiple Threads",
        "Threads can receive arguments and execute separate tasks.",
        [
            "args supplies positional arguments.",
            "kwargs supplies keyword arguments.",
            "Execution order may vary."
        ],
        [
            example(
                "args",
                "Passing Thread Arguments",
                "Supply a value to a worker.",
                "Thread(target=task, args=(value,))",
                `import threading

def task(name):
    print("Hello", name)

t = threading.Thread(
    target=task,
    args=("Ravi",)
)

t.start()
t.join()`,
                "Hello Ravi",
                "The argument tuple supplies the worker's parameter.",
                "A single-element tuple needs a comma.",
                "Pass a number to a worker."
            ),
            example(
                "Multiple",
                "Multiple Threads",
                "Execute two workers.",
                "thread.start()",
                `import threading

results = []

def task(value):
    results.append(value ** 2)

threads = [
    threading.Thread(target=task, args=(n,))
    for n in [2, 3]
]

for t in threads:
    t.start()

for t in threads:
    t.join()

print(sorted(results))`,
                "[4, 9]",
                "Both workers finish before the results are displayed.",
                "Do not assume thread execution order.",
                "Create three workers."
            )
        ],
        "How are arguments passed to threads?"
    ),

    lesson(
        "thread-lock",
        threading,
        "Thread Synchronization",
        "Synchronization coordinates access to shared state.",
        [
            "Locks protect critical sections.",
            "Shared updates can create race conditions.",
            "Context managers release locks automatically."
        ],
        [
            example(
                "Lock",
                "Using a Thread Lock",
                "Protect a shared counter.",
                "with lock:",
                `import threading

lock = threading.Lock()
count = 0

def task():
    global count

    for _ in range(100):
        with lock:
            count += 1

a = threading.Thread(target=task)
b = threading.Thread(target=task)

a.start()
b.start()

a.join()
b.join()

print(count)`,
                "200",
                "The lock protects each counter update.",
                "Avoid unnecessary nested locking.",
                "Protect a shared total using a lock."
            )
        ],
        "What is a race condition?",
        "Advanced"
    ),

    lesson(
        "thread-queue",
        threading,
        "Thread Communication with Queues",
        "Queues provide synchronized communication between threads.",
        [
            "put() inserts a value.",
            "get() retrieves a value.",
            "Queue supports synchronized access."
        ],
        [
            example(
                "Queue",
                "Producer and Consumer",
                "Transfer a value through a queue.",
                "queue.Queue()",
                `from queue import Queue
import threading

q = Queue()

def producer():
    q.put("Python")

t = threading.Thread(target=producer)
t.start()
t.join()

print(q.get())`,
                "Python",
                "The producer inserts a value that the main thread retrieves.",
                "get() may block when the queue is empty.",
                "Transfer three numbers using a queue."
            )
        ],
        "Why are queues useful in threading?"
    ),

    lesson(
        "process-intro",
        threading,
        "Multiprocessing",
        "Multiprocessing uses separate processes that normally have independent memory.",
        [
            "Processes can execute independently.",
            "Process pools distribute tasks.",
            "Windows requires safe main-module handling."
        ],
        [
            example(
                "Process",
                "Creating a Process",
                "Run a worker in another process.",
                "multiprocessing.Process(target=task)",
                `from multiprocessing import Process

def task():
    print("Process running")

if __name__ == "__main__":
    p = Process(target=task)
    p.start()
    p.join()

    print("Completed")`,
                `Process running
Completed`,
                "A separate process executes the worker.",
                "Save this as a Python file and retain the main guard on Windows.",
                "Create a process that displays a number."
            ),
            example(
                "Pool",
                "Multiprocessing Pool",
                "Distribute calculations to workers.",
                "Pool(processes=n)",
                `from multiprocessing import Pool

def square(n):
    return n ** 2

if __name__ == "__main__":
    with Pool(2) as pool:
        result = pool.map(square, [1, 2, 3])

    print(result)`,
                "[1, 4, 9]",
                "The pool distributes calculations and returns results in input order.",
                "Run multiprocessing examples as standalone scripts.",
                "Calculate cubes using a process pool."
            )
        ],
        "Differentiate processes and threads.",
        "Advanced"
    ),

    lesson(
        "thread-executors",
        threading,
        "Concurrent Futures and GIL",
        "Executors simplify task scheduling and result collection.",
        [
            "ThreadPoolExecutor manages worker threads.",
            "ProcessPoolExecutor manages worker processes.",
            "The GIL affects CPU-bound Python threads in standard GIL-enabled CPython builds."
        ],
        [
            example(
                "ThreadPool",
                "Thread Pool Executor",
                "Schedule tasks using a thread pool.",
                "ThreadPoolExecutor(max_workers=n)",
                `from concurrent.futures import ThreadPoolExecutor

def square(n):
    return n ** 2

with ThreadPoolExecutor(max_workers=2) as executor:
    result = list(executor.map(square, [1, 2, 3]))

print(result)`,
                "[1, 4, 9]",
                "The executor schedules tasks and collects ordered results.",
                "Threads do not always improve CPU-bound performance.",
                "Process a list using a thread pool."
            ),
            example(
                "Future",
                "Retrieving a Future Result",
                "Submit an individual task.",
                "executor.submit(function, argument)",
                `from concurrent.futures import ThreadPoolExecutor

def square(n):
    return n ** 2

with ThreadPoolExecutor() as executor:
    future = executor.submit(square, 5)
    print(future.result())`,
                "25",
                "The future represents the scheduled task and its result.",
                "result() may wait and propagate worker exceptions.",
                "Submit two addition tasks."
            )
        ],
        "What is the Global Interpreter Lock?",
        "Advanced"
    )
];

// =============================================
// CHAPTER 19: DATABASE CONNECTIVITY
// =============================================

const database = "Database Connectivity";

const databaseLessons = [

    lesson(
        "db-intro",
        database,
        "Database Connectivity Fundamentals",
        "Python can connect to databases to store and retrieve structured records.",
        [
            "SQLite is included in Python.",
            "A connection manages database access.",
            "SQL statements operate on records."
        ],
        [
            example(
                "connect()",
                "SQLite Connection",
                "Connect to a temporary in-memory database.",
                "sqlite3.connect(database)",
                `import sqlite3

conn = sqlite3.connect(":memory:")

print("Connected")

conn.close()`,
                "Connected",
                "The database exists in memory during the connection.",
                "In-memory data disappears when the connection closes.",
                "Connect to a new practice database."
            )
        ],
        "What is database connectivity?",
        "Beginner"
    ),

    lesson(
        "db-create",
        database,
        "Creating Tables",
        "CREATE TABLE defines the structure of a database table.",
        [
            "Tables contain rows and columns.",
            "Primary keys identify records.",
            "execute() runs SQL statements."
        ],
        [
            example(
                "CREATE",
                "Creating a Student Table",
                "Define a table structure.",
                "CREATE TABLE table_name (...)",
                `import sqlite3

conn = sqlite3.connect(":memory:")

conn.execute("""
    CREATE TABLE students (
        id INTEGER PRIMARY KEY,
        name TEXT,
        marks INTEGER
    )
""")

print("Table created")
conn.close()`,
                "Table created",
                "The SQL statement defines three columns.",
                "Choose appropriate column types and constraints.",
                "Create a product table."
            )
        ],
        "What is a primary key?"
    ),

    lesson(
        "db-insert",
        database,
        "Inserting Database Records",
        "INSERT statements add rows to a table.",
        [
            "Use parameterized queries.",
            "executemany() inserts multiple records.",
            "commit() saves transaction changes."
        ],
        [
            example(
                "INSERT",
                "Insert One Record",
                "Add a student safely.",
                "INSERT INTO students VALUES (?, ?)",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT, marks INTEGER)")

conn.execute(
    "INSERT INTO students VALUES (?, ?)",
    ("Ravi", 90)
)

conn.commit()

print(conn.execute("SELECT * FROM students").fetchall())
conn.close()`,
                "[('Ravi', 90)]",
                "Placeholders bind values separately from SQL syntax.",
                "Do not build SQL queries by concatenating untrusted input.",
                "Insert a second student."
            ),
            example(
                "executemany()",
                "Insert Multiple Records",
                "Insert several students.",
                "cursor.executemany(sql, records)",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT, marks INTEGER)")

conn.executemany(
    "INSERT INTO students VALUES (?, ?)",
    [("Ravi", 90), ("Anu", 95)]
)

conn.commit()

print(conn.execute("SELECT COUNT(*) FROM students").fetchone()[0])
conn.close()`,
                "2",
                "The same statement is applied to multiple records.",
                "Each record must match the placeholder count.",
                "Insert five product records."
            )
        ],
        "Why should parameterized queries be used?"
    ),

    lesson(
        "db-select",
        database,
        "Retrieving Database Records",
        "SELECT queries retrieve records and support filtering.",
        [
            "SELECT retrieves columns.",
            "WHERE filters rows.",
            "fetchone() returns one row.",
            "fetchall() returns remaining rows."
        ],
        [
            example(
                "SELECT",
                "Retrieving All Records",
                "Read student information.",
                "SELECT * FROM students",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT, marks INTEGER)")

conn.executemany(
    "INSERT INTO students VALUES (?, ?)",
    [("Ravi", 90), ("Anu", 95)]
)

rows = conn.execute(
    "SELECT * FROM students ORDER BY marks"
).fetchall()

for row in rows:
    print(row)

conn.close()`,
                `('Ravi', 90)
('Anu', 95)`,
                "The query returns records ordered by marks.",
                "Without ORDER BY, row order is not guaranteed.",
                "Display students ordered by name."
            ),
            example(
                "WHERE",
                "Filtering Records",
                "Retrieve matching students.",
                "SELECT * FROM students WHERE marks >= ?",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT, marks INTEGER)")

conn.executemany(
    "INSERT INTO students VALUES (?, ?)",
    [("Ravi", 90), ("Anu", 95)]
)

rows = conn.execute(
    "SELECT * FROM students WHERE marks >= ?",
    (95,)
).fetchall()

print(rows)
conn.close()`,
                "[('Anu', 95)]",
                "Only records meeting the condition are returned.",
                "A single parameter tuple needs a comma.",
                "Retrieve students scoring above 80."
            )
        ],
        "Differentiate fetchone() and fetchall()."
    ),

    lesson(
        "db-update-delete",
        database,
        "Updating and Deleting Records",
        "UPDATE modifies records, while DELETE removes selected rows.",
        [
            "UPDATE changes stored values.",
            "DELETE removes records.",
            "WHERE restricts affected rows."
        ],
        [
            example(
                "UPDATE",
                "Updating a Practice Record",
                "Modify a student's marks.",
                "UPDATE students SET marks=? WHERE name=?",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT, marks INTEGER)")
conn.execute("INSERT INTO students VALUES (?, ?)", ("Ravi", 80))

conn.execute(
    "UPDATE students SET marks=? WHERE name=?",
    (95, "Ravi")
)

conn.commit()

print(conn.execute("SELECT * FROM students").fetchall())
conn.close()`,
                "[('Ravi', 95)]",
                "The matching practice record is updated.",
                "Without WHERE, every row may be updated.",
                "Update a practice product price."
            ),
            example(
                "DELETE",
                "Deleting a Practice Record",
                "Remove one matching row.",
                "DELETE FROM students WHERE name=?",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT)")
conn.execute("INSERT INTO students VALUES (?)", ("Ravi",))

conn.execute(
    "DELETE FROM students WHERE name=?",
    ("Ravi",)
)

conn.commit()

print(conn.execute("SELECT * FROM students").fetchall())
conn.close()`,
                "[]",
                "The selected temporary record is removed.",
                "Always verify the WHERE condition.",
                "Delete a selected record from a practice table."
            )
        ],
        "Why is WHERE important in UPDATE and DELETE?"
    ),

    lesson(
        "db-transactions",
        database,
        "Transactions and Database Errors",
        "Transactions group database changes into logical operations.",
        [
            "commit() confirms changes.",
            "rollback() reverses uncommitted changes.",
            "Database constraints protect consistency."
        ],
        [
            example(
                "rollback()",
                "Rolling Back a Transaction",
                "Undo an uncommitted insert.",
                "connection.rollback()",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(name TEXT)")
conn.commit()

conn.execute("INSERT INTO students VALUES (?)", ("Ravi",))
conn.rollback()

print(conn.execute("SELECT * FROM students").fetchall())
conn.close()`,
                "[]",
                "The uncommitted insert is reversed.",
                "Rollback cannot normally undo an already committed transaction.",
                "Compare commit and rollback."
            ),
            example(
                "IntegrityError",
                "Handling Database Constraints",
                "Catch a duplicate primary key error.",
                "except sqlite3.IntegrityError:",
                `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students(id INTEGER PRIMARY KEY)")
conn.execute("INSERT INTO students VALUES (?)", (101,))

try:
    conn.execute("INSERT INTO students VALUES (?)", (101,))
except sqlite3.IntegrityError:
    print("Duplicate ID")

conn.close()`,
                "Duplicate ID",
                "The primary key constraint rejects the duplicate.",
                "Handle database exceptions and transaction state appropriately.",
                "Test a duplicate unique value."
            )
        ],
        "Explain commit and rollback."
    )
];

// =============================================
// CHAPTER 20: PYTHON PRACTICE PROGRAMS
// =============================================

const practice = "Python Practice Programs";

const practiceLessons = [

    lesson(
        "practice-numbers",
        practice,
        "Number-Based Programs",
        "Number programs strengthen arithmetic and control-flow skills.",
        [
            "Use arithmetic operators.",
            "Use loops and conditions.",
            "Validate numeric inputs."
        ],
        [
            example(
                "Armstrong",
                "Armstrong Number",
                "Check whether a number equals the sum of its powered digits.",
                "sum(int(d) ** power for d in digits)",
                `number = 153
digits = str(number)

total = sum(
    int(d) ** len(digits)
    for d in digits
)

print(total == number)`,
                "True",
                "The powered digits sum to 153.",
                "This example assumes a non-negative integer.",
                "Check whether 9474 is an Armstrong number."
            ),
            example(
                "Palindrome",
                "Number Palindrome",
                "Check whether digits read the same in reverse.",
                "str(n) == str(n)[::-1]",
                `number = 121

print(str(number) == str(number)[::-1])`,
                "True",
                "The reversed digits match the original.",
                "Negative numbers include a minus sign.",
                "Check whether 12321 is a palindrome."
            ),
            example(
                "Digit Sum",
                "Sum of Digits",
                "Add individual digits.",
                "sum(int(d) for d in str(n))",
                `number = 12345

print(sum(int(d) for d in str(number)))`,
                "15",
                "Each character is converted into an integer and added.",
                "Handle negative values separately.",
                "Find the digit sum of 9876."
            )
        ],
        "What is an Armstrong number?",
        "Beginner"
    ),

    lesson(
        "practice-patterns",
        practice,
        "Pattern Printing Programs",
        "Nested loops and repetition can generate text patterns.",
        [
            "Outer loops control rows.",
            "Inner loops control columns.",
            "String repetition simplifies patterns."
        ],
        [
            example(
                "Triangle",
                "Star Triangle",
                "Print an increasing triangle.",
                '"*" * row',
                `for i in range(1, 5):
    print("*" * i)`,
                `*
**
***
****`,
                "Each row contains one more star.",
                "Choose the correct range boundaries.",
                "Print a triangle with six rows."
            ),
            example(
                "Pyramid",
                "Centered Pyramid",
                "Print a centered star pattern.",
                '" " * spaces + "*" * stars',
                `n = 4

for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))`,
                `   *
  ***
 *****
*******`,
                "Spaces center each increasing row.",
                "Use odd star counts for this pyramid.",
                "Create a five-row pyramid."
            ),
            example(
                "Numbers",
                "Number Triangle",
                "Print increasing numeric rows.",
                "for j in range(1, i + 1):",
                `for i in range(1, 5):
    print(" ".join(str(j) for j in range(1, i + 1)))`,
                `1
1 2
1 2 3
1 2 3 4`,
                "Each row contains numbers from one through its row index.",
                "Convert integers to strings before join().",
                "Print a six-row number triangle."
            )
        ],
        "How do nested loops generate patterns?",
        "Beginner"
    ),

    lesson(
        "practice-strings",
        practice,
        "String Practice Programs",
        "String programs develop text-processing skills.",
        [
            "Strings support iteration.",
            "Slicing reverses text.",
            "Methods simplify text processing."
        ],
        [
            example(
                "Vowels",
                "Counting Vowels",
                "Count vowels in a string.",
                "char in vowels",
                `text = "Python Programming"

count = sum(
    1 for char in text.lower()
    if char in "aeiou"
)

print(count)`,
                "4",
                "Each matching vowel contributes one to the count.",
                "Convert case when case-insensitive matching is needed.",
                "Count vowels in your name."
            ),
            example(
                "Anagram",
                "Anagram Checker",
                "Check whether two words contain the same characters.",
                "sorted(a) == sorted(b)",
                `a = "listen"
b = "silent"

print(sorted(a) == sorted(b))`,
                "True",
                "Sorting produces the same character sequence.",
                "Normalize spaces and case when required.",
                "Check another pair of words."
            ),
            example(
                "Words",
                "Word Count",
                "Count whitespace-separated words.",
                "len(text.split())",
                `text = "Python is easy to learn"

print(len(text.split()))`,
                "5",
                "split() divides the text into whitespace-separated tokens.",
                "This is a simplified word-counting approach.",
                "Count words in a sentence."
            )
        ],
        "How can anagrams be identified?"
    ),

    lesson(
        "practice-collections",
        practice,
        "Collection Practice Programs",
        "Collections support common searching, sorting and grouping tasks.",
        [
            "Lists preserve order.",
            "Sets remove duplicate values.",
            "Dictionaries associate keys and values."
        ],
        [
            example(
                "Second Largest",
                "Second Largest Distinct Value",
                "Find the second largest unique number.",
                "sorted(set(data))[-2]",
                `numbers = [10, 40, 20, 40, 30]

unique = sorted(set(numbers))

print(unique[-2])`,
                "30",
                "Duplicates are removed before sorting.",
                "At least two distinct values are required.",
                "Find the second smallest distinct value."
            ),
            example(
                "Duplicates",
                "Remove Duplicates Preserving Order",
                "Use dictionary keys to retain first occurrences.",
                "list(dict.fromkeys(data))",
                `numbers = [10, 20, 10, 30, 20]

print(list(dict.fromkeys(numbers)))`,
                "[10, 20, 30]",
                "Unique dictionary keys retain insertion order.",
                "Elements must be hashable.",
                "Remove duplicate names."
            ),
            example(
                "Frequency",
                "Number Frequency",
                "Count repeated numeric values.",
                "Counter(data)",
                `from collections import Counter

numbers = [1, 2, 2, 3, 3, 3]

print(dict(Counter(numbers)))`,
                "{1: 1, 2: 2, 3: 3}",
                "Counter records each value's occurrence count.",
                "Counter requires hashable elements.",
                "Count repeated student marks."
            )
        ],
        "How can duplicates be removed while preserving order?"
    ),

    lesson(
        "practice-search",
        practice,
        "Searching and Sorting Programs",
        "Searching locates values, while sorting arranges collections.",
        [
            "Linear search checks elements sequentially.",
            "Binary search requires sorted data.",
            "Bubble sort compares adjacent elements."
        ],
        [
            example(
                "Linear Search",
                "Linear Search Algorithm",
                "Find a target using sequential comparison.",
                "for i, value in enumerate(data):",
                `def search(data, target):
    for i, value in enumerate(data):
        if value == target:
            return i

    return -1

print(search([10, 20, 30], 20))`,
                "1",
                "The function returns the first matching index.",
                "Use a clear convention for missing values.",
                "Search for an absent number."
            ),
            example(
                "Binary Search",
                "Binary Search Algorithm",
                "Search a sorted collection.",
                "mid = (low + high) // 2",
                `def search(data, target):
    low = 0
    high = len(data) - 1

    while low <= high:
        mid = (low + high) // 2

        if data[mid] == target:
            return mid
        elif data[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1

print(search([10, 20, 30, 40, 50], 40))`,
                "3",
                "Each comparison reduces the search interval.",
                "Binary search requires sorted input.",
                "Search for 50 and 60."
            ),
            example(
                "Bubble Sort",
                "Bubble Sort Algorithm",
                "Sort values using adjacent swaps.",
                "if data[j] > data[j + 1]:",
                `data = [40, 10, 30, 20]

for i in range(len(data)):
    for j in range(len(data) - i - 1):
        if data[j] > data[j + 1]:
            data[j], data[j + 1] = data[j + 1], data[j]

print(data)`,
                "[10, 20, 30, 40]",
                "Repeated passes move larger elements toward the end.",
                "Avoid accessing indexes beyond the list.",
                "Sort a list of six numbers."
            )
        ],
        "Compare linear search and binary search."
    ),

    lesson(
        "practice-student",
        practice,
        "Student Management Mini Project",
        "A student management program combines collections and functions.",
        [
            "Dictionaries store records.",
            "Functions organize operations.",
            "Unique IDs identify students."
        ],
        [
            example(
                "Student System",
                "Student Record Management",
                "Add and display student records.",
                "students[id] = record",
                `students = {}

def add_student(roll, name, marks):
    students[roll] = {
        "name": name,
        "marks": marks
    }

def display():
    for roll, student in students.items():
        print(roll, student["name"], student["marks"])

add_student(101, "Ravi", 90)
add_student(102, "Anu", 95)

display()`,
                `101 Ravi 90
102 Anu 95`,
                "Functions manage student information in a dictionary.",
                "Validate marks and reject unintended duplicate IDs.",
                "Add search and update functions."
            ),
            example(
                "Report",
                "Student Performance Report",
                "Calculate average and highest marks.",
                "sum(values) / len(values)",
                `marks = {
    "Ravi": 90,
    "Anu": 95,
    "Kiran": 85
}

print("Average:", sum(marks.values()) / len(marks))
print("Topper:", max(marks, key=marks.get))`,
                `Average: 90.0
Topper: Anu`,
                "The program summarizes the student marks.",
                "Check that records exist before calculating statistics.",
                "Generate a report for five students."
            )
        ],
        "How can dictionaries support student management?"
    ),

    lesson(
        "practice-final-project",
        practice,
        "Final Python Mini Projects",
        "Mini projects combine multiple programming concepts into reusable applications.",
        [
            "Functions divide responsibilities.",
            "Classes organize related state.",
            "Collections store application data.",
            "Validation improves reliability."
        ],
        [
            example(
                "Quiz",
                "Quiz Application",
                "Calculate a quiz score.",
                "score += 1",
                `questions = [
    ("2 + 2", "4"),
    ("Capital of India", "New Delhi"),
    ("Python file extension", ".py")
]

answers = ["4", "New Delhi", ".py"]
score = 0

for (_, correct), answer in zip(questions, answers):
    if answer.lower() == correct.lower():
        score += 1

print("Score:", score, "/", len(questions))`,
                "Score: 3 / 3",
                "Each answer is compared with the correct answer.",
                "This example uses predefined answers.",
                "Extend the quiz with five questions."
            ),
            example(
                "Inventory",
                "Inventory Management",
                "Manage product quantities.",
                "inventory[name] = quantity",
                `inventory = {
    "Laptop": 5,
    "Mouse": 10
}

def add_stock(name, quantity):
    if quantity <= 0:
        raise ValueError("Invalid quantity")

    inventory[name] = inventory.get(name, 0) + quantity

add_stock("Mouse", 5)
add_stock("Keyboard", 3)

print(inventory)`,
                "{'Laptop': 5, 'Mouse': 15, 'Keyboard': 3}",
                "The function updates existing stock or inserts a new product.",
                "Validate quantities before changing stock.",
                "Add a function to remove available stock."
            ),
            example(
                "To-Do",
                "Task Management Application",
                "Manage a simple collection of tasks.",
                "tasks.append(task)",
                `tasks = []

def add_task(title):
    tasks.append({
        "title": title,
        "completed": False
    })

add_task("Learn Python")
add_task("Practice coding")

tasks[0]["completed"] = True

for task in tasks:
    status = "Done" if task["completed"] else "Pending"
    print(task["title"], "-", status)`,
                `Learn Python - Done
Practice coding - Pending`,
                "Each task stores a title and completion status.",
                "Validate task indexes before modifying records.",
                "Add a function to display pending tasks."
            )
        ],
        "How can Python concepts be combined into a complete application?"
    )
];

// =============================================
// EXPORT ALL REMAINING 10 CHAPTERS
// =============================================

export const remainingPythonLessons = [

    ...recursionLessons,

    ...oopLessons,

    ...exceptionLessons,

    ...fileLessons,

    ...moduleLessons,

    ...advancedLessons,

    ...regexLessons,

    ...threadingLessons,

    ...databaseLessons,

    ...practiceLessons

];