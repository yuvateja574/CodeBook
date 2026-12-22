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
        category: "Dictionaries and Dictionary Methods",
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
// TOPIC 1: DICTIONARY FUNDAMENTALS
// ========================================

const fundamentalExamples = [

    example(
        "Creation",
        "Creating a Dictionary",
        "A dictionary stores information in key-value pairs.",
        "dictionary = {key: value}",
        `student = {
    "name": "Ravi",
    "age": 19,
    "branch": "CSE"
}

print(student)`,
        `{'name': 'Ravi', 'age': 19, 'branch': 'CSE'}`,
        "Each key is associated with a corresponding value.",
        "Separate keys and values using a colon.",
        "Create a dictionary containing student details."
    ),

    example(
        "Empty",
        "Empty Dictionary",
        "An empty dictionary contains no key-value pairs.",
        "dictionary = {}",
        `data = {}

print(data)
print(type(data))
print(len(data))`,
        `{}
<class 'dict'>
0`,
        "Python creates an empty dictionary.",
        "Empty curly braces create a dictionary, not a set.",
        "Create an empty employee dictionary."
    ),

    example(
        "dict()",
        "Dictionary Constructor",
        "The dict() constructor creates dictionaries from suitable arguments.",
        "dict(key=value)",
        `student = dict(
    name="Ravi",
    branch="CSE",
    marks=90
)

print(student)`,
        `{'name': 'Ravi', 'branch': 'CSE', 'marks': 90}`,
        "Keyword arguments become dictionary keys and values.",
        "Keyword argument names must be valid identifiers.",
        "Create a product dictionary using dict()."
    ),

    example(
        "Mixed",
        "Different Data Types",
        "Dictionary values can contain different Python data types.",
        "dictionary = {key: value}",
        `data = {
    "name": "Ravi",
    "marks": 90,
    "average": 85.5,
    "passed": True,
    "subjects": ["Python", "Java"]
}

print(data["subjects"])
print(data["passed"])`,
        `['Python', 'Java']
True`,
        "Values can be strings, numbers, lists or Boolean values.",
        "Dictionary keys must be hashable.",
        "Create a dictionary with five different value types."
    ),

    example(
        "Duplicate",
        "Duplicate Dictionary Keys",
        "Dictionary keys are unique. A later value replaces an earlier value for the same key.",
        "dictionary = {key: value1, key: value2}",
        `data = {
    "marks": 70,
    "marks": 95
}

print(data)`,
        `{'marks': 95}`,
        "The last value associated with the key marks is retained.",
        "Duplicate keys do not create multiple entries.",
        "Create a dictionary with a repeated key."
    )

];

// ========================================
// TOPIC 2: ACCESSING DICTIONARY ELEMENTS
// ========================================

const accessingExamples = [

    example(
        "[key]",
        "Accessing Values Using Keys",
        "Square brackets retrieve a value using its key.",
        "dictionary[key]",
        `student = {
    "name": "Ravi",
    "marks": 90
}

print(student["name"])
print(student["marks"])`,
        `Ravi
90`,
        "Python searches for the specified key and returns its value.",
        "Accessing a missing key raises KeyError.",
        "Display the branch of a student."
    ),

    example(
        "get()",
        "Get Method",
        "The get() method retrieves a value without raising KeyError for a missing key.",
        "dictionary.get(key, default)",
        `student = {
    "name": "Ravi",
    "marks": 90
}

print(student.get("name"))
print(student.get("age"))
print(student.get("age", "Not available"))`,
        `Ravi
None
Not available`,
        "Existing keys return their values. Missing keys return None or the supplied default.",
        "get() does not insert missing keys.",
        "Retrieve a missing phone number using a default value."
    ),

    example(
        "keys()",
        "Keys Method",
        "The keys() method returns a dynamic view of dictionary keys.",
        "dictionary.keys()",
        `student = {
    "name": "Ravi",
    "age": 19,
    "branch": "CSE"
}

print(list(student.keys()))`,
        `['name', 'age', 'branch']`,
        "The keys view is converted into a list for display.",
        "keys() does not directly return a list.",
        "Display all keys of a product dictionary."
    ),

    example(
        "values()",
        "Values Method",
        "The values() method returns a dynamic view of dictionary values.",
        "dictionary.values()",
        `marks = {
    "Python": 90,
    "Java": 85,
    "SQL": 95
}

print(list(marks.values()))`,
        `[90, 85, 95]`,
        "The values view contains all stored values.",
        "Dictionary values do not need to be unique.",
        "Display all marks from a dictionary."
    ),

    example(
        "items()",
        "Items Method",
        "The items() method returns a view of key-value pairs.",
        "dictionary.items()",
        `student = {
    "name": "Ravi",
    "marks": 90
}

print(list(student.items()))`,
        `[('name', 'Ravi'), ('marks', 90)]`,
        "Each key-value pair is represented as a tuple.",
        "items() returns pairs, not only keys.",
        "Display all employee details using items()."
    )

];

