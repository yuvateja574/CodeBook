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
        category: "Sets and Set Methods",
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
// TOPIC 1: SET FUNDAMENTALS
// ========================================

const fundamentalExamples = [

    example(
        "Creation",
        "Creating a Set",
        "A set is an unordered collection of unique, hashable elements.",
        "set_name = {value1, value2, value3}",
        `numbers = {10, 20, 30}

print(sorted(numbers))
print(type(numbers))`,
        `[10, 20, 30]
<class 'set'>`,
        "Python creates a set containing three unique values.",
        "Sets do not support positional indexing.",
        "Create a set containing five numbers."
    ),

    example(
        "Empty",
        "Creating an Empty Set",
        "The set() constructor creates an empty set.",
        "set_name = set()",
        `a = set()
b = {}

print(type(a))
print(type(b))`,
        `<class 'set'>
<class 'dict'>`,
        "set() creates an empty set, while {} creates an empty dictionary.",
        "Do not use {} to create an empty set.",
        "Create an empty set and display its length."
    ),

    example(
        "Unique",
        "Removing Duplicate Values",
        "Sets automatically eliminate duplicate elements.",
        "set(iterable)",
        `numbers = [10, 20, 10, 30, 20]

result = set(numbers)

print(sorted(result))`,
        `[10, 20, 30]`,
        "Repeated values are stored only once.",
        "Converting a list into a set does not preserve its original order.",
        "Remove duplicates from a list of names."
    ),

    example(
        "Mixed",
        "Mixed Data Types",
        "Sets can contain different hashable data types.",
        "data = {integer, string, float}",
        `data = {10, "Python", 5.5}

print(10 in data)
print("Python" in data)
print(len(data))`,
        `True
True
3`,
        "The set stores three distinct hashable values.",
        "Lists, dictionaries and mutable sets cannot be set elements.",
        "Create a set containing different data types."
    ),

    example(
        "set()",
        "Set Constructor",
        "The set() constructor converts an iterable into a set.",
        "set(iterable)",
        `letters = set("banana")

print(sorted(letters))`,
        `['a', 'b', 'n']`,
        "Repeated characters are automatically removed.",
        "A single integer is not an iterable.",
        "Find the unique characters in your name."
    )

];

// ========================================
// TOPIC 2: ADDING AND REMOVING ELEMENTS
// ========================================

const modificationExamples = [

    example(
        "add()",
        "Add Method",
        "The add() method inserts one element into a set.",
        "set_name.add(value)",
        `numbers = {10, 20}

numbers.add(30)

print(sorted(numbers))`,
        `[10, 20, 30]`,
        "The value 30 is added to the original set.",
        "add() accepts only one element at a time.",
        "Add a new subject to a set."
    ),

    example(
        "update()",
        "Update Method",
        "The update() method adds elements from one or more iterables.",
        "set_name.update(iterable)",
        `numbers = {10, 20}

numbers.update([20, 30, 40])

print(sorted(numbers))`,
        `[10, 20, 30, 40]`,
        "All unique elements from the list are added.",
        "update() modifies the original set and returns None.",
        "Add multiple names to a set."
    ),

    example(
        "remove()",
        "Remove Method",
        "The remove() method deletes a specified element.",
        "set_name.remove(value)",
        `numbers = {10, 20, 30}

numbers.remove(20)

print(sorted(numbers))`,
        `[10, 30]`,
        "The value 20 is removed from the set.",
        "remove() raises KeyError if the element is absent.",
        "Remove a subject from a set."
    ),

    example(
        "discard()",
        "Discard Method",
        "The discard() method removes an element if it exists.",
        "set_name.discard(value)",
        `numbers = {10, 20, 30}

numbers.discard(20)
numbers.discard(100)

print(sorted(numbers))`,
        `[10, 30]`,
        "The value 20 is removed. The missing value 100 is ignored.",
        "Unlike remove(), discard() does not raise KeyError for missing elements.",
        "Safely remove a value that may not exist."
    ),

    example(
        "pop()",
        "Pop Method",
        "The pop() method removes and returns an arbitrary set element.",
        "set_name.pop()",
        `numbers = {10}

removed = numbers.pop()

print(removed)
print(numbers)`,
        `10
set()`,
        "The only available element is removed and returned.",
        "pop() does not guarantee which element is removed from a larger set.",
        "Remove an element and display the remaining set."
    ),

    example(
        "clear()",
        "Clear Method",
        "The clear() method removes every element from a set.",
        "set_name.clear()",
        `numbers = {10, 20, 30}

numbers.clear()

print(numbers)
print(len(numbers))`,
        `set()
0`,
        "The original set becomes empty.",
        "clear() does not delete the variable itself.",
        "Clear a set containing five names."
    )

];

