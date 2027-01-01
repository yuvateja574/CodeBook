export default {

    // ============================
    // PYTHON BEGINNER
    // ============================

    "python-01": {

        introduction:
            "Build an expense tracker using lists, loops and functions.",

        requirements: [
            "Python 3",
            "VS Code or another text editor",
            "Basic Python knowledge"
        ],

        explanation: [
            "Create an empty list to store expenses.",
            "Create a function to accept and validate an expense.",
            "Append valid expenses to the list.",
            "Use sum() to calculate the total amount.",
            "Create a menu that repeats until the user exits."
        ],

        files: [
            {
                name: "expense_tracker.py",

                code: `expenses = []


def add_expense():
    try:
        amount = float(input("Enter expense amount: "))

        if amount <= 0:
            print("Enter a positive amount.")
            return

        expenses.append(amount)
        print("Expense added successfully.")

    except ValueError:
        print("Invalid amount.")


def show_expenses():
    if not expenses:
        print("No expenses recorded.")
        return

    print("\\nExpense History")

    for index, amount in enumerate(expenses, 1):
        print(f"{index}. Rs. {amount:.2f}")

    print(f"Total: Rs. {sum(expenses):.2f}")


while True:

    print("\\nEXPENSE TRACKER")
    print("1. Add expense")
    print("2. View expenses")
    print("3. Exit")

    choice = input("Enter choice: ")

    if choice == "1":
        add_expense()

    elif choice == "2":
        show_expenses()

    elif choice == "3":
        print("Goodbye!")
        break

    else:
        print("Invalid choice.")
`
            }
        ],

        commands: [
            "py -3.13 expense_tracker.py"
        ],

        output: `EXPENSE TRACKER
1. Add expense
2. View expenses
3. Exit

Enter choice: 1
Enter expense amount: 150
Expense added successfully.

Enter choice: 1
Enter expense amount: 200
Expense added successfully.

Enter choice: 2

Expense History
1. Rs. 150.00
2. Rs. 200.00
Total: Rs. 350.00`,

        challenges: [
            "Add expense categories.",
            "Add an option to remove expenses.",
            "Save expenses in a CSV file."
        ]
    },

    // ============================
    // PYTHON INTERMEDIATE
    // ============================

    "python-02": {

        introduction:
            "Create a student result system with persistent JSON storage.",

        requirements: [
            "Python 3",
            "Dictionaries",
            "File handling",
            "Functions"
        ],

        explanation: [
            "Store each student using a dictionary.",
            "Validate marks between 0 and 100.",
            "Calculate the average and corresponding grade.",
            "Write student records to a JSON file.",
            "Read the saved records when the program starts."
        ],

        files: [
            {
                name: "student_results.py",

                code: `import json
from pathlib import Path

FILE = Path(__file__).with_name("students.json")


def load_students():
    if FILE.exists():
        return json.loads(
            FILE.read_text(encoding="utf-8")
        )
    return []


def save_students(students):
    FILE.write_text(
        json.dumps(students, indent=4),
        encoding="utf-8"
    )


def calculate_grade(average):
    if average >= 90:
        return "A"
    elif average >= 75:
        return "B"
    elif average >= 60:
        return "C"
    elif average >= 40:
        return "D"
    return "F"


def add_student(students):
    name = input("Student name: ").strip()

    if not name:
        print("Name is required.")
        return

    try:
        marks = []

        for subject in ["Python", "Java", "SQL"]:
            mark = float(input(f"{subject} marks: "))

            if not 0 <= mark <= 100:
                print("Marks must be between 0 and 100.")
                return

            marks.append(mark)

        average = sum(marks) / len(marks)

        student = {
            "name": name,
            "marks": marks,
            "average": round(average, 2),
            "grade": calculate_grade(average)
        }

        students.append(student)
        save_students(students)

        print("Student saved successfully.")

    except ValueError:
        print("Enter valid numerical marks.")


def show_students(students):
    if not students:
        print("No student records.")
        return

    for student in students:
        print("\\nName:", student["name"])
        print("Marks:", student["marks"])
        print("Average:", student["average"])
        print("Grade:", student["grade"])


students = load_students()

while True:

    print("\\nSTUDENT RESULT SYSTEM")
    print("1. Add student")
    print("2. View results")
    print("3. Exit")

    choice = input("Enter choice: ")

    if choice == "1":
        add_student(students)

    elif choice == "2":
        show_students(students)

    elif choice == "3":
        break

    else:
        print("Invalid choice.")
`
            }
        ],

        commands: [
            "py -3.13 student_results.py"
        ],

        output: `Student name: Alex
Python marks: 95
Java marks: 85
SQL marks: 90

Student saved successfully.

Name: Alex
Marks: [95.0, 85.0, 90.0]
Average: 90.0
Grade: A`,

        challenges: [
            "Add unique student IDs.",
            "Implement student record searching.",
            "Add update and delete operations.",
            "Generate subject-wise result reports."
        ]
    },

    // ============================
    // PYTHON ADVANCED
    // ============================

    "python-03": {

        introduction:
            "Build an object-oriented library manager with SQLite.",

        requirements: [
            "Python 3",
            "Classes and objects",
            "SQLite",
            "Exception handling"
        ],

        explanation: [
            "Create a Book class to represent a book.",
            "Create a Library class for database operations.",
            "Initialize the SQLite books table.",
            "Implement adding and displaying books.",
            "Implement borrowing and returning books.",
            "Save every successful operation in the database."
        ],

        files: [
            {
                name: "library_manager.py",

                code: `import sqlite3
from pathlib import Path


class Book:

    def __init__(self, title, author):
        self.title = title
        self.author = author


class Library:

    def __init__(self):
        database = Path(__file__).with_name(
            "library.db"
        )

        self.connection = sqlite3.connect(database)

        self.connection.execute("""
            CREATE TABLE IF NOT EXISTS books (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                author TEXT NOT NULL,
                borrowed INTEGER DEFAULT 0
            )
        """)

        self.connection.commit()

    def add_book(self, book):

        with self.connection:
            self.connection.execute(
                "INSERT INTO books (title, author) VALUES (?, ?)",
                (book.title, book.author)
            )

        print("Book added.")

    def show_books(self):

        books = self.connection.execute(
            "SELECT id, title, author, borrowed FROM books"
        ).fetchall()

        if not books:
            print("Library is empty.")
            return

        for book in books:

            status = "Borrowed" if book[3] else "Available"

            print(
                book[0],
                book[1],
                book[2],
                status,
                sep=" | "
            )

    def update_status(self, book_id, borrowed):

        with self.connection:
            cursor = self.connection.execute(
                """
                UPDATE books
                SET borrowed = ?
                WHERE id = ? AND borrowed != ?
                """,
                (borrowed, book_id, borrowed)
            )

        if cursor.rowcount == 0:
            print("Book not found or status unchanged.")
        else:
            print("Book status updated.")

    def close(self):
        self.connection.close()


library = Library()

try:

    while True:

        print("\\nLIBRARY MANAGEMENT")
        print("1. Add book")
        print("2. Show books")
        print("3. Borrow book")
        print("4. Return book")
        print("5. Exit")

        choice = input("Enter choice: ")

        if choice == "1":

            title = input("Book title: ").strip()
            author = input("Author: ").strip()

            if title and author:
                library.add_book(Book(title, author))
            else:
                print("Title and author are required.")

        elif choice == "2":

            library.show_books()

        elif choice in ["3", "4"]:

            try:
                book_id = int(input("Book ID: "))

                library.update_status(
                    book_id,
                    1 if choice == "3" else 0
                )

            except ValueError:
                print("Invalid book ID.")

        elif choice == "5":
            break

        else:
            print("Invalid choice.")

finally:
    library.close()
`
            }
        ],

        commands: [
            "py -3.13 library_manager.py"
        ],

        output: `Book title: Learning Python
Author: Sample Author
Book added.

1 | Learning Python | Sample Author | Available

Book ID: 1
Book status updated.

1 | Learning Python | Sample Author | Borrowed`,

        challenges: [
            "Add book searching.",
            "Create a separate borrower table.",
            "Record borrowing and return dates.",
            "Create a Tkinter graphical interface."
        ]
    }
};