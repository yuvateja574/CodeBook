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
// 1. STRING FUNDAMENTALS
// ========================================

const fundamentalExamples = [

    example(
        "Creation",
        "Creating Strings",
        "A string is an immutable sequence of Unicode characters.",
        "variable = 'text'",
        `name = "Python"
language = 'Java'

print(name)
print(language)`,
        `Python
Java`,
        "Both single and double quotes can create strings.",
        "Opening and closing quotes must match.",
        "Create strings containing your name and branch."
    ),

    example(
        "Multiline",
        "Multiline Strings",
        "Triple quotes allow strings to span multiple lines.",
        'text = """multiple lines"""',
        `text = """Welcome
to
CodeBook"""

print(text)`,
        `Welcome
to
CodeBook`,
        "Triple quotes preserve line breaks.",
        "Remember to close the triple quotes.",
        "Create a multiline student profile."
    ),

    example(
        "Escape",
        "Escape Characters",
        "Escape sequences represent special characters.",
        String.raw`"\n" and "\t"`,
        String.raw`print("Hello\nPython")
print("Name\tMarks")`,
        `Hello
Python
Name	Marks`,
        "Backslash n creates a newline and backslash t creates a tab.",
        "Use a backslash, not a forward slash.",
        "Display three subjects on separate lines."
    ),

    example(
        "Raw",
        "Raw Strings",
        "Raw strings preserve most backslashes literally.",
        'r"text"',
        String.raw`path = r"C:\Users\Student"

print(path)`,
        String.raw`C:\Users\Student`,
        "The r prefix prevents normal escape processing.",
        "A raw string cannot end with an odd number of backslashes.",
        "Create a raw string containing a Windows file path."
    ),

    example(
        "Immutable",
        "String Immutability",
        "Individual characters of a string cannot be changed directly.",
        "new_text = replacement + text[1:]",
        `text = "cat"

new_text = "b" + text[1:]

print(text)
print(new_text)`,
        `cat
bat`,
        "A new string is created while the original remains unchanged.",
        "Assigning directly to text[0] raises TypeError.",
        "Convert the string 'pen' into 'ten'."
    )

];

// ========================================
// 2. INDEXING AND SLICING
// ========================================

const indexingExamples = [

    example(
        "Index",
        "Positive Indexing",
        "Positive indexing accesses characters starting from zero.",
        "text[index]",
        `text = "Python"

print(text[0])
print(text[2])`,
        `P
t`,
        "Index 0 contains P and index 2 contains t.",
        "The first character is at index 0, not 1.",
        "Display the first three characters individually."
    ),

    example(
        "Negative",
        "Negative Indexing",
        "Negative indexing accesses characters from the end.",
        "text[-index]",
        `text = "Python"

print(text[-1])
print(text[-2])`,
        `n
o`,
        "Index -1 represents the final character.",
        "An index outside the valid range raises IndexError.",
        "Display the last three characters."
    ),

    example(
        "Slice",
        "Basic String Slicing",
        "Slicing extracts part of a string.",
        "text[start:stop]",
        `text = "Python"

print(text[0:3])`,
        "Pyt",
        "Characters at indexes 0, 1 and 2 are selected.",
        "The stop index is excluded.",
        "Extract 'thon' from Python."
    ),

    example(
        "Start/Stop",
        "Omitting Slice Boundaries",
        "Slice boundaries can be omitted.",
        "text[:stop] or text[start:]",
        `text = "Python"

print(text[:3])
print(text[3:])`,
        `Pyt
hon`,
        "An omitted start begins at the beginning. An omitted stop continues to the end.",
        "Remember that the stop index is excluded.",
        "Divide a string into two parts."
    ),

    example(
        "Step",
        "Slicing With Step",
        "The step determines the interval between selected characters.",
        "text[start:stop:step]",
        `text = "ABCDEFGHIJ"

print(text[::2])`,
        "ACEGI",
        "Every second character is selected.",
        "A slice step cannot be zero.",
        "Display every third character of a string."
    ),

    example(
        "Reverse",
        "Reverse a String",
        "A negative slice step traverses a string backwards.",
        "text[::-1]",
        `text = "Python"

print(text[::-1])`,
        "nohtyP",
        "A step of -1 selects characters in reverse order.",
        "Reversing creates a new string.",
        "Check whether a word is a palindrome."
    )

];