// ========================================
// TOPIC 3: ADDING AND UPDATING ELEMENTS
// ========================================

const updatingExamples = [

    example(
        "Add",
        "Adding a New Key",
        "Assigning a value to a missing key creates a new entry.",
        "dictionary[new_key] = value",
        `student = {
    "name": "Ravi"
}

student["branch"] = "CSE"

print(student)`,
        `{'name': 'Ravi', 'branch': 'CSE'}`,
        "The new key and value are inserted into the dictionary.",
        "Dictionary keys must be hashable.",
        "Add an email field to a student dictionary."
    ),

    example(
        "Modify",
        "Updating an Existing Value",
        "Assigning a new value to an existing key replaces its old value.",
        "dictionary[key] = new_value",
        `student = {
    "name": "Ravi",
    "marks": 80
}

student["marks"] = 95

print(student)`,
        `{'name': 'Ravi', 'marks': 95}`,
        "The marks value changes from 80 to 95.",
        "Updating a key does not create a duplicate entry.",
        "Update the price of a product."
    ),

    example(
        "update()",
        "Update Method",
        "The update() method adds or replaces multiple key-value pairs.",
        "dictionary.update(other_dictionary)",
        `student = {
    "name": "Ravi",
    "marks": 80
}

student.update({
    "marks": 95,
    "branch": "CSE"
})

print(student)`,
        `{'name': 'Ravi', 'marks': 95, 'branch': 'CSE'}`,
        "The existing marks value is updated and branch is added.",
        "update() modifies the dictionary and returns None.",
        "Update multiple employee details."
    ),

    example(
        "setdefault()",
        "Setdefault Method",
        "The setdefault() method retrieves an existing value or inserts a missing key with a default value.",
        "dictionary.setdefault(key, default)",
        `student = {
    "name": "Ravi"
}

print(student.setdefault("name", "Unknown"))
print(student.setdefault("branch", "CSE"))
print(student)`,
        `Ravi
CSE
{'name': 'Ravi', 'branch': 'CSE'}`,
        "The existing name is retained, while the missing branch is inserted.",
        "Unlike get(), setdefault() can modify the dictionary.",
        "Add a default attendance value."
    ),

    example(
        "| and |=",
        "Dictionary Merge Operators",
        "Python 3.9 and later support dictionary merging using | and updating using |=.",
        "a | b, a |= b",
        `a = {"name": "Ravi", "marks": 80}
b = {"marks": 95, "branch": "CSE"}

result = a | b

print(result)
print(a)

a |= b
print(a)`,
        `{'name': 'Ravi', 'marks': 95, 'branch': 'CSE'}
{'name': 'Ravi', 'marks': 80}
{'name': 'Ravi', 'marks': 95, 'branch': 'CSE'}`,
        "The | operator creates a new dictionary. The |= operator updates the original.",
        "For duplicate keys, the right-hand dictionary supplies the value.",
        "Merge two product dictionaries."
    )

];

// ========================================
// TOPIC 4: REMOVING ELEMENTS
// ========================================

