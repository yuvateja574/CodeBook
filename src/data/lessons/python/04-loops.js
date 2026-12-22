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
// 1. FOR LOOP
// ========================================

const forExamples = [

    example(
        "Basic",
        "Basic For Loop",
        "A for loop repeats a block of code for every item in an iterable.",
        `for variable in iterable:
    statement`,
        `for i in range(1, 6):
    print(i)`,
        `1
2
3
4
5`,
        "The loop assigns each number from 1 to 5 to i and prints it.",
        "The ending value of range() is excluded.",
        "Print numbers from 1 to 20."
    ),

    example(
        "List",
        "Iterating Through a List",
        "A for loop can access every element of a list.",
        `for item in list_name:
    statement`,
        `languages = ["Python", "Java", "C"]

for language in languages:
    print(language)`,
        `Python
Java
C`,
        "Each list element is assigned to language during one iteration.",
        "Do not unnecessarily modify the list while iterating through it.",
        "Create a list of five subjects and display them."
    ),

    example(
        "String",
        "Iterating Through a String",
        "Strings can be traversed one character at a time.",
        `for character in string:
    statement`,
        `word = "Python"

for character in word:
    print(character)`,
        `P
y
t
h
o
n`,
        "The loop accesses each character in its original order.",
        "Python string indexing starts at zero.",
        "Count the vowels in a string using a for loop."
    ),

    example(
        "Sum",
        "Sum of Natural Numbers",
        "A for loop can accumulate values using a variable.",
        `total = 0

for number in iterable:
    total += number`,
        `total = 0

for i in range(1, 6):
    total += i

print("Sum:", total)`,
        "Sum: 15",
        "The total changes from 0 to 1, 3, 6, 10 and finally 15.",
        "Initialize the total before starting the loop.",
        "Calculate the sum of numbers from 1 to 100."
    )

];

// ========================================
// 2. WHILE LOOP
// ========================================

const whileExamples = [

    example(
        "Basic",
        "Basic While Loop",
        "A while loop repeats statements while its condition remains true.",
        `while condition:
    statement
    update`,
        `i = 1

while i <= 5:
    print(i)
    i += 1`,
        `1
2
3
4
5`,
        "The variable increases after each iteration. The loop stops when i becomes 6.",
        "Forgetting to update the loop variable may create an infinite loop.",
        "Print numbers from 1 to 10 using while."
    ),

    example(
        "Reverse",
        "Reverse Counting",
        "A while loop can count backwards by decreasing its control variable.",
        `while condition:
    statement
    variable -= 1`,
        `i = 5

while i >= 1:
    print(i)
    i -= 1`,
        `5
4
3
2
1`,
        "The variable decreases by one until the condition becomes false.",
        "Use the correct comparison when counting backwards.",
        "Print numbers from 20 to 1."
    ),

    example(
        "Factorial",
        "Factorial Using While Loop",
        "A while loop can calculate the product of consecutive positive integers.",
        `factorial = 1

while condition:
    factorial *= number
    number -= 1`,
        `number = 5
factorial = 1

while number > 0:
    factorial *= number
    number -= 1

print("Factorial:", factorial)`,
        "Factorial: 120",
        "The program calculates 5 multiplied by 4, 3, 2 and 1.",
        "Initialize factorial to 1, not 0.",
        "Calculate the factorial of 7."
    ),

    example(
        "Digits",
        "Count Digits in a Number",
        "Repeated floor division can remove the last digit of a positive integer.",
        `while number > 0:
    count += 1
    number //= 10`,
        `number = 12345
count = 0

while number > 0:
    count += 1
    number //= 10

print("Digits:", count)`,
        "Digits: 5",
        "Each floor division removes one decimal digit until the number becomes zero.",
        "Handle zero and negative integers separately.",
        "Calculate the sum of digits in a positive integer."
    )

];

// ========================================
// 3. RANGE FUNCTION
// ========================================

const rangeExamples = [

    example(
        "Stop",
        "Range With One Argument",
        "range(stop) generates a sequence starting from zero.",
        "range(stop)",
        `for i in range(5):
    print(i)`,
        `0
1
2
3
4`,
        "The sequence starts at 0 and stops before 5.",
        "range(5) does not include 5.",
        "Display numbers from 0 to 9."
    ),

    example(
        "Start/Stop",
        "Range With Two Arguments",
        "range(start, stop) generates values from start up to but excluding stop.",
        "range(start, stop)",
        `for i in range(3, 8):
    print(i)`,
        `3
4
5
6
7`,
        "The first value is 3 and the last value is 7.",
        "The stop argument is excluded.",
        "Print numbers from 10 to 20."
    ),

    example(
        "Step",
        "Range With Step",
        "The step argument determines the difference between consecutive values.",
        "range(start, stop, step)",
        `for i in range(2, 11, 2):
    print(i)`,
        `2
4
6
8
10`,
        "The sequence starts at 2 and increases by 2.",
        "The step argument cannot be zero.",
        "Print odd numbers from 1 to 19."
    ),

    example(
        "Negative",
        "Range With Negative Step",
        "A negative step generates values in descending order.",
        "range(start, stop, negative_step)",
        `for i in range(10, 0, -2):
    print(i)`,
        `10
8
6
4
2`,
        "The sequence decreases by 2 and stops before reaching zero.",
        "Use a negative step when the start is greater than the stop.",
        "Print numbers from 20 to 5 in descending order."
    )

];

