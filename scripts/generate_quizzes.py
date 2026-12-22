import json
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "src" / "data" / "quizzes"

OUTPUT.mkdir(parents=True, exist_ok=True)

BANKS = {
    "c": """
Variables|int|Stores integer values
Variables|float|Stores single-precision floating-point values
Variables|char|Stores a character value
Input Output|printf|Produces formatted output
Input Output|scanf|Reads formatted input
Operators|%|Calculates integer remainder
Conditions|if|Executes a block when a condition is true
Conditions|switch|Selects among case labels
Loops|while|Tests a loop condition before its body
Loops|do while|Executes the loop body at least once
Loops|break|Exits the nearest loop or switch
Loops|continue|Skips to the next loop iteration
Functions|return|Returns control to the calling function
Arrays|array|Stores elements of the same type contiguously
Strings|strlen|Returns string length excluding the null terminator
Strings|strcmp|Compares two null-terminated strings
Strings|strcpy|Copies a null-terminated string into sufficient destination storage
Pointers|&|Obtains an object's address in a unary expression
Pointers|*|Dereferences a pointer in a unary expression
Structures|struct|Groups named members into a composite type
Memory|malloc|Allocates uninitialized dynamic memory
Memory|calloc|Allocates dynamic memory with bytes initialized to zero
Memory|free|Releases dynamically allocated memory
Preprocessor|#define|Defines a preprocessor macro
Files|fclose|Closes an open file stream
""",

    "cpp": """
Basics|cout|Writes output to the standard output stream
Basics|cin|Reads from the standard input stream
Basics|bool|Represents true or false values
Strings|std::string|Represents a standard library character string
Functions|return|Returns control from a function
Functions|overloading|Defines functions with the same name and different parameter lists
OOP|class|Defines a class type
OOP|object|Represents an instance of a class
OOP|constructor|Initializes an object during construction
OOP|destructor|Performs cleanup during object destruction
OOP|private|Restricts direct member access to authorized class contexts
OOP|public|Makes members accessible from outside the class
OOP|protected|Allows member access in the class and appropriate derived contexts
Inheritance|inheritance|Allows a derived class to extend a base class
Polymorphism|virtual|Enables dynamic dispatch for eligible member functions
Polymorphism|override|Checks that a member function overrides a base virtual function
Templates|template|Defines parameterized functions or classes
STL|vector|Provides a dynamically resizable contiguous sequence
STL|map|Stores ordered key-value associations with unique keys
STL|set|Stores ordered unique elements
STL|stack|Provides last-in first-out access
STL|queue|Provides first-in first-out access
Memory|unique_ptr|Represents exclusive ownership of a managed object
Memory|shared_ptr|Represents shared ownership of a managed object
Exceptions|catch|Handles a matching thrown exception
""",

    "java": """
Basics|JVM|Executes Java bytecode
Basics|javac|Compiles Java source into bytecode
Basics|JDK|Provides Java development tools
Basics|boolean|Represents true or false values
Basics|String|Represents an immutable character string
Output|System.out.println|Prints output followed by a line separator
OOP|class|Defines a Java class
OOP|new|Creates a new object or array
OOP|constructor|Initializes a newly created object
OOP|this|Refers to the current instance
Inheritance|extends|Declares a class superclass
Inheritance|super|Refers to superclass members or constructors
Interfaces|implements|Declares interfaces implemented by a class
OOP|abstract|Declares an incomplete class or method
OOP|final|Prevents further overriding when applied to a method
OOP|static|Associates a member with its class rather than an instance
Exceptions|try|Introduces a block monitored for exceptions
Exceptions|catch|Handles a matching exception
Exceptions|finally|Normally executes cleanup when leaving a try statement
Exceptions|throw|Explicitly throws an exception
Collections|ArrayList|Provides a resizable list implementation
Collections|HashSet|Stores unique elements using hashing
Collections|HashMap|Stores key-value mappings using hashing
Generics|generics|Provides parameterized types and compile-time type checking
Threads|synchronized|Coordinates access using an object's monitor
""",

    "html": """
Structure|html|Represents the root element of an HTML document
Structure|head|Contains document metadata
Structure|body|Contains the document's main visible content
Structure|title|Defines the document title
Text|h1|Represents a top-level heading
Text|p|Represents a paragraph
Text|br|Inserts a line break
Text|strong|Indicates strong importance
Text|em|Indicates stress emphasis
Links|a|Creates a hyperlink when given an href
Links|href|Specifies the destination of a hyperlink
Images|img|Embeds an image
Images|alt|Provides a text alternative for an image
Lists|ul|Represents an unordered list
Lists|ol|Represents an ordered list
Lists|li|Represents a list item
Tables|table|Represents tabular data
Tables|tr|Represents a table row
Tables|th|Represents a table header cell
Forms|form|Groups controls for submitting information
Forms|input|Provides an interactive input control
Forms|label|Provides a caption associated with a form control
Forms|textarea|Provides a multiline text input
Semantics|nav|Represents a section containing major navigation links
Semantics|article|Represents self-contained composition
""",

    "css": """
Basics|color|Sets the foreground text color
Basics|background-color|Sets an element's background color
Text|font-size|Controls the size of text
Text|font-weight|Controls the weight of text
Text|text-align|Controls inline content alignment
Box Model|margin|Controls space outside the border
Box Model|padding|Controls space between content and border
Box Model|border|Defines an element's border
Box Model|box-sizing|Controls how declared width and height are calculated
Box Model|border-radius|Rounds the corners of an element
Layout|display|Controls an element's display behavior
Layout|overflow|Controls handling of content exceeding a box
Positioning|position|Specifies an element's positioning scheme
Positioning|z-index|Controls stacking order in applicable stacking contexts
Flexbox|flex-direction|Sets the main-axis direction of a flex container
Flexbox|justify-content|Distributes available space along the flex main axis
Flexbox|align-items|Controls default alignment along the flex cross axis
Flexbox|flex-wrap|Controls whether flex items wrap onto multiple lines
Grid|grid-template-columns|Defines grid column tracks
Grid|grid-template-rows|Defines grid row tracks
Grid|gap|Defines spacing between applicable layout tracks or items
Responsive|@media|Applies CSS conditionally based on media features
Animation|transition|Animates changes between supported property values
Animation|transform|Applies geometric transformations to an element
Animation|@keyframes|Defines intermediate steps of a CSS animation
""",

    "javascript": """
Variables|let|Declares a block-scoped mutable binding
Variables|const|Declares a block-scoped binding that cannot be reassigned
Variables|var|Declares a function-scoped or global variable
Data Types|typeof|Returns a string describing the operand's type
Operators|===|Compares values using strict equality
Operators|!==|Tests strict inequality
Arrays|push|Adds elements to the end of an array
Arrays|pop|Removes the final array element
Arrays|shift|Removes the first array element
Arrays|unshift|Adds elements to the beginning of an array
Arrays|map|Creates an array by transforming each visited element
Arrays|filter|Creates an array containing elements that pass a test
Arrays|reduce|Combines array elements into an accumulated result
Arrays|find|Returns the first element satisfying a predicate
Strings|trim|Removes whitespace from both ends of a string
Objects|Object.keys|Returns an object's own enumerable string-keyed property names
JSON|JSON.parse|Converts JSON text into a JavaScript value
JSON|JSON.stringify|Serializes a supported JavaScript value as JSON text
DOM|querySelector|Returns the first element matching a CSS selector
DOM|addEventListener|Registers an event listener
Async|Promise|Represents the eventual completion or failure of an operation
Async|async|Declares an asynchronous function
Async|await|Waits for a promise result in an eligible context
Modules|export|Makes module bindings available to other modules
Modules|import|Accesses exports from another module
""",

    "react": """
Basics|JSX|Provides syntax for expressing UI elements in JavaScript
Basics|component|Represents a reusable unit of user interface
Basics|props|Passes information from a parent to a child component
Basics|state|Represents component data that can change over time
Hooks|useState|Adds local state to a function component
Hooks|useEffect|Synchronizes a component with external systems
Hooks|useRef|Stores a mutable reference across renders
Hooks|useContext|Reads the nearest matching context value
Hooks|useMemo|Caches a calculated value between renders when dependencies remain unchanged
Hooks|useCallback|Caches a function reference between renders when dependencies remain unchanged
Hooks|useReducer|Manages state transitions through a reducer function
Hooks|useId|Generates IDs suitable for accessibility relationships
Rendering|key|Identifies elements among siblings during reconciliation
Rendering|Fragment|Groups elements without adding a DOM wrapper
Events|onClick|Handles a React click event
Events|onChange|Handles changes to supported form controls
Forms|controlled input|Receives its current value from React state
Forms|uncontrolled input|Maintains its current value primarily in the DOM
Context|createContext|Creates a React context
State|lifting state up|Moves shared state to a common ancestor
Performance|memo|Can skip component rerendering when props remain equivalent
Performance|lazy|Defers loading a component's code until needed
Performance|Suspense|Displays fallback UI while supported children suspend
Architecture|custom hook|Extracts reusable stateful React logic
Architecture|error boundary|Displays fallback UI for supported descendant rendering errors
""",

    "sql": """
Basics|SELECT|Retrieves data from a query
Basics|INSERT|Adds new rows to a table
Basics|UPDATE|Modifies existing rows
Basics|DELETE|Removes selected rows from a table
DDL|CREATE TABLE|Defines a new database table
DDL|ALTER TABLE|Changes an existing table definition
DDL|DROP TABLE|Removes a table definition and its data
Filtering|WHERE|Filters individual rows
Filtering|DISTINCT|Eliminates duplicate result rows
Filtering|LIKE|Performs pattern matching
Filtering|BETWEEN|Tests an inclusive range
Filtering|IN|Tests membership in a set of values
Sorting|ORDER BY|Sorts query results
Aggregation|COUNT|Counts rows or applicable non-null values
Aggregation|SUM|Calculates the sum of applicable values
Aggregation|AVG|Calculates the average of applicable values
Aggregation|MIN|Returns the smallest applicable value
Aggregation|MAX|Returns the largest applicable value
Grouping|GROUP BY|Groups rows for aggregate calculations
Grouping|HAVING|Filters grouped query results
Joins|INNER JOIN|Returns rows satisfying a join condition
Joins|LEFT JOIN|Preserves rows from the left input even without matches
Constraints|PRIMARY KEY|Identifies rows through a primary key constraint
Constraints|FOREIGN KEY|Enforces a reference to a permitted key in another or the same table
Transactions|ROLLBACK|Reverses applicable uncommitted transaction changes
""",

    "dsa": """
Basics|array|Stores indexed elements in a sequence
Basics|linked list|Connects nodes using references or pointers
Basics|stack|Uses last-in first-out ordering
Basics|queue|Uses first-in first-out ordering
Basics|deque|Supports insertion and removal at both ends
Searching|linear search|Checks elements sequentially for a target
Searching|binary search|Repeatedly halves a sorted search interval
Sorting|bubble sort|Repeatedly compares and swaps adjacent out-of-order elements
Sorting|selection sort|Repeatedly selects an extreme element from the unsorted portion
Sorting|insertion sort|Inserts each new element into an already sorted portion
Sorting|merge sort|Sorts by dividing and merging sorted subsequences
Sorting|quick sort|Sorts by partitioning elements around pivots
Trees|root|Represents the top node of a rooted tree
Trees|leaf|Represents a node with no children
Trees|binary tree|Allows at most two children per node
Trees|binary search tree|Organizes keys using a search ordering invariant
Trees|heap|Maintains a parent-child priority ordering
Graphs|vertex|Represents a node in a graph
Graphs|edge|Represents a connection between graph vertices
Graphs|BFS|Explores graph vertices in breadth-first order
Graphs|DFS|Explores a branch before backtracking
Algorithms|recursion|Solves a problem through calls to the same function
Algorithms|dynamic programming|Reuses solutions to overlapping subproblems
Algorithms|greedy algorithm|Makes locally preferred choices at successive steps
Complexity|Big O|Describes an asymptotic upper bound
""",

    "aiml": """
Basics|supervised learning|Learns from examples with target labels or values
Basics|unsupervised learning|Finds patterns without supplied target labels
Basics|reinforcement learning|Learns behavior through rewards from interaction
Data|feature|Represents an input attribute used by a model
Data|label|Represents a target associated with a training example
Data|training set|Provides examples used to fit model parameters
Data|test set|Provides held-out examples for final model evaluation
Regression|linear regression|Models a continuous target using a linear relationship
Classification|logistic regression|Models classification probabilities using a logistic formulation
Classification|KNN|Predicts using nearby training examples
Classification|decision tree|Makes predictions using hierarchical decision rules
Ensemble|random forest|Combines multiple randomized decision trees
Clustering|K-means|Partitions data into clusters around centroids
Clustering|DBSCAN|Finds density-connected clusters and identifies noise
Dimensionality|PCA|Finds orthogonal directions of maximum variance
Evaluation|accuracy|Measures the fraction of correct classification predictions
Evaluation|precision|Measures the fraction of predicted positives that are true positives
Evaluation|recall|Measures the fraction of actual positives correctly identified
Evaluation|F1 score|Computes the harmonic mean of precision and recall
Evaluation|confusion matrix|Summarizes classification outcomes by actual and predicted classes
Training|overfitting|Occurs when a model fits training-specific patterns that generalize poorly
Training|regularization|Constrains learning to help control model complexity
Training|gradient descent|Updates parameters in a direction that locally reduces the objective
Neural Networks|activation function|Transforms a neuron's computed input into its output
Neural Networks|backpropagation|Computes gradients through a computational graph
""",

    "git": """
Basics|git init|Initializes a Git repository
Basics|git clone|Creates a local copy of an existing repository
Basics|git status|Reports working tree and staging area status
Basics|git add|Stages selected changes
Basics|git commit|Records a new commit from staged content
Basics|git log|Displays commit history
Basics|git diff|Displays differences between selected Git states
Basics|git show|Displays information about a Git object
Branches|git branch|Lists or manages branches
Branches|git switch|Switches between branches
Branches|git merge|Integrates another development history
Branches|git rebase|Reapplies commits onto a different base
Remote|git remote|Lists or manages remote repository references
Remote|git fetch|Downloads remote objects and updates applicable remote-tracking references
Remote|git pull|Fetches and integrates remote changes
Remote|git push|Updates remote references with local objects
Undo|git restore|Restores selected working tree or staged content
Undo|git revert|Creates a commit reversing an earlier commit's changes
Temporary Work|git stash|Temporarily stores applicable uncommitted changes
Temporary Work|git stash list|Lists stored stash entries
Tags|git tag|Creates or lists references commonly used for releases
Configuration|git config|Reads or changes Git configuration
GitHub|pull request|Proposes changes for review and possible integration
GitHub|issue|Tracks tasks bugs or feature requests
GitHub|fork|Creates a separate repository associated with an existing repository
"""
}