const removingExamples = [

    example(
        "pop()",
        "Pop Method",
        "The pop() method removes a specified key and returns its value.",
        "dictionary.pop(key, default)",
        `student = {
    "name": "Ravi",
    "marks": 90
}

removed = student.pop("marks")

print(removed)
print(student)`,
        `90
{'name': 'Ravi'}`,
        "The marks entry is removed and its value is returned.",
        "A missing key raises KeyError unless a default is supplied.",
        "Remove and display a product price."
    ),

    example(
        "popitem()",
        "Popitem Method",
        "The popitem() method removes and returns the last inserted key-value pair.",
        "dictionary.popitem()",
        `student = {
    "name": "Ravi",
    "age": 19,
    "branch": "CSE"
}

removed = student.popitem()

print(removed)
print(student)`,
        `('branch', 'CSE')
{'name': 'Ravi', 'age': 19}`,
        "The most recently inserted entry is removed.",
        "popitem() raises KeyError when the dictionary is empty.",
        "Remove the last inserted product."
    ),

    example(
        "del",
        "Deleting a Dictionary Entry",
        "The del statement removes a specified dictionary entry.",
        "del dictionary[key]",
        `student = {
    "name": "Ravi",
    "age": 19,
    "marks": 90
}

del student["age"]

print(student)`,
        `{'name': 'Ravi', 'marks': 90}`,
        "The age key and its value are deleted.",
        "Deleting a missing key raises KeyError.",
        "Delete an unwanted employee field."
    ),

    example(
        "clear()",
        "Clear Method",
        "The clear() method removes all entries from a dictionary.",
        "dictionary.clear()",
        `student = {
    "name": "Ravi",
    "marks": 90
}

student.clear()

print(student)
print(len(student))`,
        `{}
0`,
        "The dictionary becomes empty but remains available.",
        "clear() does not delete the dictionary variable.",
        "Clear a dictionary containing five entries."
    ),

    example(
        "Safe Delete",
        "Safely Removing Missing Keys",
        "The pop() method accepts a default value to avoid KeyError.",
        "dictionary.pop(key, default)",
        `student = {
    "name": "Ravi"
}

result = student.pop(
    "marks",
    "Key not found"
)

print(result)
print(student)`,
        `Key not found
{'name': 'Ravi'}`,
        "The missing key is handled using the default value.",
        "Without a default, pop() raises KeyError for missing keys.",
        "Safely remove a missing product."
    )

];

// ========================================
// TOPIC 5: DICTIONARY METHODS
// ========================================

const methodExamples = [

    example(
        "copy()",
        "Copy Method",
        "The copy() method creates a shallow copy of a dictionary.",
        "new_dictionary = dictionary.copy()",
        `original = {
    "name": "Ravi",
    "marks": 80
}

duplicate = original.copy()
duplicate["marks"] = 95

print(original)
print(duplicate)`,
        `{'name': 'Ravi', 'marks': 80}
{'name': 'Ravi', 'marks': 95}`,
        "Changing a top-level entry in the copy does not change the original.",
        "Nested mutable objects may still be shared.",
        "Copy a product dictionary and change its price."
    ),

    example(
        "fromkeys()",
        "Fromkeys Method",
        "The fromkeys() method creates a dictionary with specified keys and a common value.",
        "dict.fromkeys(keys, value)",
        `subjects = ["Python", "Java", "SQL"]

marks = dict.fromkeys(subjects, 0)

print(marks)`,
        `{'Python': 0, 'Java': 0, 'SQL': 0}`,
        "Each subject becomes a key with the initial value zero.",
        "Using a mutable default such as a list shares the same object across keys.",
        "Initialize attendance values for five students."
    ),

    example(
        "len()",
        "Dictionary Length",
        "The len() function returns the number of key-value pairs.",
        "len(dictionary)",
        `student = {
    "name": "Ravi",
    "age": 19,
    "branch": "CSE"
}

print(len(student))`,
        `3`,
        "The dictionary contains three entries.",
        "len() is a built-in function, not a dictionary method.",
        "Count the entries in a product dictionary."
    ),

    example(
        "in",
        "Dictionary Membership",
        "The in and not in operators check dictionary keys by default.",
        "key in dictionary",
        `student = {
    "name": "Ravi",
    "marks": 90
}

print("name" in student)
print("age" not in student)
print("Ravi" in student.values())`,
        `True
True
True`,
        "The first two checks search keys. The last check searches values.",
        "Membership does not search dictionary values automatically.",
        "Check whether a required student field exists."
    ),

    example(
        "deepcopy()",
        "Deep Copy of a Dictionary",
        "The deepcopy() function creates an independent copy of nested mutable data.",
        "copy.deepcopy(dictionary)",
        `import copy

original = {
    "marks": [80, 90]
}

duplicate = copy.deepcopy(original)

duplicate["marks"].append(100)

print(original)
print(duplicate)`,
        `{'marks': [80, 90]}
{'marks': [80, 90, 100]}`,
        "The nested list is copied independently.",
        "A shallow copy would share the nested list.",
        "Create a deep copy of nested student information."
    )

];

