
/* ==================================================
   CODEBOOK - DATA STRUCTURES AND ALGORITHMS
   30 Chapters | 180 Lessons | 540 Examples
   Language: Python 3
================================================== */

// ==================================================
// LESSON GENERATOR
// ==================================================

function topic(title, explanation, time, space, steps, program, cases) {
    const examples = cases.map(([name, input, output]) => {
        const code = `${program.trim()}\n\n${input}`;

        return {
            operator: name,
            title: `${title} - ${name}`,
            explanation,
            syntax: input,
            code,
            output: String(output),

            working:
                steps.map((step, i) =>
                    `${i + 1}. ${step}`
                ).join("\n") +
                `\n\nTime Complexity: ${time}` +
                `\nSpace Complexity: ${space}`,

            timeComplexity: time,
            spaceComplexity: space,

            mistake:
                "Check input constraints, empty inputs, index boundaries and algorithm assumptions.",

            practice:
                `Change the input of ${title}, predict the output and verify it.`
        };
    });

    return {
        title,
        explanation,
        timeComplexity: time,
        spaceComplexity: space,
        steps,
        examples
    };
}

function chapter(number, category, topics, level = "Beginner") {
    return topics.map((item, index) => ({
        id: `dsa-${number}-${index + 1}`,

        category:
            `${String(number).padStart(2, "0")}. ${category}`,

        title: item.title,
        level,
        explanation: item.explanation,

        points: [
            ...item.steps,
            `Time Complexity: ${item.timeComplexity}`,
            `Space Complexity: ${item.spaceComplexity}`
        ],

        timeComplexity: item.timeComplexity,
        spaceComplexity: item.spaceComplexity,

        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,
        examples: item.examples,

        interview:
            `Explain ${item.title}, its working, complexity and suitable applications.`
    }));
}

// ==================================================
// CHAPTER 01 - DATA STRUCTURE FUNDAMENTALS
// ==================================================

const chapter01 = chapter(1, "Data Structure Fundamentals", [

    topic("Linear Data Structures",
        "Linear structures arrange elements sequentially.",
        "O(n)", "O(1)",
        ["Create a sequence", "Visit elements in order", "Display each element"],
        `
def traverse(a):
    for x in a:
        print(x)
`,
        [
            ["Integers", "traverse([10,20,30])", "10\n20\n30"],
            ["Letters", "traverse(['A','B'])", "A\nB"],
            ["Single element", "traverse([99])", "99"]
        ]
    ),

    topic("Nonlinear Data Structures",
        "Nonlinear structures represent hierarchical or network relationships.",
        "O(V + E)", "O(1) auxiliary",
        ["Create an adjacency dictionary", "Visit each vertex", "Display its neighbors"],
        `
def display(graph):
    for node, neighbors in graph.items():
        print(node, neighbors)
`,
        [
            ["Graph", "display({'A':['B'],'B':[]})", "A ['B']\nB []"],
            ["Tree", "display({1:[2,3],2:[],3:[]})", "1 [2, 3]\n2 []\n3 []"],
            ["Single node", "display({'X':[]})", "X []"]
        ]
    ),

    topic("Mutable Data Structures",
        "Mutable objects can be changed after creation.",
        "O(1)", "O(1)",
        ["Receive a list", "Replace the first element", "Return the updated list"],
        `
def change(a, value):
    a[0] = value
    return a
`,
        [
            ["Numbers", "print(change([1,2],10))", "[10, 2]"],
            ["Letters", "print(change(['A','B'],'X'))", "['X', 'B']"],
            ["Single", "print(change([5],9))", "[9]"]
        ]
    ),

    topic("Immutable Data Structures",
        "Immutable objects cannot be modified in place.",
        "O(n)", "O(n)",
        ["Receive a tuple", "Create a new tuple", "Return the combined result"],
        `
def extend_tuple(a, value):
    return a + (value,)
`,
        [
            ["Numbers", "print(extend_tuple((1,2),3))", "(1, 2, 3)"],
            ["Letters", "print(extend_tuple(('A',),'B'))", "('A', 'B')"],
            ["Empty", "print(extend_tuple((),5))", "(5,)"]
        ]
    ),

    topic("Abstract Data Types",
        "An abstract data type defines operations independently of implementation.",
        "O(1) amortized", "O(n)",
        ["Create an internal list", "Push values", "Remove the latest value"],
        `
class Stack:
    def __init__(self):
        self.data = []

    def push(self, x):
        self.data.append(x)

    def pop(self):
        return self.data.pop()
`,
        [
            ["Numbers", "s=Stack()\ns.push(10)\ns.push(20)\nprint(s.pop())", "20"],
            ["Letters", "s=Stack()\ns.push('A')\nprint(s.pop())", "A"],
            ["Boolean", "s=Stack()\ns.push(True)\nprint(s.pop())", "True"]
        ]
    ),

    topic("Basic Data Structure Operations",
        "Insertion, deletion and traversal are fundamental operations.",
        "O(n)", "O(n) output",
        ["Insert a value", "Remove the selected value", "Return the remaining elements"],
        `
def operations(a, add, remove):
    a.append(add)
    a.remove(remove)
    return a
`,
        [
            ["Numbers", "print(operations([1,2],3,1))", "[2, 3]"],
            ["Letters", "print(operations(['A','B'],'C','B'))", "['A', 'C']"],
            ["Single", "print(operations([5],9,5))", "[9]"]
        ]
    )
]);

// ==================================================
// CHAPTER 02 - TIME AND SPACE COMPLEXITY
// ==================================================

const chapter02 = chapter(2, "Time and Space Complexity", [

    topic("Constant Complexity O(1)",
        "Constant-time operations do not grow with input size.",
        "O(1)", "O(1)",
        ["Receive a nonempty sequence", "Access index zero", "Return the value"],
        `def first(a):
    return a[0]`,
        [
            ["Small", "print(first([10,20]))", "10"],
            ["Large", "print(first(list(range(1000))))", "0"],
            ["Text", "print(first('Python'))", "P"]
        ]
    ),

    topic("Linear Complexity O(n)",
        "Linear algorithms perform work proportional to input size.",
        "O(n)", "O(1)",
        ["Initialize total", "Visit every element", "Return the sum"],
        `def total(a):
    result = 0
    for x in a:
        result += x
    return result`,
        [
            ["Small", "print(total([1,2,3]))", "6"],
            ["Negative", "print(total([-1,2,3]))", "4"],
            ["Empty", "print(total([]))", "0"]
        ]
    ),

    topic("Quadratic Complexity O(n²)",
        "Nested loops can produce quadratic growth.",
        "O(n²)", "O(1)",
        ["Start two loops", "Count every ordered pair", "Return the count"],
        `def pairs(n):
    count = 0
    for i in range(n):
        for j in range(n):
            count += 1
    return count`,
        [
            ["Two", "print(pairs(2))", "4"],
            ["Five", "print(pairs(5))", "25"],
            ["Ten", "print(pairs(10))", "100"]
        ]
    ),

    topic("Logarithmic Complexity O(log n)",
        "Repeatedly reducing the problem by a constant factor gives logarithmic growth.",
        "O(log n)", "O(1)",
        ["Start with a positive number", "Repeatedly halve it", "Count the iterations"],
        `def halvings(n):
    count = 0
    while n > 1:
        n //= 2
        count += 1
    return count`,
        [
            ["Eight", "print(halvings(8))", "3"],
            ["Sixteen", "print(halvings(16))", "4"],
            ["One", "print(halvings(1))", "0"]
        ]
    ),

    topic("Exponential Complexity",
        "Some recursive algorithms produce exponentially many calls.",
        "O(2^n)", "O(n) recursion",
        ["Check the base case", "Make two recursive calls", "Combine their results"],
        `def branches(n):
    if n == 0:
        return 1
    return branches(n-1) + branches(n-1)`,
        [
            ["Two", "print(branches(2))", "4"],
            ["Four", "print(branches(4))", "16"],
            ["Six", "print(branches(6))", "64"]
        ]
    ),

    topic("Auxiliary Space Complexity",
        "Auxiliary space measures additional memory used by an algorithm.",
        "O(n)", "O(n)",
        ["Create an empty list", "Copy each input element", "Return the copy"],
        `def copy_list(a):
    result = []
    for x in a:
        result.append(x)
    return result`,
        [
            ["Numbers", "print(copy_list([1,2,3]))", "[1, 2, 3]"],
            ["Empty", "print(copy_list([]))", "[]"],
            ["Text", "print(copy_list(['SQL','DSA']))", "['SQL', 'DSA']"]
        ]
    )
]);

// ==================================================
// CHAPTER 03 - ARRAYS
// ==================================================

const chapter03 = chapter(3, "Arrays", [

    topic("Array Traversal",
        "Python lists provide dynamic array behavior.",
        "O(n)", "O(1)",
        ["Start at index zero", "Visit every index", "Display values"],
        `def traverse(a):
    for i in range(len(a)):
        print(a[i])`,
        [
            ["Numbers", "traverse([1,2,3])", "1\n2\n3"],
            ["Negative", "traverse([-5,-2])", "-5\n-2"],
            ["Letters", "traverse(['X','Y'])", "X\nY"]
        ]
    ),

    topic("Array Insertion",
        "Insertion at an arbitrary index may shift existing elements.",
        "O(n)", "O(1) amortized auxiliary",
        ["Choose an index", "Shift following elements", "Insert the new value"],
        `def insert(a,i,x):
    a.insert(i,x)
    return a`,
        [
            ["Beginning", "print(insert([2,3],0,1))", "[1, 2, 3]"],
            ["Middle", "print(insert([1,3],1,2))", "[1, 2, 3]"],
            ["End", "print(insert([1,2],2,3))", "[1, 2, 3]"]
        ]
    ),

    topic("Array Deletion",
        "Deleting an element may require shifting remaining elements.",
        "O(n)", "O(1)",
        ["Validate the index", "Remove the element", "Return the array"],
        `def delete(a,i):
    a.pop(i)
    return a`,
        [
            ["First", "print(delete([1,2,3],0))", "[2, 3]"],
            ["Middle", "print(delete([1,2,3],1))", "[1, 3]"],
            ["Last", "print(delete([1,2,3],2))", "[1, 2]"]
        ]
    ),

    topic("Array Reversal",
        "Two pointers can reverse an array in place.",
        "O(n)", "O(1)",
        ["Place pointers at both ends", "Swap values", "Move pointers inward"],
        `def reverse(a):
    left,right = 0,len(a)-1
    while left < right:
        a[left],a[right] = a[right],a[left]
        left += 1
        right -= 1
    return a`,
        [
            ["Odd", "print(reverse([1,2,3]))", "[3, 2, 1]"],
            ["Even", "print(reverse([1,2,3,4]))", "[4, 3, 2, 1]"],
            ["Empty", "print(reverse([]))", "[]"]
        ]
    ),

    topic("Maximum Element",
        "A single scan can identify the largest element.",
        "O(n)", "O(1)",
        ["Assume the first value is largest", "Compare remaining values", "Update the maximum"],
        `def maximum(a):
    best = a[0]
    for x in a:
        if x > best:
            best = x
    return best`,
        [
            ["Positive", "print(maximum([4,9,2]))", "9"],
            ["Negative", "print(maximum([-8,-2,-5]))", "-2"],
            ["Single", "print(maximum([7]))", "7"]
        ]
    ),

    topic("Prefix Sum",
        "Prefix sums store cumulative totals for efficient range queries.",
        "O(n)", "O(n)",
        ["Initialize a zero prefix", "Add each element", "Store cumulative totals"],
        `def prefix(a):
    result = [0]
    for x in a:
        result.append(result[-1]+x)
    return result`,
        [
            ["Positive", "print(prefix([1,2,3]))", "[0, 1, 3, 6]"],
            ["Mixed", "print(prefix([5,-2,4]))", "[0, 5, 3, 7]"],
            ["Empty", "print(prefix([]))", "[0]"]
        ]
    )
]);

// ==================================================
// CHAPTER 04 - STRINGS
// ==================================================

const chapter04 = chapter(4, "Strings", [

    topic("String Reversal",
        "String slicing can reverse character order.",
        "O(n)", "O(n)",
        ["Read the string", "Use a negative slice step", "Return reversed text"],
        `def reverse(s):
    return s[::-1]`,
        [
            ["Word", "print(reverse('Python'))", "nohtyP"],
            ["Number text", "print(reverse('1234'))", "4321"],
            ["Letters", "print(reverse('ABC'))", "CBA"]
        ]
    ),

    topic("Palindrome Checking",
        "A palindrome reads the same in both directions.",
        "O(n)", "O(1)",
        ["Compare opposite characters", "Move inward", "Return false on mismatch"],
        `def palindrome(s):
    left,right = 0,len(s)-1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True`,
        [
            ["Palindrome", "print(palindrome('madam'))", "True"],
            ["Non-palindrome", "print(palindrome('hello'))", "False"],
            ["Even length", "print(palindrome('abba'))", "True"]
        ]
    ),

    topic("Character Frequency",
        "A frequency dictionary counts character occurrences.",
        "O(n) expected", "O(k)",
        ["Create a dictionary", "Count every character", "Return frequencies"],
        `def frequency(s):
    counts = {}
    for c in s:
        counts[c] = counts.get(c,0)+1
    return counts`,
        [
            ["Repeated", "print(frequency('banana'))", "{'b': 1, 'a': 3, 'n': 2}"],
            ["Unique", "print(frequency('abc'))", "{'a': 1, 'b': 1, 'c': 1}"],
            ["Empty", "print(frequency(''))", "{}"]
        ]
    ),

    topic("Anagram Checking",
        "Anagrams contain identical character frequencies.",
        "O(n + m) expected", "O(k)",
        ["Count both strings", "Compare frequency dictionaries", "Return equality"],
        `from collections import Counter

def anagram(a,b):
    return Counter(a) == Counter(b)`,
        [
            ["Matching", "print(anagram('listen','silent'))", "True"],
            ["Different", "print(anagram('hello','world'))", "False"],
            ["Repeated", "print(anagram('aab','aba'))", "True"]
        ]
    ),

    topic("Substring Search",
        "Naive pattern matching checks each possible starting position.",
        "O(nm)", "O(m) slicing",
        ["Choose a starting position", "Compare a substring", "Return the first match"],
        `def search(text,pattern):
    for i in range(len(text)-len(pattern)+1):
        if text[i:i+len(pattern)] == pattern:
            return i
    return -1`,
        [
            ["Found", "print(search('codebook','book'))", "4"],
            ["Missing", "print(search('python','java'))", "-1"],
            ["Beginning", "print(search('hello','he'))", "0"]
        ]
    ),

    topic("Longest Common Prefix",
        "A common prefix is shared by all strings.",
        "O(nm)", "O(m)",
        ["Use the first string as a reference", "Compare characters across strings", "Stop at the first mismatch"],
        `def common_prefix(words):
    if not words:
        return ""
    for i,c in enumerate(words[0]):
        for word in words[1:]:
            if i >= len(word) or word[i] != c:
                return words[0][:i]
    return words[0]`,
        [
            ["Matching", "print(common_prefix(['flower','flow','flight']))", "fl"],
            ["Another", "print(common_prefix(['code','coding','coder']))", "cod"],
            ["None", "print(repr(common_prefix(['abc','xyz'])))", "''"]
        ]
    )
]);

// ==================================================
// CHAPTER 05 - SINGLY LINKED LISTS
// ==================================================

const singly = `
class Node:
    def __init__(self,value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def prepend(self,value):
        node = Node(value)
        node.next = self.head
        self.head = node

    def append(self,value):
        node = Node(value)
        if self.head is None:
            self.head = node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = node

    def values(self):
        result = []
        current = self.head
        while current:
            result.append(current.value)
            current = current.next
        return result

    def search(self,value):
        current = self.head
        while current:
            if current.value == value:
                return True
            current = current.next
        return False

    def delete(self,value):
        current = self.head
        previous = None
        while current:
            if current.value == value:
                if previous:
                    previous.next = current.next
                else:
                    self.head = current.next
                return
            previous = current
            current = current.next

    def reverse(self):
        previous = None
        current = self.head
        while current:
            following = current.next
            current.next = previous
            previous = current
            current = following
        self.head = previous

def build(values):
    linked = LinkedList()
    for x in reversed(values):
        linked.prepend(x)
    return linked
`;