// ========================================
// 3. STRING OPERATIONS
// ========================================

const operationExamples = [

    example(
        "+",
        "String Concatenation",
        "The addition operator combines strings.",
        "result = text1 + text2",
        `first = "Hello"
second = "Python"

print(first + " " + second)`,
        "Hello Python",
        "The strings and space are combined into one string.",
        "Convert numbers to strings before concatenating.",
        "Combine a first name and last name."
    ),

    example(
        "*",
        "String Repetition",
        "Multiplication repeats a string.",
        "text * number",
        `text = "Hi "

print(text * 3)`,
        "Hi Hi Hi ",
        "The string is repeated three times.",
        "The repetition count must be an integer.",
        "Print a separator containing 20 stars."
    ),

    example(
        "len()",
        "String Length",
        "The len() function returns the number of characters.",
        "len(text)",
        `text = "Python"

print(len(text))`,
        "6",
        "The string contains six characters.",
        "len() is a built-in function, not a string method.",
        "Count the characters in your name."
    ),

    example(
        "in",
        "String Membership",
        "The in operator checks whether a substring exists.",
        "substring in text",
        `text = "Learn Python"

print("Python" in text)
print("Java" in text)`,
        `True
False`,
        "Python exists in the string, but Java does not.",
        "Membership checks are case-sensitive.",
        "Check whether a sentence contains a particular word."
    ),

    example(
        "Compare",
        "String Comparison",
        "Strings can be compared using comparison operators.",
        "text1 == text2",
        `print("Python" == "Python")
print("Python" == "python")
print("apple" < "banana")`,
        `True
False
True`,
        "Strings are compared using their Unicode character values.",
        "Uppercase and lowercase letters are different.",
        "Compare two strings without considering case."
    )

];

// ========================================
// 4. CASE CONVERSION METHODS
// ========================================

const caseExamples = [

    example(
        "upper()",
        "Uppercase Conversion",
        "Converts cased characters to uppercase.",
        "text.upper()",
        `text = "hello python"

print(text.upper())`,
        "HELLO PYTHON",
        "Lowercase letters become uppercase.",
        "The original string is not modified.",
        "Convert a student name to uppercase."
    ),

    example(
        "lower()",
        "Lowercase Conversion",
        "Converts cased characters to lowercase.",
        "text.lower()",
        `text = "HELLO PYTHON"

print(text.lower())`,
        "hello python",
        "Uppercase letters become lowercase.",
        "Store the returned value if needed later.",
        "Convert a subject name to lowercase."
    ),

    example(
        "capitalize()",
        "Capitalize String",
        "Capitalizes the first character and lowercases the remaining characters.",
        "text.capitalize()",
        `text = "pYTHON PROGRAMMING"

print(text.capitalize())`,
        "Python programming",
        "Only the beginning is capitalized.",
        "It does not capitalize every word.",
        "Capitalize a sentence."
    ),

    example(
        "title()",
        "Title Case",
        "Converts the beginning of each word to title case.",
        "text.title()",
        `text = "python programming language"

print(text.title())`,
        "Python Programming Language",
        "The beginning of each word becomes uppercase.",
        "Apostrophes may produce unexpected capitalization.",
        "Convert a book title to title case."
    ),

    example(
        "swapcase()",
        "Swap Character Case",
        "Changes uppercase characters to lowercase and vice versa.",
        "text.swapcase()",
        `text = "PyThOn"

print(text.swapcase())`,
        "pYtHoN",
        "Each cased character changes to its opposite case.",
        "Numbers and punctuation are unaffected.",
        "Swap the case of a mixed-case sentence."
    ),

    example(
        "casefold()",
        "Unicode Case Folding",
        "Performs aggressive case normalization for caseless matching.",
        "text.casefold()",
        `text = "Straße"

print(text.casefold())
print(text.casefold() == "STRASSE".casefold())`,
        `strasse
True`,
        "The German sharp s is converted to ss.",
        "casefold() is more aggressive than lower().",
        "Compare two words using casefold()."
    )

];

