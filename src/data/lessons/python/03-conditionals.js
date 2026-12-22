// Reusable example builder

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
// 1. SIMPLE IF STATEMENT
// ========================================

const ifExamples = [

    example(
        "Positive",
        "Check Positive Number",
        "The if statement executes a block of code when its condition is true.",
        `if condition:
    statement`,
        `number = 15

if number > 0:
    print("Positive number")`,
        "Positive number",
        "15 is greater than zero, so the print statement executes.",
        "Do not forget the colon after the condition.",
        "Check whether a number is negative."
    ),

    example(
        "Marks",
        "Check Passing Marks",
        "An if statement can check whether a student satisfies a passing condition.",
        `if marks >= passing_marks:
    statement`,
        `marks = 75

if marks >= 40:
    print("Student passed")`,
        "Student passed",
        "75 is greater than or equal to 40.",
        "Use >= if the minimum passing mark is included.",
        "Check whether marks are greater than or equal to 60."
    ),

    example(
        "Even",
        "Check Even Number",
        "The modulus operator can be used inside a condition.",
        `if number % 2 == 0:
    statement`,
        `number = 12

if number % 2 == 0:
    print("Even number")`,
        "Even number",
        "12 divided by 2 leaves a remainder of zero.",
        "Use == for comparison instead of =.",
        "Check whether a number is divisible by 5."
    ),

    example(
        "Multiple",
        "Multiple Statements Inside If",
        "An if block can contain multiple indented statements.",
        `if condition:
    statement1
    statement2`,
        `number = 20

if number > 10:
    print("Greater than 10")
    print("Condition is true")

print("Program completed")`,
        `Greater than 10
Condition is true
Program completed`,
        "Both indented statements execute because the condition is true. The final statement executes independently.",
        "Statements inside the same block must have consistent indentation.",
        "Write an if block containing three print statements."
    )

];

// ========================================
// 2. IF-ELSE STATEMENT
// ========================================

const ifElseExamples = [

    example(
        "Even/Odd",
        "Even or Odd Number",
        "The if-else statement selects one of two alternative blocks.",
        `if condition:
    statement1
else:
    statement2`,
        `number = 7

if number % 2 == 0:
    print("Even")
else:
    print("Odd")`,
        "Odd",
        "7 divided by 2 leaves a remainder of 1, so the else block executes.",
        "The else statement does not require a condition.",
        "Check whether an entered number is even or odd."
    ),

    example(
        "Pass/Fail",
        "Student Pass or Fail",
        "The if-else statement can classify a result into two categories.",
        `if marks >= 40:
    statement1
else:
    statement2`,
        `marks = 35

if marks >= 40:
    print("Pass")
else:
    print("Fail")`,
        "Fail",
        "35 is less than 40, so the else block executes.",
        "Align else with its corresponding if statement.",
        "Check whether a student passes with a minimum of 50 marks."
    ),

    example(
        "Maximum",
        "Maximum of Two Numbers",
        "Comparison operators help select the greater of two numbers.",
        `if a >= b:
    statement1
else:
    statement2`,
        `a = 25
b = 40

if a >= b:
    print("Maximum:", a)
else:
    print("Maximum:", b)`,
        "Maximum: 40",
        "25 is smaller than 40, so b is displayed.",
        "Remember that the two numbers may also be equal.",
        "Find the minimum of two numbers."
    ),

    example(
        "String",
        "String Comparison",
        "Strings can be compared using equality operators.",
        `if text == expected:
    statement1
else:
    statement2`,
        `language = "Python"

if language == "Python":
    print("Python selected")
else:
    print("Other language selected")`,
        "Python selected",
        "Both strings contain the same characters.",
        "String comparisons are case-sensitive.",
        "Compare two strings after converting them to lowercase."
    )

];

// ========================================
// 3. IF-ELIF-ELSE STATEMENT
// ========================================

