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
        category: "Tuples and Tuple Methods",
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
// TOPIC 1: TUPLE FUNDAMENTALS
// ========================================

const fundamentalExamples = [

    example(
        "Creation",
        "Creating a Tuple",
        "A tuple is an ordered collection of elements that cannot be reassigned after creation.",
        "tuple_name = (value1, value2, value3)",
        `numbers = (10, 20, 30)
print(numbers)
print(type(numbers))`,
        `(10, 20, 30)
<class 'tuple'>`,
        "Python creates a tuple containing three integer elements.",
        "Do not confuse parentheses with the square brackets used for lists.",
        "Create a tuple containing five numbers."
    ),

    example(
        "Empty",
        "Empty Tuple",
        "An empty tuple contains no elements.",
        "tuple_name = ()",
        `data = ()
print(data)
print(len(data))`,
        `()
0`,
        "The len() function returns zero because the tuple is empty.",
        "An empty dictionary uses curly braces, not parentheses.",
        "Create an empty tuple and display its type."
    ),

    example(
        "Single",
        "Single Element Tuple",
        "A single-element tuple requires a trailing comma.",
        "tuple_name = (value,)",
        `a = (10,)
b = (10)

print(type(a))
print(type(b))`,
        `<class 'tuple'>
<class 'int'>`,
        "The comma makes a single value into a tuple.",
        "Writing (10) without a comma creates an integer.",
        "Create a tuple containing only your name."
    ),

    example(
        "Mixed",
        "Mixed Data Types",
        "A tuple can contain elements of different data types.",
        "data = (integer, string, float, boolean)",
        `student = (101, "Ravi", 85.5, True)

print(student)`,
        `(101, 'Ravi', 85.5, True)`,
        "The tuple stores an integer, string, float and Boolean.",
        "Different data types are allowed inside the same tuple.",
        "Create a tuple containing student details."
    ),

    example(
        "tuple()",
        "Tuple Constructor",
        "The tuple() constructor converts an iterable into a tuple.",
        "tuple(iterable)",
        `numbers = [10, 20, 30]
result = tuple(numbers)

print(result)
print(type(result))`,
        `(10, 20, 30)
<class 'tuple'>`,
        "The elements of the list are copied into a new tuple.",
        "A single integer cannot be passed directly to tuple().",
        "Convert a string into a tuple of characters."
    )
];

// ========================================
// TOPIC 2: INDEXING AND SLICING
// ========================================

const indexingExamples = [

    example(
        "[0]",
        "Positive Indexing",
        "Positive indexing accesses elements from the beginning.",
        "tuple_name[index]",
        `numbers = (10, 20, 30, 40)

print(numbers[0])
print(numbers[2])`,
        `10
30`,
        "Python indexing starts from zero.",
        "The first element is at index 0, not index 1.",
        "Display the second element of a tuple."
    ),

    example(
        "[-1]",
        "Negative Indexing",
        "Negative indexing accesses elements from the end.",
        "tuple_name[-index]",
        `numbers = (10, 20, 30, 40)

print(numbers[-1])
print(numbers[-2])`,
        `40
30`,
        "Index -1 refers to the last element.",
        "Index -0 is equivalent to index 0.",
        "Display the third element from the end."
    ),

    example(
        "[1:4]",
        "Basic Tuple Slicing",
        "Slicing extracts a portion of a tuple.",
        "tuple_name[start:stop]",
        `numbers = (10, 20, 30, 40, 50)

print(numbers[1:4])`,
        `(20, 30, 40)`,
        "The slice includes index 1 and excludes index 4.",
        "The stop index is not included.",
        "Extract the middle three elements."
    ),

    example(
        "[:3]",
        "Slicing from Beginning",
        "Omitting the start index begins slicing from index zero.",
        "tuple_name[:stop]",
        `numbers = (10, 20, 30, 40, 50)

print(numbers[:3])`,
        `(10, 20, 30)`,
        "The first three elements are returned.",
        "The stop index is excluded.",
        "Extract the first two elements."
    ),

    example(
        "[2:]",
        "Slicing to the End",
        "Omitting the stop index extracts elements until the end.",
        "tuple_name[start:]",
        `numbers = (10, 20, 30, 40, 50)

print(numbers[2:])`,
        `(30, 40, 50)`,
        "Slicing starts at index 2 and continues to the end.",
        "The start index is included.",
        "Extract the last two elements using slicing."
    ),

    example(
        "[::]",
        "Step and Reverse Slicing",
        "The step controls how slicing moves through elements.",
        "tuple_name[start:stop:step]",
        `numbers = (10, 20, 30, 40, 50)

print(numbers[::2])
print(numbers[::-1])`,
        `(10, 30, 50)
(50, 40, 30, 20, 10)`,
        "Step 2 selects alternate elements. Step -1 reverses the tuple.",
        "A slicing step cannot be zero.",
        "Reverse a tuple containing five names."
    )
];