// ========================================
// TOPIC 6: DICTIONARY ITERATION
// ========================================

const iterationExamples = [

    example(
        "Keys Loop",
        "Iterating Through Keys",
        "A for loop over a dictionary visits its keys.",
        "for key in dictionary:",
        `student = {
    "name": "Ravi",
    "age": 19,
    "branch": "CSE"
}

for key in student:
    print(key)`,
        `name
age
branch`,
        "Each dictionary key is visited in insertion order.",
        "Direct dictionary iteration returns keys, not values.",
        "Display all keys in a product dictionary."
    ),

    example(
        "Values Loop",
        "Iterating Through Values",
        "The values() method allows iteration through stored values.",
        "for value in dictionary.values():",
        `marks = {
    "Python": 90,
    "Java": 85,
    "SQL": 95
}

for value in marks.values():
    print(value)`,
        `90
85
95`,
        "Each stored mark is visited.",
        "Use items() when both keys and values are needed.",
        "Display the prices of all products."
    ),

    example(
        "Items Loop",
        "Iterating Through Key-Value Pairs",
        "The items() method supports unpacking keys and values inside a loop.",
        "for key, value in dictionary.items():",
        `marks = {
    "Python": 90,
    "Java": 85,
    "SQL": 95
}

for subject, mark in marks.items():
    print(subject, ":", mark)`,
        `Python : 90
Java : 85
SQL : 95`,
        "Each key-value pair is unpacked into two variables.",
        "Do not unpack two variables directly from a dictionary without items().",
        "Display all student fields with their values."
    ),

    example(
        "Sorted",
        "Iterating Through Sorted Keys",
        "The sorted() function can arrange dictionary keys before iteration.",
        "for key in sorted(dictionary):",
        `marks = {
    "SQL": 95,
    "Python": 90,
    "Java": 85
}

for subject in sorted(marks):
    print(subject, marks[subject])`,
        `Java 85
Python 90
SQL 95`,
        "Keys are sorted alphabetically before their values are retrieved.",
        "sorted() does not modify the original dictionary.",
        "Display product names alphabetically."
    ),

    example(
        "enumerate()",
        "Numbered Dictionary Iteration",
        "The enumerate() function adds a counter to dictionary iteration.",
        "enumerate(dictionary.items(), start=1)",
        `marks = {
    "Python": 90,
    "Java": 85,
    "SQL": 95
}

for i, (subject, mark) in enumerate(
    marks.items(), start=1
):
    print(i, subject, mark)`,
        `1 Python 90
2 Java 85
3 SQL 95`,
        "The counter begins at one and increases for every entry.",
        "The counter is not a dictionary key.",
        "Display a numbered list of student records."
    )

];

// ========================================
// TOPIC 7: NESTED DICTIONARIES
// ========================================

