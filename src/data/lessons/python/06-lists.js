// ========================================
// REUSABLE EXAMPLE BUILDER
// ========================================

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

// ========================================
// 1. LIST FUNDAMENTALS
// ========================================

const fundamentalExamples = [

    example(
        "Creation",
        "Creating a List",
        "A list is an ordered and mutable collection of elements.",
        "list_name = [element1, element2]",
        `numbers = [10, 20, 30, 40]

print(numbers)`,
        "[10, 20, 30, 40]",
        "The elements are stored in their original order.",
        "Use square brackets to create a list literal.",
        "Create a list containing five subjects."
    ),

    example(
        "Empty",
        "Creating an Empty List",
        "An empty list contains no elements.",
        "items = []",
        `items = []

print(items)
print(len(items))`,
        `[]
0`,
        "The list contains zero elements.",
        "Empty curly braces create a dictionary, not a list.",
        "Create an empty list of student names."
    ),

    example(
        "Mixed",
        "Mixed Data Types",
        "A Python list can contain elements of different data types.",
        "items = [integer, string, boolean]",
        `student = ["Alex", 101, 85.5, True]

print(student)`,
        "['Alex', 101, 85.5, True]",
        "The list stores a string, integer, float and Boolean.",
        "Mixed data types may not support direct sorting.",
        "Create a list containing different data types."
    ),

    example(
        "Duplicates",
        "Duplicate Elements",
        "Lists allow repeated elements.",
        "items = [value, value]",
        `numbers = [10, 20, 10, 30, 20]

print(numbers)`,
        "[10, 20, 10, 30, 20]",
        "Duplicate values remain in their original positions.",
        "Lists do not automatically remove duplicates.",
        "Create a list containing repeated subject names."
    ),

    example(
        "list()",
        "List Constructor",
        "The list() constructor creates a list from an iterable.",
        "list(iterable)",
        `text = "Python"

letters = list(text)
numbers = list(range(1, 6))

print(letters)
print(numbers)`,
        `['P', 'y', 't', 'h', 'o', 'n']
[1, 2, 3, 4, 5]`,
        "Each iterable element becomes a list element.",
        "A single integer is not an iterable.",
        "Convert a tuple into a list."
    )

];

// ========================================
// 2. LIST INDEXING AND SLICING
// ========================================

const indexingExamples = [

    example(
        "Index",
        "Positive Indexing",
        "Positive indexes access elements from the beginning.",
        "items[index]",
        `numbers = [10, 20, 30, 40]

print(numbers[0])
print(numbers[2])`,
        `10
30`,
        "Index 0 accesses the first element and index 2 accesses the third.",
        "Python indexing starts at zero.",
        "Display the second element of a list."
    ),

    example(
        "Negative",
        "Negative Indexing",
        "Negative indexes access elements from the end.",
        "items[-index]",
        `numbers = [10, 20, 30, 40]

print(numbers[-1])
print(numbers[-2])`,
        `40
30`,
        "Index -1 accesses the final element.",
        "An index outside the valid range raises IndexError.",
        "Display the third element from the end."
    ),

    example(
        "Slice",
        "Basic List Slicing",
        "Slicing extracts a portion of a list.",
        "items[start:stop]",
        `numbers = [10, 20, 30, 40, 50]

print(numbers[1:4])`,
        "[20, 30, 40]",
        "Elements at indexes 1, 2 and 3 are selected.",
        "The stop index is excluded.",
        "Extract the first three elements."
    ),

    example(
        "Start/Stop",
        "Omitting Slice Boundaries",
        "Slice start and stop values can be omitted.",
        "items[:stop] or items[start:]",
        `numbers = [10, 20, 30, 40, 50]

print(numbers[:3])
print(numbers[2:])`,
        `[10, 20, 30]
[30, 40, 50]`,
        "An omitted start begins at zero. An omitted stop continues to the end.",
        "The stop index remains excluded.",
        "Divide a list into two equal parts."
    ),

    example(
        "Step",
        "Slicing With Step",
        "The step determines the interval between selected elements.",
        "items[start:stop:step]",
        `numbers = [10, 20, 30, 40, 50, 60]

print(numbers[::2])`,
        "[10, 30, 50]",
        "Every second element is selected.",
        "The step cannot be zero.",
        "Display every third element of a list."
    ),

    example(
        "Reverse",
        "Reverse Using Slicing",
        "A negative slice step creates a reversed list.",
        "items[::-1]",
        `numbers = [10, 20, 30, 40]

print(numbers[::-1])
print(numbers)`,
        `[40, 30, 20, 10]
[10, 20, 30, 40]`,
        "A new reversed list is created.",
        "Slicing does not modify the original list.",
        "Reverse a list of subject names."
    )

];