def parse_bank(text):
    rows = []

    for line in text.strip().splitlines():
        if not line.strip():
            continue

        category, term, definition = line.split("|", 2)

        rows.append({
            "category": category.strip(),
            "term": term.strip(),
            "definition": definition.strip()
        })

    return rows


def make_question(subject, number, difficulty,
                  category, question, answer,
                  distractors, explanation, rng):

    options = [answer] + distractors

    rng.shuffle(options)

    return {
        "id": f"{subject}-q{number:03d}",
        "difficulty": difficulty,
        "category": category,
        "question": question,
        "options": options,
        "correctAnswer": options.index(answer),
        "explanation": explanation
    }


def generate_questions(subject, rows):

    rng = random.Random(subject)

    questions = []

    for index, row in enumerate(rows):

        alternatives = [
            item for item in rows
            if item["term"] != row["term"]
        ]

        distractors = rng.sample(alternatives, 3)

        difficulty = (
            "beginner"
            if index < 20
            else "intermediate"
        )

        questions.append(
            make_question(
                subject,
                index + 1,
                difficulty,
                row["category"],
                f"What is the purpose of {row['term']}?",
                row["definition"],
                [
                    item["definition"]
                    for item in distractors
                ],
                f"{row['term']}: {row['definition']}.",
                rng
            )
        )

    for index, row in enumerate(rows):

        alternatives = [
            item for item in rows
            if item["term"] != row["term"]
        ]

        distractors = rng.sample(alternatives, 3)

        difficulty = (
            "intermediate"
            if index < 15
            else "advanced"
        )

        questions.append(
            make_question(
                subject,
                index + 26,
                difficulty,
                row["category"],
                f"Which option matches this description? "
                f"{row['definition']}.",
                row["term"],
                [
                    item["term"]
                    for item in distractors
                ],
                f"The correct answer is {row['term']}. "
                f"{row['definition']}.",
                rng
            )
        )

    return questions