// ========================================
// TOPIC 3: SET OPERATIONS
// ========================================

const operationExamples = [

    example(
        "union()",
        "Union Method",
        "Union combines all unique elements from multiple sets.",
        "set1.union(set2)",
        `a = {1, 2, 3}
b = {3, 4, 5}

result = a.union(b)

print(sorted(result))`,
        `[1, 2, 3, 4, 5]`,
        "Every element from both sets appears once.",
        "union() does not modify the original sets.",
        "Combine two sets of programming languages."
    ),

    example(
        "|",
        "Union Operator",
        "The | operator performs set union.",
        "set1 | set2",
        `a = {10, 20}
b = {20, 30}

print(sorted(a | b))`,
        `[10, 20, 30]`,
        "The result contains elements belonging to either set.",
        "The operator requires set-compatible operands.",
        "Combine two sets using the union operator."
    ),

    example(
        "intersection()",
        "Intersection Method",
        "Intersection returns elements common to the sets.",
        "set1.intersection(set2)",
        `a = {1, 2, 3}
b = {2, 3, 4}

result = a.intersection(b)

print(sorted(result))`,
        `[2, 3]`,
        "Only values present in both sets are returned.",
        "Intersection is different from union.",
        "Find common subjects between two students."
    ),

    example(
        "&",
        "Intersection Operator",
        "The & operator returns common elements.",
        "set1 & set2",
        `a = {10, 20, 30}
b = {20, 30, 40}

print(sorted(a & b))`,
        `[20, 30]`,
        "The values 20 and 30 occur in both sets.",
        "Do not confuse & with the logical and operator.",
        "Find common numbers using &."
    ),

    example(
        "difference()",
        "Difference Method",
        "Difference returns elements in the first set but not the second.",
        "set1.difference(set2)",
        `a = {1, 2, 3, 4}
b = {3, 4, 5}

result = a.difference(b)

print(sorted(result))`,
        `[1, 2]`,
        "Elements shared with the second set are excluded.",
        "a.difference(b) may differ from b.difference(a).",
        "Find subjects available only in the first set."
    ),

    example(
        "-",
        "Difference Operator",
        "The - operator performs set difference.",
        "set1 - set2",
        `a = {10, 20, 30}
b = {20, 40}

print(sorted(a - b))
print(sorted(b - a))`,
        `[10, 30]
[40]`,
        "The result depends on the order of the operands.",
        "Set difference is not commutative.",
        "Compare the difference in both directions."
    ),

    example(
        "symmetric_difference()",
        "Symmetric Difference Method",
        "Symmetric difference returns elements belonging to exactly one of two sets.",
        "set1.symmetric_difference(set2)",
        `a = {1, 2, 3}
b = {3, 4, 5}

result = a.symmetric_difference(b)

print(sorted(result))`,
        `[1, 2, 4, 5]`,
        "Common elements are excluded from the combined result.",
        "Symmetric difference is not the same as union.",
        "Find subjects that are not shared by two students."
    ),

    example(
        "^",
        "Symmetric Difference Operator",
        "The ^ operator performs symmetric difference.",
        "set1 ^ set2",
        `a = {10, 20, 30}
b = {20, 30, 40}

print(sorted(a ^ b))`,
        `[10, 40]`,
        "Only elements exclusive to either set are returned.",
        "Common elements are excluded.",
        "Find non-common numbers using ^."
    )

];

// ========================================
// TOPIC 4: SET RELATIONSHIP METHODS
// ========================================

const relationshipExamples = [

    example(
        "issubset()",
        "Subset Method",
        "The issubset() method checks whether every element belongs to another set.",
        "set1.issubset(set2)",
        `a = {1, 2}
b = {1, 2, 3}

print(a.issubset(b))
print(b.issubset(a))
print(a <= b)
print(a < b)`,
        `True
False
True
True`,
        "All elements of a exist in b. The < operator checks for a proper subset.",
        "A set is a subset of itself but not a proper subset of itself.",
        "Check whether a set of subjects belongs to a larger set."
    ),

    example(
        "issuperset()",
        "Superset Method",
        "The issuperset() method checks whether a set contains every element of another set.",
        "set1.issuperset(set2)",
        `a = {1, 2, 3, 4}
b = {1, 2}

print(a.issuperset(b))
print(b.issuperset(a))
print(a >= b)
print(a > b)`,
        `True
False
True
True`,
        "Set a contains every element of b. The > operator checks for a proper superset.",
        "A superset does not always need to contain additional elements.",
        "Check whether a course list contains all required subjects."
    ),

    example(
        "isdisjoint()",
        "Disjoint Set Method",
        "The isdisjoint() method checks whether two sets have no common elements.",
        "set1.isdisjoint(set2)",
        `a = {1, 2}
b = {3, 4}
c = {2, 5}

print(a.isdisjoint(b))
print(a.isdisjoint(c))`,
        `True
False`,
        "Sets a and b share no elements, but a and c share 2.",
        "Disjoint sets must have an empty intersection.",
        "Check whether two groups have common members."
    )

];