// ========================================
// 3. UPDATING LIST ELEMENTS
// ========================================

const updatingExamples = [

    example(
        "Single",
        "Update a Single Element",
        "Lists are mutable, so individual elements can be changed.",
        "items[index] = new_value",
        `numbers = [10, 20, 30]

numbers[1] = 99

print(numbers)`,
        "[10, 99, 30]",
        "The value at index 1 is replaced with 99.",
        "The index must already exist.",
        "Replace the first element of a list."
    ),

    example(
        "Multiple",
        "Update Multiple Elements",
        "Slice assignment can replace multiple elements.",
        "items[start:stop] = new_values",
        `numbers = [10, 20, 30, 40]

numbers[1:3] = [200, 300]

print(numbers)`,
        "[10, 200, 300, 40]",
        "The second and third elements are replaced.",
        "Normal slice assignment can change the list length.",
        "Replace three consecutive list elements."
    ),

    example(
        "del",
        "Delete an Element",
        "The del statement removes an element using its index.",
        "del items[index]",
        `numbers = [10, 20, 30, 40]

del numbers[1]

print(numbers)`,
        "[10, 30, 40]",
        "The element at index 1 is deleted.",
        "del is a statement, not a list method.",
        "Delete the last element using del."
    ),

    example(
        "Combine",
        "Combining Lists",
        "The addition operator concatenates two lists.",
        "result = list1 + list2",
        `first = [10, 20]
second = [30, 40]

result = first + second

print(result)`,
        "[10, 20, 30, 40]",
        "A new list contains elements from both lists.",
        "Concatenation does not modify the original lists.",
        "Combine two lists of student names."
    )

];

// ========================================
// 4. ADDING ELEMENTS
// ========================================

const addingExamples = [

    example(
        "append()",
        "Append an Element",
        "append() adds one object to the end of a list.",
        "items.append(value)",
        `numbers = [10, 20, 30]

numbers.append(40)

print(numbers)`,
        "[10, 20, 30, 40]",
        "The value 40 is added at the end.",
        "append() adds one object and returns None.",
        "Append a new subject to a list."
    ),

    example(
        "extend()",
        "Extend a List",
        "extend() adds all elements from an iterable.",
        "items.extend(iterable)",
        `numbers = [10, 20]

numbers.extend([30, 40, 50])

print(numbers)`,
        "[10, 20, 30, 40, 50]",
        "Each element of the second list is added separately.",
        "append([30, 40]) would add one nested list instead.",
        "Extend a list with three new student names."
    ),

    example(
        "insert()",
        "Insert an Element",
        "insert() adds an element before a specified index.",
        "items.insert(index, value)",
        `numbers = [10, 30, 40]

numbers.insert(1, 20)

print(numbers)`,
        "[10, 20, 30, 40]",
        "20 is inserted before the element at index 1.",
        "The first argument is the index, not the value.",
        "Insert a new element at the beginning."
    )

];

// ========================================
// 5. REMOVING ELEMENTS
// ========================================

const removingExamples = [

    example(
        "remove()",
        "Remove an Element by Value",
        "remove() deletes the first occurrence of a specified value.",
        "items.remove(value)",
        `numbers = [10, 20, 30, 20]

numbers.remove(20)

print(numbers)`,
        "[10, 30, 20]",
        "Only the first occurrence of 20 is removed.",
        "A missing value raises ValueError.",
        "Remove a subject from a list."
    ),

    example(
        "pop()",
        "Remove and Return an Element",
        "pop() removes an element at an index and returns it.",
        "items.pop(index)",
        `numbers = [10, 20, 30, 40]

removed = numbers.pop(1)

print("Removed:", removed)
print(numbers)`,
        `Removed: 20
[10, 30, 40]`,
        "The element at index 1 is removed and returned.",
        "Without an index, pop() removes the last element.",
        "Remove and display the last element."
    ),

    example(
        "clear()",
        "Clear a List",
        "clear() removes every element from a list.",
        "items.clear()",
        `numbers = [10, 20, 30]

numbers.clear()

print(numbers)`,
        "[]",
        "All elements are removed while the list object remains.",
        "clear() returns None, not a new list.",
        "Clear a list of temporary values."
    )

];

// ========================================
// 6. SEARCHING AND COUNTING
// ========================================

