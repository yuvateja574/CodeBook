// One original practical interview exercise per subject. These are self-review tasks,
// not executable code or an automated grader.
const tasks = [
    ["Python","Remove duplicates while preserving order","Write a function returning a list of distinct integers in the order in which they first occur.","unique_order([3, 1, 3, 2, 1]) → [3, 1, 2]",
        "def unique_order(values):\n    seen = set()\n    result = []\n    for value in values:\n        if value not in seen:\n            seen.add(value)\n            result.append(value)\n    return result\n\nprint(unique_order([3, 1, 3, 2, 1]))",
        "The set gives average constant-time membership tests; the list preserves order. Average O(n) time and O(n) additional space."],
    ["C","Find the largest number","Implement max_value for a nonempty array of integers. Handle negative values correctly.","For {-8, -3, -10}, return -3.",
        "int max_value(const int a[], int n) {\n    int best = a[0]; /* n is at least 1 */\n    for (int i = 1; i < n; ++i) {\n        if (a[i] > best) best = a[i];\n    }\n    return best;\n}",
        "Initialize from the first element, not zero. The caller must provide a valid nonempty array and correct length. O(n) time, O(1) extra space."],
    ["C++","Count frequencies","Return the frequency of each integer in a vector using an associative container.","For {4, 2, 4}, counts are 4:2 and 2:1.",
        "#include <vector>\n#include <unordered_map>\n\nstd::unordered_map<int, int> frequencies(const std::vector<int>& values) {\n    std::unordered_map<int, int> result;\n    for (int v : values) ++result[v];\n    return result;\n}",
        "operator[] value-initializes missing int values to zero. The hash table provides expected O(n) time; iteration order is unspecified."],
    ["Java","Reverse a string","Implement a method that reverses a non-null string using a standard class.","reverse(\"CodeBook\") → \"kooBedoC\"",
        "static String reverse(String input) {\n    return new StringBuilder(input).reverse().toString();\n}",
        "StringBuilder supports mutable string operations. Its reverse method handles surrogate pairs, but does not promise grapheme-cluster-aware reversal."],
    ["HTML","Accessible sign-in form","Build a form with a labeled email field and submit button. Do not connect it to a real authentication service.","The email field has a visible label and browser email validation.",
        '<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required>\n  <button type="submit">Continue</button>\n</form>',
        "The label's for matches the input's id. The type and required attributes support browser validation. This example is markup only, not authentication."],
    ["CSS","Responsive card grid","Use CSS Grid to display three columns on wide screens, one column at 600px or below.","Each card takes equal flexible width; the mobile layout stacks them.",
        ".cards {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .cards { grid-template-columns: 1fr; }\n}",
        "minmax(0,1fr) allows tracks to shrink. The media query changes only the column arrangement; content still needs appropriate wrapping."],
    ["JavaScript","Filter and transform numbers","Return the squares of even numbers in an array, without modifying the original array.","evenSquares([1, 2, 3, 4]) → [4, 16]",
        "function evenSquares(numbers) {\n    return numbers.filter(function(n) {\n        return n % 2 === 0;\n    }).map(function(n) {\n        return n * n;\n    });\n}",
        "filter selects even numbers, then map creates a new array of squares. This version uses ES5-compatible functions."],
    ["React","Controlled search input","Create a component that stores the input value and displays it in a paragraph.","Typing 'React' displays 'React' immediately.",
        'import { useState } from "react";\n\nexport default function SearchBox() {\n  const [query, setQuery] = useState("");\n  return (\n    <div>\n      <label>Search <input value={query}\n        onChange={e => setQuery(e.target.value)} /></label>\n      <p>{query}</p>\n    </div>\n  );\n}',
        "The input is controlled: its value comes from React state, and onChange synchronizes user edits."],
    ["SQL","Department totals","Given employees(id, department, salary), find departments with at least three employees and their average salary.","Return department, employee_count and avg_salary.",
        "SELECT department,\n       COUNT(*) AS employee_count,\n       AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING COUNT(*) >= 3\nORDER BY department;",
        "GROUP BY groups employees; HAVING filters the resulting groups. AVG ignores NULL salary values."],
    ["DSA","Binary search","Write Python code for iterative binary search. Return a matching index, or -1 if the target is absent. Assume ascending sorted input.","binary_search([2, 5, 8, 11], 8) → 2",
        "def binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if a[mid] == target:\n            return mid\n        if a[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1",
        "Each iteration halves the remaining search interval. O(log n) time and O(1) auxiliary space."],
    ["AI & ML","Evaluate classification metrics","A classifier has 36 true positives, 9 false positives and 12 false negatives. Calculate precision, recall and F1.","Report precision, recall and F1 rounded to three decimal places.",
        "tp, fp, fn = 36, 9, 12\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nprint(round(precision, 3), round(recall, 3), round(f1, 3))",
        "Precision = 0.800, recall = 0.750, F1 ≈ 0.774. These denominators are nonzero for the supplied data."],
    ["Git","Create a feature branch","In an existing repository with a clean working tree, create and switch to a local branch called feature-notes. Describe how to verify the branch.","The current branch should be feature-notes.",
        "git status\ngit switch -c feature-notes\ngit branch --show-current",
        "git status lets you inspect local changes before starting. switch -c creates and switches to a new branch. The final command displays its name. These commands are examples; this page does not run them."]
];

export const interviewTasks = Object.freeze(tasks.map(([subject,title,prompt,example,solution,explanation],index)=>
    Object.freeze({id:"task-"+(index+1),subject,title,prompt,example,solution,explanation})
));