// ========================================
// 5. SEARCHING AND COUNTING METHODS
// ========================================

const searchExamples = [

    example(
        "find()",
        "Find First Occurrence",
        "Returns the lowest index of a substring or -1 if absent.",
        "text.find(substring)",
        `text = "Python Programming"

print(text.find("Programming"))
print(text.find("Java"))`,
        `7
-1`,
        "Programming starts at index 7. Java is absent.",
        "A missing substring returns -1.",
        "Find the position of a word in a sentence."
    ),

    example(
        "rfind()",
        "Find Last Occurrence",
        "Returns the highest index of a substring or -1 if absent.",
        "text.rfind(substring)",
        `text = "banana"

print(text.rfind("a"))`,
        "5",
        "The final a appears at index 5.",
        "The returned index is measured from the beginning.",
        "Find the last occurrence of a character."
    ),

    example(
        "index()",
        "Find Index",
        "Returns the first index of a substring.",
        "text.index(substring)",
        `text = "CodeBook"

print(text.index("Book"))`,
        "4",
        "Book starts at index 4.",
        "A missing substring raises ValueError.",
        "Find the index of Python in a sentence."
    ),

    example(
        "rindex()",
        "Find Last Index",
        "Returns the highest index of a substring.",
        "text.rindex(substring)",
        `text = "banana"

print(text.rindex("a"))`,
        "5",
        "The final matching character is at index 5.",
        "Unlike rfind(), a missing substring raises ValueError.",
        "Find the last index of a repeated word."
    ),

    example(
        "count()",
        "Count Occurrences",
        "Counts non-overlapping occurrences of a substring.",
        "text.count(substring)",
        `text = "banana"

print(text.count("a"))`,
        "3",
        "The character a occurs three times.",
        "Overlapping matches are not counted separately.",
        "Count the occurrences of a word."
    ),

    example(
        "startswith()",
        "Check Starting Text",
        "Checks whether a string starts with a specified prefix.",
        "text.startswith(prefix)",
        `text = "Python Programming"

print(text.startswith("Python"))`,
        "True",
        "The string begins with Python.",
        "The comparison is case-sensitive.",
        "Check whether a filename starts with student."
    ),

    example(
        "endswith()",
        "Check Ending Text",
        "Checks whether a string ends with a specified suffix.",
        "text.endswith(suffix)",
        `filename = "program.py"

print(filename.endswith(".py"))`,
        "True",
        "The filename ends with .py.",
        "Include the dot when checking file extensions.",
        "Check whether a filename ends with .pdf."
    )

];

// ========================================
// 6. STRING VALIDATION METHODS
// ========================================