const searchingExamples = [

    example(
        "index()",
        "Find the Index of an Element",
        "index() returns the index of the first matching value.",
        "items.index(value)",
        `numbers = [10, 20, 30, 20]

print(numbers.index(20))`,
        "1",
        "The first occurrence of 20 is at index 1.",
        "A missing value raises ValueError.",
        "Find the position of a subject in a list."
    ),

    example(
        "count()",
        "Count Occurrences",
        "count() returns the number of occurrences of a value.",
        "items.count(value)",
        `numbers = [10, 20, 10, 30, 10]

print(numbers.count(10))`,
        "3",
        "The value 10 occurs three times.",
        "An absent value returns zero.",
        "Count repeated names in a list."
    )

];

// ========================================
// 7. SORTING AND REVERSING
// ========================================

const sortingExamples = [

    example(
        "sort()",
        "Sort in Ascending Order",
        "sort() arranges list elements in ascending order by default.",
        "items.sort()",
        `numbers = [40, 10, 30, 20]

numbers.sort()

print(numbers)`,
        "[10, 20, 30, 40]",
        "The original list is rearranged.",
        "sort() modifies the list and returns None.",
        "Sort five numbers in ascending order."
    ),

    example(
        "Descending",
        "Sort in Descending Order",
        "The reverse argument changes the sorting direction.",
        "items.sort(reverse=True)",
        `numbers = [40, 10, 30, 20]

numbers.sort(reverse=True)

print(numbers)`,
        "[40, 30, 20, 10]",
        "The values are arranged from largest to smallest.",
        "Use True with an uppercase T.",
        "Sort student marks in descending order."
    ),

    example(
        "Key",
        "Sort Using a Key Function",
        "The key argument specifies how elements are compared.",
        "items.sort(key=function)",
        `words = ["Python", "C", "Java", "HTML"]

words.sort(key=len)

print(words)`,
        "['C', 'Java', 'HTML', 'Python']",
        "Words are sorted according to their lengths. Equal-length words retain their original order.",
        "Use key=len, not key=len().",
        "Sort a list of names according to their lengths."
    ),

    example(
        "reverse()",
        "Reverse List Elements",
        "reverse() reverses the current order of list elements.",
        "items.reverse()",
        `numbers = [30, 10, 40, 20]

numbers.reverse()

print(numbers)`,
        "[20, 40, 10, 30]",
        "The existing element order is reversed.",
        "reverse() does not sort the list.",
        "Reverse a list of programming languages."
    ),

    example(
        "sorted()",
        "Create a Sorted List",
        "sorted() is a built-in function that returns a new sorted list.",
        "result = sorted(iterable)",
        `numbers = [30, 10, 20]

result = sorted(numbers)

print(result)
print(numbers)`,
        `[10, 20, 30]
[30, 10, 20]`,
        "A sorted list is created without modifying the original.",
        "sorted() is a built-in function, not a list method.",
        "Compare sorted() and sort()."
    )

];

// ========================================
// 8. LIST COPYING
// ========================================

const copyingExamples = [

    example(
        "Assignment",
        "List Reference Assignment",
        "Assigning one list variable to another creates another reference to the same list.",
        "second = first",
        `first = [10, 20, 30]
second = first

second.append(40)

print(first)
print(second)`,
        `[10, 20, 30, 40]
[10, 20, 30, 40]`,
        "Both variables refer to the same list object.",
        "Assignment does not create an independent copy.",
        "Modify one reference and observe the other."
    ),

    example(
        "copy()",
        "Copy a List",
        "copy() creates a shallow copy of a list.",
        "new_list = items.copy()",
        `first = [10, 20, 30]
second = first.copy()

second.append(40)

print(first)
print(second)`,
        `[10, 20, 30]
[10, 20, 30, 40]`,
        "The outer lists are separate objects.",
        "Nested mutable objects remain shared in a shallow copy.",
        "Copy a list and change its first element."
    ),

    example(
        "Slicing",
        "Copy Using Slicing",
        "A full slice creates a shallow copy.",
        "new_list = items[:]",
        `first = [10, 20, 30]
second = first[:]

second[0] = 99

print(first)
print(second)`,
        `[10, 20, 30]
[99, 20, 30]`,
        "The full slice creates a separate outer list.",
        "Nested lists are not recursively copied.",
        "Copy a list of names using slicing."
    ),

    example(
        "Deep Copy",
        "Deep Copy of Nested Lists",
        "deepcopy() recursively copies nested list objects.",
        "new_list = copy.deepcopy(items)",
        `import copy

first = [[1, 2], [3, 4]]
second = copy.deepcopy(first)

second[0][0] = 99

print(first)
print(second)`,
        `[[1, 2], [3, 4]]
[[99, 2], [3, 4]]`,
        "The nested lists are copied independently.",
        "Import the copy module before using deepcopy().",
        "Create and modify a deep copy of a matrix."
    )

];

