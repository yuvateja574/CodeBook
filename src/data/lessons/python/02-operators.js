// Reusable example structure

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
// 1. ARITHMETIC OPERATORS
// ========================================

const arithmeticExamples = [

    example(
        "+",
        "Addition",
        "Adds two numbers.",
        "result = a + b",
        `a = 10
b = 5
print(a + b)`,
        "15",
        "10 plus 5 produces 15.",
        "Adding a string and an integer directly raises TypeError.",
        "Add two numbers entered by the user."
    ),

    example(
        "-",
        "Subtraction",
        "Subtracts the second number from the first.",
        "result = a - b",
        `a = 20
b = 8
print(a - b)`,
        "12",
        "8 is subtracted from 20.",
        "Changing operand order may change the result.",
        "Find the difference between two numbers."
    ),

    example(
        "*",
        "Multiplication",
        "Multiplies two numbers.",
        "result = a * b",
        `a = 6
b = 4
print(a * b)`,
        "24",
        "6 multiplied by 4 produces 24.",
        "Multiplying a string by an integer repeats the string.",
        "Calculate the area of a rectangle."
    ),

    example(
        "/",
        "Division",
        "Performs true division.",
        "result = a / b",
        `a = 10
b = 4
print(a / b)`,
        "2.5",
        "10 divided by 4 produces 2.5.",
        "Division by zero raises ZeroDivisionError.",
        "Calculate the average of three numbers."
    ),

    example(
        "%",
        "Modulus",
        "Returns the remainder of division.",
        "result = a % b",
        `a = 17
b = 5
print(a % b)`,
        "2",
        "17 = 5 * 3 + 2. The remainder is 2.",
        "The modulus operator does not calculate percentages.",
        "Check whether a number is even or odd."
    ),

    example(
        "//",
        "Floor Division",
        "Rounds the division result down toward negative infinity.",
        "result = a // b",
        `print(17 // 5)
print(-17 // 5)`,
        `3
-4`,
        "3.4 rounds down to 3, while -3.4 rounds down to -4.",
        "Floor division does not always truncate toward zero.",
        "Calculate how many complete groups of 5 fit into 27."
    ),

    example(
        "**",
        "Exponentiation",
        "Raises a number to a specified power.",
        "result = a ** b",
        `base = 2
power = 4
print(base ** power)`,
        "16",
        "2 multiplied by itself four times produces 16.",
        "The ^ operator is XOR, not exponentiation.",
        "Calculate the square and cube of a number."
    )

];

// ========================================
// 2. COMPARISON OPERATORS
// ========================================

const comparisonExamples = [

    example(
        "==",
        "Equal To",
        "Checks whether two values are equal.",
        "a == b",
        `a = 10
b = 10
print(a == b)`,
        "True",
        "Both values are equal.",
        "Do not confuse == with assignment =.",
        "Check whether two entered numbers are equal."
    ),

    example(
        "!=",
        "Not Equal To",
        "Checks whether two values are different.",
        "a != b",
        `a = 10
b = 20
print(a != b)`,
        "True",
        "10 and 20 are different values.",
        "Python uses != rather than <>.",
        "Compare two student roll numbers."
    ),

    example(
        ">",
        "Greater Than",
        "Checks whether the first value is greater.",
        "a > b",
        `a = 25
b = 15
print(a > b)`,
        "True",
        "25 is greater than 15.",
        "Equal values do not satisfy greater than.",
        "Find whether a number is greater than 100."
    ),

    example(
        "<",
        "Less Than",
        "Checks whether the first value is smaller.",
        "a < b",
        `a = 5
b = 12
print(a < b)`,
        "True",
        "5 is smaller than 12.",
        "Pay attention to operand order.",
        "Check whether a number is below 50."
    ),

    example(
        ">=",
        "Greater Than or Equal To",
        "Checks whether a value is greater than or equal to another.",
        "a >= b",
        `marks = 40
print(marks >= 40)`,
        "True",
        "40 satisfies the equality condition.",
        "Python uses >= rather than =>.",
        "Check whether a student has passed."
    ),

    example(
        "<=",
        "Less Than or Equal To",
        "Checks whether a value is smaller than or equal to another.",
        "a <= b",
        `number = 20
print(number <= 20)`,
        "True",
        "20 is equal to the comparison value.",
        "Python uses <= rather than =<.",
        "Check whether a number is within an upper limit."
    )

];

// ========================================
// 3. ASSIGNMENT OPERATORS
// ========================================