const chapter05 = chapter(5, "Singly Linked Lists", [

    topic("Node Creation",
        "Each node stores a value and a reference to the next node.",
        "O(1)", "O(1)",
        ["Create a node", "Store its value", "Initialize next to None"],
        singly,
        [
            ["Integer", "print(Node(10).value)", "10"],
            ["String", "print(Node('A').value)", "A"],
            ["Next pointer", "print(Node(5).next)", "None"]
        ]
    ),

    topic("Linked List Traversal",
        "Traversal follows next references until the list ends.",
        "O(n)", "O(n) output",
        ["Start at head", "Read current node", "Follow next"],
        singly,
        [
            ["Numbers", "print(build([1,2,3]).values())", "[1, 2, 3]"],
            ["Letters", "print(build(['A','B']).values())", "['A', 'B']"],
            ["Empty", "print(build([]).values())", "[]"]
        ]
    ),

    topic("Insertion at Beginning",
        "A new node can become the head in constant time.",
        "O(1) insertion", "O(1)",
        ["Create a node", "Point it to the old head", "Update head"],
        singly,
        [
            ["Beginning", "a=build([2,3])\na.prepend(1)\nprint(a.values())", "[1, 2, 3]"],
            ["Empty", "a=build([])\na.prepend(5)\nprint(a.values())", "[5]"],
            ["Letters", "a=build(['B'])\na.prepend('A')\nprint(a.values())", "['A', 'B']"]
        ]
    ),

    topic("Insertion at End",
        "Without a tail reference, insertion at the end requires traversal.",
        "O(n)", "O(1)",
        ["Create a node", "Find the final node", "Connect its next reference"],
        singly,
        [
            ["Numbers", "a=build([1,2])\na.append(3)\nprint(a.values())", "[1, 2, 3]"],
            ["Empty", "a=build([])\na.append(7)\nprint(a.values())", "[7]"],
            ["Letters", "a=build(['A'])\na.append('B')\nprint(a.values())", "['A', 'B']"]
        ]
    ),

    topic("Searching and Deletion",
        "Linked list searching follows references; deletion reconnects neighboring nodes.",
        "O(n)", "O(1)",
        ["Find the target node", "Track the previous node", "Reconnect references when deleting"],
        singly,
        [
            ["Search", "print(build([1,2,3]).search(2))", "True"],
            ["Delete head", "a=build([1,2,3])\na.delete(1)\nprint(a.values())", "[2, 3]"],
            ["Delete middle", "a=build([1,2,3])\na.delete(2)\nprint(a.values())", "[1, 3]"]
        ]
    ),

    topic("Linked List Reversal",
        "Reversal changes the direction of next references.",
        "O(n)", "O(1)",
        ["Track previous and current nodes", "Reverse each next reference", "Update the head"],
        singly,
        [
            ["Three nodes", "a=build([1,2,3])\na.reverse()\nprint(a.values())", "[3, 2, 1]"],
            ["Single", "a=build([5])\na.reverse()\nprint(a.values())", "[5]"],
            ["Empty", "a=build([])\na.reverse()\nprint(a.values())", "[]"]
        ]
    )
]);

// ==================================================
// CHAPTER 06 - DOUBLY LINKED LISTS
// ==================================================

const doubly = `
class Node:
    def __init__(self,value):
        self.value = value
        self.prev = None
        self.next = None

class DoublyList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self,value):
        node = Node(value)
        node.prev = self.tail
        if self.tail:
            self.tail.next = node
        else:
            self.head = node
        self.tail = node

    def prepend(self,value):
        node = Node(value)
        node.next = self.head
        if self.head:
            self.head.prev = node
        else:
            self.tail = node
        self.head = node

    def forward(self):
        result = []
        current = self.head
        while current:
            result.append(current.value)
            current = current.next
        return result

    def backward(self):
        result = []
        current = self.tail
        while current:
            result.append(current.value)
            current = current.prev
        return result

    def delete(self,value):
        current = self.head
        while current:
            if current.value == value:
                if current.prev:
                    current.prev.next = current.next
                else:
                    self.head = current.next
                if current.next:
                    current.next.prev = current.prev
                else:
                    self.tail = current.prev
                return
            current = current.next

def build(values):
    a = DoublyList()
    for x in values:
        a.append(x)
    return a
`;

const chapter06 = chapter(6, "Doubly Linked Lists", [

    topic("Doubly Linked Nodes",
        "Doubly linked nodes contain previous and next references.",
        "O(1)", "O(1)",
        ["Create a node", "Initialize previous", "Initialize next"],
        doubly,
        [
            ["Value", "print(Node(10).value)", "10"],
            ["Previous", "print(Node(10).prev)", "None"],
            ["Next", "print(Node(10).next)", "None"]
        ]
    ),

    topic("Forward Traversal",
        "Forward traversal follows next references.",
        "O(n)", "O(n) output",
        ["Start at head", "Read values", "Follow next references"],
        doubly,
        [
            ["Numbers", "print(build([1,2,3]).forward())", "[1, 2, 3]"],
            ["Letters", "print(build(['A','B']).forward())", "['A', 'B']"],
            ["Empty", "print(build([]).forward())", "[]"]
        ]
    ),

    topic("Backward Traversal",
        "Backward traversal follows previous references.",
        "O(n)", "O(n) output",
        ["Start at tail", "Read values", "Follow previous references"],
        doubly,
        [
            ["Numbers", "print(build([1,2,3]).backward())", "[3, 2, 1]"],
            ["Letters", "print(build(['A','B']).backward())", "['B', 'A']"],
            ["Single", "print(build([7]).backward())", "[7]"]
        ]
    ),

    topic("Head Insertion",
        "A doubly linked list supports constant-time head insertion.",
        "O(1) insertion", "O(1)",
        ["Create a node", "Connect it to the current head", "Update head and previous references"],
        doubly,
        [
            ["Numbers", "a=build([2,3])\na.prepend(1)\nprint(a.forward())", "[1, 2, 3]"],
            ["Empty", "a=build([])\na.prepend(8)\nprint(a.forward())", "[8]"],
            ["Letters", "a=build(['B'])\na.prepend('A')\nprint(a.forward())", "['A', 'B']"]
        ]
    ),

    topic("Tail Insertion",
        "A stored tail reference enables constant-time append.",
        "O(1) insertion", "O(1)",
        ["Create a node", "Connect it to the tail", "Update tail"],
        doubly,
        [
            ["Numbers", "a=build([1,2])\na.append(3)\nprint(a.forward())", "[1, 2, 3]"],
            ["Empty", "a=build([])\na.append(4)\nprint(a.forward())", "[4]"],
            ["Letters", "a=build(['X'])\na.append('Y')\nprint(a.backward())", "['Y', 'X']"]
        ]
    ),

    topic("Node Deletion",
        "Deletion reconnects previous and next neighbors.",
        "O(n) including search", "O(1)",
        ["Find the target", "Reconnect neighboring nodes", "Update head or tail if necessary"],
        doubly,
        [
            ["Head", "a=build([1,2,3])\na.delete(1)\nprint(a.forward())", "[2, 3]"],
            ["Middle", "a=build([1,2,3])\na.delete(2)\nprint(a.forward())", "[1, 3]"],
            ["Tail", "a=build([1,2,3])\na.delete(3)\nprint(a.backward())", "[2, 1]"]
        ]
    )
]);

// ==================================================
// CHAPTER 07 - CIRCULAR LINKED LISTS
// ==================================================

const circular = `
class Node:
    def __init__(self,value):
        self.value = value
        self.next = None

class CircularList:
    def __init__(self):
        self.tail = None

    def append(self,value):
        node = Node(value)
        if self.tail is None:
            node.next = node
        else:
            node.next = self.tail.next
            self.tail.next = node
        self.tail = node

    def values(self):
        if self.tail is None:
            return []
        head = self.tail.next
        current = head
        result = []
        while True:
            result.append(current.value)
            current = current.next
            if current is head:
                break
        return result

    def rotate(self):
        if self.tail:
            self.tail = self.tail.next

    def remove_first(self):
        if not self.tail:
            return None
        head = self.tail.next
        if head is self.tail:
            self.tail = None
        else:
            self.tail.next = head.next
        return head.value

def build(values):
    a = CircularList()
    for x in values:
        a.append(x)
    return a
`;

const chapter07 = chapter(7, "Circular Linked Lists", [

    topic("Circular Node Structure",
        "The final node links back to the first node.",
        "O(1) check", "O(1)",
        ["Create a circular list", "Access the tail", "Follow its next reference"],
        circular,
        [
            ["Single", "a=build([1])\nprint(a.tail.next is a.tail)", "True"],
            ["Head", "a=build([1,2,3])\nprint(a.tail.next.value)", "1"],
            ["Tail", "a=build([4,5])\nprint(a.tail.value)", "5"]
        ]
    ),

    topic("Circular Traversal",
        "Traversal stops when it returns to the starting node.",
        "O(n)", "O(n) output",
        ["Remember the head", "Follow next references", "Stop upon returning to head"],
        circular,
        [
            ["Numbers", "print(build([1,2,3]).values())", "[1, 2, 3]"],
            ["Single", "print(build([8]).values())", "[8]"],
            ["Empty", "print(build([]).values())", "[]"]
        ]
    ),

    topic("Circular Insertion",
        "Insertion maintains the circular link between tail and head.",
        "O(1) insertion", "O(1)",
        ["Create a node", "Connect it to the head", "Update the tail"],
        circular,
        [
            ["Append", "a=build([1,2])\na.append(3)\nprint(a.values())", "[1, 2, 3]"],
            ["Empty", "a=build([])\na.append(5)\nprint(a.values())", "[5]"],
            ["Letters", "a=build(['A'])\na.append('B')\nprint(a.values())", "['A', 'B']"]
        ]
    ),

    topic("Circular Deletion",
        "Deleting the first node requires updating the tail link.",
        "O(1)", "O(1)",
        ["Find the head", "Update the tail next reference", "Handle the single-node case"],
        circular,
        [
            ["Multiple", "a=build([1,2,3])\na.remove_first()\nprint(a.values())", "[2, 3]"],
            ["Single", "a=build([5])\na.remove_first()\nprint(a.values())", "[]"],
            ["Empty", "print(build([]).remove_first())", "None"]
        ]
    ),

    topic("Circular Rotation",
        "Rotation changes the logical head without copying nodes.",
        "O(1) per rotation", "O(1)",
        ["Advance the tail reference", "Treat its next node as head", "Traverse the new order"],
        circular,
        [
            ["One rotation", "a=build([1,2,3])\na.rotate()\nprint(a.values())", "[2, 3, 1]"],
            ["Two rotations", "a=build([1,2,3])\na.rotate()\na.rotate()\nprint(a.values())", "[3, 1, 2]"],
            ["Single", "a=build([9])\na.rotate()\nprint(a.values())", "[9]"]
        ]
    ),

    topic("Round Robin Scheduling",
        "Circular ordering supports repeated turns among tasks.",
        "O(n + k)", "O(n + k)",
        ["Create a circular list", "Read the current head", "Rotate after each turn"],
        circular + `
def schedule(tasks,k):
    a = build(tasks)
    result = []
    for _ in range(k):
        if a.tail:
            result.append(a.tail.next.value)
            a.rotate()
    return result
`,
        [
            ["Three tasks", "print(schedule(['A','B','C'],5))", "['A', 'B', 'C', 'A', 'B']"],
            ["Two tasks", "print(schedule([1,2],4))", "[1, 2, 1, 2]"],
            ["Single", "print(schedule(['X'],3))", "['X', 'X', 'X']"]
        ]
    )
]);

// ==================================================
// CHAPTER 08 - STACKS
// ==================================================

const chapter08 = chapter(8, "Stacks", [

    topic("Stack Push",
        "Stacks follow Last In First Out ordering.",
        "O(1) amortized", "O(1) amortized",
        ["Receive a stack", "Append the value", "Return the stack"],
        `def push(stack,x):
    stack.append(x)
    return stack`,
        [
            ["Numbers", "print(push([1,2],3))", "[1, 2, 3]"],
            ["Empty", "print(push([],5))", "[5]"],
            ["Letters", "print(push(['A'],'B'))", "['A', 'B']"]
        ]
    ),

    topic("Stack Pop",
        "Pop removes the most recently inserted element.",
        "O(1) amortized", "O(1)",
        ["Check whether the stack is empty", "Remove the final element", "Return it"],
        `def pop(stack):
    return stack.pop() if stack else None`,
        [
            ["Numbers", "print(pop([1,2,3]))", "3"],
            ["Letters", "print(pop(['A','B']))", "B"],
            ["Empty", "print(pop([]))", "None"]
        ]
    ),

    topic("Stack Peek",
        "Peek reads the top element without removing it.",
        "O(1)", "O(1)",
        ["Check the stack", "Access the final element", "Return the value"],
        `def peek(stack):
    return stack[-1] if stack else None`,
        [
            ["Numbers", "print(peek([1,2,3]))", "3"],
            ["Single", "print(peek([7]))", "7"],
            ["Empty", "print(peek([]))", "None"]
        ]
    ),

    topic("Balanced Parentheses",
        "A stack can match opening and closing brackets.",
        "O(n)", "O(n)",
        ["Push opening brackets", "Match closing brackets", "Check whether the stack is empty"],
        `def balanced(s):
    stack = []
    pairs = {')':'(',']':'[','}':'{'}
    for c in s:
        if c in '([{':
            stack.append(c)
        elif c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
    return not stack`,
        [
            ["Valid", "print(balanced('([])'))", "True"],
            ["Invalid", "print(balanced('([)]'))", "False"],
            ["Nested", "print(balanced('{[()]}'))", "True"]
        ]
    ),

    topic("Postfix Evaluation",
        "Postfix expressions place operators after operands.",
        "O(n)", "O(n)",
        ["Push operands", "Pop two operands for an operator", "Push the calculated result"],
        `def evaluate(expression):
    stack = []
    for token in expression.split():
        if token not in ['+','-','*','/']:
            stack.append(int(token))
        else:
            b = stack.pop()
            a = stack.pop()
            if token == '+':
                stack.append(a+b)
            elif token == '-':
                stack.append(a-b)
            elif token == '*':
                stack.append(a*b)
            else:
                stack.append(a/b)
    return stack.pop()`,
        [
            ["Addition", "print(evaluate('2 3 +'))", "5"],
            ["Mixed", "print(evaluate('2 3 + 4 *'))", "20"],
            ["Subtraction", "print(evaluate('10 4 -'))", "6"]
        ]
    ),

    topic("Next Greater Element",
        "A monotonic stack finds the next larger value efficiently.",
        "O(n)", "O(n)",
        ["Maintain unresolved indices", "Resolve smaller values when a larger value arrives", "Return answers"],
        `def next_greater(a):
    result = [-1]*len(a)
    stack = []
    for i,x in enumerate(a):
        while stack and a[stack[-1]] < x:
            result[stack.pop()] = x
        stack.append(i)
    return result`,
        [
            ["Mixed", "print(next_greater([2,1,3]))", "[3, 3, -1]"],
            ["Ascending", "print(next_greater([1,2,3]))", "[2, 3, -1]"],
            ["Descending", "print(next_greater([3,2,1]))", "[-1, -1, -1]"]
        ]
    )
]);

// ==================================================
// CHAPTER 09 - QUEUES
// ==================================================