// ========================================
// 4. NESTED LOOPS
// ========================================

const nestedLoopExamples = [

    example(
        "Basic",
        "Basic Nested For Loop",
        "A nested loop is a loop placed inside another loop.",
        `for i in iterable1:
    for j in iterable2:
        statement`,
        `for i in range(1, 3):
    for j in range(1, 4):
        print(i, j)`,
        `1 1
1 2
1 3
2 1
2 2
2 3`,
        "The inner loop completes three iterations for each outer iteration.",
        "Maintain correct indentation for both loops.",
        "Create a nested loop with three outer and four inner iterations."
    ),

    example(
        "Square",
        "Square Star Pattern",
        "Nested loops can generate rows and columns of a pattern.",
        `for i in range(rows):
    for j in range(columns):
        print("*", end=" ")
    print()`,
        `for i in range(3):
    for j in range(3):
        print("*", end=" ")
    print()`,
        `* * *
* * *
* * *`,
        "The outer loop controls rows and the inner loop controls columns.",
        "Place print() outside the inner loop to create a new row.",
        "Print a 5 by 5 star pattern."
    ),

    example(
        "Triangle",
        "Right Triangle Star Pattern",
        "The inner loop can depend on the current outer loop value.",
        `for i in range(1, rows + 1):
    for j in range(i):
        print("*", end=" ")
    print()`,
        `for i in range(1, 6):
    for j in range(i):
        print("*", end=" ")
    print()`,
        `*
* *
* * *
* * * *
* * * * *`,
        "The number of stars increases by one for each row.",
        "Use range(i) to produce exactly i stars.",
        "Create an inverted triangle pattern."
    ),

    example(
        "Tables",
        "Multiple Multiplication Tables",
        "Nested loops can generate multiple multiplication tables.",
        `for i in range(start, stop):
    for j in range(1, limit):
        print(i, j, i * j)`,
        `for i in range(2, 5):
    for j in range(1, 4):
        print(f"{i} x {j} = {i * j}")
    print()`,
        `2 x 1 = 2
2 x 2 = 4
2 x 3 = 6

3 x 1 = 3
3 x 2 = 6
3 x 3 = 9

4 x 1 = 4
4 x 2 = 8
4 x 3 = 12`,
        "The outer loop selects the table and the inner loop selects its multiplier.",
        "Use the correct range limits for the required tables.",
        "Display multiplication tables from 1 to 10."
    )

];

// ========================================
// 5. BREAK STATEMENT
// ========================================

const breakExamples = [

    example(
        "Basic",
        "Basic Break Statement",
        "The break statement immediately terminates the nearest enclosing loop.",
        `for item in iterable:
    if condition:
        break`,
        `for i in range(1, 10):
    if i == 5:
        break
    print(i)`,
        `1
2
3
4`,
        "When i becomes 5, break terminates the loop before print executes.",
        "Break must appear inside a loop.",
        "Stop a loop when the value reaches 8."
    ),

    example(
        "While",
        "Break Inside While Loop",
        "Break can terminate a while loop even when its condition is still true.",
        `while condition:
    if stop_condition:
        break`,
        `i = 1

while i <= 10:
    if i == 4:
        break

    print(i)
    i += 1`,
        `1
2
3`,
        "The loop stops immediately when i becomes 4.",
        "Make sure the loop variable is updated when break is not executed.",
        "Stop a while loop when its counter reaches 6."
    ),

    example(
        "Search",
        "Search for an Element",
        "Break avoids unnecessary iterations after a target is found.",
        `for item in collection:
    if item == target:
        break`,
        `numbers = [10, 20, 30, 40, 50]
target = 30

for number in numbers:
    if number == target:
        print("Found:", number)
        break`,
        "Found: 30",
        "The loop stops as soon as it finds the target value.",
        "Handle the situation where the target is absent.",
        "Search for a student name in a list."
    ),

    example(
        "Nested",
        "Break Inside Nested Loops",
        "Break terminates only the nearest enclosing loop.",
        `for i in iterable1:
    for j in iterable2:
        if condition:
            break`,
        `for i in range(1, 4):
    for j in range(1, 5):
        if j == 3:
            break
        print(i, j)`,
        `1 1
1 2
2 1
2 2
3 1
3 2`,
        "The inner loop stops at j = 3, but the outer loop continues.",
        "A single break does not automatically terminate every nested loop.",
        "Create a nested loop that stops its inner loop at 5."
    )

];