const assignmentExamples = [

    example(
        "=",
        "Simple Assignment",
        "Assigns a value to a variable.",
        "variable = value",
        `x = 10
print(x)`,
        "10",
        "The name x is bound to the integer 10.",
        "Assignment is different from equality comparison.",
        "Assign a student name to a variable."
    ),

    example(
        "+=",
        "Addition Assignment",
        "Adds a value and assigns the result.",
        "x += value",
        `x = 10
x += 5
print(x)`,
        "15",
        "For integers, x += 5 is equivalent to x = x + 5.",
        "The variable must already have a suitable value.",
        "Increase a counter by 10."
    ),

    example(
        "-=",
        "Subtraction Assignment",
        "Subtracts a value and assigns the result.",
        "x -= value",
        `x = 20
x -= 7
print(x)`,
        "13",
        "20 minus 7 produces 13.",
        "Initialize x before using -=.",
        "Decrease a counter by 5."
    ),

    example(
        "*=",
        "Multiplication Assignment",
        "Multiplies a value and assigns the result.",
        "x *= value",
        `x = 6
x *= 3
print(x)`,
        "18",
        "6 multiplied by 3 produces 18.",
        "With strings, multiplication may perform repetition.",
        "Double the value of a variable."
    ),

    example(
        "/=",
        "Division Assignment",
        "Divides a value and assigns the result.",
        "x /= value",
        `x = 20
x /= 4
print(x)`,
        "5.0",
        "True division produces a floating-point result.",
        "The divisor cannot be zero.",
        "Divide a variable by 2."
    ),

    example(
        "%=",
        "Modulus Assignment",
        "Assigns the remainder of division.",
        "x %= value",
        `x = 17
x %= 5
print(x)`,
        "2",
        "The remainder of 17 divided by 5 is 2.",
        "The divisor cannot be zero.",
        "Find the remainder when 29 is divided by 4."
    ),

    example(
        "//=",
        "Floor Division Assignment",
        "Performs floor division and assigns the result.",
        "x //= value",
        `x = 17
x //= 5
print(x)`,
        "3",
        "17 divided by 5 is floored to 3.",
        "Negative results round toward negative infinity.",
        "Find the number of complete groups of 4 in 19."
    ),

    example(
        "**=",
        "Exponentiation Assignment",
        "Raises a value to a power and assigns the result.",
        "x **= value",
        `x = 3
x **= 2
print(x)`,
        "9",
        "3 squared produces 9.",
        "Do not confuse **= with *=.",
        "Calculate the cube of a variable."
    ),

    example(
        "&=",
        "Bitwise AND Assignment",
        "Performs bitwise AND and assigns the result.",
        "x &= value",
        `x = 6
x &= 3
print(x)`,
        "2",
        "Binary 110 AND 011 produces 010.",
        "Bitwise AND is different from logical and.",
        "Calculate 12 &= 5 using a variable."
    ),

    example(
        "|=",
        "Bitwise OR Assignment",
        "Performs bitwise OR and assigns the result.",
        "x |= value",
        `x = 6
x |= 3
print(x)`,
        "7",
        "Binary 110 OR 011 produces 111.",
        "Do not confuse | with logical or.",
        "Calculate the bitwise OR assignment of 8 and 4."
    ),

    example(
        "^=",
        "Bitwise XOR Assignment",
        "Performs bitwise XOR and assigns the result.",
        "x ^= value",
        `x = 6
x ^= 3
print(x)`,
        "5",
        "Binary 110 XOR 011 produces 101.",
        "XOR is not exponentiation.",
        "Perform XOR assignment using 10 and 6."
    ),

    example(
        ">>=",
        "Right Shift Assignment",
        "Shifts integer bits to the right.",
        "x >>= positions",
        `x = 16
x >>= 2
print(x)`,
        "4",
        "Binary 10000 shifted right twice becomes 100.",
        "A negative shift count raises ValueError.",
        "Shift 32 right by three positions."
    ),

    example(
        "<<=",
        "Left Shift Assignment",
        "Shifts integer bits to the left.",
        "x <<= positions",
        `x = 5
x <<= 2
print(x)`,
        "20",
        "Binary 101 shifted left twice becomes 10100.",
        "A negative shift count is invalid.",
        "Shift 7 left by two positions."
    )

];

// ========================================
// 4. LOGICAL OPERATORS
// ========================================

const logicalExamples = [

    example(
        "and",
        "Logical AND",
        "Evaluates the second operand only when the first is truthy.",
        "condition1 and condition2",
        `marks = 80
attendance = 90

print(marks >= 40 and attendance >= 75)`,
        "True",
        "Both comparisons evaluate to True.",
        "and can return an operand rather than a Boolean.",
        "Check whether a number is between 10 and 50."
    ),

    example(
        "or",
        "Logical OR",
        "Returns the first operand if truthy, otherwise the second.",
        "condition1 or condition2",
        `day = "Sunday"

print(day == "Saturday" or day == "Sunday")`,
        "True",
        "The second comparison is True.",
        "or does not require both conditions to be true.",
        "Check whether a number is 10 or 20."
    ),

    example(
        "not",
        "Logical NOT",
        "Reverses the truth value of an expression.",
        "not condition",
        `is_raining = False

print(not is_raining)`,
        "True",
        "not False evaluates to True.",
        "Python uses not instead of ! for logical negation.",
        "Reverse a Boolean variable."
    )

];