// ========================================
// TOPIC 5: UPDATE METHODS AND COPYING
// ========================================

const updateExamples = [

    example(
        "intersection_update()",
        "Intersection Update Method",
        "This method modifies a set to retain only common elements.",
        "set1.intersection_update(set2)",
        `a = {1, 2, 3}
b = {2, 3, 4}

a.intersection_update(b)

print(sorted(a))`,
        `[2, 3]`,
        "The original set a now contains only shared elements.",
        "This method modifies the original set and returns None.",
        "Keep only common subjects in the original set."
    ),

    example(
        "difference_update()",
        "Difference Update Method",
        "This method removes elements found in another iterable.",
        "set1.difference_update(set2)",
        `a = {1, 2, 3, 4}
b = {3, 4}

a.difference_update(b)

print(sorted(a))`,
        `[1, 2]`,
        "The common elements are removed from a.",
        "Unlike difference(), this method modifies the original set.",
        "Remove completed tasks from a pending-task set."
    ),

    example(
        "symmetric_difference_update()",
        "Symmetric Difference Update",
        "This method updates a set with elements exclusive to either collection.",
        "set1.symmetric_difference_update(set2)",
        `a = {1, 2, 3}
b = {3, 4, 5}

a.symmetric_difference_update(b)

print(sorted(a))`,
        `[1, 2, 4, 5]`,
        "Common elements are removed and exclusive elements are retained.",
        "The method returns None instead of a new set.",
        "Update a set to contain only non-common values."
    ),

    example(
        "copy()",
        "Copy Method",
        "The copy() method creates a shallow copy of a set.",
        "new_set = set_name.copy()",
        `original = {10, 20, 30}

duplicate = original.copy()
duplicate.add(40)

print(sorted(original))
print(sorted(duplicate))`,
        `[10, 20, 30]
[10, 20, 30, 40]`,
        "The copied set can be modified independently.",
        "Using duplicate = original does not create a separate set.",
        "Copy a set and remove an element from the copy."
    ),

    example(
        "|= &= -= ^=",
        "Set Assignment Operators",
        "Assignment operators perform set operations and update the set.",
        "a |= b, a &= b, a -= b, a ^= b",
        `a = {1, 2}
a |= {3}
print(sorted(a))

b = {1, 2, 3}
b &= {2, 3}
print(sorted(b))

c = {1, 2, 3}
c -= {2}
print(sorted(c))

d = {1, 2}
d ^= {2, 3}
print(sorted(d))`,
        `[1, 2, 3]
[2, 3]
[1, 3]
[1, 3]`,
        "Each operator updates its corresponding set in place.",
        "These operators modify the original mutable set.",
        "Practice all four set assignment operators."
    )

];

// ========================================
// TOPIC 6: FROZEN SETS AND ADVANCED SETS
// ========================================

