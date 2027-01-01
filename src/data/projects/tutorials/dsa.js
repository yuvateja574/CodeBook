// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "dsa-01": {
        "introduction": "Visualize bubble sort and selection sort as each pass updates an array.",
        "requirements": [
            "Python 3",
            "Lists",
            "Sorting algorithms"
        ],
        "explanation": [
            "Use independent copies of the same unsorted list.",
            "For bubble sort, swap adjacent values when they are out of order.",
            "For selection sort, locate the minimum and swap it to the next position.",
            "Print the array after each pass and compare the final results."
        ],
        "files": [
            {
                "name": "sorting_visualizer.py",
                "code": "def bubble_sort(values):\n    a = values.copy()\n    for end in range(len(a) - 1, 0, -1):\n        swapped = False\n        for i in range(end):\n            if a[i] > a[i + 1]:\n                a[i], a[i + 1] = a[i + 1], a[i]\n                swapped = True\n        print(\"Bubble pass:\", a)\n        if not swapped:\n            break\n    return a\n\n\ndef selection_sort(values):\n    a = values.copy()\n    for i in range(len(a) - 1):\n        smallest = i\n        for j in range(i + 1, len(a)):\n            if a[j] < a[smallest]:\n                smallest = j\n        a[i], a[smallest] = a[smallest], a[i]\n        print(\"Selection pass:\", a)\n    return a\n\n\nvalues = [5, 1, 4, 2, 8]\nprint(\"Original:\", values)\nprint(\"Bubble result:\", bubble_sort(values))\nprint(\"Selection result:\", selection_sort(values))\n"
            }
        ],
        "commands": [
            "py -3.13 sorting_visualizer.py"
        ],
        "output": "Original: [5, 1, 4, 2, 8]\nBubble pass: [1, 4, 2, 5, 8]\nBubble pass: [1, 2, 4, 5, 8]\nBubble pass: [1, 2, 4, 5, 8]\nBubble result: [1, 2, 4, 5, 8]\nSelection sort also finishes at [1, 2, 4, 5, 8].",
        "challenges": [
            "Count comparisons and swaps.",
            "Add insertion sort.",
            "Compare sorting on an already sorted list."
        ]
    },
    "dsa-02": {
        "introduction": "Simulate a text editor with undo and redo stacks.",
        "requirements": [
            "Python 3",
            "Stacks",
            "Classes"
        ],
        "explanation": [
            "Keep the current text and two stacks of previous states.",
            "Before an edit, push the old text to the undo stack.",
            "For undo, transfer the current state into the redo stack.",
            "For redo, perform the reverse operation.",
            "Clear redo history when a new edit is made."
        ],
        "files": [
            {
                "name": "undo_redo.py",
                "code": "class Editor:\n    def __init__(self):\n        self.text = \"\"\n        self.undo_stack = []\n        self.redo_stack = []\n\n    def edit(self, new_text):\n        self.undo_stack.append(self.text)\n        self.text = new_text\n        self.redo_stack.clear()\n\n    def undo(self):\n        if self.undo_stack:\n            self.redo_stack.append(self.text)\n            self.text = self.undo_stack.pop()\n        else:\n            print(\"Nothing to undo.\")\n\n    def redo(self):\n        if self.redo_stack:\n            self.undo_stack.append(self.text)\n            self.text = self.redo_stack.pop()\n        else:\n            print(\"Nothing to redo.\")\n\n\neditor = Editor()\n\nwhile True:\n    print(\"\\n1. Edit text  2. Undo  3. Redo  4. Show  5. Exit\")\n    choice = input(\"Choice: \").strip()\n    if choice == \"1\":\n        editor.edit(input(\"New text: \"))\n    elif choice == \"2\":\n        editor.undo()\n    elif choice == \"3\":\n        editor.redo()\n    elif choice == \"4\":\n        print(\"Current text:\", editor.text)\n    elif choice == \"5\":\n        break\n    else:\n        print(\"Invalid choice.\")\n"
            }
        ],
        "commands": [
            "py -3.13 undo_redo.py"
        ],
        "output": "Edit: Hello\nEdit: Hello world\nUndo, then Show: Current text: Hello\nRedo, then Show: Current text: Hello world",
        "challenges": [
            "Limit undo history to 100 states.",
            "Implement append operations.",
            "Track edit timestamps."
        ]
    },
    "dsa-03": {
        "introduction": "Find the shortest route between fictional campus locations using BFS and Dijkstra.",
        "requirements": [
            "Python 3",
            "Graphs and queues",
            "Priority queues"
        ],
        "explanation": [
            "Represent the fictional map as a weighted adjacency list.",
            "Run BFS to minimize the number of edges.",
            "Run Dijkstra using a min-heap to minimize total nonnegative distance.",
            "Track predecessors or paths and print both routes.",
            "Compare the routes and explain why they can differ."
        ],
        "files": [
            {
                "name": "campus_routes.py",
                "code": "from collections import deque\nfrom heapq import heappush, heappop\n\ngraph = {\n    \"Gate\": [(\"Library\", 5), (\"Cafe\", 1)],\n    \"Library\": [(\"Gate\", 5), (\"Lab\", 5)],\n    \"Cafe\": [(\"Gate\", 1), (\"Hall\", 1)],\n    \"Hall\": [(\"Cafe\", 1), (\"Lab\", 1)],\n    \"Lab\": [(\"Library\", 5), (\"Hall\", 1)]\n}\n\n\ndef bfs(start, goal):\n    queue = deque([(start, [start])])\n    visited = {start}\n    while queue:\n        node, path = queue.popleft()\n        if node == goal:\n            return path\n        for neighbour, _ in graph[node]:\n            if neighbour not in visited:\n                visited.add(neighbour)\n                queue.append((neighbour, path + [neighbour]))\n    return None\n\n\ndef dijkstra(start, goal):\n    heap = [(0, start, [start])]\n    best = {start: 0}\n    while heap:\n        distance, node, path = heappop(heap)\n        if distance != best[node]:\n            continue\n        if node == goal:\n            return distance, path\n        for neighbour, weight in graph[node]:\n            candidate = distance + weight\n            if candidate < best.get(neighbour, float(\"inf\")):\n                best[neighbour] = candidate\n                heappush(heap, (candidate, neighbour, path + [neighbour]))\n    return None\n\n\nstart, goal = \"Gate\", \"Lab\"\nhops = bfs(start, goal)\nshortest = dijkstra(start, goal)\nprint(\"Fewest edges:\", \" -> \".join(hops) if hops else \"No route\")\nif shortest:\n    distance, path = shortest\n    print(\"Shortest distance:\", \" -> \".join(path))\n    print(\"Total distance:\", distance)\nelse:\n    print(\"No route\")\n"
            }
        ],
        "commands": [
            "py -3.13 campus_routes.py"
        ],
        "output": "Fewest edges: Gate -> Library -> Lab\nShortest distance: Gate -> Cafe -> Hall -> Lab\nTotal distance: 3",
        "challenges": [
            "Ask for start and goal nodes.",
            "Handle disconnected locations.",
            "Compare the running time of the two algorithms."
        ]
    }
};
