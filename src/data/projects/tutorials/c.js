export default {

    // ==========================
    // C BEGINNER
    // ==========================

    "c-01": {

        introduction:
            "Build a menu-driven scientific calculator using C functions.",

        requirements: [
            "C compiler (GCC)",
            "Operators",
            "Switch statements",
            "Functions"
        ],

        explanation: [
            "Create a menu for mathematical operations.",
            "Read the selected operation and input numbers.",
            "Use functions and switch statements.",
            "Handle division by zero and invalid square roots.",
            "Display the calculated result."
        ],

        files: [
            {
                name: "calculator.c",

                code: String.raw`#include <stdio.h>
#include <math.h>

double add(double a, double b) {
    return a + b;
}

double subtract(double a, double b) {
    return a - b;
}

double multiply(double a, double b) {
    return a * b;
}

int main(void) {

    int choice;
    double a, b, result;

    while (1) {

        printf("\nSCIENTIFIC CALCULATOR\n");
        printf("1. Addition\n");
        printf("2. Subtraction\n");
        printf("3. Multiplication\n");
        printf("4. Division\n");
        printf("5. Power\n");
        printf("6. Square root\n");
        printf("7. Exit\n");

        printf("Enter choice: ");

        if (scanf("%d", &choice) != 1) {
            printf("Invalid input.\n");
            return 1;
        }

        if (choice == 7)
            break;

        if (choice < 1 || choice > 6) {
            printf("Invalid choice.\n");
            continue;
        }

        printf("Enter first number: ");

        if (scanf("%lf", &a) != 1) {
            printf("Invalid number.\n");
            return 1;
        }

        if (choice != 6) {

            printf("Enter second number: ");

            if (scanf("%lf", &b) != 1) {
                printf("Invalid number.\n");
                return 1;
            }
        }

        switch (choice) {

            case 1:
                result = add(a, b);
                break;

            case 2:
                result = subtract(a, b);
                break;

            case 3:
                result = multiply(a, b);
                break;

            case 4:

                if (b == 0) {
                    printf("Cannot divide by zero.\n");
                    continue;
                }

                result = a / b;
                break;

            case 5:
                result = pow(a, b);
                break;

            case 6:

                if (a < 0) {
                    printf("Invalid square root.\n");
                    continue;
                }

                result = sqrt(a);
                break;

            default:
                continue;
        }

        if (!isfinite(result)) {
            printf("Result is undefined or too large.\n");
        } else {
            printf("Result: %.2f\n", result);
        }
    }

    return 0;
}
`
            }
        ],

        commands: [
            "gcc calculator.c -o calculator.exe -lm",
            ".\\calculator.exe"
        ],

        output: `SCIENTIFIC CALCULATOR
Enter choice: 5
Enter first number: 2
Enter second number: 3
Result: 8.00`,

        challenges: [
            "Add percentage calculation.",
            "Add logarithmic functions.",
            "Add calculation history."
        ]
    },

    // ==========================
    // C INTERMEDIATE
    // ==========================

    "c-02": {

        introduction:
            "Manage student records using structures and arrays.",

        requirements: [
            "Structures",
            "Arrays",
            "Loops",
            "Functions"
        ],

        explanation: [
            "Define a Student structure.",
            "Store student records in an array.",
            "Use unique student IDs.",
            "Search for students using their IDs.",
            "Update student marks and display records."
        ],

        files: [
            {
                name: "student_records.c",

                code: String.raw`#include <stdio.h>

#define MAX_STUDENTS 100

typedef struct {
    int id;
    char name[50];
    float marks;
} Student;

Student students[MAX_STUDENTS];
int count = 0;

int findStudent(int id) {

    for (int i = 0; i < count; i++) {

        if (students[i].id == id)
            return i;
    }

    return -1;
}

void displayStudent(Student student) {

    printf("\nID: %d\n", student.id);
    printf("Name: %s\n", student.name);
    printf("Marks: %.2f\n", student.marks);
}

int main(void) {

    int choice, id, index;
    float marks;

    while (1) {

        printf("\nSTUDENT RECORD SYSTEM\n");
        printf("1. Add student\n");
        printf("2. View all students\n");
        printf("3. Search student\n");
        printf("4. Update marks\n");
        printf("5. Exit\n");

        printf("Enter choice: ");

        if (scanf("%d", &choice) != 1)
            return 1;

        if (choice == 5)
            break;

        switch (choice) {

            case 1: {

                if (count >= MAX_STUDENTS) {
                    printf("Storage is full.\n");
                    break;
                }

                Student student;

                printf("Enter ID: ");

                if (scanf("%d", &student.id) != 1)
                    return 1;

                if (
                    student.id <= 0 ||
                    findStudent(student.id) != -1
                ) {
                    printf("Invalid or duplicate ID.\n");
                    break;
                }

                printf("Enter name: ");

                if (scanf(" %49[^\n]", student.name) != 1)
                    return 1;

                printf("Enter marks: ");

                if (scanf("%f", &student.marks) != 1)
                    return 1;

                if (
                    !(student.marks >= 0 &&
                      student.marks <= 100)
                ) {
                    printf("Invalid marks.\n");
                    break;
                }

                students[count++] = student;

                printf("Student added successfully.\n");

                break;
            }

            case 2:

                if (count == 0)
                    printf("No records found.\n");

                for (int i = 0; i < count; i++)
                    displayStudent(students[i]);

                break;

            case 3:

                printf("Enter student ID: ");

                if (scanf("%d", &id) != 1)
                    return 1;

                index = findStudent(id);

                if (index == -1)
                    printf("Student not found.\n");
                else
                    displayStudent(students[index]);

                break;

            case 4:

                printf("Enter student ID: ");

                if (scanf("%d", &id) != 1)
                    return 1;

                index = findStudent(id);

                if (index == -1) {
                    printf("Student not found.\n");
                    break;
                }

                printf("Enter new marks: ");

                if (scanf("%f", &marks) != 1)
                    return 1;

                if (marks >= 0 && marks <= 100) {
                    students[index].marks = marks;
                    printf("Marks updated.\n");
                } else {
                    printf("Invalid marks.\n");
                }

                break;

            default:
                printf("Invalid choice.\n");
        }
    }

    return 0;
}
`
            }
        ],

        commands: [
            "gcc student_records.c -o student_records.exe",
            ".\\student_records.exe"
        ],

        output: `Enter choice: 1
Enter ID: 101
Enter name: Alex
Enter marks: 89
Student added successfully.

Enter choice: 2

ID: 101
Name: Alex
Marks: 89.00`,

        challenges: [
            "Add student deletion.",
            "Sort students by marks.",
            "Save records using file handling."
        ]
    },

    // ==========================
    // C ADVANCED
    // ==========================

    "c-03": {

        introduction:
            "Create a persistent product inventory using C file handling.",

        requirements: [
            "Structures",
            "Pointers",
            "File handling",
            "Arrays"
        ],

        explanation: [
            "Define a product structure containing ID, name and quantity.",
            "Load existing inventory from a text file.",
            "Allow users to add products.",
            "Search and update stock quantities.",
            "Save the inventory after every modification."
        ],

        files: [
            {
                name: "inventory.c",

                code: String.raw`#include <stdio.h>
#include <errno.h>

#define MAX_PRODUCTS 100
#define FILE_NAME "inventory.txt"

typedef struct {
    int id;
    char name[40];
    int quantity;
} Product;

Product products[MAX_PRODUCTS];
int count = 0;

Product *findProduct(int id) {

    for (int i = 0; i < count; i++) {

        if (products[i].id == id)
            return &products[i];
    }

    return NULL;
}

int loadInventory(void) {

    FILE *file = fopen(FILE_NAME, "r");

    if (file == NULL)
        return errno == ENOENT;

    Product product;

    while (1) {

        int read = fscanf(
            file,
            "%d %39s %d",
            &product.id,
            product.name,
            &product.quantity
        );

        if (read == EOF)
            break;

        if (
            read != 3 ||
            count >= MAX_PRODUCTS ||
            product.id <= 0 ||
            product.quantity < 0 ||
            findProduct(product.id) != NULL
        ) {
            fclose(file);
            return 0;
        }

        products[count++] = product;
    }

    int success = !ferror(file);

    fclose(file);

    return success;
}

int saveInventory(void) {

    FILE *file = fopen(FILE_NAME, "w");

    if (file == NULL)
        return 0;

    for (int i = 0; i < count; i++) {

        if (fprintf(
            file,
            "%d %s %d\n",
            products[i].id,
            products[i].name,
            products[i].quantity
        ) < 0) {

            fclose(file);
            return 0;
        }
    }

    return fclose(file) == 0;
}

int main(void) {

    if (!loadInventory()) {
        printf("Unable to load inventory.\n");
        return 1;
    }

    int choice, id, quantity;

    while (1) {

        printf("\nINVENTORY MANAGEMENT\n");
        printf("1. Add product\n");
        printf("2. Show products\n");
        printf("3. Update stock\n");
        printf("4. Exit\n");

        printf("Enter choice: ");

        if (scanf("%d", &choice) != 1)
            return 1;

        if (choice == 4)
            break;

        if (choice == 1) {

            if (count == MAX_PRODUCTS) {
                printf("Inventory is full.\n");
                continue;
            }

            Product product;

            printf("Product ID: ");

            if (scanf("%d", &product.id) != 1)
                return 1;

            if (
                product.id <= 0 ||
                findProduct(product.id) != NULL
            ) {
                printf("Invalid or duplicate ID.\n");
                continue;
            }

            printf("Product name (one word): ");

            if (scanf("%39s", product.name) != 1)
                return 1;

            printf("Quantity: ");

            if (scanf("%d", &product.quantity) != 1)
                return 1;

            if (product.quantity < 0) {
                printf("Invalid quantity.\n");
                continue;
            }

            products[count++] = product;

            if (!saveInventory()) {
                printf("Unable to save inventory.\n");
                return 1;
            }

            printf("Product saved.\n");

        } else if (choice == 2) {

            printf("\nID | NAME | QUANTITY\n");

            for (int i = 0; i < count; i++) {

                printf(
                    "%d | %s | %d\n",
                    products[i].id,
                    products[i].name,
                    products[i].quantity
                );
            }

        } else if (choice == 3) {

            printf("Product ID: ");

            if (scanf("%d", &id) != 1)
                return 1;

            Product *product = findProduct(id);

            if (product == NULL) {
                printf("Product not found.\n");
                continue;
            }

            printf("New quantity: ");

            if (scanf("%d", &quantity) != 1)
                return 1;

            if (quantity < 0) {
                printf("Invalid quantity.\n");
                continue;
            }

            product->quantity = quantity;

            if (!saveInventory()) {
                printf("Unable to save inventory.\n");
                return 1;
            }

            printf("Stock updated.\n");

        } else {

            printf("Invalid choice.\n");
        }
    }

    return 0;
}
`
            }
        ],

        commands: [
            "gcc inventory.c -o inventory.exe",
            ".\\inventory.exe"
        ],

        output: `Product ID: 101
Product name (one word): Keyboard
Quantity: 20
Product saved.

ID | NAME | QUANTITY
101 | Keyboard | 20`,

        challenges: [
            "Add product prices.",
            "Add stock removal.",
            "Generate low-stock reports.",
            "Improve file saving with temporary-file backups."
        ]
    }
};