const advancedExamples = [

    example(
        "frozenset()",
        "Creating a Frozen Set",
        "A frozenset is an immutable collection of unique elements.",
        "frozenset(iterable)",
        `numbers = frozenset([10, 20, 30])

print(sorted(numbers))
print(type(numbers))`,
        `[10, 20, 30]
<class 'frozenset'>`,
        "Python creates an immutable set-like object.",
        "A frozenset does not support add(), remove() or update().",
        "Create a frozen set containing programming languages."
    ),

    example(
        "Immutable",
        "Frozen Set Immutability",
        "Frozen sets cannot be modified after creation.",
        "frozenset(iterable)",
        `numbers = frozenset([1, 2, 3])

try:
    numbers.add(4)
except AttributeError:
    print("Frozen set cannot be modified")`,
        `Frozen set cannot be modified`,
        "The add() method is unavailable for frozen sets.",
        "A frozenset variable can be reassigned, but the object cannot be mutated.",
        "Try removing an element from a frozen set."
    ),

    example(
        "Nested",
        "Nested Sets Using Frozenset",
        "Frozen sets are hashable and can be stored inside another set.",
        "set_name = {frozenset(iterable)}",
        `a = frozenset([1, 2])
b = frozenset([3, 4])

groups = {a, b}

print(len(groups))
print(a in groups)`,
        `2
True`,
        "Both frozen sets become elements of the outer set.",
        "A regular mutable set cannot be an element of another set.",
        "Create a set containing three frozen sets."
    ),

    example(
        "Comprehension",
        "Set Comprehension",
        "Set comprehension creates sets using compact loop expressions.",
        "{expression for item in iterable}",
        `squares = {
    x ** 2
    for x in range(1, 6)
}

print(sorted(squares))`,
        `[1, 4, 9, 16, 25]`,
        "Each number is squared and stored in a set.",
        "Set comprehension uses curly braces without key-value pairs.",
        "Create a set containing squares of even numbers."
    ),

    example(
        "Membership",
        "Set Membership and Built-in Functions",
        "Sets support membership checks and useful built-in functions.",
        "value in s, len(s), min(s), max(s), sum(s)",
        `numbers = {10, 20, 30}

print(20 in numbers)
print(50 not in numbers)
print(len(numbers))
print(min(numbers))
print(max(numbers))
print(sum(numbers))`,
        `True
True
3
10
30
60`,
        "Membership operators check values, while built-in functions process the collection.",
        "min(), max() and sum() require suitable element types.",
        "Calculate the sum and average of a numeric set."
    )

];

// ========================================
// EXPORT ALL SET LESSONS
// ========================================

export const setLessons = [

    createLesson(
        "py-set-fundamentals",
        "Set Fundamentals",
        "A set is an unordered, mutable collection of unique, hashable elements.",
        [
            "Sets do not allow duplicate elements.",
            "Sets do not support indexing or slicing.",
            "Sets can be modified after creation.",
            "An empty set is created using set().",
            "Set elements must be hashable."
        ],
        fundamentalExamples,
        "What is the difference between a list and a set?"
    ),

    createLesson(
        "py-set-modification",
        "Adding and Removing Elements",
        "Python provides several methods for inserting and removing set elements.",
        [
            "add() inserts one element.",
            "update() inserts elements from iterables.",
            "remove() raises KeyError for missing values.",
            "discard() safely ignores missing values.",
            "pop() removes an arbitrary element.",
            "clear() removes all elements."
        ],
        modificationExamples,
        "What is the difference between remove() and discard()?"
    ),

    createLesson(
        "py-set-operations",
        "Set Operations",
        "Set operations combine or compare collections using mathematical set theory.",
        [
            "Union combines all unique elements.",
            "Intersection returns common elements.",
            "Difference returns elements exclusive to the first set.",
            "Symmetric difference excludes common elements.",
            "These operations can return new sets."
        ],
        operationExamples,
        "What is the difference between union and symmetric difference?"
    ),

    createLesson(
        "py-set-relationships",
        "Set Relationship Methods",
        "Relationship methods determine how sets are related to each other.",
        [
            "issubset() checks whether all elements exist in another set.",
            "issuperset() checks whether another set is fully contained.",
            "isdisjoint() checks for an empty intersection.",
            "The <= and >= operators allow equal sets.",
            "The < and > operators check proper relationships."
        ],
        relationshipExamples,
        "What is the difference between a subset and a proper subset?"
    ),

    createLesson(
        "py-set-updates",
        "Set Update Methods and Copying",
        "Update methods modify existing sets, while copy() creates a separate set.",
        [
            "intersection_update() retains common elements.",
            "difference_update() removes shared elements.",
            "symmetric_difference_update() retains exclusive elements.",
            "copy() creates a shallow copy.",
            "Set assignment operators update mutable sets."
        ],
        updateExamples,
        "What is the difference between intersection() and intersection_update()?",
        "Intermediate"
    ),

    createLesson(
        "py-set-advanced",
        "Frozen Sets and Advanced Sets",
        "Advanced set concepts include immutable sets, nested frozen sets and comprehensions.",
        [
            "frozenset() creates an immutable set.",
            "Frozen sets can be elements of other sets.",
            "Set comprehension creates unique collections.",
            "Sets support efficient membership checking.",
            "Set iteration order is not guaranteed."
        ],
        advancedExamples,
        "What is the difference between set and frozenset?",
        "Intermediate"
    )

];