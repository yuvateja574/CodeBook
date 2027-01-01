export default {

    // ==========================
    // C++ BEGINNER
    // ==========================

    "cpp-01": {

        introduction:
            "Build an object-oriented student grade calculator.",

        requirements: [
            "C++ compiler (G++)",
            "Classes and objects",
            "Arrays",
            "Conditional statements"
        ],

        explanation: [
            "Create a Student class.",
            "Declare student name and marks.",
            "Accept marks using a member function.",
            "Calculate the average.",
            "Generate and display the final grade."
        ],

        files: [
            {
                name: "grade_calculator.cpp",

                code: String.raw`#include <iostream>
#include <string>
#include <iomanip>

using namespace std;

class Student {

private:

    string name;
    double marks[3];

public:

    bool input() {

        cout << "Student name: ";
        getline(cin, name);

        if (name.empty())
            return false;

        for (int i = 0; i < 3; i++) {

            cout << "Subject " << i + 1 << " marks: ";

            if (!(cin >> marks[i]))
                return false;

            if (!(marks[i] >= 0 && marks[i] <= 100))
                return false;
        }

        return true;
    }

    double average() const {

        double total = 0;

        for (double mark : marks)
            total += mark;

        return total / 3;
    }

    char grade() const {

        double value = average();

        if (value >= 90) return 'A';
        if (value >= 75) return 'B';
        if (value >= 60) return 'C';
        if (value >= 40) return 'D';

        return 'F';
    }

    void display() const {

        cout << "\nSTUDENT REPORT\n";
        cout << "Name: " << name << endl;

        cout << fixed << setprecision(2);

        cout << "Average: " << average() << endl;
        cout << "Grade: " << grade() << endl;
    }
};

int main() {

    Student student;

    if (!student.input()) {
        cout << "Invalid student information." << endl;
        return 1;
    }

    student.display();

    return 0;
}
`
            }
        ],

        commands: [
            "g++ grade_calculator.cpp -o grade_calculator.exe",
            ".\\grade_calculator.exe"
        ],

        output: `Student name: Alex
Subject 1 marks: 95
Subject 2 marks: 85
Subject 3 marks: 90

STUDENT REPORT
Name: Alex
Average: 90.00
Grade: A`,

        challenges: [
            "Allow multiple student records.",
            "Calculate subject-wise averages.",
            "Save report cards to a file."
        ]
    },

    // ==========================
    // C++ INTERMEDIATE
    // ==========================

    "cpp-02": {

        introduction:
            "Manage a collection of books using classes and vectors.",

        requirements: [
            "Object-oriented programming",
            "Vectors",
            "Strings",
            "Member functions"
        ],

        explanation: [
            "Create a Book class to represent individual books.",
            "Create a Library class containing a vector of books.",
            "Add books with unique IDs.",
            "Search books by title.",
            "Implement borrowing and returning operations."
        ],

        files: [
            {
                name: "library.cpp",

                code: String.raw`#include <iostream>
#include <vector>
#include <string>

using namespace std;

class Book {

public:

    int id;
    string title;
    bool borrowed;

    Book(int id, string title) {

        this->id = id;
        this->title = title;
        borrowed = false;
    }

    void display() const {

        cout << id << " | "
             << title << " | "
             << (borrowed ? "Borrowed" : "Available")
             << endl;
    }
};

class Library {

private:

    vector<Book> books;

    Book *findBook(int id) {

        for (auto &book : books) {

            if (book.id == id)
                return &book;
        }

        return nullptr;
    }

public:

    void addBook(int id, const string &title) {

        if (
            id <= 0 ||
            title.empty() ||
            findBook(id)
        ) {
            cout << "Invalid or duplicate book." << endl;
            return;
        }

        books.emplace_back(id, title);

        cout << "Book added." << endl;
    }

    void displayBooks() const {

        if (books.empty())
            cout << "Library is empty." << endl;

        for (const auto &book : books)
            book.display();
    }

    void search(const string &query) const {

        bool found = false;

        for (const auto &book : books) {

            if (book.title.find(query) != string::npos) {
                book.display();
                found = true;
            }
        }

        if (!found)
            cout << "No matching books." << endl;
    }

    void updateStatus(int id, bool borrowed) {

        Book *book = findBook(id);

        if (!book) {
            cout << "Book not found." << endl;
            return;
        }

        if (book->borrowed == borrowed) {
            cout << "Book status unchanged." << endl;
            return;
        }

        book->borrowed = borrowed;

        cout << "Book status updated." << endl;
    }
};

int main() {

    Library library;

    int choice, id;
    string title;

    while (true) {

        cout << "\nLIBRARY MANAGEMENT\n";
        cout << "1. Add book\n";
        cout << "2. Display books\n";
        cout << "3. Search books\n";
        cout << "4. Borrow book\n";
        cout << "5. Return book\n";
        cout << "6. Exit\n";

        cout << "Enter choice: ";

        if (!(cin >> choice))
            return 1;

        if (choice == 6)
            break;

        switch (choice) {

            case 1:

                cout << "Book ID: ";

                if (!(cin >> id))
                    return 1;

                cout << "Book title: ";
                getline(cin >> ws, title);

                library.addBook(id, title);
                break;

            case 2:

                library.displayBooks();
                break;

            case 3:

                cout << "Search title: ";
                getline(cin >> ws, title);

                library.search(title);
                break;

            case 4:
            case 5:

                cout << "Book ID: ";

                if (!(cin >> id))
                    return 1;

                library.updateStatus(
                    id,
                    choice == 4
                );

                break;

            default:

                cout << "Invalid choice.\n";
        }
    }

    return 0;
}
`
            }
        ],

        commands: [
            "g++ library.cpp -o library.exe",
            ".\\library.exe"
        ],

        output: `Book ID: 101
Book title: Learning C++
Book added.

101 | Learning C++ | Available

Book ID: 101
Book status updated.

101 | Learning C++ | Borrowed`,

        challenges: [
            "Add author information.",
            "Save books using file handling.",
            "Implement case-insensitive searching.",
            "Add borrower records."
        ]
    },

    // ==========================
    // C++ ADVANCED
    // ==========================

    "cpp-03": {

        introduction:
            "Simulate priority-based task scheduling using the C++ STL.",

        requirements: [
            "Structures",
            "Priority queues",
            "STL containers",
            "Custom comparators"
        ],

        explanation: [
            "Define a Task structure containing name and priority.",
            "Create a custom comparator for task ordering.",
            "Store tasks inside a priority queue.",
            "Execute higher-priority tasks first.",
            "Use insertion order when two tasks have equal priority."
        ],

        files: [
            {
                name: "task_scheduler.cpp",

                code: String.raw`#include <iostream>
#include <queue>
#include <vector>
#include <string>

using namespace std;

struct Task {

    string name;
    int priority;
    int order;
};

struct CompareTask {

    bool operator()(
        const Task &a,
        const Task &b
    ) const {

        if (a.priority == b.priority)
            return a.order > b.order;

        return a.priority < b.priority;
    }
};

class TaskScheduler {

private:

    priority_queue<
        Task,
        vector<Task>,
        CompareTask
    > tasks;

    int nextOrder = 0;

public:

    void addTask(
        const string &name,
        int priority
    ) {

        if (name.empty() || priority < 1 || priority > 10) {
            cout << "Invalid task." << endl;
            return;
        }

        tasks.push({
            name,
            priority,
            nextOrder++
        });

        cout << "Task added." << endl;
    }

    void executeNext() {

        if (tasks.empty()) {
            cout << "No pending tasks." << endl;
            return;
        }

        Task current = tasks.top();

        tasks.pop();

        cout << "Simulated execution: "
             << current.name
             << " | Priority: "
             << current.priority
             << endl;
    }

    void executeAll() {

        while (!tasks.empty())
            executeNext();

        cout << "All tasks processed." << endl;
    }
};

int main() {

    TaskScheduler scheduler;

    int choice, priority;
    string name;

    while (true) {

        cout << "\nTASK SCHEDULER\n";
        cout << "1. Add task\n";
        cout << "2. Execute next task\n";
        cout << "3. Execute all tasks\n";
        cout << "4. Exit\n";

        cout << "Enter choice: ";

        if (!(cin >> choice))
            return 1;

        switch (choice) {

            case 1:

                cout << "Task name: ";
                getline(cin >> ws, name);

                cout << "Priority (1-10): ";

                if (!(cin >> priority))
                    return 1;

                scheduler.addTask(name, priority);

                break;

            case 2:

                scheduler.executeNext();
                break;

            case 3:

                scheduler.executeAll();
                break;

            case 4:

                return 0;

            default:

                cout << "Invalid choice." << endl;
        }
    }
}
`
            }
        ],

        commands: [
            "g++ task_scheduler.cpp -o task_scheduler.exe",
            ".\\task_scheduler.exe"
        ],

        output: `Task name: Write notes
Priority (1-10): 3
Task added.

Task name: Complete assignment
Priority (1-10): 8
Task added.

Simulated execution: Complete assignment | Priority: 8
Simulated execution: Write notes | Priority: 3
All tasks processed.`,

        challenges: [
            "Add task execution duration.",
            "Calculate simulated waiting times.",
            "Implement a round-robin scheduling simulator."
        ]
    }
};