// ========================================
// TOPIC 3: TUPLE OPERATIONS
// ========================================

const operationExamples = [

    example(
        "+",
        "Tuple Concatenation",
        "The + operator combines two tuples.",
        "tuple1 + tuple2",
        `a = (10, 20)
b = (30, 40)

result = a + b
print(result)`,
        `(10, 20, 30, 40)`,
        "Python creates a new tuple containing both collections.",
        "A tuple cannot be directly concatenated with a list.",
        "Combine two tuples containing names."
    ),

    example(
        "*",
        "Tuple Repetition",
        "The multiplication operator repeats tuple elements.",
        "tuple_name * number",
        `numbers = (1, 2)

print(numbers * 3)`,
        `(1, 2, 1, 2, 1, 2)`,
        "The original tuple is repeated three times.",
        "Repetition does not multiply individual numeric values.",
        "Repeat a tuple four times."
    ),

    example(
        "in",
        "Membership Operator",
        "The in operator checks whether an element exists.",
        "value in tuple_name",
        `numbers = (10, 20, 30)

print(20 in numbers)
print(50 in numbers)`,
        `True
False`,
        "Python searches for the specified value.",
        "Membership checks values rather than indexes.",
        "Check whether a name exists in a tuple."
    ),

    example(
        "not in",
        "Non-Membership Operator",
        "The not in operator checks whether an element is absent.",
        "value not in tuple_name",
        `numbers = (10, 20, 30)

print(50 not in numbers)
print(20 not in numbers)`,
        `True
False`,
        "The result is True when the value does not exist.",
        "Do not confuse in with not in.",
        "Check whether a number is absent from a tuple."
    ),

    example(
        "Immutable",
        "Tuple Immutability",
        "Tuple elements cannot be directly reassigned.",
        "tuple_name[index] = value",
        `numbers = (10, 20, 30)

try:
    numbers[0] = 100
except TypeError:
    print("Tuple cannot be modified")

print(numbers)`,
        `Tuple cannot be modified
(10, 20, 30)`,
        "Attempting item assignment raises a TypeError.",
        "A tuple does not support direct item assignment.",
        "Try changing the second element and handle the error."
    ),

    example(
        "Convert",
        "Updating Through Conversion",
        "A tuple can be converted into a list, edited and converted into a new tuple.",
        "tuple(list(tuple_name))",
        `numbers = (10, 20, 30)

temp = list(numbers)
temp[0] = 100

numbers = tuple(temp)
print(numbers)`,
        `(100, 20, 30)`,
        "A new tuple is created after modifying the temporary list.",
        "This does not modify the original tuple object.",
        "Add an element using list conversion."
    )
];

// ========================================
// TOPIC 4: PACKING AND UNPACKING
// ========================================

const packingExamples = [

    example(
        "Packing",
        "Tuple Packing",
        "Packing combines multiple values into one tuple.",
        "variable = value1, value2, value3",
        `student = 101, "Ravi", 90

print(student)
print(type(student))`,
        `(101, 'Ravi', 90)
<class 'tuple'>`,
        "Comma-separated values are packed into a tuple.",
        "The comma is what creates the tuple in this expression.",
        "Pack your name, branch and year."
    ),

    example(
        "Unpack",
        "Tuple Unpacking",
        "Unpacking assigns tuple elements to individual variables.",
        "a, b, c = tuple_name",
        `student = (101, "Ravi", 90)

roll, name, marks = student

print(roll)
print(name)
print(marks)`,
        `101
Ravi
90`,
        "Each variable receives its corresponding tuple element.",
        "Without starred unpacking, the variable count must match the element count.",
        "Unpack a tuple containing three subjects."
    ),

    example(
        "*rest",
        "Extended Unpacking",
        "A starred variable collects multiple remaining elements.",
        "first, *rest, last = tuple_name",
        `numbers = (10, 20, 30, 40, 50)

first, *middle, last = numbers

print(first)
print(middle)
print(last)`,
        `10
[20, 30, 40]
50`,
        "The starred variable collects the middle elements into a list.",
        "The starred variable receives a list, not a tuple.",
        "Extract the first value and all remaining values."
    ),

    example(
        "Swap",
        "Swapping Variables",
        "Packing and unpacking can swap two variables.",
        "a, b = b, a",
        `a = 10
b = 20

a, b = b, a

print(a)
print(b)`,
        `20
10`,
        "The right-hand values are evaluated before assignment.",
        "A temporary variable is not required.",
        "Swap two strings."
    ),

    example(
        "Nested",
        "Nested Tuples",
        "A nested tuple contains other tuples as elements.",
        "tuple_name = ((a, b), (c, d))",
        `matrix = (
    (1, 2),
    (3, 4)
)

print(matrix[0])
print(matrix[1][0])`,
        `(1, 2)
3`,
        "The first index selects an inner tuple. The second selects its element.",
        "Both indexes must be valid.",
        "Create and access a nested tuple of student records."
    )
];

