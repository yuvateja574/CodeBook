const test = (name,input,expected) => ({name,input,expected});

export const testLanguages = ["Python","JavaScript","SQL"];

export const testingChallenges = {
    Python:[
        {
            title:"Add two integers",
            instruction:"Read two integers from separate input lines and print their sum.",
            code:"a = int(input())\nb = int(input())\nprint(a + b)",
            cases:[test("Positive numbers","10\n20","30"),test("Negative and positive","-4\n9","5"),test("Zeros","0\n0","0")]
        },
        {
            title:"Even or odd",
            instruction:"Read one integer. Print Even when divisible by 2; otherwise print Odd.",
            code:'n = int(input())\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
            cases:[test("Even","12","Even"),test("Odd","7","Odd"),test("Zero","0","Even")]
        },
        {
            title:"Factorial",
            instruction:"Read a non-negative integer and print its factorial.",
            code:"n = int(input())\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)",
            cases:[test("Five","5","120"),test("Zero","0","1"),test("Three","3","6")]
        }
    ],
    JavaScript:[
        {
            title:"Add two integers",
            instruction:"The input array contains the input lines as strings. Convert the first two lines to numbers and print their sum.",
            code:"var a = Number(input[0]);\nvar b = Number(input[1]);\nconsole.log(a + b);",
            cases:[test("Positive numbers","10\n20","30"),test("Negative and positive","-4\n9","5"),test("Zeros","0\n0","0")]
        },
        {
            title:"Sum a list",
            instruction:"Convert every input line to a number and print their total.",
            code:"var total = 0;\nfor (var i = 0; i < input.length; i++) {\n    total += Number(input[i]);\n}\nconsole.log(total);",
            cases:[test("Three values","1\n2\n3","6"),test("Negative value","-5\n10","5"),test("Single value","42","42")]
        },
        {
            title:"Largest number",
            instruction:"Print the greatest of three numbers supplied in the input array.",
            code:"var a = Number(input[0]);\nvar b = Number(input[1]);\nvar c = Number(input[2]);\nconsole.log(Math.max(a, b, c));",
            cases:[test("Increasing","1\n7\n9","9"),test("All negative","-8\n-1\n-3","-1"),test("Equal values","5\n5\n5","5")]
        }
    ],
    SQL:[
        {
            title:"Filter students by marks",
            instruction:"Select name and marks for students with at least 80 marks. Sort by id to make the result deterministic.",
            code:"SELECT name, marks\nFROM students\nWHERE marks >= 80\nORDER BY id;",
            cases:[
                test("Initial table","","name | marks\nAsha | 82\nRavi | 91\n(2 rows)"),
                test("New student","INSERT INTO students VALUES (4, 'Nila', 88);","name | marks\nAsha | 82\nRavi | 91\nNila | 88\n(3 rows)"),
                test("No matching rows","UPDATE students SET marks = 50;","name | marks\n(0 rows)")
            ]
        },
        {
            title:"Count students",
            instruction:"Return the number of students in a column named total.",
            code:"SELECT COUNT(*) AS total\nFROM students;",
            cases:[
                test("Initial table","","total\n3\n(1 rows)"),
                test("New student","INSERT INTO students VALUES (4, 'Nila', 88);","total\n4\n(1 rows)"),
                test("Remove one","DELETE FROM students WHERE id = 1;","total\n2\n(1 rows)")
            ]
        },
        {
            title:"Highest marks",
            instruction:"Return the highest mark in the students table as highest.",
            code:"SELECT MAX(marks) AS highest\nFROM students;",
            cases:[
                test("Initial table","","highest\n91\n(1 rows)"),
                test("Higher score","UPDATE students SET marks = 98 WHERE id = 1;","highest\n98\n(1 rows)"),
                test("No students","DELETE FROM students;","highest\nNULL\n(1 rows)")
            ]
        }
    ]
};