const validationExamples = [

    example(
        "isalnum()",
        "Alphanumeric Validation",
        "Checks whether all characters are alphanumeric and the string is nonempty.",
        "text.isalnum()",
        `print("Python123".isalnum())
print("Python 123".isalnum())`,
        `True
False`,
        "Letters and numbers are allowed, but spaces are not.",
        "Underscores and punctuation are not alphanumeric.",
        "Validate an alphanumeric student code."
    ),

    example(
        "isalpha()",
        "Alphabetic Validation",
        "Checks whether all characters are alphabetic and the string is nonempty.",
        "text.isalpha()",
        `print("Python".isalpha())
print("Python3".isalpha())`,
        `True
False`,
        "The second string contains a digit.",
        "Spaces are not alphabetic characters.",
        "Check whether a word contains only letters."
    ),

    example(
        "isascii()",
        "ASCII Validation",
        "Checks whether all characters belong to the ASCII character set.",
        "text.isascii()",
        `print("Python123".isascii())
print("café".isascii())`,
        `True
False`,
        "The accented character é is outside ASCII.",
        "An empty string also returns True.",
        "Test ASCII and non-ASCII characters."
    ),

    example(
        "isdecimal()",
        "Decimal Validation",
        "Checks whether all characters are Unicode decimal characters.",
        "text.isdecimal()",
        `print("123".isdecimal())
print("12.5".isdecimal())
print("²".isdecimal())`,
        `True
False
False`,
        "Decimal digits qualify, but a decimal point and superscript do not.",
        "This method does not validate floating-point numbers.",
        "Check whether a string contains only decimal digits."
    ),

    example(
        "isdigit()",
        "Digit Validation",
        "Checks whether all characters are Unicode digits.",
        "text.isdigit()",
        `print("123".isdigit())
print("²".isdigit())
print("abc".isdigit())`,
        `True
True
False`,
        "Superscript two is a digit but not a decimal character.",
        "Not every digit string can be converted using int().",
        "Compare isdigit() and isdecimal()."
    ),

    example(
        "isnumeric()",
        "Numeric Validation",
        "Checks whether all characters have Unicode numeric properties.",
        "text.isnumeric()",
        `print("123".isnumeric())
print("½".isnumeric())
print("abc".isnumeric())`,
        `True
True
False`,
        "The fraction character has a numeric property.",
        "Numeric characters are not always valid int() inputs.",
        "Compare isnumeric() and isdigit()."
    ),

    example(
        "isidentifier()",
        "Identifier Validation",
        "Checks whether a string has valid Python identifier syntax.",
        "text.isidentifier()",
        `print("student_name".isidentifier())
print("123name".isidentifier())
print("if".isidentifier())`,
        `True
False
True`,
        "Identifiers cannot start with digits. Keywords can still satisfy identifier syntax.",
        "Use keyword.iskeyword() to reject reserved keywords.",
        "Validate five Python variable names."
    ),

    example(
        "islower()",
        "Lowercase Validation",
        "Checks whether all cased characters are lowercase and at least one exists.",
        "text.islower()",
        `print("python123".islower())
print("Python".islower())`,
        `True
False`,
        "Digits are ignored when checking case.",
        "A string containing only digits returns False.",
        "Validate a lowercase word."
    ),

    example(
        "isupper()",
        "Uppercase Validation",
        "Checks whether all cased characters are uppercase and at least one exists.",
        "text.isupper()",
        `print("PYTHON123".isupper())
print("Python".isupper())`,
        `True
False`,
        "All cased letters in the first string are uppercase.",
        "Numbers alone do not satisfy isupper().",
        "Check whether a subject code is uppercase."
    ),

    example(
        "istitle()",
        "Title Case Validation",
        "Checks whether a string follows title-case rules.",
        "text.istitle()",
        `print("Hello Python".istitle())
print("hello Python".istitle())`,
        `True
False`,
        "The first string follows title-case capitalization.",
        "It is different from isupper().",
        "Validate the title of a notebook."
    ),

    example(
        "isspace()",
        "Whitespace Validation",
        "Checks whether a nonempty string contains only whitespace.",
        "text.isspace()",
        String.raw`print("   ".isspace())
print("\t\n".isspace())
print("Python".isspace())`,
        `True
True
False`,
        "Spaces, tabs and newlines are whitespace.",
        "An empty string returns False.",
        "Check whether user input contains only whitespace."
    ),

    example(
        "isprintable()",
        "Printable Character Validation",
        "Checks whether all characters are printable.",
        "text.isprintable()",
        String.raw`print("Hello Python".isprintable())
print("Hello\nPython".isprintable())`,
        `True
False`,
        "A newline is considered nonprintable by this method.",
        "An empty string returns True.",
        "Compare printable text and text containing tabs."
    )

];

// ========================================
// 7. TRIMMING AND ALIGNMENT METHODS
// ========================================