const elifExamples = [

    example(
        "Sign",
        "Positive, Negative or Zero",
        "The elif statement checks additional conditions when previous conditions are false.",
        `if condition1:
    statement1
elif condition2:
    statement2
else:
    statement3`,
        `number = -8

if number > 0:
    print("Positive")
elif number < 0:
    print("Negative")
else:
    print("Zero")`,
        "Negative",
        "The first condition is false. The second condition is true.",
        "Use elif instead of else if in Python.",
        "Classify a number entered by the user."
    ),

    example(
        "Grades",
        "Student Grade Calculator",
        "Multiple conditions can classify marks into grade categories.",
        `if condition1:
    statement1
elif condition2:
    statement2
else:
    statement3`,
        `marks = 85

if marks >= 90:
    print("Grade A+")
elif marks >= 80:
    print("Grade A")
elif marks >= 70:
    print("Grade B")
elif marks >= 60:
    print("Grade C")
elif marks >= 40:
    print("Grade D")
else:
    print("Fail")`,
        "Grade A",
        "85 does not satisfy the first condition but satisfies marks >= 80.",
        "Check higher grade thresholds before lower thresholds.",
        "Create a grade calculator that validates marks from 0 to 100."
    ),

    example(
        "Day",
        "Day Classification",
        "An elif chain can classify different input values.",
        `if value == option1:
    statement1
elif value == option2:
    statement2
else:
    statement3`,
        `day = 6

if day == 6 or day == 7:
    print("Weekend")
elif 1 <= day <= 5:
    print("Weekday")
else:
    print("Invalid day")`,
        "Weekend",
        "The value 6 represents Saturday in this example.",
        "Validate values outside the expected range.",
        "Display a day name based on a number from 1 to 7."
    ),

    example(
        "Calculator",
        "Simple Calculator",
        "An elif chain can select a mathematical operation.",
        `if operator == "+":
    statement1
elif operator == "-":
    statement2
else:
    statement3`,
        `a = 20
b = 5
operator = "*"

if operator == "+":
    print(a + b)
elif operator == "-":
    print(a - b)
elif operator == "*":
    print(a * b)
elif operator == "/":
    if b != 0:
        print(a / b)
    else:
        print("Cannot divide by zero")
else:
    print("Invalid operator")`,
        "100",
        "The multiplication condition is true, so 20 multiplied by 5 is displayed.",
        "Handle division by zero and invalid operators.",
        "Add modulus and exponentiation operations."
    )

];

// ========================================
// 4. NESTED IF STATEMENT
// ========================================

const nestedExamples = [

    example(
        "Basic",
        "Basic Nested If",
        "A nested if is an if statement placed inside another conditional block.",
        `if condition1:
    if condition2:
        statement`,
        `number = 20

if number > 0:
    if number % 2 == 0:
        print("Positive even number")`,
        "Positive even number",
        "The outer condition checks positivity. The inner condition checks divisibility by 2.",
        "The inner if statement must be indented.",
        "Check whether a number is positive and divisible by 5."
    ),

    example(
        "Largest",
        "Largest of Three Numbers",
        "Nested conditions can compare three values.",
        `if condition1:
    if condition2:
        statement1
    else:
        statement2
else:
    statement3`,
        `a = 15
b = 30
c = 20

if a >= b:
    if a >= c:
        print("Largest:", a)
    else:
        print("Largest:", c)
else:
    if b >= c:
        print("Largest:", b)
    else:
        print("Largest:", c)`,
        "Largest: 30",
        "a is smaller than b. The program then compares b with c.",
        "Include equality when comparing possible duplicate values.",
        "Find the smallest of three numbers using nested if."
    ),

    example(
        "Eligibility",
        "Exam Eligibility",
        "Nested if statements can check multiple academic requirements.",
        `if condition1:
    if condition2:
        statement1
    else:
        statement2
else:
    statement3`,
        `attendance = 85
marks = 65

if attendance >= 75:
    if marks >= 40:
        print("Eligible")
    else:
        print("Insufficient marks")
else:
    print("Insufficient attendance")`,
        "Eligible",
        "Both attendance and marks satisfy the example requirements.",
        "Check which else belongs to which if.",
        "Add another condition for assignment completion."
    ),

    example(
        "Leap Year",
        "Leap Year Checker",
        "Nested conditions can implement rules involving multiple divisibility checks.",
        `if condition1:
    if condition2:
        statement1
    else:
        statement2
else:
    statement3`,
        `year = 2024

if year % 4 == 0:
    if year % 100 == 0:
        if year % 400 == 0:
            print("Leap year")
        else:
            print("Not a leap year")
    else:
        print("Leap year")
else:
    print("Not a leap year")`,
        "Leap year",
        "2024 is divisible by 4 but not by 100, so it is a leap year.",
        "Century years must be divisible by 400 to be leap years.",
        "Test the program using 1900, 2000 and 2025."
    )

];