// ========================================
// 5. BITWISE OPERATORS
// ========================================

const bitwiseExamples = [

    example(
        "&",
        "Bitwise AND",
        "Produces a 1 bit when both corresponding bits are 1.",
        "a & b",
        `a = 6
b = 3
print(a & b)`,
        "2",
        "110 AND 011 produces 010.",
        "Do not confuse & with logical and.",
        "Calculate 12 & 10."
    ),

    example(
        "|",
        "Bitwise OR",
        "Produces a 1 bit when either corresponding bit is 1.",
        "a | b",
        `a = 6
b = 3
print(a | b)`,
        "7",
        "110 OR 011 produces 111.",
        "Bitwise OR operates on integer bits.",
        "Calculate 8 | 5."
    ),

    example(
        "^",
        "Bitwise XOR",
        "Produces a 1 bit when corresponding bits are different.",
        "a ^ b",
        `a = 6
b = 3
print(a ^ b)`,
        "5",
        "110 XOR 011 produces 101.",
        "The ^ operator does not calculate powers.",
        "Calculate 10 ^ 7."
    ),

    example(
        "~",
        "Bitwise NOT",
        "Inverts the bits of an integer.",
        "~a",
        `a = 5
print(~a)`,
        "-6",
        "For Python integers, ~a equals -(a + 1).",
        "Bitwise NOT is different from logical not.",
        "Calculate ~10."
    ),

    example(
        "<<",
        "Left Shift",
        "Shifts integer bits to the left.",
        "a << positions",
        `a = 5
print(a << 2)`,
        "20",
        "5 multiplied by 2 to the power of 2 produces 20.",
        "The shift count must be nonnegative.",
        "Calculate 3 << 3."
    ),

    example(
        ">>",
        "Right Shift",
        "Shifts integer bits to the right.",
        "a >> positions",
        `a = 20
print(a >> 2)`,
        "5",
        "20 floor-divided by 2 to the power of 2 produces 5.",
        "A negative shift count is invalid.",
        "Calculate 64 >> 3."
    )

];

// ========================================
// 6. IDENTITY OPERATORS
// ========================================

const identityExamples = [

    example(
        "is",
        "Identity Operator",
        "Checks whether two references point to the same object.",
        "a is b",
        `a = [1, 2, 3]
b = a
c = [1, 2, 3]

print(a is b)
print(a is c)`,
        `True
False`,
        "a and b refer to one object. c is a separate list.",
        "Use == for value equality, not is.",
        "Create two references to the same list."
    ),

    example(
        "is not",
        "Negative Identity",
        "Checks whether references point to different objects.",
        "a is not b",
        `a = [10, 20]
b = [10, 20]

print(a is not b)`,
        "True",
        "The lists have equal values but different identities.",
        "Do not use is not as a replacement for !=.",
        "Compare two separately created dictionaries."
    )

];

// ========================================
// 7. MEMBERSHIP OPERATORS
// ========================================

const membershipExamples = [

    example(
        "in",
        "Membership Operator",
        "Checks whether a value exists in a collection.",
        "value in collection",
        `languages = ["Python", "Java", "C"]

print("Python" in languages)`,
        "True",
        "Python is an element of the list.",
        "Membership in a dictionary checks keys by default.",
        "Check whether a number exists in a list."
    ),

    example(
        "not in",
        "Negative Membership",
        "Checks whether a value is absent from a collection.",
        "value not in collection",
        `numbers = [10, 20, 30]

print(50 not in numbers)`,
        "True",
        "50 does not exist in the list.",
        "Membership comparisons may be case-sensitive.",
        "Check whether a character is absent from a string."
    )

];

// ========================================
// 8. ASSIGNMENT EXPRESSION
// ========================================

const walrusExamples = [

    example(
        ":=",
        "Walrus Operator",
        "Assigns a value to a name as part of an expression.",
        "(variable := expression)",
        `numbers = [10, 20, 30, 40]

if (size := len(numbers)) > 3:
    print(size)`,
        "4",
        "len(numbers) is assigned to size and then compared with 3.",
        "Some contexts require parentheses. Available since Python 3.8.",
        "Use the walrus operator to store a string length."
    )

];