// ========================================
// 6. CONTINUE STATEMENT
// ========================================

const continueExamples = [

    example(
        "Basic",
        "Basic Continue Statement",
        "Continue skips the remaining statements in the current iteration.",
        `for item in iterable:
    if condition:
        continue
    statement`,
        `for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,
        `1
2
4
5`,
        "The iteration containing 3 skips print and moves to the next value.",
        "Continue skips an iteration rather than terminating the loop.",
        "Print numbers from 1 to 10 except 5."
    ),

    example(
        "Odd",
        "Skip Even Numbers",
        "Continue can filter unwanted values during iteration.",
        `if number % 2 == 0:
    continue`,
        `for i in range(1, 11):
    if i % 2 == 0:
        continue
    print(i)`,
        `1
3
5
7
9`,
        "Even numbers are skipped, leaving only odd numbers.",
        "Check the modulus condition carefully.",
        "Print only even numbers using continue."
    ),

    example(
        "While",
        "Continue Inside While Loop",
        "Continue works with while loops, but updates must be handled correctly.",
        `while condition:
    variable += 1
    if skip_condition:
        continue`,
        `i = 0

while i < 5:
    i += 1

    if i == 3:
        continue

    print(i)`,
        `1
2
4
5`,
        "The variable is updated before continue, preventing the loop from getting stuck at 3.",
        "Skipping the counter update may cause an infinite loop.",
        "Skip the number 7 in a while loop."
    ),

    example(
        "Filter",
        "Filter Negative Numbers",
        "Continue can ignore values that do not satisfy a requirement.",
        `for number in numbers:
    if number < 0:
        continue
    statement`,
        `numbers = [10, -5, 20, -8, 30]

for number in numbers:
    if number < 0:
        continue

    print(number)`,
        `10
20
30`,
        "Negative values are skipped and nonnegative values are displayed.",
        "Zero is neither positive nor negative.",
        "Skip all numbers smaller than 50 in a list."
    )

];

// ========================================
// 7. PASS STATEMENT
// ========================================

const passExamples = [

    example(
        "Basic",
        "Basic Pass Statement",
        "Pass is a null statement that performs no action.",
        `if condition:
    pass`,
        `number = 10

if number > 0:
    pass

print("Program completed")`,
        "Program completed",
        "The if block executes pass, which does nothing.",
        "Pass does not terminate or skip an iteration.",
        "Create an empty conditional block using pass."
    ),

    example(
        "Loop",
        "Pass Inside a Loop",
        "Pass can act as a placeholder inside a loop.",
        `for item in iterable:
    pass`,
        `for i in range(5):
    pass

print("Loop completed")`,
        "Loop completed",
        "The loop performs five iterations without executing any meaningful operation.",
        "Pass does not prevent the loop from iterating.",
        "Create an empty loop with ten iterations."
    ),

    example(
        "Function",
        "Empty Function",
        "Pass allows a function to be defined before its implementation is ready.",
        `def function_name():
    pass`,
        `def calculate():
    pass

print(calculate())`,
        "None",
        "The function executes pass and returns None implicitly.",
        "Pass does not return a calculated result.",
        "Create placeholder functions for addition and subtraction."
    ),

    example(
        "Class",
        "Empty Class",
        "Pass allows a class body to remain empty temporarily.",
        `class ClassName:
    pass`,
        `class Student:
    pass

student = Student()

print(type(student).__name__)`,
        "Student",
        "An empty Student class is defined and an instance is created.",
        "Pass is a placeholder, not a constructor.",
        "Create an empty Employee class."
    )

];

// ========================================
// 8. LOOP-ELSE STATEMENT
// ========================================

const loopElseExamples = [

    example(
        "For-Else",
        "For Loop With Else",
        "The else block executes when a for loop finishes without break.",
        `for item in iterable:
    statement
else:
    statement`,
        `for i in range(1, 4):
    print(i)
else:
    print("Loop completed")`,
        `1
2
3
Loop completed`,
        "The loop finishes normally, so the else block executes.",
        "Loop-else behaves differently from if-else.",
        "Create a for-else loop that prints numbers from 1 to 5."
    ),

    example(
        "While-Else",
        "While Loop With Else",
        "The else block executes when the while condition becomes false without break.",
        `while condition:
    statement
else:
    statement`,
        `i = 1

while i <= 3:
    print(i)
    i += 1
else:
    print("Finished")`,
        `1
2
3
Finished`,
        "When i becomes 4, the condition becomes false and else executes.",
        "Align else with while, not with statements inside the loop.",
        "Create a countdown using while-else."
    ),

    example(
        "Break",
        "Loop-Else With Break",
        "A break statement prevents the corresponding loop-else block from executing.",
        `for item in iterable:
    if condition:
        break
else:
    statement`,
        `for i in range(1, 6):
    if i == 3:
        break

    print(i)
else:
    print("Loop completed")

print("Program finished")`,
        `1
2
Program finished`,
        "Break terminates the loop at 3, so the else block is skipped.",
        "The else block is not executed after break.",
        "Compare the output with and without break."
    ),

    example(
        "Prime",
        "Prime Number Using For-Else",
        "Loop-else can determine whether a search completed without finding a divisor.",
        `for i in range(2, number):
    if number % i == 0:
        break
else:
    statement`,
        `number = 17

if number < 2:
    print("Not prime")
else:
    for i in range(2, number):
        if number % i == 0:
            print("Not prime")
            break
    else:
        print("Prime number")`,
        "Prime number",
        "No integer from 2 to 16 divides 17 exactly, so the loop-else block executes.",
        "Numbers smaller than 2 are not prime.",
        "Test the program using 1, 2, 15 and 23."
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
        category: "Loops and Control Statements",
        level,
        explanation,
        points,

        // Original notebook compatibility

        syntax: examples[0].syntax,
        code: examples[0].code,
        output: examples[0].output,
        practice: examples[0].practice,

        // Enhanced notebook system

        examples,
        interview
    };
}

// ========================================
// EXPORT ALL LOOP LESSONS
// ========================================

export const loopLessons = [

    createLesson(
        "py-for-detailed",
        "For Loop",
        "A for loop iterates over the elements of an iterable.",
        [
            "Used for repeated execution.",
            "Supports lists, strings, tuples and ranges.",
            "Automatically accesses successive elements.",
            "Indentation defines the loop body."
        ],
        forExamples,
        "What is the difference between for and while loops?"
    ),

    createLesson(
        "py-while-detailed",
        "While Loop",
        "A while loop repeats a block while its condition is truthy.",
        [
            "Condition-controlled iteration.",
            "The condition is checked before each iteration.",
            "The loop may execute zero times.",
            "Update control variables appropriately."
        ],
        whileExamples,
        "What causes an infinite while loop?"
    ),

    createLesson(
        "py-range-detailed",
        "Range Function",
        "The range function represents an immutable sequence of integers.",
        [
            "Supports start, stop and step arguments.",
            "The default start is zero.",
            "The default step is one.",
            "The stop value is excluded.",
            "The step cannot be zero."
        ],
        rangeExamples,
        "What is the difference between range(5) and range(1, 5)?"
    ),

    createLesson(
        "py-nested-loops",
        "Nested Loops",
        "Nested loops execute one loop inside another loop.",
        [
            "Useful for patterns and multidimensional data.",
            "The outer loop controls outer iterations.",
            "The inner loop executes for each outer iteration.",
            "Nested loops may increase time complexity."
        ],
        nestedLoopExamples,
        "What is the time complexity of two nested loops that each execute n times?",
        "Intermediate"
    ),

    createLesson(
        "py-break-detailed",
        "Break Statement",
        "Break immediately terminates the nearest enclosing loop.",
        [
            "Stops loop execution.",
            "Works with for and while loops.",
            "Often used in searching.",
            "Terminates only the nearest loop."
        ],
        breakExamples,
        "Does break terminate every loop in a nested loop structure?"
    ),

    createLesson(
        "py-continue-detailed",
        "Continue Statement",
        "Continue skips the remaining statements of the current iteration.",
        [
            "Does not terminate the entire loop.",
            "Moves to the next iteration.",
            "Useful for filtering values.",
            "Requires careful counter updates in while loops."
        ],
        continueExamples,
        "What is the difference between break and continue?"
    ),

    createLesson(
        "py-pass-detailed",
        "Pass Statement",
        "Pass is a placeholder statement that performs no operation.",
        [
            "Used in empty blocks.",
            "Supports incomplete functions and classes.",
            "Does not terminate a loop.",
            "Does not skip the remaining iteration."
        ],
        passExamples,
        "What is the difference between pass and continue?"
    ),

    createLesson(
        "py-loop-else",
        "Loop-Else Statement",
        "Python loops support an optional else block that executes after normal completion.",
        [
            "Supported by for and while loops.",
            "Executes when the loop finishes without break.",
            "Useful in searching algorithms.",
            "Continue does not prevent loop-else execution."
        ],
        loopElseExamples,
        "When does the else block of a loop execute?",
        "Intermediate"
    )

];