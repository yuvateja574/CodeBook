// Original multiple-choice interview preparation material.
const bank = {
    Python: [
        ["Beginner","What does len([10, 20, 30]) return?","3",["2","30","60"],"len returns the number of elements, which is three."],
        ["Beginner","What is the type of a value returned by input() in Python 3?","str",["int","float","list"],"input returns text. Convert it explicitly if you need a numeric value."],
        ["Intermediate","What is printed by a = [1, 2]; b = a; b.append(3); print(a)?","[1, 2, 3]",["[1, 2]","[3]","TypeError"],"Both names refer to the same mutable list, so modifying b changes the object referenced by a."],
        ["Intermediate","What does a function containing yield produce when called?","A generator object",["A list immediately","A tuple of all yields","A new thread"],"A generator produces values lazily when iterated."],
        ["Advanced","Why should a function generally avoid a mutable list as a default argument?","The default object is created once at definition and can persist across calls.",["Lists cannot be function arguments.","The list is copied for every call.","Python converts list defaults into tuples."],"Use None as a default and create a fresh list inside the function when appropriate."],
        ["Advanced","What is the role of __enter__ and __exit__ in a Python context manager?","Manage setup and cleanup around a with block.",["Automatically parallelize a loop.","Override list indexing.","Control module imports."],"The with statement calls the context manager's entry and exit methods, including cleanup when the body raises an exception."]
    ],
    C: [
        ["Beginner","Which type is used for a single character in C?","char",["string","boolean","text"],"char is a basic integer type used to represent character data."],
        ["Beginner","What is the index of the last element in int a[5]?","4",["5","1","6"],"C arrays are zero-indexed; valid indices are 0 to 4."],
        ["Intermediate","What does sizeof(a) / sizeof(a[0]) calculate for an actual nonempty array a in its declaring scope?","The number of elements in a",["The number of bytes in one element","The largest element","The array's memory address"],"The total byte size divided by one element's byte size gives the element count. This does not work for a pointer parameter."],
        ["Intermediate","Which function releases storage allocated by malloc?","free",["delete","remove","close"],"free releases memory previously allocated by a compatible standard allocation function."],
        ["Advanced","What is the behavior of accessing an element past a C array's last valid index?","Undefined behavior",["Always returns 0","Automatically expands the array","Always throws an exception"],"Out-of-bounds access violates the requirements of C; it has no guaranteed result."],
        ["Advanced","What does passing a pointer by value let a function do?","Modify the pointed-to object when it is valid and modifiable.",["Reassign the caller's pointer merely by assigning the parameter.","Automatically allocate memory.","Access every neighboring object safely."],"The pointer parameter is a copy, but dereferencing it can access the shared object."]
    ],
    "C++": [
        ["Beginner","Which standard container provides a resizable contiguous sequence?","std::vector",["std::map","std::list","std::set"],"A vector stores elements contiguously and can grow dynamically."],
        ["Beginner","What is a constructor's main purpose?","Initialize an object.",["Delete an object.","Convert source code into machine code.","Catch all exceptions."],"A constructor establishes an object's initial state."],
        ["Intermediate","Which smart pointer represents exclusive ownership?","std::unique_ptr",["std::shared_ptr","std::weak_ptr","std::string"],"A unique_ptr owns a resource exclusively and can transfer ownership by moving."],
        ["Intermediate","Which method checks whether a std::vector is empty?","empty()",["clear()","erase()","capacity()"],"empty returns a Boolean indicating whether the size is zero."],
        ["Advanced","Why often declare a base class destructor virtual when deleting derived objects through base pointers?","To allow destruction of the complete derived object through the base interface.",["To prevent inheritance.","To allocate a derived object automatically.","To make constructors virtual."],"A virtual destructor enables appropriate dynamic destruction in ordinary polymorphic deletion."],
        ["Advanced","What does std::move itself do?","Casts its argument to an rvalue reference suitable for move operations.",["Always copies heap memory.","Always destroys the argument.","Always empties a container."],"std::move enables move overloads; the actual transfer depends on the operation that receives the result."]
    ],
    Java: [
        ["Beginner","Which Java keyword creates an instance of a class?","new",["make","instance","create"],"new creates an instance and invokes the applicable constructor."],
        ["Beginner","Which collection stores unique elements?","Set",["List","String","Queue in general"],"A Set does not permit duplicate elements according to its equality rules."],
        ["Intermediate","What happens when String s = \"abc\"; s.concat(\"d\"); is executed without assigning the result?","s still refers to \"abc\".",["s becomes \"abcd\".","The string becomes null.","The code must fail at compile time."],"Strings are immutable, and concat returns a string rather than modifying s."],
        ["Intermediate","Which construct automatically closes compatible resources?","try-with-resources",["switch","synchronized","while"],"try-with-resources calls close on AutoCloseable resources upon leaving the statement."],
        ["Advanced","What is the usual consequence of overriding equals without a consistent hashCode?","Hash-based collections may not locate logically equal keys correctly.",["The JVM refuses to load every such class.","All instances become equal.","Objects are automatically immutable."],"Equal objects must have equal hash codes for the hashCode contract."],
        ["Advanced","In Java, does volatile make count++ an atomic operation?","No, the increment remains a read-modify-write sequence.",["Yes, for every numeric type.","Only when count is negative.","It prevents every thread from accessing count."],"volatile provides visibility and ordering guarantees but does not make compound increments atomic."]
    ],
    HTML: [
        ["Beginner","Which element represents the primary content of a page?","main",["footer","style","meta"],"main identifies the principal content of a document."],
        ["Beginner","Which attribute specifies the destination of an anchor?","href",["src","alt","action"],"An anchor's href points to the linked resource or fragment."],
        ["Intermediate","Which attribute names a form control for ordinary form submission?","name",["id only","class","placeholder"],"Successful controls with names contribute name-value pairs to form data."],
        ["Intermediate","Which element groups a set of related form controls?","fieldset",["span","article","link"],"fieldset groups related controls and can have a legend that describes them."],
        ["Advanced","Why prefer a native button over a clickable div for an action?","Buttons have built-in semantics and keyboard activation behavior.",["Divs cannot receive click events.","Buttons never need accessible names.","Buttons always navigate away."],"Native buttons provide important interaction and accessibility behavior without recreating it manually."],
        ["Advanced","What is one practical purpose of a script's defer attribute on a classic external script?","Execute it after document parsing while fetching it without blocking parsing.",["Prevent the script from ever executing.","Make every function asynchronous.","Execute before the document starts parsing."],"Deferred classic external scripts execute after parsing in document order, before DOMContentLoaded."]
    ],
    CSS: [
        ["Beginner","Which property changes text color?","color",["background-color","font-style","text-align"],"color sets the foreground text color."],
        ["Beginner","How do you select elements with class card?",".card",["#card","card","[id=card]"],"A dot followed by a class name matches elements in that class."],
        ["Intermediate","Which flexbox property aligns items on the cross axis?","align-items",["justify-content","flex-direction","order"],"align-items controls default alignment on the cross axis."],
        ["Intermediate","What does minmax(0, 1fr) help accomplish in a grid track?","Allow a flexible track to shrink below its content's automatic minimum.",["Force a 1-pixel column.","Disable all overflow.","Create an absolutely positioned item."],"A zero minimum can help flexible tracks fit small containers."],
        ["Advanced","What does a stacking context establish?","An independent stacking group whose descendants are ordered within it.",["A new document tree.","An automatic flex layout.","A rule that every child covers the viewport."],"A child's z-index is evaluated within its stacking context, not globally against arbitrary elements."],
        ["Advanced","Why is transform often useful for visual animation rather than repeatedly changing layout dimensions?","It can change visual presentation without reflowing surrounding normal-flow layout.",["It always eliminates painting.","It changes the DOM structure.","It makes all animation durations zero."],"Transform-based animation can avoid layout recalculation for surrounding elements, though performance depends on the browser and page."]
    ],
    JavaScript: [
        ["Beginner","What does typeof 42 evaluate to?","\"number\"",["\"integer\"","\"float\"","\"object\""],"JavaScript uses number for ordinary numeric values such as 42."],
        ["Beginner","What does [1, 2, 3].length return?","3",["2","4","6"],"length is the array's length, not its last index."],
        ["Intermediate","Which array method combines elements into a single accumulated result?","reduce",["map","filter","slice"],"reduce calls a reducer with an accumulator and each visited element."],
        ["Intermediate","What does a rejected promise cause await to do?","Throw the rejection reason in the async function.",["Always return undefined.","Restart the promise.","Block the entire browser indefinitely."],"Use try/catch or a rejection handler to handle expected failures."],
        ["Advanced","After the current synchronous code finishes, which generally runs first in the browser: an already queued promise reaction or a ready setTimeout task?","The queued promise reaction",["The timeout task always","They execute simultaneously","Neither can execute"],"Promise reactions are microtasks processed at a microtask checkpoint before the next task."],
        ["Advanced","Why can an arrow function used as a normal object method have an unexpected this?","It captures this lexically instead of deriving it from the receiver.",["Arrow functions always bind this to the object literal.","Arrow functions cannot return values.","Arrow functions create a new global object."],"Use a normal method when you need receiver-based this."]
    ],
    React: [
        ["Beginner","How should a child receive data from its parent?","Through props",["By mutating the parent's state directly","Through document.write","By changing React internals"],"Props are the normal way parents pass inputs to child components."],
        ["Beginner","Which hook provides local component state?","useState",["useEffect","useRef only","useMemo"],"useState returns the current state value and a setter."],
        ["Intermediate","When updating state from its previous value, what is the safest common pattern?","setCount(c => c + 1)",["count++","props.count = count + 1","setCount = count + 1"],"The functional updater receives the pending previous state, which helps when updates are batched."],
        ["Intermediate","Why add cleanup to an effect that subscribes to events?","To remove the subscription when the effect is replaced or the component is removed.",["To ensure the event fires twice.","To prevent any render.","To convert events into props."],"Cleanup prevents stale subscriptions and associated resource leaks."],
        ["Advanced","Why is an array index often a poor key for a reorderable list?","Item identity can change when indices shift, mixing component state.",["React forbids all numeric keys.","It always causes a syntax error.","React uses indices to sort the data."],"Keys should identify the same logical item across inserts, removals and reordering."],
        ["Advanced","What kind of calculation is a good candidate for useMemo?","An expensive pure calculation with stable dependencies.",["A network request with side effects.","A replacement for all state updates.","A guarantee that a value is permanently stored."],"useMemo is a performance optimization for cached calculations, not a side-effect mechanism or persistence guarantee."]
    ],
    SQL: [
        ["Beginner","Which clause sorts result rows?","ORDER BY",["WHERE","GROUP BY","JOIN"],"ORDER BY defines the result ordering."],
        ["Beginner","Which keyword removes duplicate result rows?","DISTINCT",["UNIQUE ROW","DELETE","GROUP"],"SELECT DISTINCT returns distinct combinations of selected expressions."],
        ["Intermediate","What does SELECT COUNT(salary) count?","Rows with a non-NULL salary",["All rows including NULL salary","The sum of salaries","Only unique salaries"],"COUNT(expression) ignores NULL expression results."],
        ["Intermediate","Which clause filters groups based on COUNT(*)?","HAVING",["WHERE directly after FROM","ORDER BY","LIMIT"],"HAVING applies conditions to grouped results, including aggregate values."],
        ["Advanced","Why can a filter on the right table in WHERE change the behavior of a LEFT JOIN?","It may reject null-extended unmatched rows.",["It always converts every row into NULL.","It automatically creates an index.","It changes LEFT JOIN to CROSS JOIN at syntax level."],"A WHERE condition such as right.status = 'active' is not true for unmatched rows with NULL values."],
        ["Advanced","What is a database index's usual trade-off?","Potentially faster compatible reads in exchange for storage and write maintenance cost.",["Guaranteed faster execution for every query.","No storage overhead.","Automatic elimination of transactions."],"Indexes can improve suitable access paths but must be stored and maintained as data changes."]
    ],
    DSA: [
        ["Beginner","Which data structure naturally models undo operations?","Stack",["FIFO queue","Unordered set","A fixed scalar"],"Undo typically removes the most recent action first, matching LIFO."],
        ["Beginner","What is the worst-case time complexity of linear search on n elements?","O(n)",["O(1)","O(log n)","O(n log n)"],"Linear search may inspect all n elements."],
        ["Intermediate","What is the typical time complexity of BFS using adjacency lists for V vertices and E edges?","O(V + E)",["O(V * E)","O(1)","O(log E)"],"With visited tracking, BFS processes vertices and examines their adjacency lists."],
        ["Intermediate","Which data structure supports efficient retrieval of a minimum element and insertion for a priority queue?","Binary min-heap",["Ordinary FIFO queue","Unsorted linked list only","Plain stack"],"A min-heap exposes its minimum at the root and supports logarithmic insertion."],
        ["Advanced","Why can memoization improve a naive recursive Fibonacci implementation?","It reuses previously computed overlapping subproblems.",["It removes every function call.","It changes the Fibonacci definition.","It makes program output approximate."],"Caching each subproblem avoids repeated exponential recomputation."],
        ["Advanced","When is Dijkstra's shortest-path algorithm generally applicable?","When edge weights are nonnegative.",["Only when all edge weights are negative.","Only for graphs with no edges.","Always with arbitrary negative cycles."],"Nonnegative edge weights support the greedy finalization of shortest distances."]
    ],
    "AI & ML": [
        ["Beginner","What does a training dataset primarily help a model do?","Learn model parameters or patterns.",["Guarantee perfect future predictions.","Replace every test dataset.","Automatically create labels for every problem."],"Training data is used in fitting; independent evaluation is needed to estimate generalization."],
        ["Beginner","Which task predicts a numeric house price?","Regression",["Classification","Clustering only","Sorting"],"Regression estimates numeric targets."],
        ["Intermediate","Why fit feature scaling on training data rather than all partitions?","To avoid leaking information from validation or test data.",["Because test data never contains numbers.","Because scaling cannot be applied to new data.","Because scaling always makes all features equal."],"Fit preprocessing on the training partition and apply the same transformation to held-out data."],
        ["Intermediate","Which metric combines precision and recall using their harmonic mean?","F1 score",["Mean squared error","Accuracy only","Learning rate"],"F1 summarizes precision and recall when both are important."],
        ["Advanced","What is regularization generally intended to do?","Discourage excessive complexity or large parameters to improve generalization.",["Guarantee perfect training accuracy.","Remove the need for evaluation.","Guarantee fairness in every application."],"Regularization adds constraints or penalties that can reduce overfitting."],
        ["Advanced","What happens when the same held-out test set is repeatedly used to choose hyperparameters?","Its evaluation can become optimistically biased.",["The test set automatically grows.","Every prediction becomes independent.","The model becomes unsupervised."],"Repeated tuning using test results indirectly adapts choices to the test set; reserve it for final evaluation."]
    ],
    Git: [
        ["Beginner","Which command displays changes in the working tree and staging area?","git status",["git push","git init only","git tag"],"git status summarizes tracked and untracked changes and branch state."],
        ["Beginner","Which command makes a commit from staged changes?","git commit",["git clone","git fetch","git status"],"git commit records staged content in the local history."],
        ["Intermediate","What does git diff --staged show?","Differences between the index and the current commit.",["Every file on a remote server.","Only untracked files.","A list of remote users."],"The staged diff previews changes waiting to be committed."],
        ["Intermediate","What is the purpose of git branch feature?","Create a branch reference named feature at the current commit.",["Delete the current branch.","Upload every branch.","Automatically switch to feature."],"git branch creates the reference; switching is a separate operation."],
        ["Advanced","Why prefer git revert for undoing a commit already shared with others?","It creates a new inverse commit without rewriting shared history.",["It always erases remote backups.","It deletes every commit after the target.","It guarantees no conflicts."],"Revert preserves history and records a new change that reverses the selected commit."],
        ["Advanced","What may happen when rebasing a local branch onto a new base?","Its replayed commits can receive new commit IDs.",["Every commit ID must stay identical.","The branch is converted into an archive.","The working tree becomes permanently read-only."],"Commit IDs depend on content, metadata and parent history; replaying commits usually creates new objects."]
    ]
};

export const interviewSubjects = Object.freeze(Object.keys(bank));
export const interviewDifficulties = Object.freeze(["Beginner","Intermediate","Advanced"]);
export const interviewQuestions = Object.freeze(Object.entries(bank).flatMap(([subject, rows], si) =>
    rows.map(([difficulty,prompt,correct,distractors,explanation], i) => {
        const correctIndex = (si * 3 + i) % 4;
        const options = distractors.slice();
        options.splice(correctIndex,0,correct);
        return Object.freeze({
            id:"interview-"+(si+1)+"-"+(i+1),
            subject,difficulty,prompt,options:Object.freeze(options),correctIndex,explanation
        });
    })
));