def validate_questions(questions):

    assert len(questions) == 50

    assert len({
        q["id"] for q in questions
    }) == 50

    for q in questions:

        assert len(q["options"]) == 4

        assert len(set(q["options"])) == 4

        assert 0 <= q["correctAnswer"] < 4

    assert sum(
        q["difficulty"] == "beginner"
        for q in questions
    ) == 20

    assert sum(
        q["difficulty"] == "intermediate"
        for q in questions
    ) == 20

    assert sum(
        q["difficulty"] == "advanced"
        for q in questions
    ) == 10


total = 0

for subject, text in BANKS.items():

    rows = parse_bank(text)

    assert len(rows) == 25, (
        f"{subject}: expected 25 concepts"
    )

    questions = generate_questions(subject, rows)

    validate_questions(questions)

    export_name = f"{subject}Questions"

    content = (
        f"export const {export_name} = "
        + json.dumps(
            questions,
            indent=4,
            ensure_ascii=False
        )
        + ";\n"
    )

    file = OUTPUT / f"{subject}.js"

    # Preserve existing nonempty question banks.
    if file.exists() and file.stat().st_size > 0:

        print(f"SKIPPED: {subject}.js already contains code")

        continue

    file.write_text(content, encoding="utf-8")

    total += len(questions)

    print(
        f"CREATED: {subject}.js | "
        f"50 questions | "
        f"20 Beginner | "
        f"20 Intermediate | "
        f"10 Advanced"
    )

print("-" * 60)
print(f"New questions generated: {total}")
print("Existing Python question bank preserved.")
print("Question bank generation completed.")