// ========================================
// 5. CONDITIONAL EXPRESSIONS
// ========================================

const conditionalExpressionExamples = [

    example(
        "Basic",
        "Conditional Expression",
        "A conditional expression selects one of two values in a single expression.",
        "value_if_true if condition else value_if_false",
        `number = 10

result = "Positive" if number > 0 else "Non-positive"

print(result)`,
        "Positive",
        "The condition is true, so the first value is selected.",
        "A conditional expression requires an else value.",
        "Check whether a number is greater than 100."
    ),

    example(
        "Even/Odd",
        "Even or Odd in One Line",
        "A conditional expression can simplify short if-else statements.",
        `"Even" if number % 2 == 0 else "Odd"`,
        `number = 9

result = "Even" if number % 2 == 0 else "Odd"

print(result)`,
        "Odd",
        "The remainder is not zero, so Odd is selected.",
        "Do not use assignment inside the comparison condition.",
        "Classify a number as divisible or not divisible by 3."
    ),

    example(
        "Maximum",
        "Maximum Using Conditional Expression",
        "A conditional expression can select the greater of two values.",
        "maximum = a if a >= b else b",
        `a = 45
b = 30

maximum = a if a >= b else b

print(maximum)`,
        "45",
        "a is greater than b, so a is assigned to maximum.",
        "Keep the condition between the two alternative expressions.",
        "Find the minimum of two numbers in one line."
    ),

    example(
        "Nested",
        "Nested Conditional Expression",
        "Conditional expressions can be nested to select among multiple values.",
        "a if condition1 else (b if condition2 else c)",
        `number = 0

result = "Positive" if number > 0 else (
    "Negative" if number < 0 else "Zero"
)

print(result)`,
        "Zero",
        "Both comparisons are false, so Zero is selected.",
        "Avoid deeply nested expressions because they reduce readability.",
        "Classify marks as high, medium or low."
    )

];

// ========================================
// 6. MATCH-CASE STATEMENT
// ========================================