// ========================================
// 9. NESTED LISTS
// ========================================

const nestedExamples = [

    example(
        "Creation",
        "Creating Nested Lists",
        "A nested list contains other lists as elements.",
        "matrix = [[a, b], [c, d]]",
        `matrix = [
    [1, 2, 3],
    [4, 5, 6]
]

print(matrix)`,
        "[[1, 2, 3], [4, 5, 6]]",
        "The outer list contains two inner lists.",
        "Nested lists do not need to have equal lengths.",
        "Create a three-by-three matrix."
    ),

    example(
        "Access",
        "Access Nested Elements",
        "Multiple indexes access elements inside nested lists.",
        "matrix[row][column]",
        `matrix = [
    [10, 20],
    [30, 40]
]

print(matrix[0][1])
print(matrix[1][0])`,
        `20
30`,
        "The first index selects a row and the second selects an element.",
        "Both indexes begin at zero.",
        "Access the final element of a nested list."
    ),

    example(
        "Iteration",
        "Iterating Through Nested Lists",
        "Nested loops can access every element in nested lists.",
        `for row in matrix:
    for value in row:
        print(value)`,
        `matrix = [[1, 2], [3, 4]]

for row in matrix:
    for value in row:
        print(value)`,
        `1
2
3
4`,
        "The outer loop selects a row and the inner loop selects its values.",
        "Maintain correct indentation.",
        "Display all elements of a three-by-three matrix."
    ),

    example(
        "Flatten",
        "Flatten a Nested List",
        "Flattening converts a two-level nested list into a single list.",
        `for row in matrix:
    for value in row:
        result.append(value)`,
        `matrix = [[1, 2], [3, 4], [5, 6]]
result = []

for row in matrix:
    for value in row:
        result.append(value)

print(result)`,
        "[1, 2, 3, 4, 5, 6]",
        "Each inner element is appended to the result list.",
        "This example handles two-level nesting, not arbitrary depth.",
        "Flatten a nested list of subject names."
    )

];

// ========================================
// 10. LIST COMPREHENSIONS
// ========================================

const comprehensionExamples = [

    example(
        "Basic",
        "Basic List Comprehension",
        "List comprehensions provide a concise way to create lists.",
        "[expression for item in iterable]",
        `numbers = [i for i in range(1, 6)]

print(numbers)`,
        "[1, 2, 3, 4, 5]",
        "Each value from the range becomes a list element.",
        "Use square brackets for list comprehensions.",
        "Create a list of numbers from 1 to 20."
    ),

    example(
        "Squares",
        "Square Each Number",
        "A comprehension can transform every element.",
        "[expression for item in iterable]",
        `squares = [i ** 2 for i in range(1, 6)]

print(squares)`,
        "[1, 4, 9, 16, 25]",
        "Each number is squared before being added.",
        "Place the transformation before the for keyword.",
        "Create a list of cubes from 1 to 10."
    ),

    example(
        "Filter",
        "Filter Using If",
        "A conditional filter selects only matching elements.",
        "[expression for item in iterable if condition]",
        `even = [
    i for i in range(1, 11)
    if i % 2 == 0
]

print(even)`,
        "[2, 4, 6, 8, 10]",
        "Only values divisible by two are included.",
        "The filtering condition follows the for clause.",
        "Create a list of odd numbers."
    ),

    example(
        "If-Else",
        "Conditional List Comprehension",
        "A conditional expression can select different values for each element.",
        "[a if condition else b for item in iterable]",
        `result = [
    "Even" if i % 2 == 0 else "Odd"
    for i in range(1, 6)
]

print(result)`,
        "['Odd', 'Even', 'Odd', 'Even', 'Odd']",
        "Every number is transformed into Even or Odd.",
        "An if-else expression must appear before the for clause.",
        "Classify numbers as positive or non-positive."
    ),

    example(
        "Nested",
        "Nested List Comprehension",
        "Multiple for clauses can process nested collections.",
        "[value for row in matrix for value in row]",
        `matrix = [[1, 2], [3, 4], [5, 6]]

result = [
    value
    for row in matrix
    for value in row
]

print(result)`,
        "[1, 2, 3, 4, 5, 6]",
        "The first for clause selects each row and the second selects its values.",
        "Keep the loop clauses in the same order as ordinary nested loops.",
        "Flatten a nested list using comprehension."
    )

];