const trimmingExamples = [

    example(
        "strip()",
        "Remove Surrounding Whitespace",
        "Removes leading and trailing whitespace by default.",
        "text.strip()",
        `text = "   Python   "

print(repr(text.strip()))`,
        "'Python'",
        "Whitespace is removed from both ends.",
        "Internal spaces are not removed.",
        "Clean whitespace from user input."
    ),

    example(
        "lstrip()",
        "Remove Leading Whitespace",
        "Removes whitespace from the beginning.",
        "text.lstrip()",
        `text = "   Python   "

print(repr(text.lstrip()))`,
        "'Python   '",
        "Only the leading spaces are removed.",
        "Trailing whitespace remains unchanged.",
        "Remove leading spaces from a sentence."
    ),

    example(
        "rstrip()",
        "Remove Trailing Whitespace",
        "Removes whitespace from the end.",
        "text.rstrip()",
        `text = "   Python   "

print(repr(text.rstrip()))`,
        "'   Python'",
        "Only the trailing spaces are removed.",
        "Leading whitespace remains unchanged.",
        "Remove trailing spaces from a string."
    ),

    example(
        "removeprefix()",
        "Remove a Prefix",
        "Removes an exact prefix if it exists.",
        "text.removeprefix(prefix)",
        `text = "PythonProgramming"

print(text.removeprefix("Python"))`,
        "Programming",
        "The exact prefix Python is removed.",
        "Available since Python 3.9. Unlike lstrip(), it removes an exact substring.",
        "Remove the prefix student_ from a string."
    ),

    example(
        "removesuffix()",
        "Remove a Suffix",
        "Removes an exact suffix if it exists.",
        "text.removesuffix(suffix)",
        `filename = "notes.pdf"

print(filename.removesuffix(".pdf"))`,
        "notes",
        "The exact suffix .pdf is removed.",
        "Available since Python 3.9.",
        "Remove the extension .py from a filename."
    ),

    example(
        "center()",
        "Center Alignment",
        "Centers a string within a specified width.",
        "text.center(width, fillchar)",
        `text = "Python"

print(text.center(10, "*"))`,
        "**Python**",
        "Four additional characters fill the remaining width.",
        "The fill character must contain exactly one character.",
        "Center CodeBook within a width of 20."
    ),

    example(
        "ljust()",
        "Left Alignment",
        "Left-aligns a string by padding its right side.",
        "text.ljust(width, fillchar)",
        `text = "Python"

print(text.ljust(10, "-"))`,
        "Python----",
        "Four hyphens are added to the right.",
        "The width includes the original string length.",
        "Left-align a student name."
    ),

    example(
        "rjust()",
        "Right Alignment",
        "Right-aligns a string by padding its left side.",
        "text.rjust(width, fillchar)",
        `text = "Python"

print(text.rjust(10, "-"))`,
        "----Python",
        "Four hyphens are added to the left.",
        "Strings longer than the width are not truncated.",
        "Right-align a roll number."
    ),

    example(
        "zfill()",
        "Zero Padding",
        "Pads a string on the left using zeros.",
        "text.zfill(width)",
        `print("25".zfill(5))
print("-25".zfill(5))`,
        `00025
-0025`,
        "Zeros are added after a leading sign when present.",
        "The width includes the sign.",
        "Convert roll number 7 into a five-character code."
    )

];

// ========================================
// 8. SPLITTING AND JOINING METHODS
// ========================================

const splittingExamples = [

    example(
        "split()",
        "Split a String",
        "Splits a string into a list using a separator.",
        "text.split(separator)",
        `text = "Python,Java,C"

print(text.split(","))`,
        "['Python', 'Java', 'C']",
        "The comma separates the three language names.",
        "Without a separator, runs of whitespace are used.",
        "Split a sentence into words."
    ),

    example(
        "rsplit()",
        "Split From the Right",
        "Splits a string starting from the right when maxsplit is specified.",
        "text.rsplit(separator, maxsplit)",
        `text = "Python-Java-C"

print(text.rsplit("-", 1))`,
        "['Python-Java', 'C']",
        "Only the rightmost hyphen is used for splitting.",
        "Without a split limit, split() and rsplit() normally produce the same result.",
        "Separate the final part of a hyphenated string."
    ),

    example(
        "splitlines()",
        "Split Into Lines",
        "Splits a string at line boundaries.",
        "text.splitlines()",
        String.raw`text = "Python\nJava\nC"

print(text.splitlines())`,
        "['Python', 'Java', 'C']",
        "Each line becomes a separate list element.",
        "Use keepends=True to preserve line endings.",
        "Split a multiline student record."
    ),

    example(
        "join()",
        "Join Strings",
        "Combines strings using a separator.",
        "separator.join(iterable)",
        `languages = ["Python", "Java", "C"]

print(" | ".join(languages))`,
        "Python | Java | C",
        "The separator is inserted between elements.",
        "All elements must be strings.",
        "Join five subject names using commas."
    ),

    example(
        "partition()",
        "Partition a String",
        "Splits at the first occurrence of a separator into a three-element tuple.",
        "text.partition(separator)",
        `text = "name=Alex"

print(text.partition("="))`,
        "('name', '=', 'Alex')",
        "The tuple contains the text before, the separator and the text after.",
        "Unlike split(), partition() always returns three elements.",
        "Separate a key and value using partition()."
    ),

    example(
        "rpartition()",
        "Partition From the Right",
        "Splits at the last occurrence of a separator.",
        "text.rpartition(separator)",
        `text = "folder/subfolder/file.py"

print(text.rpartition("/"))`,
        "('folder/subfolder', '/', 'file.py')",
        "The final slash is used as the separator.",
        "The separator cannot be an empty string.",
        "Separate a filename from a slash-separated path."
    )

];