const matchExamples = [

    example(
        "Basic",
        "Basic Match-Case",
        "Match-case compares a subject against patterns and executes the first matching case.",
        `match value:
    case pattern1:
        statement1
    case _:
        statement2`,
        `day = 2

match day:
    case 1:
        print("Monday")
    case 2:
        print("Tuesday")
    case 3:
        print("Wednesday")
    case _:
        print("Other day")`,
        "Tuesday",
        "The subject value 2 matches the second case.",
        "Match-case requires Python 3.10 or later.",
        "Display all seven day names using match-case."
    ),

    example(
        "Multiple",
        "Multiple Matching Patterns",
        "The OR pattern allows a case to match multiple alternatives.",
        `match value:
    case pattern1 | pattern2:
        statement`,
        `day = "Sunday"

match day:
    case "Saturday" | "Sunday":
        print("Weekend")
    case _:
        print("Weekday")`,
        "Weekend",
        "Sunday matches one of the two alternative patterns.",
        "Use | between patterns, not the logical or keyword.",
        "Classify vowels using multiple matching patterns."
    ),

    example(
        "Guard",
        "Match-Case with Guard",
        "A guard adds an extra condition to a matching pattern.",
        `match value:
    case pattern if condition:
        statement`,
        `number = 15

match number:
    case n if n > 0:
        print("Positive")
    case n if n < 0:
        print("Negative")
    case _:
        print("Zero")`,
        "Positive",
        "The capture pattern binds the value to n. The guard checks whether n is positive.",
        "A guard must follow the case pattern.",
        "Classify numbers as even or odd using guards."
    ),

    example(
        "Sequence",
        "Sequence Pattern Matching",
        "Structural pattern matching can extract values from sequences.",
        `match sequence:
    case [first, second]:
        statement`,
        `point = [10, 20]

match point:
    case [0, 0]:
        print("Origin")
    case [x, y]:
        print("X:", x)
        print("Y:", y)
    case _:
        print("Invalid point")`,
        `X: 10
Y: 20`,
        "The two-element sequence matches the pattern and binds its elements to x and y.",
        "Place specific patterns before more general patterns.",
        "Match a three-element sequence and display its values."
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
        category: "Conditional Statements",
        level,
        explanation,
        points,

        // Compatibility with original lessons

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
// EXPORT ALL CONDITIONAL LESSONS
// ========================================

export const conditionalLessons = [

    createLesson(
        "py-simple-if-detailed",
        "Simple If Statement",
        "The if statement executes a block only when its condition is truthy.",
        [
            "Used for decision-making.",
            "A colon follows the condition.",
            "Indentation defines the block.",
            "The block is skipped when the condition is false."
        ],
        ifExamples,
        "What happens when an if condition evaluates to False?"
    ),

    createLesson(
        "py-if-else-detailed",
        "If-Else Statement",
        "The if-else statement selects between two alternative blocks.",
        [
            "The if block executes when the condition is true.",
            "The else block executes otherwise.",
            "Only one of the two blocks executes.",
            "The else statement has no condition."
        ],
        ifElseExamples,
        "What is the difference between if and if-else?"
    ),

    createLesson(
        "py-elif-detailed",
        "If-Elif-Else Statement",
        "An if-elif-else chain checks multiple conditions in order.",
        [
            "elif checks alternative conditions.",
            "Multiple elif blocks are allowed.",
            "Only the first matching block executes.",
            "The final else block is optional."
        ],
        elifExamples,
        "What is the difference between multiple if statements and an elif chain?"
    ),

    createLesson(
        "py-nested-if-detailed",
        "Nested If Statement",
        "Nested if statements allow conditions to be checked inside other conditional blocks.",
        [
            "An if statement can contain another if.",
            "Indentation determines the nesting level.",
            "Inner conditions depend on the surrounding block.",
            "Excessive nesting can reduce readability."
        ],
        nestedExamples,
        "When should nested if statements be replaced with logical operators?"
    ),

    createLesson(
        "py-conditional-expression",
        "Conditional Expressions",
        "A conditional expression selects a value based on a condition.",
        [
            "Often called the ternary operator.",
            "Produces a value.",
            "Useful for short conditional assignments.",
            "Avoid complex nested expressions."
        ],
        conditionalExpressionExamples,
        "What is the difference between an if statement and a conditional expression?"
    ),

    createLesson(
        "py-match-case",
        "Match-Case Statement",
        "Structural pattern matching selects code based on matching patterns.",
        [
            "Available since Python 3.10.",
            "Supports literal and sequence patterns.",
            "The wildcard pattern is represented by _.",
            "Guards provide additional conditions.",
            "The first matching case with a successful guard executes."
        ],
        matchExamples,
        "How does match-case differ from an if-elif-else chain?",
        "Intermediate"
    )

];