const nestedExamples = [

    example(
        "Creation",
        "Creating Nested Dictionaries",
        "A nested dictionary contains dictionaries as its values.",
        "dictionary = {key: {inner_key: value}}",
        `students = {
    101: {
        "name": "Ravi",
        "marks": 90
    },
    102: {
        "name": "Anu",
        "marks": 95
    }
}

print(students[101])`,
        `{'name': 'Ravi', 'marks': 90}`,
        "Each student ID maps to another dictionary.",
        "Nested dictionaries require correctly matched braces.",
        "Create records for three students."
    ),

    example(
        "Access",
        "Accessing Nested Values",
        "Multiple keys can retrieve a value from nested dictionaries.",
        "dictionary[outer_key][inner_key]",
        `students = {
    101: {
        "name": "Ravi",
        "marks": 90
    },
    102: {
        "name": "Anu",
        "marks": 95
    }
}

print(students[101]["name"])
print(students[102]["marks"])`,
        `Ravi
95`,
        "The outer key selects a record and the inner key selects a field.",
        "Both keys must exist when using square brackets.",
        "Display the branch of a selected student."
    ),

    example(
        "Update",
        "Updating Nested Values",
        "A nested dictionary value can be updated using multiple keys.",
        "dictionary[outer_key][inner_key] = value",
        `students = {
    101: {
        "name": "Ravi",
        "marks": 80
    }
}

students[101]["marks"] = 95

print(students[101])`,
        `{'name': 'Ravi', 'marks': 95}`,
        "The marks field of student 101 is updated.",
        "Use the correct outer key to avoid changing the wrong record.",
        "Update the marks of a selected student."
    ),

    example(
        "Add Record",
        "Adding Nested Records",
        "A new nested dictionary can be assigned to a new key.",
        "dictionary[new_key] = {key: value}",
        `students = {
    101: {"name": "Ravi"}
}

students[102] = {
    "name": "Anu",
    "branch": "CSE"
}

print(students)`,
        `{101: {'name': 'Ravi'}, 102: {'name': 'Anu', 'branch': 'CSE'}}`,
        "A new student record is inserted using ID 102.",
        "Using an existing ID replaces its associated record.",
        "Add three new student records."
    ),

    example(
        "Nested Loop",
        "Iterating Through Nested Dictionaries",
        "Nested loops can display every field of every record.",
        "for key, record in dictionary.items():",
        `students = {
    101: {"name": "Ravi", "marks": 90},
    102: {"name": "Anu", "marks": 95}
}

for roll, record in students.items():
    print("Roll:", roll)

    for key, value in record.items():
        print(key, ":", value)`,
        `Roll: 101
name : Ravi
marks : 90
Roll: 102
name : Anu
marks : 95`,
        "The outer loop visits students and the inner loop visits their fields.",
        "The inner value must support items() for this approach.",
        "Display all employee records using nested loops."
    )

];

// ========================================
// TOPIC 8: COMPREHENSIONS AND APPLICATIONS
// ========================================

const advancedExamples = [

    example(
        "Comprehension",
        "Dictionary Comprehension",
        "Dictionary comprehension creates key-value pairs using a compact loop expression.",
        "{key: value for item in iterable}",
        `squares = {
    x: x ** 2
    for x in range(1, 6)
}

print(squares)`,
        `{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}`,
        "Each number becomes a key and its square becomes the value.",
        "Dictionary comprehensions require a colon between key and value.",
        "Create a dictionary of numbers and their cubes."
    ),

    example(
        "Filter",
        "Conditional Dictionary Comprehension",
        "An if condition filters entries during dictionary creation.",
        "{k: v for k, v in data.items() if condition}",
        `marks = {
    "Ravi": 90,
    "Anu": 35,
    "Kiran": 80
}

passed = {
    name: mark
    for name, mark in marks.items()
    if mark >= 40
}

print(passed)`,
        `{'Ravi': 90, 'Kiran': 80}`,
        "Only students with marks of at least 40 are included.",
        "The filter condition must appear after the for expression.",
        "Filter products costing more than 1000."
    ),

    example(
        "zip()",
        "Creating a Dictionary from Two Lists",
        "The zip() function combines corresponding elements from iterables.",
        "dict(zip(keys, values))",
        `subjects = ["Python", "Java", "SQL"]
marks = [90, 85, 95]

result = dict(zip(subjects, marks))

print(result)`,
        `{'Python': 90, 'Java': 85, 'SQL': 95}`,
        "Each subject is paired with its corresponding mark.",
        "zip() normally stops at the shortest iterable.",
        "Combine student names and marks into a dictionary."
    ),

    example(
        "Frequency",
        "Character Frequency Counter",
        "A dictionary can count how often each character appears.",
        "frequency[key] = frequency.get(key, 0) + 1",
        `word = "banana"
frequency = {}

for char in word:
    frequency[char] = (
        frequency.get(char, 0) + 1
    )

print(frequency)`,
        `{'b': 1, 'a': 3, 'n': 2}`,
        "Each character count increases whenever that character appears.",
        "Using direct access for a missing key raises KeyError.",
        "Count the frequency of characters in your name."
    ),

    example(
        "Student Report",
        "Student Marks Management",
        "Dictionaries can store and process student marks.",
        "sum(dictionary.values()) / len(dictionary)",
        `marks = {
    "Python": 90,
    "Java": 85,
    "SQL": 95
}

total = sum(marks.values())
average = total / len(marks)
best = max(marks, key=marks.get)

print("Total:", total)
print("Average:", average)
print("Best subject:", best)
print("Highest mark:", marks[best])`,
        `Total: 270
Average: 90.0
Best subject: SQL
Highest mark: 95`,
        "The program calculates total marks, average marks and the highest-scoring subject.",
        "Check that the dictionary is not empty before calculating an average or maximum.",
        "Create a report for five subjects."
    )

];