// ========================================
// 9. REPLACEMENT AND TRANSLATION
// ========================================

const replacementExamples = [

    example(
        "replace()",
        "Replace Substrings",
        "Returns a new string with matching substrings replaced.",
        "text.replace(old, new, count)",
        `text = "Java is easy"

print(text.replace("Java", "Python"))`,
        "Python is easy",
        "Java is replaced with Python.",
        "The original string remains unchanged.",
        "Replace spaces with underscores."
    ),

    example(
        "maketrans()",
        "Create Translation Table",
        "Creates a character translation mapping for translate().",
        "str.maketrans(source, destination)",
        `table = str.maketrans("abc", "123")

print(table)`,
        "{97: 49, 98: 50, 99: 51}",
        "The mapping uses Unicode code points for the characters.",
        "The two string arguments must have equal lengths.",
        "Create a mapping from xyz to 789."
    ),

    example(
        "translate()",
        "Translate Characters",
        "Replaces or removes characters using a translation table.",
        "text.translate(table)",
        `table = str.maketrans("abc", "123")

text = "abc cab"

print(text.translate(table))`,
        "123 312",
        "Every matching character is replaced using the mapping.",
        "translate() works on individual characters rather than arbitrary substrings.",
        "Replace vowels using a translation table."
    )

];

// ========================================
// 10. FORMATTING AND ENCODING
// ========================================