// ========================================
// REUSABLE LESSON BUILDER
// ========================================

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
        category: "Lists and List Methods",
        level,
        explanation,
        points,

        // Original notebook compatibility

        syntax: examples[0].syntax,
        code: examples[0].code,
        output: examples[0].output,
        practice: examples[0].practice,

        // Enhanced example system

        examples,
        interview
    };
}

// ========================================
// EXPORT ALL LIST LESSONS
// ========================================

export const listLessons = [

    createLesson(
        "py-list-fundamentals",
        "List Fundamentals",
        "Lists are ordered, mutable collections used to store multiple values.",
        [
            "Lists use square brackets.",
            "Lists support duplicate elements.",
            "Lists can contain different data types.",
            "Lists can grow or shrink dynamically.",
            "Lists preserve element order."
        ],
        fundamentalExamples,
        "What are the main characteristics of Python lists?"
    ),

    createLesson(
        "py-list-indexing",
        "List Indexing and Slicing",
        "Indexing accesses individual elements, while slicing extracts portions of a list.",
        [
            "Positive indexing begins at zero.",
            "Negative indexing begins from the end.",
            "The slice stop index is excluded.",
            "A negative step allows reverse traversal."
        ],
        indexingExamples,
        "What is the difference between indexing and slicing?"
    ),

    createLesson(
        "py-list-updating",
        "Updating List Elements",
        "Lists support modification, deletion and concatenation.",
        [
            "Individual elements can be replaced.",
            "Slice assignment can replace multiple elements.",
            "del removes elements.",
            "Concatenation creates a new list."
        ],
        updatingExamples,
        "Why are lists called mutable data structures?"
    ),

    createLesson(
        "py-list-adding",
        "Adding Elements",
        "Python provides append(), extend() and insert() for adding elements.",
        [
            "append() adds one object.",
            "extend() adds elements from an iterable.",
            "insert() adds an object at a position.",
            "All three methods modify the original list."
        ],
        addingExamples,
        "What is the difference between append() and extend()?"
    ),

    createLesson(
        "py-list-removing",
        "Removing Elements",
        "Python provides remove(), pop() and clear() for removing list elements.",
        [
            "remove() deletes the first matching value.",
            "pop() removes and returns an element.",
            "clear() removes every element.",
            "Invalid operations may raise exceptions."
        ],
        removingExamples,
        "What is the difference between remove(), pop() and del?"
    ),

    createLesson(
        "py-list-searching",
        "Searching and Counting",
        "The index() and count() methods locate and count list elements.",
        [
            "index() returns the first matching index.",
            "count() returns the number of matches.",
            "index() raises ValueError for absent values.",
            "count() returns zero for absent values."
        ],
        searchingExamples,
        "What happens when index() and count() receive an absent value?"
    ),

    createLesson(
        "py-list-sorting",
        "Sorting and Reversing",
        "Lists can be sorted or reversed using methods and built-in functions.",
        [
            "sort() modifies the original list.",
            "reverse() reverses the current order.",
            "sorted() returns a new list.",
            "The key argument supports customized sorting.",
            "Python sorting is stable."
        ],
        sortingExamples,
        "What is the difference between sort() and sorted()?"
    ),

    createLesson(
        "py-list-copying",
        "List Copying",
        "Lists can be shared through references or copied into separate objects.",
        [
            "Assignment creates another reference.",
            "copy() creates a shallow copy.",
            "Full slicing creates a shallow copy.",
            "deepcopy() recursively copies nested lists."
        ],
        copyingExamples,
        "Explain the difference between shallow copy and deep copy.",
        "Intermediate"
    ),

    createLesson(
        "py-nested-lists",
        "Nested Lists",
        "Nested lists store collections inside other collections.",
        [
            "A list can contain other lists.",
            "Multiple indexes access nested elements.",
            "Nested loops traverse nested collections.",
            "Nested lists can represent matrices."
        ],
        nestedExamples,
        "How do you access an element inside a nested list?",
        "Intermediate"
    ),

    createLesson(
        "py-list-comprehensions",
        "List Comprehensions",
        "List comprehensions create lists using concise expressions.",
        [
            "Comprehensions support transformations.",
            "Conditional filters select elements.",
            "Conditional expressions transform values.",
            "Multiple for clauses support nested iteration."
        ],
        comprehensionExamples,
        "What is the difference between a normal for loop and a list comprehension?",
        "Intermediate"
    )

];