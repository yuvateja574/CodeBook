// Original, curated educational cards. IDs remain stable when content is updated.
const decks = {
    Python: [
        ["variables", "What is dynamic typing in Python?", "A name can refer to objects of different types over time; the object, not the name, has a type."],
        ["list", "How does a list differ from a tuple?", "A list is mutable; a tuple cannot have its elements reassigned after creation.", "items = [1, 2]\npoint = (1, 2)"],
        ["slice", "What does nums[1:4] return?", "Elements at indices 1, 2 and 3 (when present). The stop index is excluded."],
        ["dict", "Why use a dictionary?", "To associate unique, hashable keys with values and retrieve values by key.", 'student = {"name": "Asha", "score": 90}'],
        ["set", "What does a set store?", "Unique hashable elements, without a guaranteed iteration order."],
        ["function", "What does return do in a function?", "It ends the function call and supplies a value to the caller. Without an explicit value, a function returns None."],
        ["recursion", "Why does a recursive function need a base case?", "A base case stops recursion so the function can return instead of recursing indefinitely."],
        ["exception", "When does an except block run?", "When a matching exception is raised within the corresponding try block."],
        ["oop", "What is self in a Python instance method?", "By convention, self names the first parameter, which refers to the instance on which the method is called."],
        ["comprehension", "How do you create a list of squares from 0 through 4?", "Use a list comprehension with range(5).", "squares = [n * n for n in range(5)]"]
    ],
    C: [
        ["main", "What is the role of main in a hosted C program?", "It is the function from which program execution begins. Returning 0 indicates successful termination."],
        ["printf", "Which printf format specifier prints an int?", "Use %d for a signed int.", 'printf("%d", 42);'],
        ["array", "How do array indices work in C?", "The first index is 0. For an array of length n, valid element indices are 0 through n-1."],
        ["pointer", "What does the address-of operator & do?", "It obtains the address of an object, producing a pointer to it.", "int a = 10;\nint *p = &a;"],
        ["dereference", "What does *p mean when p is a valid int pointer?", "It accesses the int object pointed to by p."],
        ["string", "How is a C string terminated?", "A C string ends with a null character ('\\0')."],
        ["struct", "What is a struct?", "A user-defined type that groups named members, potentially of different types."],
        ["malloc", "What does malloc return when allocation succeeds?", "A pointer to allocated, uninitialized storage. It returns NULL on failure; free releases the allocation."],
        ["loop", "When does a do-while loop evaluate its condition?", "After its body executes, so the body runs at least once."],
        ["headers", "Why include stdio.h before calling printf?", "It declares printf and related standard input/output facilities."]
    ],
    "C++": [
        ["namespace", "What does std::cout represent?", "The standard output stream in the std namespace."],
        ["reference", "What is an lvalue reference?", "An alias bound to an existing object. Assigning through the reference modifies that object.", "int x = 5;\nint& ref = x;"],
        ["vector", "How is std::vector different from a fixed-size array?", "A vector manages dynamic storage and can change its size."],
        ["class", "What is the default member access in a class?", "private. A struct defaults to public."],
        ["constructor", "When is a constructor called?", "When an object is initialized, according to its initialization rules."],
        ["destructor", "What is the purpose of a destructor?", "It performs cleanup as an object's lifetime ends."],
        ["overload", "What is function overloading?", "Declaring functions with the same name but different parameter signatures so overload resolution can select one."],
        ["virtual", "Why declare a member function virtual?", "To enable dynamic dispatch through suitable base-class references or pointers."],
        ["raii", "What is RAII?", "Resource Acquisition Is Initialization: manage resources through object lifetime so destructors release them."],
        ["template", "What is a function template?", "A parameterized function definition that can be instantiated for suitable types or values.", "template<class T>\nT add(T a, T b) { return a + b; }"]
    ],
    Java: [
        ["jvm", "What is the JVM?", "The Java Virtual Machine executes Java bytecode and manages runtime services."],
        ["equals", "How do == and equals differ for String objects?", "== compares object references; String.equals compares character content."],
        ["static", "What is a static method?", "A method associated with a class rather than an individual instance; it has no implicit this."],
        ["constructor", "Can a Java constructor declare a return type?", "No. A constructor uses the class name and has no return type."],
        ["extends", "What does extends do for a Java class?", "It specifies a superclass from which the class inherits accessible behavior."],
        ["interface", "What is an interface used for?", "To define a contract that classes can implement, including abstract methods and certain concrete methods."],
        ["override", "What is method overriding?", "A subclass provides its own implementation of an inherited instance method with a compatible signature."],
        ["exceptions", "How do checked and unchecked exceptions differ?", "Checked exceptions generally must be caught or declared. RuntimeException and Error subclasses are unchecked."],
        ["arraylist", "Why use ArrayList instead of an array?", "An ArrayList can grow or shrink and provides collection methods; generic element types are reference types."],
        ["generics", "Why use generics such as List<String>?", "They provide compile-time type checking and reduce explicit casts.", 'List<String> names = new ArrayList<>();']
    ],
    HTML: [
        ["semantic", "Why use semantic HTML elements?", "They communicate document structure and meaning to browsers, assistive technologies and developers."],
        ["head", "What belongs inside head?", "Document metadata such as the title, character encoding, stylesheets and related resources."],
        ["link", "Which element creates a hyperlink?", "The anchor element with an href attribute.", '<a href="/lessons">Lessons</a>'],
        ["alt", "What is the purpose of an image alt attribute?", "It provides a text alternative. A purely decorative image generally uses an empty alt attribute."],
        ["label", "How can a label associate with a form input?", "Match the label's for attribute to the input's id.", '<label for="name">Name</label>\n<input id="name" name="name">'],
        ["button", "What button type avoids submitting a form?", 'Use type="button". A button associated with a form normally defaults to submit.'],
        ["list", "How do ul and ol differ?", "ul represents an unordered list; ol represents an ordered list."],
        ["table", "What is th used for in a table?", "A header cell identifying the meaning of related data cells."],
        ["viewport", "Why include a responsive viewport meta tag?", "It tells mobile browsers to use the device-width viewport for responsive layouts.", '<meta name="viewport" content="width=device-width, initial-scale=1">'],
        ["required", "What does the required attribute on an input do?", "For supported input types, it participates in browser validation requiring a value before ordinary form submission."]
    ],
    CSS: [
        ["box", "What are the four parts of the CSS box model?", "Content, padding, border and margin."],
        ["sizing", "What does box-sizing: border-box do?", "Declared width and height include padding and border, rather than only content."],
        ["flex", "What is the main axis in a flex container?", "The axis determined by flex-direction. justify-content aligns items along that axis."],
        ["grid", "What does grid-template-columns: repeat(3, 1fr) mean?", "It declares three columns with equal flexible track proportions, subject to track sizing constraints."],
        ["specificity", "What is selector specificity?", "A priority based on selector components used to resolve competing declarations within relevant cascade conditions."],
        ["position", "How does position: absolute affect layout?", "The element is removed from normal flow and positioned relative to its containing block."],
        ["relative", "What does 1rem represent?", "One times the font size of the root element."],
        ["media", "How do media queries support responsive design?", "They apply CSS conditionally based on features such as viewport width.", "@media (max-width: 600px) {\n  .grid { grid-template-columns: 1fr; }\n}"],
        ["overflow", "What does overflow: auto do?", "It allows scrolling when content overflows the box, using scrollbars as needed."],
        ["gap", "What does gap control?", "Spacing between rows or columns of grid or flex layouts (and between columns in multi-column layout)."]
    ],
    JavaScript: [
        ["let", "What is the difference between let and const?", "Both are block-scoped; let can be reassigned, while const cannot be reassigned after initialization."],
        ["equality", "Why usually prefer === over ==?", "Strict equality does not coerce operands to different types before comparison."],
        ["array", "What does Array.prototype.map return?", "A new array containing the callback's result for each visited element.", "[1, 2, 3].map(n => n * 2) // [2, 4, 6]"],
        ["filter", "What does Array.prototype.filter return?", "A new array containing elements for which the callback returns a truthy value."],
        ["closure", "What is a closure?", "A function together with access to the lexical environment in which it was created."],
        ["promise", "What does a Promise represent?", "The eventual completion or failure of an asynchronous operation, and its associated result."],
        ["async", "What does an async function return?", "Always a Promise, which resolves with its returned value or rejects on an uncaught error."],
        ["event", "What is event bubbling?", "For events that bubble, propagation proceeds from the target back through its ancestors."],
        ["object", "Does const prevent changes to an object's properties?", "No. It prevents reassignment of the binding, not mutation of the referenced object."],
        ["json", "What does JSON.parse do?", "It parses valid JSON text into JavaScript values; invalid JSON raises a SyntaxError."]
    ],
    React: [
        ["component", "What is a React component?", "A reusable unit of UI, commonly defined as a function returning React elements."],
        ["props", "What are props?", "Inputs supplied by a parent component. A component should not mutate its props."],
        ["state", "What does useState provide?", "A state value and a setter that schedules updates and causes React to render with the new state."],
        ["key", "Why do list items need stable keys?", "Keys help React identify siblings across renders and preserve the appropriate component identity."],
        ["effect", "What is useEffect intended for?", "Synchronizing a component with external systems after React commits changes."],
        ["controlled", "What is a controlled input?", "An input whose value is driven by React state, with a change handler that updates that state."],
        ["lifting", "What does lifting state up mean?", "Moving shared state to a common parent so children can coordinate via props."],
        ["ref", "Why use useRef?", "To hold a mutable value across renders without triggering a new render when it changes, or to access a DOM node."],
        ["memo", "What does useMemo do?", "Caches a computation result between renders when its dependencies are unchanged, as a performance optimization."],
        ["callback", "What does useCallback do?", "Caches a function reference between renders while its dependencies stay unchanged, as a performance optimization."]
    ],
    SQL: [
        ["select", "What does SELECT do?", "Retrieves result rows and expressions from a query.", "SELECT name FROM students;"],
        ["where", "What is WHERE used for?", "Filtering rows before grouping and aggregation."],
        ["group", "What does GROUP BY do?", "Groups rows by expressions, allowing aggregate results per group."],
        ["having", "How does HAVING differ from WHERE?", "HAVING filters groups after grouping; WHERE filters input rows."],
        ["join", "What does INNER JOIN return?", "Rows formed by matching records from the joined inputs according to the join condition."],
        ["leftjoin", "What does LEFT JOIN preserve?", "All rows on the left, with NULLs for unmatched columns from the right."],
        ["primary", "What is a primary key?", "A constraint identifying each row uniquely; in the relational model, its values cannot be NULL."],
        ["null", "How do you test for SQL NULL?", "Use IS NULL or IS NOT NULL, rather than = NULL.", "SELECT * FROM students WHERE score IS NULL;"],
        ["count", "How do COUNT(*) and COUNT(column) differ?", "COUNT(*) counts rows. COUNT(column) counts rows with a non-NULL value for that expression."],
        ["transaction", "Why use a database transaction?", "To group related operations into a unit of work that can be committed or rolled back."]
    ],
    DSA: [
        ["array", "What is an array's typical indexed access complexity?", "O(1) for ordinary random access arrays."],
        ["linked", "Why is linked-list indexed access usually O(n)?", "Elements are connected by links, so reaching a position may require traversing earlier nodes."],
        ["stack", "What ordering does a stack use?", "LIFO: last in, first out."],
        ["queue", "What ordering does a normal queue use?", "FIFO: first in, first out."],
        ["binary", "What precondition does standard binary search require?", "A sorted search space or monotonic condition. Each step discards roughly half the remaining search space."],
        ["hash", "What is a hash-table collision?", "Two distinct keys map to the same bucket or hash value; the table needs a strategy for resolving collisions."],
        ["bfs", "Which structure is commonly used for breadth-first search?", "A queue, to explore vertices in increasing distance from a start vertex in an unweighted graph."],
        ["dfs", "Which structure is commonly used for depth-first search?", "A stack, either explicit or implicit through recursive function calls."],
        ["merge", "What is merge sort's usual time complexity?", "O(n log n) in the best, average and worst cases for the standard algorithm."],
        ["big-o", "What does O(n²) describe?", "An asymptotic upper bound proportional to the square of input size, up to constant factors for sufficiently large n."]
    ],
    "AI & ML": [
        ["supervised", "What is supervised learning?", "Learning a mapping from inputs to targets using labeled training examples."],
        ["unsupervised", "What is unsupervised learning?", "Finding patterns or structure in data without provided target labels."],
        ["classification", "How does classification differ from regression?", "Classification predicts categories; regression generally predicts continuous numeric values."],
        ["overfit", "What is overfitting?", "Learning training-specific patterns or noise so that performance on new data is worse than expected."],
        ["split", "Why separate training, validation and test data?", "Train model parameters, tune choices on validation data, then estimate generalization on held-out test data."],
        ["loss", "What does a loss function measure?", "The discrepancy or cost associated with predictions, providing an objective to optimize."],
        ["gradient", "What is gradient descent?", "An iterative method that updates parameters in the direction opposite the loss gradient to reduce loss."],
        ["rate", "What does the learning rate control?", "The size of parameter-update steps. Too large may make training unstable; too small may slow progress."],
        ["precision", "How is precision calculated in binary classification?", "TP / (TP + FP), when the denominator is nonzero: the fraction of predicted positives that are true positives."],
        ["recall", "How is recall calculated in binary classification?", "TP / (TP + FN), when the denominator is nonzero: the fraction of actual positives correctly identified."]
    ],
    Git: [
        ["repo", "What is a Git repository?", "A project with Git-managed history and metadata recording commits, references and related objects."],
        ["status", "What does git status show?", "Working-tree and staging-area status, including changed and untracked paths."],
        ["add", "What does git add do?", "Stages selected content for the next commit.", "git add src/App.jsx"],
        ["commit", "What does git commit record?", "A snapshot of staged content, linked to its parent history, with metadata and a commit message."],
        ["branch", "What is a Git branch?", "A movable reference to a commit, commonly used to develop work independently."],
        ["fetch", "What does git fetch do?", "Retrieves objects and updates relevant references from a remote without integrating them into the current branch."],
        ["pull", "What does git pull generally do?", "Fetches changes, then integrates them into the current branch using the configured or requested strategy."],
        ["push", "What does git push do?", "Sends needed objects and requests updates to references on a remote repository."],
        ["merge", "What is a merge conflict?", "A situation where Git cannot automatically combine changes and a person must resolve the affected content."],
        ["ignore", "What does .gitignore control?", "Which normally untracked paths Git ignores. It does not automatically stop tracking already tracked files."]
    ]
};

export const flashcardSubjects = Object.freeze(Object.keys(decks));
export const builtInFlashcards = Object.freeze(Object.entries(decks).flatMap(([subject, rows], i) =>
    rows.map(([slug, question, answer, example]) => Object.freeze({
        id: "builtin-" + (i+1) + "-" + slug,
        subject, question, answer, example: example || "", custom: false, version: 1
    }))
));