// ========================================
// EXPORT ALL DICTIONARY LESSONS
// ========================================

export const dictionaryLessons = [

    createLesson(
        "py-dict-fundamentals",
        "Dictionary Fundamentals",
        "A dictionary is a mutable collection that stores unique keys associated with values.",
        [
            "Dictionaries store key-value pairs.",
            "Keys must be unique and hashable.",
            "Values can contain different data types.",
            "Dictionaries preserve insertion order in modern Python.",
            "Dictionaries are mutable."
        ],
        fundamentalExamples,
        "What is the difference between a list and a dictionary?"
    ),

    createLesson(
        "py-dict-accessing",
        "Accessing Dictionary Elements",
        "Dictionary elements can be accessed using keys and built-in dictionary methods.",
        [
            "Square brackets retrieve values using keys.",
            "get() safely handles missing keys.",
            "keys() returns a view of keys.",
            "values() returns a view of values.",
            "items() returns a view of key-value pairs."
        ],
        accessingExamples,
        "What is the difference between get() and square bracket access?"
    ),

    createLesson(
        "py-dict-updating",
        "Adding and Updating Elements",
        "Dictionary entries can be inserted, modified and merged.",
        [
            "Assigning a missing key inserts an entry.",
            "Assigning an existing key updates its value.",
            "update() modifies multiple entries.",
            "setdefault() inserts missing keys.",
            "Dictionary merge operators require Python 3.9 or later."
        ],
        updatingExamples,
        "What is the difference between get() and setdefault()?"
    ),

    createLesson(
        "py-dict-removing",
        "Removing Dictionary Elements",
        "Python provides methods and statements for removing dictionary entries.",
        [
            "pop() removes a specified key.",
            "popitem() removes the last inserted pair.",
            "del removes an entry.",
            "clear() removes all entries.",
            "A default value can make pop() safe for missing keys."
        ],
        removingExamples,
        "What is the difference between pop() and popitem()?"
    ),

    createLesson(
        "py-dict-methods",
        "Dictionary Methods",
        "Dictionary methods and built-in functions support copying, initialization and membership checks.",
        [
            "copy() creates a shallow copy.",
            "fromkeys() initializes multiple keys.",
            "len() counts entries.",
            "Membership operators check keys by default.",
            "deepcopy() can independently copy nested mutable data."
        ],
        methodExamples,
        "What is the difference between shallow copy and deep copy?"
    ),

    createLesson(
        "py-dict-iteration",
        "Dictionary Iteration",
        "Loops can visit dictionary keys, values and key-value pairs.",
        [
            "Direct iteration visits keys.",
            "values() supports value iteration.",
            "items() supports key-value iteration.",
            "sorted() can arrange keys before iteration.",
            "enumerate() adds a counter."
        ],
        iterationExamples,
        "How do you iterate through dictionary keys and values together?"
    ),

    createLesson(
        "py-dict-nested",
        "Nested Dictionaries",
        "Nested dictionaries organize structured information such as student and employee records.",
        [
            "A dictionary can contain other dictionaries.",
            "Multiple keys access nested values.",
            "Nested entries can be updated.",
            "New records can be inserted dynamically.",
            "Nested loops can display structured records."
        ],
        nestedExamples,
        "How do you access and update a nested dictionary?",
        "Intermediate"
    ),

    createLesson(
        "py-dict-advanced",
        "Dictionary Comprehension and Applications",
        "Dictionary comprehensions and built-in functions simplify data processing and practical applications.",
        [
            "Comprehensions create dictionaries concisely.",
            "Conditions filter dictionary entries.",
            "zip() combines corresponding values.",
            "Dictionaries support frequency counting.",
            "Dictionaries are useful for structured data management."
        ],
        advancedExamples,
        "What are the advantages of dictionary comprehension?",
        "Intermediate"
    )

];