const formattingExamples = [

    example(
        "format()",
        "String Formatting",
        "Inserts values into replacement fields.",
        "template.format(values)",
        `name = "Alex"
marks = 90

print("Name: {}, Marks: {}".format(name, marks))`,
        "Name: Alex, Marks: 90",
        "The values replace the curly-brace placeholders.",
        "Provide enough arguments for the replacement fields.",
        "Format a student name and roll number."
    ),

    example(
        "format_map()",
        "Formatting With a Mapping",
        "Formats a string using values from a mapping.",
        "template.format_map(mapping)",
        `student = {
    "name": "Alex",
    "marks": 95
}

text = "{name} scored {marks} marks"

print(text.format_map(student))`,
        "Alex scored 95 marks",
        "The field names are resolved using dictionary keys.",
        "A missing key normally raises KeyError.",
        "Format a student profile using a dictionary."
    ),

    example(
        "encode()",
        "String Encoding",
        "Converts a Unicode string into a bytes object.",
        "text.encode(encoding)",
        `text = "Python"

data = text.encode("utf-8")

print(data)
print(type(data))`,
        `b'Python'
<class 'bytes'>`,
        "UTF-8 encoding converts the string into bytes.",
        "decode() belongs to bytes, not str.",
        "Encode a Unicode string using UTF-8."
    ),

    example(
        "expandtabs()",
        "Expand Tab Characters",
        "Replaces tabs with spaces according to tab stops.",
        "text.expandtabs(tabsize)",
        String.raw`text = "A\tB\tC"

print(text.expandtabs(4))`,
        "A   B   C",
        "Each tab advances to the next four-column tab stop.",
        "A tab does not always become exactly tabsize spaces.",
        "Compare tab sizes of 4 and 8."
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
        category: "Strings and String Methods",
        level,
        explanation,
        points,

        // Compatibility with original notebook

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
// EXPORT ALL STRING LESSONS
// ========================================

export const stringLessons = [

    createLesson(
        "py-string-fundamentals",
        "String Fundamentals",
        "Strings represent textual data in Python.",
        [
            "Strings are immutable.",
            "Python strings support Unicode.",
            "Single, double and triple quotes are supported.",
            "Escape sequences represent special characters."
        ],
        fundamentalExamples,
        "Why are Python strings immutable?"
    ),

    createLesson(
        "py-string-indexing",
        "String Indexing and Slicing",
        "Indexing accesses individual characters while slicing extracts portions of strings.",
        [
            "Indexing begins at zero.",
            "Negative indexing starts from the end.",
            "The slice stop index is excluded.",
            "Negative steps allow reverse traversal."
        ],
        indexingExamples,
        "What is the difference between indexing and slicing?"
    ),

    createLesson(
        "py-string-operations",
        "String Operations",
        "Python supports concatenation, repetition, membership and comparison operations.",
        [
            "Use + for concatenation.",
            "Use * for repetition.",
            "Use len() to calculate length.",
            "Use in to check membership."
        ],
        operationExamples,
        "What is the difference between concatenation and repetition?"
    ),

    createLesson(
        "py-string-case",
        "Case Conversion Methods",
        "Case conversion methods change the capitalization of characters.",
        [
            "upper() converts to uppercase.",
            "lower() converts to lowercase.",
            "title() applies title case.",
            "casefold() supports caseless Unicode comparisons."
        ],
        caseExamples,
        "What is the difference between lower() and casefold()?"
    ),

    createLesson(
        "py-string-search",
        "Searching and Counting Methods",
        "Search methods locate and count substrings.",
        [
            "find() returns -1 when a substring is absent.",
            "index() raises ValueError when absent.",
            "count() counts non-overlapping occurrences.",
            "startswith() and endswith() return Boolean values."
        ],
        searchExamples,
        "What is the difference between find() and index()?"
    ),

    createLesson(
        "py-string-validation",
        "String Validation Methods",
        "Validation methods check character properties and string structure.",
        [
            "Validation methods return Boolean values.",
            "Many methods support Unicode.",
            "Empty strings behave differently across methods.",
            "isidentifier() does not reject reserved keywords."
        ],
        validationExamples,
        "Explain the differences between isdecimal(), isdigit() and isnumeric().",
        "Intermediate"
    ),

    createLesson(
        "py-string-trimming",
        "Trimming and Alignment Methods",
        "These methods remove surrounding characters or adjust string alignment.",
        [
            "strip() removes surrounding whitespace by default.",
            "removeprefix() removes an exact prefix.",
            "removesuffix() removes an exact suffix.",
            "Alignment methods return padded strings."
        ],
        trimmingExamples,
        "What is the difference between lstrip() and removeprefix()?"
    ),

    createLesson(
        "py-string-splitting",
        "Splitting and Joining Methods",
        "These methods divide strings into parts or combine multiple strings.",
        [
            "split() returns a list.",
            "join() returns a string.",
            "partition() returns a three-element tuple.",
            "rsplit() can split from the right."
        ],
        splittingExamples,
        "What is the difference between split() and partition()?"
    ),

    createLesson(
        "py-string-replacement",
        "Replacement and Translation Methods",
        "Replacement and translation methods create modified strings.",
        [
            "replace() replaces substrings.",
            "maketrans() creates translation mappings.",
            "translate() applies character mappings.",
            "The original string remains unchanged."
        ],
        replacementExamples,
        "What is the difference between replace() and translate()?",
        "Intermediate"
    ),

    createLesson(
        "py-string-formatting",
        "Formatting and Encoding Methods",
        "Formatting inserts values into strings, while encoding converts strings to bytes.",
        [
            "format() supports replacement fields.",
            "format_map() uses a mapping.",
            "encode() converts strings into bytes.",
            "expandtabs() replaces tabs using tab stops."
        ],
        formattingExamples,
        "What is the difference between encoding and decoding?",
        "Intermediate"
    )

];