const chapter09 = chapter(9, "Queues", [

    topic("Queue Enqueue",
        "Queues follow First In First Out ordering.",
        "O(1) enqueue", "O(1)",
        ["Create a deque", "Append at the rear", "Display the queue"],
        `from collections import deque

def enqueue(q,x):
    q.append(x)
    return list(q)`,
        [
            ["Numbers", "print(enqueue(deque([1,2]),3))", "[1, 2, 3]"],
            ["Empty", "print(enqueue(deque(),5))", "[5]"],
            ["Letters", "print(enqueue(deque(['A']),'B'))", "['A', 'B']"]
        ]
    ),

    topic("Queue Dequeue",
        "Dequeue removes the oldest inserted element.",
        "O(1)", "O(1)",
        ["Check whether the queue is empty", "Remove the front element", "Return it"],
        `from collections import deque

def dequeue(q):
    return q.popleft() if q else None`,
        [
            ["Numbers", "print(dequeue(deque([1,2,3])))", "1"],
            ["Letters", "print(dequeue(deque(['A','B'])))", "A"],
            ["Empty", "print(dequeue(deque()))", "None"]
        ]
    ),

    topic("Queue Front and Rear",
        "Front and rear access the two ends of a queue.",
        "O(1)", "O(1)",
        ["Check the queue", "Read both ends", "Return the values"],
        `from collections import deque

def ends(q):
    return (q[0],q[-1]) if q else None`,
        [
            ["Numbers", "print(ends(deque([1,2,3])))", "(1, 3)"],
            ["Single", "print(ends(deque([5])))", "(5, 5)"],
            ["Empty", "print(ends(deque()))", "None"]
        ]
    ),

    topic("Queue Traversal",
        "Queue traversal can process items in arrival order.",
        "O(n)", "O(n)",
        ["Initialize a deque", "Remove from the front", "Store processing order"],
        `from collections import deque

def process(values):
    q = deque(values)
    result = []
    while q:
        result.append(q.popleft())
    return result`,
        [
            ["Tasks", "print(process(['A','B','C']))", "['A', 'B', 'C']"],
            ["Numbers", "print(process([10,20]))", "[10, 20]"],
            ["Empty", "print(process([]))", "[]"]
        ]
    ),

    topic("Queue Using Two Stacks",
        "Two stacks can implement FIFO queue behavior.",
        "O(1) amortized per operation", "O(n)",
        ["Push new values into the input stack", "Transfer when the output stack is empty", "Pop from the output stack"],
        `class Queue:
    def __init__(self):
        self.a = []
        self.b = []

    def enqueue(self,x):
        self.a.append(x)

    def dequeue(self):
        if not self.b:
            while self.a:
                self.b.append(self.a.pop())
        return self.b.pop() if self.b else None

def run(values):
    q = Queue()
    for x in values:
        q.enqueue(x)
    return q.dequeue()`,
        [
            ["Numbers", "print(run([1,2,3]))", "1"],
            ["Letters", "print(run(['A','B']))", "A"],
            ["Empty", "print(run([]))", "None"]
        ]
    ),

    topic("Generating Binary Numbers",
        "A queue can generate binary representations in increasing order.",
        "O(n log n) character work", "O(n log n)",
        ["Start with binary 1", "Remove the next value", "Append its two children"],
        `from collections import deque

def binary_numbers(n):
    q = deque(['1'])
    result = []
    for _ in range(n):
        s = q.popleft()
        result.append(s)
        q.append(s+'0')
        q.append(s+'1')
    return result`,
        [
            ["Three", "print(binary_numbers(3))", "['1', '10', '11']"],
            ["Five", "print(binary_numbers(5))", "['1', '10', '11', '100', '101']"],
            ["One", "print(binary_numbers(1))", "['1']"]
        ]
    )
]);

// ==================================================
// CHAPTER 10 - CIRCULAR QUEUES AND DEQUES
// ==================================================

const ring = `
class CircularQueue:
    def __init__(self,capacity):
        self.data = [None]*capacity
        self.front = 0
        self.size = 0
        self.capacity = capacity

    def enqueue(self,x):
        if self.size == self.capacity:
            return False
        index = (self.front+self.size)%self.capacity
        self.data[index] = x
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return None
        x = self.data[self.front]
        self.data[self.front] = None
        self.front = (self.front+1)%self.capacity
        self.size -= 1
        return x
`;

const chapter10 = chapter(10, "Circular Queues and Deques", [

    topic("Circular Queue Creation",
        "A circular queue reuses fixed-size storage.",
        "O(n)", "O(n)",
        ["Allocate fixed storage", "Initialize front", "Initialize size"],
        ring,
        [
            ["Capacity 3", "print(CircularQueue(3).data)", "[None, None, None]"],
            ["Capacity 2", "print(CircularQueue(2).size)", "0"],
            ["Capacity 5", "print(CircularQueue(5).capacity)", "5"]
        ]
    ),

    topic("Circular Enqueue",
        "Modulo arithmetic locates the next insertion position.",
        "O(1)", "O(1)",
        ["Check capacity", "Calculate circular index", "Insert and increase size"],
        ring,
        [
            ["Insert", "q=CircularQueue(3)\nprint(q.enqueue(10))", "True"],
            ["Storage", "q=CircularQueue(2)\nq.enqueue(5)\nprint(q.data)", "[5, None]"],
            ["Full", "q=CircularQueue(1)\nq.enqueue(1)\nprint(q.enqueue(2))", "False"]
        ]
    ),

    topic("Circular Dequeue",
        "Removing an element advances the front circularly.",
        "O(1)", "O(1)",
        ["Check size", "Read the front", "Advance front using modulo"],
        ring,
        [
            ["Remove", "q=CircularQueue(2)\nq.enqueue(10)\nprint(q.dequeue())", "10"],
            ["Empty", "print(CircularQueue(2).dequeue())", "None"],
            ["Wraparound", "q=CircularQueue(1)\nq.enqueue(1)\nq.dequeue()\nq.enqueue(2)\nprint(q.dequeue())", "2"]
        ]
    ),

    topic("Deque Insertion",
        "A deque supports insertion at either end.",
        "O(1) insertion", "O(1)",
        ["Create a deque", "Choose an end", "Insert the value"],
        `from collections import deque

def insert(values,x,left):
    q = deque(values)
    if left:
        q.appendleft(x)
    else:
        q.append(x)
    return list(q)`,
        [
            ["Left", "print(insert([2,3],1,True))", "[1, 2, 3]"],
            ["Right", "print(insert([1,2],3,False))", "[1, 2, 3]"],
            ["Empty", "print(insert([],5,True))", "[5]"]
        ]
    ),

    topic("Deque Removal",
        "A deque supports removal from either end.",
        "O(1) removal", "O(1)",
        ["Check the deque", "Choose the removal end", "Return the removed value"],
        `from collections import deque

def remove(values,left):
    q = deque(values)
    if not q:
        return None
    return q.popleft() if left else q.pop()`,
        [
            ["Left", "print(remove([1,2,3],True))", "1"],
            ["Right", "print(remove([1,2,3],False))", "3"],
            ["Empty", "print(remove([],True))", "None"]
        ]
    ),

    topic("Deque Palindrome",
        "Comparing both ends of a deque can detect palindromes.",
        "O(n)", "O(n)",
        ["Create a character deque", "Remove and compare both ends", "Stop on mismatch"],
        `from collections import deque

def palindrome(s):
    q = deque(s)
    while len(q)>1:
        if q.popleft()!=q.pop():
            return False
    return True`,
        [
            ["Valid", "print(palindrome('level'))", "True"],
            ["Invalid", "print(palindrome('python'))", "False"],
            ["Even", "print(palindrome('noon'))", "True"]
        ]
    )
]);

// ==================================================
// CHAPTER 11 - HASHING
// ==================================================

const chapter11 = chapter(11, "Hashing and Hash Tables", [

    topic("Hash Function",
        "A simple modulo hash maps integers into bucket indices.",
        "O(1)", "O(1)",
        ["Receive an integer key", "Divide by bucket count", "Return the remainder"],
        `def hash_index(key,size):
    return key%size`,
        [
            ["Key 12", "print(hash_index(12,5))", "2"],
            ["Key 25", "print(hash_index(25,7))", "4"],
            ["Key 10", "print(hash_index(10,5))", "0"]
        ]
    ),

    topic("Hash Table Chaining",
        "Chaining stores colliding keys in the same bucket.",
        "O(n + m) construction", "O(n + m)",
        ["Allocate buckets", "Calculate each key index", "Append keys to buckets"],
        `def chaining(keys,size):
    table = [[] for _ in range(size)]
    for key in keys:
        table[key%size].append(key)
    return table`,
        [
            ["Collision", "print(chaining([1,4,7],3))", "[[], [1, 4, 7], []]"],
            ["Separate", "print(chaining([0,1,2],3))", "[[0], [1], [2]]"],
            ["Empty", "print(chaining([],2))", "[[], []]"]
        ]
    ),

    topic("Dictionary Lookup",
        "Python dictionaries implement hash-based key-value lookup.",
        "O(1) expected", "O(1)",
        ["Receive a dictionary", "Look up the key", "Return a default if missing"],
        `def lookup(table,key):
    return table.get(key,'Not found')`,
        [
            ["Found", "print(lookup({'A':10},'A'))", "10"],
            ["Missing", "print(lookup({'A':10},'B'))", "Not found"],
            ["Integer key", "print(lookup({1:'Python'},1))", "Python"]
        ]
    ),

    topic("Frequency Counting",
        "Hash maps count occurrences efficiently.",
        "O(n) expected", "O(k)",
        ["Create a dictionary", "Increment each element count", "Return the dictionary"],
        `def count(a):
    result = {}
    for x in a:
        result[x] = result.get(x,0)+1
    return result`,
        [
            ["Numbers", "print(count([1,2,1]))", "{1: 2, 2: 1}"],
            ["Letters", "print(count(['A','B','A']))", "{'A': 2, 'B': 1}"],
            ["Empty", "print(count([]))", "{}"]
        ]
    ),

    topic("Duplicate Detection",
        "A hash set tracks previously encountered values.",
        "O(n) expected", "O(n)",
        ["Initialize a set", "Check each value", "Return true if a value repeats"],
        `def duplicates(a):
    seen = set()
    for x in a:
        if x in seen:
            return True
        seen.add(x)
    return False`,
        [
            ["Duplicate", "print(duplicates([1,2,1]))", "True"],
            ["Unique", "print(duplicates([1,2,3]))", "False"],
            ["Empty", "print(duplicates([]))", "False"]
        ]
    ),

    topic("Two Sum Using Hashing",
        "A dictionary can find complementary values in one pass.",
        "O(n) expected", "O(n)",
        ["Calculate the required complement", "Check previously seen values", "Return matching indices"],
        `def two_sum(a,target):
    seen = {}
    for i,x in enumerate(a):
        if target-x in seen:
            return [seen[target-x],i]
        seen[x] = i
    return []`,
        [
            ["Pair", "print(two_sum([2,7,11,15],9))", "[0, 1]"],
            ["Repeated", "print(two_sum([3,3],6))", "[0, 1]"],
            ["Missing", "print(two_sum([1,2],10))", "[]"]
        ]
    )
]);

// ==================================================
// CHAPTER 12 - RECURSION
// ==================================================