// ========================================
// 9. MATRIX MULTIPLICATION
// ========================================

const matrixExamples = [

    example(
        "@",
        "Matrix Multiplication",
        "Performs matrix multiplication on objects that support it.",
        "result = A @ B",
        `import numpy as np

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

print(A @ B)`,
        `[[19 22]
 [43 50]]`,
        "Each result element is calculated using a row-column dot product.",
        "Ordinary Python lists do not support @. This example requires NumPy.",
        "Multiply two 2 by 2 matrices using NumPy."
    ),

    example(
        "@=",
        "Matrix Multiplication Assignment",
        "Performs matrix multiplication with augmented assignment.",
        "A @= B",
        `import numpy as np

A = np.array([[1, 2], [3, 4]])
B = np.array([[2, 0], [0, 2]])

A @= B
print(A)`,
        `[[2 4]
 [6 8]]`,
        "Multiplication by twice the identity matrix doubles every element.",
        "Requires a compatible NumPy version, array shape and data type.",
        "Multiply a matrix by an identity matrix using @=."
    )

];

// ========================================
// LESSON BUILDER
// ========================================

function createLesson(
    id,
    title,
    explanation,
    points,
    examples,
    interview
) {
    return {
        id,
        title,
        category: "Operators and Expressions",
        level: "Beginner",
        explanation,
        points,

        // Compatibility with the old notebook

        syntax: examples[0].syntax,
        code: examples[0].code,
        output: examples[0].output,
        practice: examples[0].practice,

        // Enhanced notebook content

        examples,
        interview
    };
}

// ========================================
// EXPORT ALL OPERATOR LESSONS
// ========================================

export const operatorLessons = [

    createLesson(
        "py-arithmetic-detailed",
        "Arithmetic Operators",
        "Arithmetic operators perform mathematical calculations.",
        [
            "Used for numerical calculations.",
            "Division and floor division are different.",
            "Exponentiation uses **."
        ],
        arithmeticExamples,
        "What is the difference between / and //?"
    ),

    createLesson(
        "py-comparison-detailed",
        "Comparison Operators",
        "Comparison operators compare values.",
        [
            "Basic comparisons return Boolean results.",
            "Used in conditional statements.",
            "Equality is different from assignment."
        ],
        comparisonExamples,
        "What is the difference between = and ==?"
    ),

    createLesson(
        "py-assignment-detailed",
        "Assignment Operators",
        "Assignment statements bind or update values.",
        [
            "Simple assignment uses =.",
            "Augmented assignment combines an operation with assignment.",
            "Mutable objects may be modified in place."
        ],
        assignmentExamples,
        "How can += behave differently for integers and lists?"
    ),

    createLesson(
        "py-logical-detailed",
        "Logical Operators",
        "Logical operators combine or negate conditions.",
        [
            "Python supports and, or and not.",
            "and and or use short-circuit evaluation.",
            "and and or may return non-Boolean operands."
        ],
        logicalExamples,
        "Explain short-circuit evaluation."
    ),

    createLesson(
        "py-bitwise-detailed",
        "Bitwise Operators",
        "Bitwise operators perform operations on integer bits.",
        [
            "Operate on binary representations.",
            "Support AND, OR, XOR and NOT.",
            "Shift operators move bit positions."
        ],
        bitwiseExamples,
        "What is the difference between logical AND and bitwise AND?"
    ),

    createLesson(
        "py-identity-detailed",
        "Identity Operators",
        "Identity operators compare object identities.",
        [
            "is checks object identity.",
            "is not checks different identities.",
            "Identity differs from value equality."
        ],
        identityExamples,
        "What is the difference between is and ==?"
    ),

    createLesson(
        "py-membership-detailed",
        "Membership Operators",
        "Membership operators test whether values belong to collections.",
        [
            "in checks membership.",
            "not in checks absence.",
            "Dictionary membership checks keys by default."
        ],
        membershipExamples,
        "How does the in operator work with dictionaries?"
    ),

    createLesson(
        "py-walrus-detailed",
        "Walrus Operator",
        "Assignment expressions assign values inside expressions.",
        [
            "Introduced in Python 3.8.",
            "Uses the := symbol.",
            "Can reduce repeated calculations."
        ],
        walrusExamples,
        "What is the difference between = and :=?"
    ),

    createLesson(
        "py-matrix-detailed",
        "Matrix Multiplication Operators",
        "Matrix operators perform matrix multiplication on compatible objects.",
        [
            "@ performs matrix multiplication.",
            "@= performs augmented matrix multiplication assignment.",
            "NumPy arrays support matrix operations."
        ],
        matrixExamples,
        "What is the difference between * and @ in NumPy?"
    )

];