// ========================================
// TOPIC 5: TUPLE METHODS
// ========================================

const methodExamples = [

    example(
        "count()",
        "Count Method",
        "The count() method returns the number of occurrences of a value.",
        "tuple_name.count(value)",
        `numbers = (10, 20, 10, 30, 10)

result = numbers.count(10)

print(result)`,
        `3`,
        "Python finds three occurrences of the value 10.",
        "If the value is absent, count() returns zero.",
        "Count the occurrences of a name in a tuple."
    ),

    example(
        "index()",
        "Index Method",
        "The index() method returns the position of the first matching element.",
        "tuple_name.index(value, start, stop)",
        `numbers = (10, 20, 30, 20, 40)

print(numbers.index(20))
print(numbers.index(20, 2))`,
        `1
3`,
        "The first search starts at index zero. The second starts at index two.",
        "index() raises ValueError when the value is not found.",
        "Find the index of a specified subject."
    ),

    example(
        "len()",
        "Tuple Length",
        "The built-in len() function returns the number of elements.",
        "len(tuple_name)",
        `numbers = (10, 20, 30, 40)

print(len(numbers))`,
        `4`,
        "The tuple contains four elements.",
        "len() is a built-in function, not a tuple method.",
        "Find the number of elements in a student tuple."
    ),

    example(
        "Built-ins",
        "Minimum, Maximum, Sum and Sorting",
        "Built-in functions can process numeric tuples.",
        "min(t), max(t), sum(t), sorted(t)",
        `numbers = (40, 10, 30, 20)

print(min(numbers))
print(max(numbers))
print(sum(numbers))
print(sorted(numbers))
print(numbers)`,
        `10
40
100
[10, 20, 30, 40]
(40, 10, 30, 20)`,
        "The functions calculate values without changing the original tuple. sorted() returns a list.",
        "Tuples do not have a sort() method.",
        "Calculate the minimum, maximum and average marks."
    )
];

// ========================================
// EXPORT ALL TUPLE LESSONS
// ========================================

export const tupleLessons = [

    createLesson(
        "py-tuple-fundamentals",
        "Tuple Fundamentals",
        "A tuple is an ordered, immutable Python collection that supports duplicate values and different data types.",
        [
            "Tuples preserve insertion order.",
            "Tuples support indexing.",
            "Duplicate values are allowed.",
            "Tuple elements cannot be directly reassigned.",
            "A single-element tuple requires a comma."
        ],
        fundamentalExamples,
        "What is the difference between a list and a tuple?"
    ),

    createLesson(
        "py-tuple-indexing",
        "Tuple Indexing and Slicing",
        "Tuple indexing accesses individual elements, while slicing extracts a portion of a tuple.",
        [
            "Positive indexing starts from zero.",
            "Negative indexing starts from the end.",
            "Slicing supports start, stop and step.",
            "The stop index is excluded.",
            "Slicing returns a tuple."
        ],
        indexingExamples,
        "What is the difference between indexing and slicing?"
    ),

    createLesson(
        "py-tuple-operations",
        "Tuple Operations and Immutability",
        "Tuples support concatenation, repetition, membership checking and conversion.",
        [
            "The + operator combines tuples.",
            "The * operator repeats tuples.",
            "Membership operators return Boolean values.",
            "Tuple items cannot be directly reassigned.",
            "A mutable object inside a tuple can still change."
        ],
        operationExamples,
        "How can you create an updated version of an immutable tuple?"
    ),

    createLesson(
        "py-tuple-packing",
        "Tuple Packing, Unpacking and Nesting",
        "Packing combines values into a tuple, while unpacking assigns them to separate variables.",
        [
            "Packing combines multiple values.",
            "Unpacking extracts individual values.",
            "Starred unpacking collects remaining values.",
            "Tuples can contain nested tuples.",
            "Packing and unpacking support variable swapping."
        ],
        packingExamples,
        "What is extended tuple unpacking?",
        "Intermediate"
    ),

    createLesson(
        "py-tuple-methods",
        "Tuple Methods and Built-in Functions",
        "Python tuples provide two standard public methods: count() and index(). Built-in functions provide additional operations.",
        [
            "count() returns the number of occurrences.",
            "index() returns the first matching position.",
            "len() returns the tuple length.",
            "min(), max() and sum() process suitable elements.",
            "sorted() returns a new list."
        ],
        methodExamples,
        "Why do tuples have fewer methods than lists?"
    )

];