const chapter12 = chapter(12, "Recursion", [

    topic("Recursive Countdown",
        "Recursion solves a problem using smaller instances.",
        "O(n)", "O(n)",
        ["Check the base case", "Print the current number", "Call with n-1"],
        `def countdown(n):
    if n<=0:
        return
    print(n)
    countdown(n-1)`,
        [
            ["Three", "countdown(3)", "3\n2\n1"],
            ["Two", "countdown(2)", "2\n1"],
            ["One", "countdown(1)", "1"]
        ]
    ),

    topic("Factorial",
        "Factorial multiplies positive integers up to n.",
        "O(n)", "O(n)",
        ["Return one for the base case", "Multiply by factorial of n-1", "Return the result"],
        `def factorial(n):
    if n<=1:
        return 1
    return n*factorial(n-1)`,
        [
            ["Five", "print(factorial(5))", "120"],
            ["Three", "print(factorial(3))", "6"],
            ["Zero", "print(factorial(0))", "1"]
        ]
    ),

    topic("Recursive Fibonacci",
        "Fibonacci numbers are sums of the previous two values.",
        "O(2^n) upper bound", "O(n)",
        ["Handle n=0 and n=1", "Calculate two smaller Fibonacci values", "Add them"],
        `def fib(n):
    if n<=1:
        return n
    return fib(n-1)+fib(n-2)`,
        [
            ["Five", "print(fib(5))", "5"],
            ["Seven", "print(fib(7))", "13"],
            ["Zero", "print(fib(0))", "0"]
        ]
    ),

    topic("Recursive Array Sum",
        "Recursion can process an array one index at a time.",
        "O(n)", "O(n)",
        ["Check whether the index reached the end", "Read the current value", "Add the remaining sum"],
        `def total(a,i=0):
    if i==len(a):
        return 0
    return a[i]+total(a,i+1)`,
        [
            ["Positive", "print(total([1,2,3]))", "6"],
            ["Mixed", "print(total([-1,5]))", "4"],
            ["Empty", "print(total([]))", "0"]
        ]
    ),

    topic("Euclidean GCD",
        "The Euclidean algorithm repeatedly uses remainders.",
        "O(log min(a,b))", "O(log min(a,b))",
        ["Check whether b is zero", "Calculate a modulo b", "Recurse using b and the remainder"],
        `def gcd(a,b):
    if b==0:
        return abs(a)
    return gcd(b,a%b)`,
        [
            ["Example 1", "print(gcd(48,18))", "6"],
            ["Example 2", "print(gcd(20,12))", "4"],
            ["Coprime", "print(gcd(7,5))", "1"]
        ]
    ),

    topic("Fast Exponentiation",
        "Exponentiation by squaring reduces repeated multiplication.",
        "O(log n) arithmetic operations", "O(log n)",
        ["Handle exponent zero", "Compute half power recursively", "Square and multiply if exponent is odd"],
        `def power(a,n):
    if n==0:
        return 1
    half = power(a,n//2)
    return half*half*(a if n%2 else 1)`,
        [
            ["Even", "print(power(2,10))", "1024"],
            ["Odd", "print(power(3,3))", "27"],
            ["Zero", "print(power(5,0))", "1"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 13 - SEARCHING
// ==================================================

const binarySearch = `
def binary_search(a,target):
    left,right = 0,len(a)-1
    while left<=right:
        mid = (left+right)//2
        if a[mid]==target:
            return mid
        if a[mid]<target:
            left = mid+1
        else:
            right = mid-1
    return -1
`;

const chapter13 = chapter(13, "Linear and Binary Search", [

    topic("Linear Search",
        "Linear search checks elements sequentially.",
        "O(n)", "O(1)",
        ["Start at the first element", "Compare with the target", "Return its index or -1"],
        `def search(a,target):
    for i,x in enumerate(a):
        if x==target:
            return i
    return -1`,
        [
            ["Found", "print(search([5,8,2],8))", "1"],
            ["Missing", "print(search([1,2,3],9))", "-1"],
            ["First", "print(search([7,8],7))", "0"]
        ]
    ),

    topic("Iterative Binary Search",
        "Binary search halves a sorted search interval.",
        "O(log n)", "O(1)",
        ["Calculate the middle index", "Compare the middle value", "Discard the unnecessary half"],
        binarySearch,
        [
            ["Found", "print(binary_search([10,20,30,40,50],40))", "3"],
            ["Missing", "print(binary_search([1,3,5],2))", "-1"],
            ["Empty", "print(binary_search([],10))", "-1"]
        ]
    ),

    topic("Recursive Binary Search",
        "Binary search can be implemented recursively.",
        "O(log n)", "O(log n)",
        ["Check interval validity", "Compare the midpoint", "Recurse into the correct half"],
        `def search(a,x,left,right):
    if left>right:
        return -1
    mid = (left+right)//2
    if a[mid]==x:
        return mid
    if a[mid]<x:
        return search(a,x,mid+1,right)
    return search(a,x,left,mid-1)`,
        [
            ["Found", "print(search([1,2,3,4],3,0,3))", "2"],
            ["Missing", "print(search([1,3,5],4,0,2))", "-1"],
            ["Single", "print(search([7],7,0,0))", "0"]
        ]
    ),

    topic("Lower Bound",
        "Lower bound finds the first position not less than a target.",
        "O(log n)", "O(1)",
        ["Maintain a half-open interval", "Move right when midpoint is smaller", "Return the insertion position"],
        `from bisect import bisect_left

def lower(a,x):
    return bisect_left(a,x)`,
        [
            ["Duplicate", "print(lower([1,2,2,3],2))", "1"],
            ["Missing", "print(lower([1,3,5],4))", "2"],
            ["End", "print(lower([1,2],9))", "2"]
        ]
    ),

    topic("Upper Bound",
        "Upper bound finds the first position greater than a target.",
        "O(log n)", "O(1)",
        ["Search a sorted list", "Skip values equal to the target", "Return the insertion position"],
        `from bisect import bisect_right

def upper(a,x):
    return bisect_right(a,x)`,
        [
            ["Duplicate", "print(upper([1,2,2,3],2))", "3"],
            ["Beginning", "print(upper([2,3],1))", "0"],
            ["End", "print(upper([1,2],2))", "2"]
        ]
    ),

    topic("Search in Rotated Array",
        "A rotated sorted array with distinct values contains a sorted half at every search step.",
        "O(log n)", "O(1)",
        ["Identify the sorted half", "Check whether the target belongs there", "Discard the other half"],
        `def search(a,x):
    l,r = 0,len(a)-1
    while l<=r:
        m = (l+r)//2
        if a[m]==x:
            return m
        if a[l]<=a[m]:
            if a[l]<=x<a[m]:
                r = m-1
            else:
                l = m+1
        else:
            if a[m]<x<=a[r]:
                l = m+1
            else:
                r = m-1
    return -1`,
        [
            ["Found", "print(search([4,5,6,7,0,1,2],0))", "4"],
            ["Missing", "print(search([4,5,1,2],3))", "-1"],
            ["Sorted", "print(search([1,2,3],2))", "1"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 14 - BASIC SORTING
// ==================================================

const bubble = `
def bubble_sort(a):
    for end in range(len(a)-1,0,-1):
        changed = False
        for j in range(end):
            if a[j]>a[j+1]:
                a[j],a[j+1] = a[j+1],a[j]
                changed = True
        if not changed:
            break
    return a
`;

const selection = `
def selection_sort(a):
    for i in range(len(a)):
        smallest = i
        for j in range(i+1,len(a)):
            if a[j]<a[smallest]:
                smallest = j
        a[i],a[smallest] = a[smallest],a[i]
    return a
`;

const insertion = `
def insertion_sort(a):
    for i in range(1,len(a)):
        key = a[i]
        j = i-1
        while j>=0 and a[j]>key:
            a[j+1] = a[j]
            j -= 1
        a[j+1] = key
    return a
`;

const chapter14 = chapter(14, "Bubble Selection and Insertion Sort", [

    topic("Bubble Sort",
        "Bubble sort repeatedly swaps adjacent out-of-order elements.",
        "O(n²) worst; O(n) best", "O(1)",
        ["Compare adjacent values", "Swap incorrect pairs", "Repeat until sorted"],
        bubble,
        [
            ["Mixed", "print(bubble_sort([5,1,4,2]))", "[1, 2, 4, 5]"],
            ["Reverse", "print(bubble_sort([3,2,1]))", "[1, 2, 3]"],
            ["Sorted", "print(bubble_sort([1,2,3]))", "[1, 2, 3]"]
        ]
    ),

    topic("Selection Sort",
        "Selection sort selects the smallest remaining value.",
        "O(n²)", "O(1)",
        ["Find the minimum unsorted value", "Swap into its final position", "Advance the sorted boundary"],
        selection,
        [
            ["Mixed", "print(selection_sort([8,2,5]))", "[2, 5, 8]"],
            ["Negative", "print(selection_sort([-1,-5,0]))", "[-5, -1, 0]"],
            ["Duplicates", "print(selection_sort([2,1,2]))", "[1, 2, 2]"]
        ]
    ),

    topic("Insertion Sort",
        "Insertion sort inserts each value into the sorted prefix.",
        "O(n²) worst; O(n) best", "O(1)",
        ["Select the next value", "Shift larger elements", "Insert into the correct position"],
        insertion,
        [
            ["Mixed", "print(insertion_sort([4,1,3]))", "[1, 3, 4]"],
            ["Nearly sorted", "print(insertion_sort([1,3,2,4]))", "[1, 2, 3, 4]"],
            ["Letters", "print(insertion_sort(['C','A','B']))", "['A', 'B', 'C']"]
        ]
    ),

    topic("Descending Sorting",
        "Reversing the comparison produces descending order.",
        "O(n²)", "O(1)",
        `Compare adjacent elements|Swap if left is smaller|Repeat passes`.split("|"),
        `def descending(a):
    for i in range(len(a)):
        for j in range(len(a)-1-i):
            if a[j]<a[j+1]:
                a[j],a[j+1] = a[j+1],a[j]
    return a`,
        [
            ["Numbers", "print(descending([1,3,2]))", "[3, 2, 1]"],
            ["Negative", "print(descending([-5,-1,-3]))", "[-1, -3, -5]"],
            ["Single", "print(descending([7]))", "[7]"]
        ]
    ),

    topic("Stable Sorting",
        "Stable sorting preserves the original order of equal-key records.",
        "O(n log n) worst", "O(n)",
        ["Choose a sorting key", "Sort using a stable algorithm", "Preserve equal-key order"],
        `def stable(records):
    return sorted(records,key=lambda x:x[1])`,
        [
            ["Records", "print(stable([('A',2),('B',1),('C',2)]))", "[('B', 1), ('A', 2), ('C', 2)]"],
            ["Equal", "print(stable([('X',1),('Y',1)]))", "[('X', 1), ('Y', 1)]"],
            ["Empty", "print(stable([]))", "[]"]
        ]
    ),

    topic("Sorting Comparison",
        "Different sorting algorithms can produce the same ordered result.",
        "O(n²) worst", "O(n) copies",
        ["Copy the input", "Run each algorithm", "Compare the results"],
        bubble + selection + insertion + `
def compare(a):
    return bubble_sort(a.copy()) == selection_sort(a.copy()) == insertion_sort(a.copy())
`,
        [
            ["Mixed", "print(compare([5,3,1,4]))", "True"],
            ["Duplicate", "print(compare([2,2,1]))", "True"],
            ["Empty", "print(compare([]))", "True"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 15 - MERGE SORT AND QUICK SORT
// ==================================================

const mergeSort = `
def merge(a,b):
    i = j = 0
    result = []
    while i<len(a) and j<len(b):
        if a[i]<=b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result+a[i:]+b[j:]

def merge_sort(a):
    if len(a)<=1:
        return a
    mid = len(a)//2
    return merge(merge_sort(a[:mid]),merge_sort(a[mid:]))
`;

const quickSort = `
def quick_sort(a):
    if len(a)<=1:
        return a
    pivot = a[len(a)//2]
    left = [x for x in a if x<pivot]
    equal = [x for x in a if x==pivot]
    right = [x for x in a if x>pivot]
    return quick_sort(left)+equal+quick_sort(right)
`;

const chapter15 = chapter(15, "Merge Sort and Quick Sort", [

    topic("Merging Sorted Arrays",
        "Two sorted arrays can be merged using two pointers.",
        "O(n + m)", "O(n + m)",
        ["Compare current elements", "Append the smaller element", "Append remaining values"],
        mergeSort,
        [
            ["Equal sizes", "print(merge([1,3],[2,4]))", "[1, 2, 3, 4]"],
            ["Empty", "print(merge([],[1,2]))", "[1, 2]"],
            ["Duplicates", "print(merge([1,2],[2,3]))", "[1, 2, 2, 3]"]
        ]
    ),

    topic("Merge Sort",
        "Merge sort divides, sorts and merges subarrays.",
        "O(n log n)", "O(n)",
        ["Divide into halves", "Recursively sort both halves", "Merge the sorted halves"],
        mergeSort,
        [
            ["Mixed", "print(merge_sort([8,3,5,1]))", "[1, 3, 5, 8]"],
            ["Negative", "print(merge_sort([-2,5,-8]))", "[-8, -2, 5]"],
            ["Empty", "print(merge_sort([]))", "[]"]
        ]
    ),

    topic("Quick Sort",
        "Quick sort partitions values around a pivot.",
        "O(n log n) average; O(n²) worst", "O(n) balanced; O(n²) worst for this version",
        ["Choose a pivot", "Partition into smaller, equal and larger values", "Recursively sort partitions"],
        quickSort,
        [
            ["Mixed", "print(quick_sort([9,1,5,3]))", "[1, 3, 5, 9]"],
            ["Duplicate", "print(quick_sort([3,1,3,2]))", "[1, 2, 3, 3]"],
            ["Sorted", "print(quick_sort([1,2,3]))", "[1, 2, 3]"]
        ]
    ),

    topic("Lomuto Partition",
        "Lomuto partition places a pivot into its partition position.",
        "O(n)", "O(1)",
        ["Choose the final value as pivot", "Move smaller or equal values left", "Place the pivot"],
        `def partition(a):
    pivot = a[-1]
    i = 0
    for j in range(len(a)-1):
        if a[j]<=pivot:
            a[i],a[j] = a[j],a[i]
            i += 1
    a[i],a[-1] = a[-1],a[i]
    return a,i`,
        [
            ["Mixed", "print(partition([4,1,3,2]))", "([1, 2, 3, 4], 1)"],
            ["Small pivot", "print(partition([3,2,1]))", "([1, 2, 3], 0)"],
            ["Large pivot", "print(partition([2,1,3]))", "([2, 1, 3], 2)"]
        ]
    ),

    topic("Divide and Conquer Maximum",
        "Divide and conquer combines solutions from smaller subproblems.",
        "O(n)", "O(log n)",
        ["Divide the index range", "Find the maximum of both halves", "Combine using max"],
        `def maximum(a,l,r):
    if l==r:
        return a[l]
    m = (l+r)//2
    return max(maximum(a,l,m),maximum(a,m+1,r))`,
        [
            ["Numbers", "print(maximum([1,8,3],0,2))", "8"],
            ["Negative", "print(maximum([-5,-1,-3],0,2))", "-1"],
            ["Single", "print(maximum([9],0,0))", "9"]
        ]
    ),

    topic("Inversion Counting",
        "An inversion is a pair whose values are in descending order.",
        "O(n log n)", "O(n)",
        ["Divide the array", "Count inversions in both halves", "Count cross inversions during merging"],
        `def inversions(a):
    if len(a)<=1:
        return a,0
    m = len(a)//2
    l,x = inversions(a[:m])
    r,y = inversions(a[m:])
    i=j=0
    result=[]
    count=x+y
    while i<len(l) and j<len(r):
        if l[i]<=r[j]:
            result.append(l[i])
            i+=1
        else:
            result.append(r[j])
            j+=1
            count+=len(l)-i
    return result+l[i:]+r[j:],count`,
        [
            ["Mixed", "print(inversions([2,4,1,3,5])[1])", "3"],
            ["Reverse", "print(inversions([3,2,1])[1])", "3"],
            ["Sorted", "print(inversions([1,2,3])[1])", "0"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 16 - ADVANCED SORTING
// ==================================================

const chapter16 = chapter(16, "Heap Sort and Advanced Sorting", [

    topic("Heap Sort",
        "A heap can repeatedly extract the smallest element.",
        "O(n log n)", "O(n) output",
        ["Build a min heap", "Extract the minimum repeatedly", "Collect sorted values"],
        `import heapq

def heap_sort(a):
    heapq.heapify(a)
    return [heapq.heappop(a) for _ in range(len(a))]`,
        [
            ["Mixed", "print(heap_sort([5,1,4,2]))", "[1, 2, 4, 5]"],
            ["Negative", "print(heap_sort([-2,-5,1]))", "[-5, -2, 1]"],
            ["Empty", "print(heap_sort([]))", "[]"]
        ]
    ),

    topic("Counting Sort",
        "Counting sort counts occurrences of nonnegative integers.",
        "O(n + k)", "O(n + k)",
        ["Allocate a frequency array", "Count occurrences", "Reconstruct the sorted result"],
        `def counting_sort(a):
    if not a:
        return []
    counts = [0]*(max(a)+1)
    for x in a:
        counts[x]+=1
    result=[]
    for x,c in enumerate(counts):
        result.extend([x]*c)
    return result`,
        [
            ["Mixed", "print(counting_sort([4,2,2,1]))", "[1, 2, 2, 4]"],
            ["Zeros", "print(counting_sort([0,2,0]))", "[0, 0, 2]"],
            ["Empty", "print(counting_sort([]))", "[]"]
        ]
    ),

    topic("Radix Sort",
        "Radix sort processes digits from least to most significant.",
        "O(d(n + 10))", "O(n + 10)",
        ["Start at the units digit", "Distribute values into stable buckets", "Repeat for higher digits"],
        `def radix_sort(a):
    if not a:
        return []
    exp=1
    maximum=max(a)
    while maximum//exp:
        buckets=[[] for _ in range(10)]
        for x in a:
            buckets[(x//exp)%10].append(x)
        a=[x for bucket in buckets for x in bucket]
        exp*=10
    return a`,
        [
            ["Mixed", "print(radix_sort([170,45,75,90,2]))", "[2, 45, 75, 90, 170]"],
            ["Small", "print(radix_sort([12,3,21]))", "[3, 12, 21]"],
            ["Zero", "print(radix_sort([0,10,1]))", "[0, 1, 10]"]
        ]
    ),

    topic("Bucket Sort",
        "Bucket sort distributes values into ranges before sorting buckets.",
        "O(n log n) worst with Python sorted", "O(n)",
        ["Create buckets for values in [0,1)", "Distribute values", "Sort and combine buckets"],
        `def bucket_sort(a):
    if not a:
        return []
    n=len(a)
    buckets=[[] for _ in range(n)]
    for x in a:
        buckets[int(x*n)].append(x)
    return [x for b in buckets for x in sorted(b)]`,
        [
            ["Decimals", "print(bucket_sort([0.7,0.2,0.4]))", "[0.2, 0.4, 0.7]"],
            ["Duplicate", "print(bucket_sort([0.5,0.1,0.5]))", "[0.1, 0.5, 0.5]"],
            ["Empty", "print(bucket_sort([]))", "[]"]
        ]
    ),

    topic("Shell Sort",
        "Shell sort performs insertion sorting over decreasing gaps.",
        "O(n²) worst for halving gaps", "O(1)",
        ["Choose an initial gap", "Sort gap-separated elements", "Reduce gap until one"],
        `def shell_sort(a):
    gap=len(a)//2
    while gap:
        for i in range(gap,len(a)):
            x=a[i]
            j=i
            while j>=gap and a[j-gap]>x:
                a[j]=a[j-gap]
                j-=gap
            a[j]=x
        gap//=2
    return a`,
        [
            ["Mixed", "print(shell_sort([9,4,2,7,1]))", "[1, 2, 4, 7, 9]"],
            ["Reverse", "print(shell_sort([4,3,2,1]))", "[1, 2, 3, 4]"],
            ["Single", "print(shell_sort([5]))", "[5]"]
        ]
    ),

    topic("Python Built-in Sorting",
        "Python uses a stable adaptive sorting algorithm.",
        "O(n log n) worst; O(n) best", "O(n) worst",
        ["Choose a sorting key", "Use sorted", "Return the ordered values"],
        `def sort_values(a,reverse=False):
    return sorted(a,reverse=reverse)`,
        [
            ["Ascending", "print(sort_values([3,1,2]))", "[1, 2, 3]"],
            ["Descending", "print(sort_values([3,1,2],True))", "[3, 2, 1]"],
            ["Letters", "print(sort_values(['C','A','B']))", "['A', 'B', 'C']"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 17 - BINARY TREES
// ==================================================

const trees = `
from collections import deque

class Node:
    def __init__(self,value,left=None,right=None):
        self.value=value
        self.left=left
        self.right=right

def sample():
    return Node(1,Node(2,Node(4),Node(5)),Node(3))

def preorder(root):
    if not root:
        return []
    return [root.value]+preorder(root.left)+preorder(root.right)

def inorder(root):
    if not root:
        return []
    return inorder(root.left)+[root.value]+inorder(root.right)

def postorder(root):
    if not root:
        return []
    return postorder(root.left)+postorder(root.right)+[root.value]

def height(root):
    if not root:
        return 0
    return 1+max(height(root.left),height(root.right))

def level_order(root):
    if not root:
        return []
    q=deque([root])
    result=[]
    while q:
        node=q.popleft()
        result.append(node.value)
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return result
`;

const chapter17 = chapter(17, "Trees and Binary Trees", [

    topic("Binary Tree Nodes",
        "A binary tree node has at most two children.",
        "O(1)", "O(1)",
        ["Create a root", "Assign left child", "Assign right child"],
        trees,
        [
            ["Root", "print(sample().value)", "1"],
            ["Left", "print(sample().left.value)", "2"],
            ["Right", "print(sample().right.value)", "3"]
        ]
    ),

    topic("Preorder Traversal",
        "Preorder visits root, left subtree and right subtree.",
        "O(n²) worst due to list concatenation", "O(n)",
        ["Visit root", "Traverse left subtree", "Traverse right subtree"],
        trees,
        [
            ["Tree", "print(preorder(sample()))", "[1, 2, 4, 5, 3]"],
            ["Single", "print(preorder(Node(7)))", "[7]"],
            ["Empty", "print(preorder(None))", "[]"]
        ]
    ),

    topic("Inorder Traversal",
        "Inorder visits left subtree, root and right subtree.",
        "O(n²) worst due to list concatenation", "O(n)",
        ["Traverse left subtree", "Visit root", "Traverse right subtree"],
        trees,
        [
            ["Tree", "print(inorder(sample()))", "[4, 2, 5, 1, 3]"],
            ["Single", "print(inorder(Node(8)))", "[8]"],
            ["Small", "print(inorder(Node(2,Node(1),Node(3))))", "[1, 2, 3]"]
        ]
    ),

    topic("Postorder Traversal",
        "Postorder visits children before their parent.",
        "O(n²) worst due to list concatenation", "O(n)",
        ["Traverse left", "Traverse right", "Visit root"],
        trees,
        [
            ["Tree", "print(postorder(sample()))", "[4, 5, 2, 3, 1]"],
            ["Single", "print(postorder(Node(5)))", "[5]"],
            ["Empty", "print(postorder(None))", "[]"]
        ]
    ),

    topic("Tree Height",
        "Tree height measures the longest root-to-leaf path.",
        "O(n)", "O(h)",
        ["Return zero for an empty tree", "Calculate child heights", "Return one plus the maximum"],
        trees,
        [
            ["Tree", "print(height(sample()))", "3"],
            ["Single", "print(height(Node(5)))", "1"],
            ["Empty", "print(height(None))", "0"]
        ]
    ),

    topic("Level Order Traversal",
        "Level order visits tree nodes breadth first.",
        "O(n)", "O(n)",
        ["Enqueue the root", "Process the next node", "Enqueue its children"],
        trees,
        [
            ["Tree", "print(level_order(sample()))", "[1, 2, 3, 4, 5]"],
            ["Single", "print(level_order(Node(8)))", "[8]"],
            ["Empty", "print(level_order(None))", "[]"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 18 - BINARY SEARCH TREES
// ==================================================

const bst = `
class Node:
    def __init__(self,value):
        self.value=value
        self.left=None
        self.right=None

def insert(root,x):
    if not root:
        return Node(x)
    if x<root.value:
        root.left=insert(root.left,x)
    elif x>root.value:
        root.right=insert(root.right,x)
    return root

def build(values):
    root=None
    for x in values:
        root=insert(root,x)
    return root

def search(root,x):
    while root:
        if root.value==x:
            return True
        root=root.left if x<root.value else root.right
    return False

def minimum(root):
    while root.left:
        root=root.left
    return root.value

def maximum(root):
    while root.right:
        root=root.right
    return root.value

def inorder(root):
    result=[]
    def visit(node):
        if node:
            visit(node.left)
            result.append(node.value)
            visit(node.right)
    visit(root)
    return result

def delete(root,x):
    if not root:
        return None
    if x<root.value:
        root.left=delete(root.left,x)
    elif x>root.value:
        root.right=delete(root.right,x)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        root.value=minimum(root.right)
        root.right=delete(root.right,root.value)
    return root
`;

const chapter18 = chapter(18, "Binary Search Trees", [

    topic("BST Insertion",
        "BST insertion maintains ordered left and right subtrees.",
        "O(h) insertion", "O(h)",
        ["Compare with root", "Choose the appropriate subtree", "Insert at an empty position"],
        bst,
        [
            ["Root", "print(build([5,3,7]).value)", "5"],
            ["Left", "print(build([5,3,7]).left.value)", "3"],
            ["Right", "print(build([5,3,7]).right.value)", "7"]
        ]
    ),

    topic("BST Searching",
        "BST search follows the ordering property.",
        "O(h)", "O(1)",
        ["Compare the target with the current node", "Choose left or right", "Stop on match or empty subtree"],
        bst,
        [
            ["Found", "print(search(build([5,3,7]),3))", "True"],
            ["Missing", "print(search(build([5,3,7]),9))", "False"],
            ["Empty", "print(search(None,5))", "False"]
        ]
    ),

    topic("BST Minimum",
        "The leftmost node contains the minimum value.",
        "O(h)", "O(1)",
        ["Start at a nonempty root", "Follow left references", "Return the leftmost value"],
        bst,
        [
            ["Tree", "print(minimum(build([5,3,7,1])))", "1"],
            ["Single", "print(minimum(build([9])))", "9"],
            ["Negative", "print(minimum(build([0,-5,3])))", "-5"]
        ]
    ),

    topic("BST Maximum",
        "The rightmost node contains the maximum value.",
        "O(h)", "O(1)",
        ["Start at root", "Follow right references", "Return the final value"],
        bst,
        [
            ["Tree", "print(maximum(build([5,3,7,9])))", "9"],
            ["Single", "print(maximum(build([4])))", "4"],
            ["Negative", "print(maximum(build([-5,-2,-9])))", "-2"]
        ]
    ),

    topic("BST Inorder Traversal",
        "Inorder traversal returns BST values in sorted order.",
        "O(n)", "O(h) auxiliary plus O(n) output",
        ["Traverse left", "Append root value", "Traverse right"],
        bst,
        [
            ["Mixed", "print(inorder(build([5,2,8,1])))", "[1, 2, 5, 8]"],
            ["Duplicate ignored", "print(inorder(build([3,1,3])))", "[1, 3]"],
            ["Empty", "print(inorder(None))", "[]"]
        ]
    ),

    topic("BST Deletion",
        "Deletion handles leaf, single-child and two-child nodes.",
        "O(h)", "O(h)",
        ["Find the target", "Replace with child if possible", "Use inorder successor for two children"],
        bst,
        [
            ["Leaf", "print(inorder(delete(build([5,3,7]),3)))", "[5, 7]"],
            ["One child", "print(inorder(delete(build([5,3,2]),3)))", "[2, 5]"],
            ["Two children", "print(inorder(delete(build([5,3,7]),5)))", "[3, 7]"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 19 - AVL TREES
// ==================================================

const avl = `
class Node:
    def __init__(self,value):
        self.value=value
        self.left=None
        self.right=None
        self.height=1

def height(n):
    return n.height if n else 0

def update(n):
    n.height=1+max(height(n.left),height(n.right))

def balance(n):
    return height(n.left)-height(n.right) if n else 0

def rotate_right(y):
    x=y.left
    y.left=x.right
    x.right=y
    update(y)
    update(x)
    return x

def rotate_left(x):
    y=x.right
    x.right=y.left
    y.left=x
    update(x)
    update(y)
    return y

def insert(root,x):
    if not root:
        return Node(x)
    if x<root.value:
        root.left=insert(root.left,x)
    elif x>root.value:
        root.right=insert(root.right,x)
    else:
        return root
    update(root)
    b=balance(root)
    if b>1:
        if x>root.left.value:
            root.left=rotate_left(root.left)
        return rotate_right(root)
    if b<-1:
        if x<root.right.value:
            root.right=rotate_right(root.right)
        return rotate_left(root)
    return root

def build(values):
    root=None
    for x in values:
        root=insert(root,x)
    return root

def inorder(root):
    result=[]
    def visit(n):
        if n:
            visit(n.left)
            result.append(n.value)
            visit(n.right)
    visit(root)
    return result
`;

const chapter19 = chapter(19, "AVL Trees", [

    topic("AVL Balance Factor",
        "An AVL tree maintains child-height differences of at most one.",
        "O(1) balance calculation", "O(1)",
        ["Read left height", "Read right height", "Subtract right from left"],
        avl,
        [
            ["Balanced", "print(balance(build([2,1,3])))", "0"],
            ["Left heavy", "print(balance(build([2,1])))", "1"],
            ["Right heavy", "print(balance(build([1,2])))", "-1"]
        ]
    ),

    topic("LL Rotation",
        "A left-left imbalance is corrected with a right rotation.",
        "O(log n) insertion; O(1) rotation", "O(log n)",
        ["Detect left-heavy imbalance", "Rotate right", "Update heights"],
        avl,
        [
            ["Example 1", "print(build([30,20,10]).value)", "20"],
            ["Example 2", "print(build([9,6,3]).value)", "6"],
            ["Example 3", "print(build([5,4,3]).value)", "4"]
        ]
    ),

    topic("RR Rotation",
        "A right-right imbalance is corrected with a left rotation.",
        "O(log n) insertion; O(1) rotation", "O(log n)",
        ["Detect right-heavy imbalance", "Rotate left", "Update heights"],
        avl,
        [
            ["Example 1", "print(build([10,20,30]).value)", "20"],
            ["Example 2", "print(build([1,2,3]).value)", "2"],
            ["Example 3", "print(build([5,10,15]).value)", "10"]
        ]
    ),

    topic("LR Rotation",
        "A left-right imbalance requires two rotations.",
        "O(log n) insertion", "O(log n)",
        ["Rotate left on the left child", "Rotate right on the root", "Update heights"],
        avl,
        [
            ["Example 1", "print(build([30,10,20]).value)", "20"],
            ["Example 2", "print(build([9,3,6]).value)", "6"],
            ["Example 3", "print(build([5,1,3]).value)", "3"]
        ]
    ),

    topic("RL Rotation",
        "A right-left imbalance requires two rotations.",
        "O(log n) insertion", "O(log n)",
        ["Rotate right on the right child", "Rotate left on the root", "Update heights"],
        avl,
        [
            ["Example 1", "print(build([10,30,20]).value)", "20"],
            ["Example 2", "print(build([1,5,3]).value)", "3"],
            ["Example 3", "print(build([3,9,6]).value)", "6"]
        ]
    ),

    topic("AVL Insertion and Traversal",
        "AVL insertion preserves both ordering and balance.",
        "O(n log n) construction", "O(n)",
        ["Insert using BST rules", "Rebalance affected ancestors", "Traverse in sorted order"],
        avl,
        [
            ["Mixed", "print(inorder(build([10,20,30,40,50,25])))", "[10, 20, 25, 30, 40, 50]"],
            ["Height", "print(height(build([1,2,3,4,5,6,7])))", "3"],
            ["Duplicates", "print(inorder(build([3,1,3])))", "[1, 3]"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 20 - HEAPS AND PRIORITY QUEUES
// ==================================================

const chapter20 = chapter(20, "Heaps and Priority Queues", [

    topic("Min Heap",
        "A min heap keeps its smallest value at the root.",
        "O(n) construction", "O(1) auxiliary",
        ["Convert the list into a heap", "Restore heap ordering", "Read the root"],
        `import heapq

def minimum(a):
    heapq.heapify(a)
    return a[0]`,
        [
            ["Numbers", "print(minimum([5,2,8]))", "2"],
            ["Negative", "print(minimum([-1,-5,0]))", "-5"],
            ["Single", "print(minimum([7]))", "7"]
        ]
    ),

    topic("Max Heap",
        "Negated numeric values can simulate a max heap.",
        "O(n) construction", "O(n)",
        ["Negate all values", "Build a min heap", "Negate the root"],
        `import heapq

def maximum(a):
    heap=[-x for x in a]
    heapq.heapify(heap)
    return -heap[0]`,
        [
            ["Numbers", "print(maximum([5,2,8]))", "8"],
            ["Negative", "print(maximum([-1,-5,-3]))", "-1"],
            ["Single", "print(maximum([7]))", "7"]
        ]
    ),

    topic("Heap Insertion",
        "Heap insertion restores ordering after adding an element.",
        "O(log n) insertion", "O(1) amortized",
        ["Append the new value", "Move it toward the root as needed", "Read the minimum"],
        `import heapq

def push(heap,x):
    heapq.heappush(heap,x)
    return heap[0]`,
        [
            ["Smaller", "print(push([2,5,8],1))", "1"],
            ["Larger", "print(push([2,5,8],9))", "2"],
            ["Empty", "print(push([],4))", "4"]
        ]
    ),

    topic("Heap Extraction",
        "Heap extraction removes the root and restores heap ordering.",
        "O(log n)", "O(1)",
        ["Remove the smallest value", "Move the final value to root", "Restore heap order"],
        `import heapq

def extract(heap):
    return heapq.heappop(heap) if heap else None`,
        [
            ["Numbers", "print(extract([1,3,2]))", "1"],
            ["Single", "print(extract([7]))", "7"],
            ["Empty", "print(extract([]))", "None"]
        ]
    ),

    topic("Priority Queue",
        "Priority queues process elements according to priority.",
        "O(n log n) total", "O(n)",
        ["Store priority-value pairs", "Build a heap", "Extract in priority order"],
        `import heapq

def schedule(tasks):
    heap=list(tasks)
    heapq.heapify(heap)
    return [heapq.heappop(heap)[1] for _ in range(len(heap))]`,
        [
            ["Tasks", "print(schedule([(3,'C'),(1,'A'),(2,'B')]))", "['A', 'B', 'C']"],
            ["Tie", "print(schedule([(1,'B'),(1,'A')]))", "['A', 'B']"],
            ["Empty", "print(schedule([]))", "[]"]
        ]
    ),

    topic("Kth Largest Element",
        "A size-k min heap tracks the k largest values.",
        "O(n log k)", "O(k)",
        ["Maintain a heap of size k", "Replace its minimum when necessary", "Return the heap root"],
        `import heapq

def kth_largest(a,k):
    heap=[]
    for x in a:
        if len(heap)<k:
            heapq.heappush(heap,x)
        elif x>heap[0]:
            heapq.heapreplace(heap,x)
    return heap[0]`,
        [
            ["Second", "print(kth_largest([3,2,1,5,6,4],2))", "5"],
            ["First", "print(kth_largest([1,8,3],1))", "8"],
            ["Third", "print(kth_largest([1,2,3],3))", "1"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 21 - GRAPH REPRESENTATION
// ==================================================

const graphTools = `
def adjacency_list(n,edges):
    graph={i:[] for i in range(n)}
    for u,v in edges:
        graph[u].append(v)
        graph[v].append(u)
    return graph

def adjacency_matrix(n,edges):
    matrix=[[0]*n for _ in range(n)]
    for u,v in edges:
        matrix[u][v]=1
        matrix[v][u]=1
    return matrix
`;

const chapter21 = chapter(21, "Graphs and Graph Representation", [

    topic("Vertices and Edges",
        "Graphs consist of vertices and relationships called edges.",
        "O(1) length checks", "O(1)",
        ["Represent vertices", "Represent edges", "Count both collections"],
        `def graph_size(vertices,edges):
    return len(vertices),len(edges)`,
        [
            ["Triangle", "print(graph_size([0,1,2],[(0,1),(1,2),(2,0)]))", "(3, 3)"],
            ["Line", "print(graph_size([0,1],[(0,1)]))", "(2, 1)"],
            ["Isolated", "print(graph_size([0],[]))", "(1, 0)"]
        ]
    ),

    topic("Adjacency List",
        "Adjacency lists store neighbors for each vertex.",
        "O(V + E)", "O(V + E)",
        ["Initialize vertex lists", "Add both endpoints for undirected edges", "Return the graph"],
        graphTools,
        [
            ["Line", "print(adjacency_list(3,[(0,1),(1,2)]))", "{0: [1], 1: [0, 2], 2: [1]}"],
            ["Single edge", "print(adjacency_list(2,[(0,1)]))", "{0: [1], 1: [0]}"],
            ["Empty edges", "print(adjacency_list(2,[]))", "{0: [], 1: []}"]
        ]
    ),

    topic("Adjacency Matrix",
        "An adjacency matrix records whether vertex pairs are connected.",
        "O(V² + E)", "O(V²)",
        ["Allocate a zero matrix", "Mark connected vertex pairs", "Return the matrix"],
        graphTools,
        [
            ["Two vertices", "print(adjacency_matrix(2,[(0,1)]))", "[[0, 1], [1, 0]]"],
            ["Three vertices", "print(adjacency_matrix(3,[(0,1),(1,2)]))", "[[0, 1, 0], [1, 0, 1], [0, 1, 0]]"],
            ["Isolated", "print(adjacency_matrix(1,[]))", "[[0]]"]
        ]
    ),

    topic("Directed Graph",
        "Directed edges connect a source to a destination.",
        "O(V + E)", "O(V + E)",
        ["Create neighbor lists", "Add only outgoing edges", "Return the graph"],
        `def directed(n,edges):
    graph={i:[] for i in range(n)}
    for u,v in edges:
        graph[u].append(v)
    return graph`,
        [
            ["Line", "print(directed(3,[(0,1),(1,2)]))", "{0: [1], 1: [2], 2: []}"],
            ["Cycle", "print(directed(2,[(0,1),(1,0)]))", "{0: [1], 1: [0]}"],
            ["Empty", "print(directed(1,[]))", "{0: []}"]
        ]
    ),

    topic("Weighted Graph",
        "Weighted edges store costs or distances.",
        "O(V + E)", "O(V + E)",
        ["Initialize adjacency lists", "Store neighbor and weight pairs", "Return weighted graph"],
        `def weighted(n,edges):
    graph={i:[] for i in range(n)}
    for u,v,w in edges:
        graph[u].append((v,w))
    return graph`,
        [
            ["Single", "print(weighted(2,[(0,1,5)]))", "{0: [(1, 5)], 1: []}"],
            ["Multiple", "print(weighted(3,[(0,1,2),(0,2,4)]))", "{0: [(1, 2), (2, 4)], 1: [], 2: []}"],
            ["Empty", "print(weighted(1,[]))", "{0: []}"]
        ]
    ),

    topic("Vertex Degree",
        "Degree counts incident edges in an undirected graph.",
        "O(V + E) construction", "O(V + E)",
        ["Build an adjacency list", "Read each neighbor count", "Return degrees"],
        graphTools + `
def degrees(n,edges):
    return [len(x) for x in adjacency_list(n,edges).values()]
`,
        [
            ["Line", "print(degrees(3,[(0,1),(1,2)]))", "[1, 2, 1]"],
            ["Triangle", "print(degrees(3,[(0,1),(1,2),(2,0)]))", "[2, 2, 2]"],
            ["Isolated", "print(degrees(2,[]))", "[0, 0]"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 22 - BFS AND DFS
// ==================================================

const traversal = `
from collections import deque

def bfs(graph,start):
    visited={start}
    q=deque([start])
    result=[]
    while q:
        node=q.popleft()
        result.append(node)
        for neighbor in graph.get(node,[]):
            if neighbor not in visited:
                visited.add(neighbor)
                q.append(neighbor)
    return result

def dfs(graph,start):
    visited=set()
    result=[]
    def visit(node):
        if node in visited:
            return
        visited.add(node)
        result.append(node)
        for neighbor in graph.get(node,[]):
            visit(neighbor)
    visit(start)
    return result

graph={
    'A':['B','C'],
    'B':['D'],
    'C':['E'],
    'D':[],
    'E':[]
}
`;

const chapter22 = chapter(22, "BFS and DFS", [

    topic("Breadth First Search",
        "BFS explores graph vertices level by level.",
        "O(V + E)", "O(V)",
        ["Enqueue the starting vertex", "Visit unvisited neighbors", "Continue until the queue is empty"],
        traversal,
        [
            ["Graph", "print(bfs(graph,'A'))", "['A', 'B', 'C', 'D', 'E']"],
            ["Branch", "print(bfs(graph,'B'))", "['B', 'D']"],
            ["Leaf", "print(bfs(graph,'E'))", "['E']"]
        ]
    ),

    topic("Depth First Search",
        "DFS explores a path deeply before backtracking.",
        "O(V + E)", "O(V)",
        ["Visit the starting vertex", "Recursively explore unvisited neighbors", "Backtrack when necessary"],
        traversal,
        [
            ["Graph", "print(dfs(graph,'A'))", "['A', 'B', 'D', 'C', 'E']"],
            ["Branch", "print(dfs(graph,'C'))", "['C', 'E']"],
            ["Leaf", "print(dfs(graph,'D'))", "['D']"]
        ]
    ),

    topic("Iterative DFS",
        "An explicit stack can replace recursive DFS.",
        "O(V + E)", "O(V + E) worst stack",
        ["Push the starting vertex", "Pop and visit", "Push unvisited neighbors"],
        traversal + `
def iterative(graph,start):
    stack=[start]
    visited=set()
    result=[]
    while stack:
        node=stack.pop()
        if node not in visited:
            visited.add(node)
            result.append(node)
            stack.extend(reversed(graph.get(node,[])))
    return result
`,
        [
            ["Graph", "print(iterative(graph,'A'))", "['A', 'B', 'D', 'C', 'E']"],
            ["Branch", "print(iterative(graph,'B'))", "['B', 'D']"],
            ["Leaf", "print(iterative(graph,'E'))", "['E']"]
        ]
    ),

    topic("Connected Components",
        "Connected components group reachable vertices in an undirected graph.",
        "O(V + E)", "O(V)",
        ["Start DFS at each unvisited vertex", "Mark its component", "Count components"],
        `def components(graph):
    seen=set()
    def visit(v):
        seen.add(v)
        for u in graph[v]:
            if u not in seen:
                visit(u)
    count=0
    for v in graph:
        if v not in seen:
            visit(v)
            count+=1
    return count`,
        [
            ["Two components", "print(components({0:[1],1:[0],2:[]}))", "2"],
            ["Connected", "print(components({0:[1],1:[0]}))", "1"],
            ["Empty", "print(components({}))", "0"]
        ]
    ),

    topic("BFS Shortest Distance",
        "BFS finds shortest distances in unweighted graphs.",
        "O(V + E)", "O(V)",
        ["Assign source distance zero", "Visit neighbors in queue order", "Assign each new distance"],
        traversal + `
def distances(graph,start):
    d={start:0}
    q=deque([start])
    while q:
        v=q.popleft()
        for u in graph.get(v,[]):
            if u not in d:
                d[u]=d[v]+1
                q.append(u)
    return d
`,
        [
            ["Graph", "print(distances(graph,'A'))", "{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 2}"],
            ["Branch", "print(distances(graph,'B'))", "{'B': 0, 'D': 1}"],
            ["Leaf", "print(distances(graph,'E'))", "{'E': 0}"]
        ]
    ),

    topic("Directed Cycle Detection",
        "DFS can detect a cycle using an active recursion set.",
        "O(V + E)", "O(V)",
        ["Mark the current vertex active", "Explore outgoing edges", "Detect an edge to an active vertex"],
        `def cycle(graph):
    active=set()
    done=set()
    def visit(v):
        if v in active:
            return True
        if v in done:
            return False
        active.add(v)
        for u in graph.get(v,[]):
            if visit(u):
                return True
        active.remove(v)
        done.add(v)
        return False
    return any(visit(v) for v in graph)`,
        [
            ["Cycle", "print(cycle({0:[1],1:[0]}))", "True"],
            ["No cycle", "print(cycle({0:[1],1:[]}))", "False"],
            ["Self loop", "print(cycle({0:[0]}))", "True"]
        ]
    )
], "Intermediate");

// ==================================================
// CHAPTER 23 - SHORTEST PATH ALGORITHMS
// ==================================================

const dijkstra = `
import heapq

def dijkstra(graph,start):
    distances={v:float('inf') for v in graph}
    distances[start]=0
    heap=[(0,start)]
    while heap:
        d,v=heapq.heappop(heap)
        if d!=distances[v]:
            continue
        for u,w in graph[v]:
            nd=d+w
            if nd<distances[u]:
                distances[u]=nd
                heapq.heappush(heap,(nd,u))
    return distances
`;

const chapter23 = chapter(23, "Shortest Path Algorithms", [

    topic("Edge Relaxation",
        "Relaxation improves a distance estimate using an edge.",
        "O(1)", "O(1)",
        ["Calculate source distance plus weight", "Compare with the old estimate", "Keep the smaller distance"],
        `def relax(du,dv,w):
    return min(dv,du+w)`,
        [
            ["Improvement", "print(relax(3,10,2))", "5"],
            ["No improvement", "print(relax(5,6,4))", "6"],
            ["Unknown distance", "print(relax(2,float('inf'),3))", "5"]
        ]
    ),

    topic("Dijkstra Algorithm",
        "Dijkstra finds shortest paths with nonnegative edge weights.",
        "O((V + E) log V) for simple graphs", "O(V + E)",
        ["Initialize distances", "Extract the nearest vertex", "Relax outgoing edges"],
        dijkstra,
        [
            ["Graph", "print(dijkstra({0:[(1,2),(2,5)],1:[(2,1)],2:[]},0))", "{0: 0, 1: 2, 2: 3}"],
            ["Single edge", "print(dijkstra({0:[(1,7)],1:[]},0))", "{0: 0, 1: 7}"],
            ["Unreachable", "print(dijkstra({0:[],1:[]},0))", "{0: 0, 1: inf}"]
        ]
    ),

    topic("Bellman-Ford Algorithm",
        "Bellman-Ford supports negative edge weights and detects reachable negative cycles.",
        "O(VE)", "O(V)",
        ["Initialize distances", "Relax all edges up to V-1 times", "Check for further improvements"],
        `def bellman(n,edges,start):
    d=[float('inf')]*n
    d[start]=0
    for _ in range(n-1):
        for u,v,w in edges:
            if d[u]+w<d[v]:
                d[v]=d[u]+w
    if any(d[u]+w<d[v] for u,v,w in edges):
        return 'Negative cycle'
    return d`,
        [
            ["Positive", "print(bellman(3,[(0,1,4),(1,2,2)],0))", "[0, 4, 6]"],
            ["Negative edge", "print(bellman(3,[(0,1,4),(1,2,-2)],0))", "[0, 4, 2]"],
            ["Negative cycle", "print(bellman(2,[(0,1,-1),(1,0,-1)],0))", "Negative cycle"]
        ]
    ),

    topic("Floyd-Warshall Algorithm",
        "Floyd-Warshall calculates all-pairs shortest paths.",
        "O(V³)", "O(1) auxiliary for in-place matrix",
        ["Choose an intermediate vertex", "Compare paths through that vertex", "Update the distance matrix"],
        `def floyd(d):
    n=len(d)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j]=min(d[i][j],d[i][k]+d[k][j])
    return d`,
        [
            ["Two vertices", "print(floyd([[0,3],[3,0]]))", "[[0, 3], [3, 0]]"],
            ["Improvement", "print(floyd([[0,2,10],[2,0,3],[10,3,0]]))", "[[0, 2, 5], [2, 0, 3], [5, 3, 0]]"],
            ["Single", "print(floyd([[0]]))", "[[0]]"]
        ]
    ),

    topic("A Star Search",
        "A star uses path cost and a heuristic to guide shortest-path search.",
        "Depends on graph and heuristic", "O(V + E) for consistent heuristic",
        ["Calculate f=g+h", "Expand the lowest estimated cost", "Update paths when improved"],
        `import heapq

def astar(graph,h,start,goal):
    heap=[(h[start],0,start)]
    cost={start:0}
    while heap:
        f,g,v=heapq.heappop(heap)
        if g!=cost[v]:
            continue
        if v==goal:
            return g
        for u,w in graph[v]:
            ng=g+w
            if ng<cost.get(u,float('inf')):
                cost[u]=ng
                heapq.heappush(heap,(ng+h[u],ng,u))
    return None`,
        [
            ["Graph", "print(astar({'A':[('B',2),('C',5)],'B':[('C',1)],'C':[]},{'A':3,'B':1,'C':0},'A','C'))", "3"],
            ["Zero heuristic", "print(astar({0:[(1,4)],1:[]},{0:0,1:0},0,1))", "4"],
            ["Same vertex", "print(astar({0:[]},{0:0},0,0))", "0"]
        ]
    ),

    topic("Shortest Path Reconstruction",
        "Parent references reconstruct a discovered path.",
        "O(k)", "O(k)",
        ["Start at the destination", "Follow parent references", "Reverse the collected path"],
        `def reconstruct(parent,goal):
    path=[]
    while goal is not None:
        path.append(goal)
        goal=parent[goal]
    return path[::-1]`,
        [
            ["Three vertices", "print(reconstruct({'A':None,'B':'A','C':'B'},'C'))", "['A', 'B', 'C']"],
            ["Two vertices", "print(reconstruct({0:None,1:0},1))", "[0, 1]"],
            ["Single", "print(reconstruct({'X':None},'X'))", "['X']"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 24 - MINIMUM SPANNING TREES
// ==================================================

const unionFind = `
class DSU:
    def __init__(self,n):
        self.parent=list(range(n))
        self.size=[1]*n

    def find(self,x):
        while self.parent[x]!=x:
            self.parent[x]=self.parent[self.parent[x]]
            x=self.parent[x]
        return x

    def union(self,a,b):
        a,b=self.find(a),self.find(b)
        if a==b:
            return False
        if self.size[a]<self.size[b]:
            a,b=b,a
        self.parent[b]=a
        self.size[a]+=self.size[b]
        return True
`;

const kruskal = unionFind + `
def kruskal(n,edges):
    dsu=DSU(n)
    total=0
    chosen=[]
    for u,v,w in sorted(edges,key=lambda e:e[2]):
        if dsu.union(u,v):
            total+=w
            chosen.append((u,v,w))
    return total,chosen
`;

const chapter24 = chapter(24, "Minimum Spanning Trees", [

    topic("Spanning Tree Edge Count",
        "A spanning tree of a connected graph has V-1 edges.",
        "O(1)", "O(1)",
        ["Count vertices", "Subtract one for a nonempty graph", "Return the required edge count"],
        `def required_edges(n):
    return max(0,n-1)`,
        [
            ["Three vertices", "print(required_edges(3))", "2"],
            ["Five vertices", "print(required_edges(5))", "4"],
            ["Single", "print(required_edges(1))", "0"]
        ]
    ),

    topic("Disjoint Set Operations",
        "Disjoint sets track connected groups.",
        "O(alpha(n)) amortized per operation", "O(n) structure",
        ["Find both representatives", "Join different groups", "Compress paths"],
        unionFind,
        [
            ["Union", "d=DSU(3)\nprint(d.union(0,1))", "True"],
            ["Connected", "d=DSU(3)\nd.union(0,1)\nprint(d.find(0)==d.find(1))", "True"],
            ["Separate", "d=DSU(3)\nprint(d.find(0)==d.find(2))", "False"]
        ]
    ),

    topic("Kruskal Algorithm",
        "Kruskal selects the lightest edges that do not form cycles.",
        "O(E log E + V)", "O(V + E)",
        ["Sort edges by weight", "Use disjoint sets to avoid cycles", "Accumulate selected weights"],
        kruskal,
        [
            ["Triangle", "print(kruskal(3,[(0,1,1),(1,2,2),(0,2,5)])[0])", "3"],
            ["Single edge", "print(kruskal(2,[(0,1,7)])[0])", "7"],
            ["Single vertex", "print(kruskal(1,[])[0])", "0"]
        ]
    ),

    topic("Prim Algorithm",
        "Prim grows a spanning tree from a starting vertex.",
        "O(E log V) for connected simple graphs", "O(V + E)",
        ["Choose a starting vertex", "Extract the cheapest connecting edge", "Add the new vertex"],
        `import heapq

def prim(graph,start):
    seen=set()
    heap=[(0,start)]
    total=0
    while heap:
        w,v=heapq.heappop(heap)
        if v in seen:
            continue
        seen.add(v)
        total+=w
        for u,cost in graph[v]:
            if u not in seen:
                heapq.heappush(heap,(cost,u))
    return total if len(seen)==len(graph) else None`,
        [
            ["Triangle", "print(prim({0:[(1,1),(2,5)],1:[(0,1),(2,2)],2:[(0,5),(1,2)]},0))", "3"],
            ["Single edge", "print(prim({0:[(1,4)],1:[(0,4)]},0))", "4"],
            ["Disconnected", "print(prim({0:[],1:[]},0))", "None"]
        ]
    ),

    topic("Undirected Cycle Detection",
        "An edge connecting vertices already in the same disjoint set forms a cycle.",
        "O(V + E alpha(V))", "O(V)",
        ["Initialize disjoint sets", "Process each undirected edge once", "Detect an unsuccessful union"],
        unionFind + `
def cycle(n,edges):
    d=DSU(n)
    for u,v in edges:
        if not d.union(u,v):
            return True
    return False
`,
        [
            ["Triangle", "print(cycle(3,[(0,1),(1,2),(2,0)]))", "True"],
            ["Line", "print(cycle(3,[(0,1),(1,2)]))", "False"],
            ["Empty", "print(cycle(2,[]))", "False"]
        ]
    ),

    topic("Minimum Spanning Forest",
        "A spanning forest contains a spanning tree for each connected component.",
        "O(E log E + V)", "O(V + E)",
        ["Sort edges", "Connect separate components", "Return all selected forest edges"],
        kruskal,
        [
            ["Disconnected", "print(kruskal(4,[(0,1,2),(2,3,3)])[0])", "5"],
            ["Connected", "print(kruskal(3,[(0,1,1),(1,2,2)])[1])", "[(0, 1, 1), (1, 2, 2)]"],
            ["No edges", "print(kruskal(3,[]))", "(0, [])"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 25 - GREEDY ALGORITHMS
// ==================================================

const chapter25 = chapter(25, "Greedy Algorithms", [

    topic("Activity Selection",
        "Selecting the earliest finishing compatible activity maximizes activity count.",
        "O(n log n)", "O(n)",
        ["Sort by finishing time", "Choose the earliest compatible activity", "Repeat"],
        `def activities(items):
    result=[]
    end=float('-inf')
    for start,finish in sorted(items,key=lambda x:x[1]):
        if start>=end:
            result.append((start,finish))
            end=finish
    return result`,
        [
            ["Mixed", "print(activities([(1,3),(2,5),(3,4)]))", "[(1, 3), (3, 4)]"],
            ["Nonoverlapping", "print(activities([(0,1),(1,2)]))", "[(0, 1), (1, 2)]"],
            ["Empty", "print(activities([]))", "[]"]
        ]
    ),

    topic("Greedy Coin Change",
        "Greedy coin change selects the largest available denomination first; it is not optimal for every coin system.",
        "O(n log n + k)", "O(n + k)",
        ["Sort denominations descending", "Take as many large coins as possible", "Continue with smaller coins"],
        `def coins(values,amount):
    result=[]
    for coin in sorted(values,reverse=True):
        count,amount=divmod(amount,coin)
        result.extend([coin]*count)
    return result if amount==0 else None`,
        [
            ["Amount 18", "print(coins([1,2,5,10],18))", "[10, 5, 2, 1]"],
            ["Amount 10", "print(coins([1,5,10],10))", "[10]"],
            ["Counterexample", "print(coins([1,3,4],6))", "[4, 1, 1]"]
        ]
    ),

    topic("Fractional Knapsack",
        "Fractional knapsack selects items by value-to-weight ratio.",
        "O(n log n)", "O(n)",
        ["Calculate value-to-weight ratios", "Sort by ratio", "Take whole or fractional items"],
        `def knapsack(items,capacity):
    total=0.0
    for value,weight in sorted(items,key=lambda x:x[0]/x[1],reverse=True):
        take=min(weight,capacity)
        total+=value*take/weight
        capacity-=take
        if capacity==0:
            break
    return total`,
        [
            ["Classic", "print(knapsack([(60,10),(100,20),(120,30)],50))", "240.0"],
            ["Fraction", "print(knapsack([(100,10)],5))", "50.0"],
            ["Empty", "print(knapsack([],10))", "0.0"]
        ]
    ),

    topic("Minimum Rope Connection Cost",
        "Connecting the two shortest ropes first minimizes total connection cost.",
        "O(n log n)", "O(n)",
        ["Build a min heap", "Extract two shortest ropes", "Combine and reinsert"],
        `import heapq

def connect(a):
    heap=a.copy()
    heapq.heapify(heap)
    cost=0
    while len(heap)>1:
        x=heapq.heappop(heap)+heapq.heappop(heap)
        cost+=x
        heapq.heappush(heap,x)
    return cost`,
        [
            ["Four ropes", "print(connect([4,3,2,6]))", "29"],
            ["Two ropes", "print(connect([1,2]))", "3"],
            ["Single", "print(connect([5]))", "0"]
        ]
    ),

    topic("Interval Merging",
        "Overlapping intervals can be merged after sorting by start time.",
        "O(n log n)", "O(n)",
        ["Sort intervals", "Compare with the last merged interval", "Extend or append"],
        `def merge(intervals):
    result=[]
    for start,end in sorted(intervals):
        if result and start<=result[-1][1]:
            result[-1][1]=max(result[-1][1],end)
        else:
            result.append([start,end])
    return result`,
        [
            ["Overlap", "print(merge([[1,3],[2,5],[8,9]]))", "[[1, 5], [8, 9]]"],
            ["Touching", "print(merge([[1,2],[2,3]]))", "[[1, 3]]"],
            ["Empty", "print(merge([]))", "[]"]
        ]
    ),

    topic("Jump Game",
        "A greedy reachability scan tracks the farthest reachable index.",
        "O(n)", "O(1)",
        ["Initialize farthest reach", "Check whether each index is reachable", "Extend the reachable boundary"],
        `def can_jump(a):
    far=0
    for i,x in enumerate(a):
        if i>far:
            return False
        far=max(far,i+x)
    return True`,
        [
            ["Reachable", "print(can_jump([2,3,1,1,4]))", "True"],
            ["Blocked", "print(can_jump([3,2,1,0,4]))", "False"],
            ["Single", "print(can_jump([0]))", "True"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 26 - DYNAMIC PROGRAMMING
// ==================================================

const chapter26 = chapter(26, "Dynamic Programming", [

    topic("Memoization",
        "Memoization stores previously calculated recursive results.",
        "O(n)", "O(n)",
        ["Define a recursive solution", "Cache repeated subproblems", "Reuse cached values"],
        `from functools import lru_cache

@lru_cache(None)
def fib(n):
    if n<=1:
        return n
    return fib(n-1)+fib(n-2)`,
        [
            ["Ten", "print(fib(10))", "55"],
            ["Twenty", "print(fib(20))", "6765"],
            ["Zero", "print(fib(0))", "0"]
        ]
    ),

    topic("Tabulation",
        "Tabulation solves smaller subproblems before larger ones.",
        "O(n)", "O(n)",
        ["Initialize base values", "Fill a DP table", "Return the final result"],
        `def fib(n):
    if n<=1:
        return n
    dp=[0,1]+[0]*(n-1)
    for i in range(2,n+1):
        dp[i]=dp[i-1]+dp[i-2]
    return dp[n]`,
        [
            ["Five", "print(fib(5))", "5"],
            ["Ten", "print(fib(10))", "55"],
            ["One", "print(fib(1))", "1"]
        ]
    ),

    topic("Zero-One Knapsack",
        "Each item can be selected at most once.",
        "O(nW)", "O(W)",
        ["Initialize capacity states", "Process each item", "Update capacities in descending order"],
        `def knapsack(weights,values,W):
    dp=[0]*(W+1)
    for w,v in zip(weights,values):
        for c in range(W,w-1,-1):
            dp[c]=max(dp[c],dp[c-w]+v)
    return dp[W]`,
        [
            ["Classic", "print(knapsack([10,20,30],[60,100,120],50))", "220"],
            ["Small", "print(knapsack([1,2],[10,20],2))", "20"],
            ["Zero capacity", "print(knapsack([1],[10],0))", "0"]
        ]
    ),

    topic("Longest Common Subsequence",
        "LCS finds the longest subsequence shared by two strings.",
        "O(nm)", "O(nm)",
        ["Initialize a DP matrix", "Extend matches", "Choose the larger neighboring state on mismatch"],
        `def lcs(a,b):
    dp=[[0]*(len(b)+1) for _ in range(len(a)+1)]
    for i in range(1,len(a)+1):
        for j in range(1,len(b)+1):
            if a[i-1]==b[j-1]:
                dp[i][j]=1+dp[i-1][j-1]
            else:
                dp[i][j]=max(dp[i-1][j],dp[i][j-1])
    return dp[-1][-1]`,
        [
            ["Matching", "print(lcs('abcde','ace'))", "3"],
            ["Identical", "print(lcs('abc','abc'))", "3"],
            ["Different", "print(lcs('abc','xyz'))", "0"]
        ]
    ),

    topic("Longest Increasing Subsequence",
        "LIS finds the longest strictly increasing subsequence.",
        "O(n²)", "O(n)",
        ["Initialize each length to one", "Compare with earlier smaller values", "Return the maximum length"],
        `def lis(a):
    if not a:
        return 0
    dp=[1]*len(a)
    for i in range(len(a)):
        for j in range(i):
            if a[j]<a[i]:
                dp[i]=max(dp[i],dp[j]+1)
    return max(dp)`,
        [
            ["Mixed", "print(lis([10,9,2,5,3,7,101,18]))", "4"],
            ["Sorted", "print(lis([1,2,3]))", "3"],
            ["Equal", "print(lis([2,2,2]))", "1"]
        ]
    ),

    topic("Minimum Coin Change",
        "Dynamic programming finds the minimum number of coins for arbitrary positive denominations.",
        "O(nA)", "O(A)",
        ["Initialize amount zero", "Try every valid coin for each amount", "Keep the minimum count"],
        `def change(coins,amount):
    dp=[0]+[float('inf')]*amount
    for a in range(1,amount+1):
        for c in coins:
            if c<=a:
                dp[a]=min(dp[a],dp[a-c]+1)
    return -1 if dp[amount]==float('inf') else dp[amount]`,
        [
            ["Classic", "print(change([1,2,5],11))", "3"],
            ["Impossible", "print(change([2],3))", "-1"],
            ["Greedy counterexample", "print(change([1,3,4],6))", "2"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 27 - BACKTRACKING
// ==================================================

const chapter27 = chapter(27, "Backtracking", [

    topic("Generating Subsets",
        "Backtracking explores inclusion and exclusion choices.",
        "O(n 2^n)", "O(n) auxiliary plus output",
        ["Choose the current element", "Explore exclusion and inclusion", "Store completed subsets"],
        `def subsets(a):
    result=[]
    def visit(i,path):
        if i==len(a):
            result.append(path.copy())
            return
        visit(i+1,path)
        path.append(a[i])
        visit(i+1,path)
        path.pop()
    visit(0,[])
    return result`,
        [
            ["Two elements", "print(subsets([1,2]))", "[[], [2], [1], [1, 2]]"],
            ["Single", "print(subsets([5]))", "[[], [5]]"],
            ["Empty", "print(subsets([]))", "[[]]"]
        ]
    ),

    topic("Permutations",
        "Backtracking generates different arrangements of distinct values.",
        "O(n*n!)", "O(n) auxiliary plus output",
        ["Choose an unused value", "Extend the current arrangement", "Undo the choice after recursion"],
        `def permutations(a):
    result=[]
    used=[False]*len(a)
    def visit(path):
        if len(path)==len(a):
            result.append(path.copy())
            return
        for i,x in enumerate(a):
            if not used[i]:
                used[i]=True
                path.append(x)
                visit(path)
                path.pop()
                used[i]=False
    visit([])
    return result`,
        [
            ["Two", "print(permutations([1,2]))", "[[1, 2], [2, 1]]"],
            ["Three count", "print(len(permutations([1,2,3])))", "6"],
            ["Single", "print(permutations([7]))", "[[7]]"]
        ]
    ),

    topic("Combinations",
        "Combinations select elements without considering order.",
        "O(k*C(n,k)) with pruning", "O(k) auxiliary plus output",
        ["Select a starting position", "Choose the next available element", "Stop after k selections"],
        `def combinations(n,k):
    result=[]
    def visit(start,path):
        if len(path)==k:
            result.append(path.copy())
            return
        for x in range(start,n-(k-len(path))+2):
            path.append(x)
            visit(x+1,path)
            path.pop()
    visit(1,[])
    return result`,
        [
            ["Three choose two", "print(combinations(3,2))", "[[1, 2], [1, 3], [2, 3]]"],
            ["Three choose one", "print(combinations(3,1))", "[[1], [2], [3]]"],
            ["Zero choose zero", "print(combinations(0,0))", "[[]]"]
        ]
    ),

    topic("N Queens",
        "N Queens places queens so no two share a column or diagonal.",
        "O(n*n!) upper bound", "O(n)",
        ["Place one queen per row", "Check columns and diagonals", "Backtrack on conflicts"],
        `def queens(n):
    cols=set()
    d1=set()
    d2=set()
    def visit(row):
        if row==n:
            return 1
        count=0
        for col in range(n):
            if col in cols or row-col in d1 or row+col in d2:
                continue
            cols.add(col)
            d1.add(row-col)
            d2.add(row+col)
            count+=visit(row+1)
            cols.remove(col)
            d1.remove(row-col)
            d2.remove(row+col)
        return count
    return visit(0)`,
        [
            ["Four queens", "print(queens(4))", "2"],
            ["One queen", "print(queens(1))", "1"],
            ["Three queens", "print(queens(3))", "0"]
        ]
    ),

    topic("Grid Path Backtracking",
        "Backtracking can count paths through an obstacle grid.",
        "O(2^(R+C)) upper bound", "O(R+C)",
        ["Check grid boundaries and obstacles", "Explore right and down", "Count paths reaching the destination"],
        `def paths(grid):
    rows,cols=len(grid),len(grid[0])
    def visit(r,c):
        if r>=rows or c>=cols or grid[r][c]==1:
            return 0
        if r==rows-1 and c==cols-1:
            return 1
        return visit(r+1,c)+visit(r,c+1)
    return visit(0,0)`,
        [
            ["Two by two", "print(paths([[0,0],[0,0]]))", "2"],
            ["Obstacle", "print(paths([[0,1],[0,0]]))", "1"],
            ["Blocked", "print(paths([[1]]))", "0"]
        ]
    ),

    topic("Subset Sum Backtracking",
        "Subset sum explores whether selected values add to a target.",
        "O(2^n)", "O(n)",
        ["Check whether target is reached", "Explore taking the current value", "Explore skipping it"],
        `def subset_sum(a,target):
    def visit(i,remaining):
        if remaining==0:
            return True
        if i==len(a):
            return False
        return visit(i+1,remaining-a[i]) or visit(i+1,remaining)
    return visit(0,target)`,
        [
            ["Found", "print(subset_sum([3,4,5],9))", "True"],
            ["Missing", "print(subset_sum([2,4,6],5))", "False"],
            ["Zero", "print(subset_sum([],0))", "True"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 28 - SLIDING WINDOW AND TWO POINTERS
// ==================================================

const chapter28 = chapter(28, "Sliding Window and Two Pointers", [

    topic("Fixed Size Sliding Window",
        "A fixed window reuses calculations between neighboring subarrays.",
        "O(n)", "O(1)",
        ["Calculate the first window sum", "Add the incoming value", "Subtract the outgoing value"],
        `def max_sum(a,k):
    current=sum(a[:k])
    best=current
    for i in range(k,len(a)):
        current+=a[i]-a[i-k]
        best=max(best,current)
    return best`,
        [
            ["Window 3", "print(max_sum([2,1,5,1,3,2],3))", "9"],
            ["Window 2", "print(max_sum([1,4,2,5],2))", "7"],
            ["Window 1", "print(max_sum([-5,-2,-3],1))", "-2"]
        ]
    ),

    topic("Variable Size Sliding Window",
        "A variable window expands and shrinks according to a condition.",
        "O(n)", "O(1)",
        ["Expand the right boundary", "Shrink while sum meets target", "Track minimum length"],
        `def minimum_length(a,target):
    left=0
    total=0
    best=float('inf')
    for right,x in enumerate(a):
        total+=x
        while total>=target:
            best=min(best,right-left+1)
            total-=a[left]
            left+=1
    return 0 if best==float('inf') else best`,
        [
            ["Found", "print(minimum_length([2,3,1,2,4,3],7))", "2"],
            ["Single", "print(minimum_length([1,4,4],4))", "1"],
            ["Missing", "print(minimum_length([1,2],10))", "0"]
        ]
    ),

    topic("Longest Unique Substring",
        "A sliding window maintains a substring without repeated characters.",
        "O(n) expected", "O(k)",
        ["Expand the window", "Remove characters until duplicates disappear", "Track maximum length"],
        `def longest(s):
    seen=set()
    left=0
    best=0
    for right,c in enumerate(s):
        while c in seen:
            seen.remove(s[left])
            left+=1
        seen.add(c)
        best=max(best,right-left+1)
    return best`,
        [
            ["Mixed", "print(longest('abcabcbb'))", "3"],
            ["Repeated", "print(longest('bbbbb'))", "1"],
            ["Empty", "print(longest(''))", "0"]
        ]
    ),

    topic("Two Sum Sorted Array",
        "Two pointers locate a target sum in sorted data.",
        "O(n)", "O(1)",
        ["Place pointers at opposite ends", "Compare their sum with the target", "Move the appropriate pointer"],
        `def two_sum(a,target):
    l,r=0,len(a)-1
    while l<r:
        s=a[l]+a[r]
        if s==target:
            return [l,r]
        if s<target:
            l+=1
        else:
            r-=1
    return []`,
        [
            ["Found", "print(two_sum([2,7,11,15],9))", "[0, 1]"],
            ["Another", "print(two_sum([1,2,4,6],8))", "[1, 3]"],
            ["Missing", "print(two_sum([1,2],9))", "[]"]
        ]
    ),

    topic("Remove Sorted Duplicates",
        "Two pointers compact unique values in a sorted array.",
        "O(n)", "O(1) auxiliary",
        ["Maintain a write index", "Scan remaining values", "Copy only new values"],
        `def unique(a):
    if not a:
        return 0
    write=1
    for read in range(1,len(a)):
        if a[read]!=a[write-1]:
            a[write]=a[read]
            write+=1
    return write`,
        [
            ["Duplicates", "a=[1,1,2,2,3]\nk=unique(a)\nprint(a[:k])", "[1, 2, 3]"],
            ["Equal", "a=[5,5,5]\nk=unique(a)\nprint(a[:k])", "[5]"],
            ["Empty", "print(unique([]))", "0"]
        ]
    ),

    topic("Container With Most Water",
        "Two pointers maximize the area between vertical lines.",
        "O(n)", "O(1)",
        ["Start at opposite ends", "Calculate current area", "Move the shorter boundary"],
        `def max_area(a):
    l,r=0,len(a)-1
    best=0
    while l<r:
        best=max(best,(r-l)*min(a[l],a[r]))
        if a[l]<a[r]:
            l+=1
        else:
            r-=1
    return best`,
        [
            ["Classic", "print(max_area([1,8,6,2,5,4,8,3,7]))", "49"],
            ["Two lines", "print(max_area([1,1]))", "1"],
            ["Single", "print(max_area([5]))", "0"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 29 - ADVANCED DATA STRUCTURES
// ==================================================

const trie = `
class Trie:
    def __init__(self):
        self.root={}

    def insert(self,word):
        node=self.root
        for c in word:
            node=node.setdefault(c,{})
        node['$']=True

    def prefix(self,word):
        node=self.root
        for c in word:
            if c not in node:
                return None
            node=node[c]
        return node

    def search(self,word):
        node=self.prefix(word)
        return node is not None and '$' in node

    def starts_with(self,word):
        return self.prefix(word) is not None
`;

const segmentTree = `
class SegmentTree:
    def __init__(self,a):
        self.n=len(a)
        self.tree=[0]*(2*self.n)
        self.tree[self.n:]=a
        for i in range(self.n-1,0,-1):
            self.tree[i]=self.tree[2*i]+self.tree[2*i+1]

    def update(self,i,x):
        i+=self.n
        self.tree[i]=x
        while i>1:
            i//=2
            self.tree[i]=self.tree[2*i]+self.tree[2*i+1]

    def query(self,l,r):
        l+=self.n
        r+=self.n
        total=0
        while l<r:
            if l%2:
                total+=self.tree[l]
                l+=1
            if r%2:
                r-=1
                total+=self.tree[r]
            l//=2
            r//=2
        return total
`;

const chapter29 = chapter(29, "Tries Segment Trees and Union Find", [

    topic("Trie Insertion",
        "A trie stores words using shared character paths.",
        "O(L) expected", "O(L) additional",
        ["Start at the root", "Create missing character nodes", "Mark the word ending"],
        trie,
        [
            ["Word", "t=Trie()\nt.insert('cat')\nprint(t.search('cat'))", "True"],
            ["Prefix only", "t=Trie()\nt.insert('apple')\nprint(t.search('app'))", "False"],
            ["Two words", "t=Trie()\nt.insert('cat')\nt.insert('car')\nprint(t.search('car'))", "True"]
        ]
    ),

    topic("Trie Prefix Search",
        "Prefix search checks whether a character path exists.",
        "O(L) expected", "O(1)",
        ["Start at root", "Follow prefix characters", "Return false if a node is missing"],
        trie,
        [
            ["Found", "t=Trie()\nt.insert('apple')\nprint(t.starts_with('app'))", "True"],
            ["Missing", "t=Trie()\nt.insert('apple')\nprint(t.starts_with('bat'))", "False"],
            ["Exact", "t=Trie()\nt.insert('code')\nprint(t.starts_with('code'))", "True"]
        ]
    ),

    topic("Segment Tree Construction",
        "A segment tree stores aggregate information about ranges.",
        "O(n)", "O(n)",
        ["Place input values at leaves", "Combine children into parent sums", "Store the root aggregate"],
        segmentTree,
        [
            ["Sum", "print(SegmentTree([1,2,3,4]).tree[1])", "10"],
            ["Single", "print(SegmentTree([7]).tree[1])", "7"],
            ["Mixed", "print(SegmentTree([5,-2,4]).tree[1])", "7"]
        ]
    ),

    topic("Segment Tree Range Query",
        "A segment tree answers half-open range sum queries efficiently.",
        "O(log n) query", "O(1)",
        ["Translate endpoints to leaves", "Collect relevant segments", "Combine their sums"],
        segmentTree,
        [
            ["Range", "print(SegmentTree([1,2,3,4]).query(1,3))", "5"],
            ["Full", "print(SegmentTree([1,2,3,4]).query(0,4))", "10"],
            ["Single", "print(SegmentTree([5,6,7]).query(1,2))", "6"]
        ]
    ),

    topic("Segment Tree Update",
        "A point update changes a leaf and its ancestors.",
        "O(log n)", "O(1)",
        ["Replace the leaf value", "Move toward the root", "Recalculate affected sums"],
        segmentTree,
        [
            ["Update", "t=SegmentTree([1,2,3])\nt.update(1,10)\nprint(t.query(0,3))", "14"],
            ["First", "t=SegmentTree([2,3])\nt.update(0,5)\nprint(t.query(0,2))", "8"],
            ["Single", "t=SegmentTree([1])\nt.update(0,9)\nprint(t.query(0,1))", "9"]
        ]
    ),

    topic("Union Find Path Compression",
        "Path compression and union by size improve disjoint-set efficiency.",
        "O(alpha(n)) amortized", "O(n) structure",
        ["Find representatives", "Attach the smaller set to the larger", "Compress parent paths"],
        unionFind,
        [
            ["Connected", "d=DSU(4)\nd.union(0,1)\nd.union(1,2)\nprint(d.find(0)==d.find(2))", "True"],
            ["Separate", "d=DSU(4)\nd.union(0,1)\nprint(d.find(0)==d.find(3))", "False"],
            ["Group size", "d=DSU(4)\nd.union(0,1)\nd.union(1,2)\nprint(d.size[d.find(0)])", "3"]
        ]
    )
], "Advanced");

// ==================================================
// CHAPTER 30 - INTERVIEW PROBLEMS AND PROJECTS
// ==================================================

const chapter30 = chapter(30, "Interview Problems and Mini Projects", [

    topic("Maximum Subarray - Kadane Algorithm",
        "Kadane's algorithm finds the largest contiguous subarray sum.",
        "O(n)", "O(1)",
        ["Initialize the best ending sum", "Extend or restart the subarray", "Track the global maximum"],
        `def kadane(a):
    current=best=a[0]
    for i in range(1,len(a)):
        current=max(a[i],current+a[i])
        best=max(best,current)
    return best`,
        [
            ["Classic", "print(kadane([-2,1,-3,4,-1,2,1,-5,4]))", "6"],
            ["Negative", "print(kadane([-5,-2,-3]))", "-2"],
            ["Positive", "print(kadane([1,2,3]))", "6"]
        ]
    ),

    topic("Stock Buy and Sell Problem",
        "Track the minimum earlier price to maximize one transaction's profit.",
        "O(n)", "O(1)",
        ["Track the lowest price", "Calculate profit at each price", "Keep the maximum profit"],
        `def profit(prices):
    minimum=float('inf')
    best=0
    for p in prices:
        minimum=min(minimum,p)
        best=max(best,p-minimum)
    return best`,
        [
            ["Profitable", "print(profit([7,1,5,3,6,4]))", "5"],
            ["Declining", "print(profit([7,6,4,3,1]))", "0"],
            ["Single", "print(profit([5]))", "0"]
        ]
    ),

    topic("Student Ranking System",
        "Sorting records supports academic ranking reports.",
        "O(n log n)", "O(n)",
        ["Store student records", "Sort by marks descending", "Assign sequential positions"],
        `def rank(students):
    ordered=sorted(students,key=lambda x:-x[1])
    return [(i+1,name,marks) for i,(name,marks) in enumerate(ordered)]`,
        [
            ["Three students", "print(rank([('Arun',85),('Priya',92),('Ravi',76)]))", "[(1, 'Priya', 92), (2, 'Arun', 85), (3, 'Ravi', 76)]"],
            ["Single", "print(rank([('A',90)]))", "[(1, 'A', 90)]"],
            ["Empty", "print(rank([]))", "[]"]
        ]
    ),

    topic("Task Scheduler",
        "A priority queue can organize tasks by priority.",
        "O(n log n)", "O(n)",
        ["Store task-priority pairs", "Build a heap", "Process the highest-priority task first"],
        `import heapq

def tasks(items):
    heap=[(priority,i,name) for i,(name,priority) in enumerate(items)]
    heapq.heapify(heap)
    return [heapq.heappop(heap)[2] for _ in range(len(heap))]`,
        [
            ["Tasks", "print(tasks([('Study',2),('Exam',1),('Project',3)]))", "['Exam', 'Study', 'Project']"],
            ["Equal priority", "print(tasks([('A',1),('B',1)]))", "['A', 'B']"],
            ["Empty", "print(tasks([]))", "[]"]
        ]
    ),

    topic("LRU Cache",
        "A least recently used cache removes the oldest recently accessed entry.",
        "O(1) expected per operation", "O(capacity)",
        ["Store entries in access order", "Move accessed entries to the end", "Remove the oldest entry when full"],
        `from collections import OrderedDict

class LRU:
    def __init__(self,capacity):
        self.capacity=capacity
        self.data=OrderedDict()

    def get(self,key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self,key,value):
        self.data[key]=value
        self.data.move_to_end(key)
        if len(self.data)>self.capacity:
            self.data.popitem(last=False)`,
        [
            ["Eviction", "c=LRU(2)\nc.put(1,10)\nc.put(2,20)\nc.put(3,30)\nprint(c.get(1))", "-1"],
            ["Access", "c=LRU(2)\nc.put(1,10)\nprint(c.get(1))", "10"],
            ["Recent entry", "c=LRU(2)\nc.put(1,10)\nc.put(2,20)\nc.get(1)\nc.put(3,30)\nprint(c.get(2))", "-1"]
        ]
    ),

    topic("Autocomplete System",
        "A trie can retrieve stored words sharing a prefix.",
        "O(L + S + output length)", "O(S + output length)",
        ["Find the prefix node", "Traverse descendant character nodes", "Collect completed words"],
        trie + `
def autocomplete(t,prefix):
    node=t.prefix(prefix)
    result=[]
    def visit(n,word):
        if '$' in n:
            result.append(word)
        for c in sorted(n):
            if c!='$':
                visit(n[c],word+c)
    if node is not None:
        visit(node,prefix)
    return result

def suggest(words,prefix):
    t=Trie()
    for word in words:
        t.insert(word)
    return autocomplete(t,prefix)
`,
        [
            ["Prefix app", "print(suggest(['apple','app','application','banana'],'app'))", "['app', 'apple', 'application']"],
            ["Prefix ca", "print(suggest(['cat','car','dog'],'ca'))", "['car', 'cat']"],
            ["Missing", "print(suggest(['python','java'],'sql'))", "[]"]
        ]
    )
], "Advanced");

// ==================================================
// EXPORT ALL 30 CHAPTERS
// ==================================================

export const dsaLessons = [
    ...chapter01,
    ...chapter02,
    ...chapter03,
    ...chapter04,
    ...chapter05,
    ...chapter06,
    ...chapter07,
    ...chapter08,
    ...chapter09,
    ...chapter10,
    ...chapter11,
    ...chapter12,
    ...chapter13,
    ...chapter14,
    ...chapter15,
    ...chapter16,
    ...chapter17,
    ...chapter18,
    ...chapter19,
    ...chapter20,
    ...chapter21,
    ...chapter22,
    ...chapter23,
    ...chapter24,
    ...chapter25,
    ...chapter26,
    ...chapter27,
    ...chapter28,
    ...chapter29,
    ...chapter30
];

export const dsaChapters = [
    ...new Set(dsaLessons.map(lesson => lesson.category))
];

export const dsaStatistics = {

    chapters: dsaChapters.length,

    lessons: dsaLessons.length,

    examples: dsaLessons.reduce(
        (total, lesson) => total + lesson.examples.length,
        0
    ),

    duplicateIds:
        dsaLessons.length -
        new Set(dsaLessons.map(lesson => lesson.id)).size
};

if (
    dsaStatistics.chapters !== 30 ||
    dsaStatistics.lessons !== 180 ||
    dsaStatistics.examples < 540 ||
    dsaStatistics.duplicateIds !== 0
) {
    throw new Error("DSA library validation failed.");
}
