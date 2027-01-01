// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "sql-01": {
        "introduction": "Create a fictional student database and practice CREATE, INSERT, SELECT and WHERE.",
        "requirements": [
            "Local MySQL 8 or compatible MySQL Workbench",
            "Basic SQL",
            "Permission to create a practice database"
        ],
        "explanation": [
            "Create a dedicated practice database and student table.",
            "Choose a primary key and useful column types.",
            "Insert three fictional student records.",
            "Retrieve all rows, then filter by marks."
        ],
        "files": [
            {
                "name": "student_database.sql",
                "code": "CREATE DATABASE IF NOT EXISTS codebook_demo_students;\nUSE codebook_demo_students;\n\nCREATE TABLE IF NOT EXISTS students (\n  student_id INT PRIMARY KEY,\n  student_name VARCHAR(80) NOT NULL,\n  subject VARCHAR(50) NOT NULL,\n  marks DECIMAL(5,2) NOT NULL CHECK (marks BETWEEN 0 AND 100)\n);\n\nINSERT IGNORE INTO students (student_id, student_name, subject, marks)\nVALUES (101, 'Alex', 'Python', 92), (102, 'Sam', 'Java', 78),\n       (103, 'Taylor', 'SQL', 65);\n\nSELECT student_id, student_name, subject, marks\nFROM students ORDER BY student_id;\n\nSELECT student_name, marks FROM students\nWHERE marks >= 75 ORDER BY marks DESC;\n"
            }
        ],
        "commands": [
            "Open the .sql file in MySQL Workbench.",
            "Connect to your local MySQL 8 server and execute the complete script."
        ],
        "output": "First result: 101 Alex Python 92.00; 102 Sam Java 78.00; 103 Taylor SQL 65.00.\nFiltered result: Alex 92.00 and Sam 78.00 (on the supplied sample data).",
        "challenges": [
            "Add a second subject.",
            "Filter by subject.",
            "Practice UPDATE using a specific primary key."
        ]
    },
    "sql-02": {
        "introduction": "Design an inventory database with suppliers, products, foreign keys and joined reports.",
        "requirements": [
            "Local MySQL 8",
            "Joins",
            "Foreign keys",
            "Aggregations"
        ],
        "explanation": [
            "Create suppliers and products tables.",
            "Link products to suppliers through a foreign key.",
            "Insert sample inventory data.",
            "Join products with their suppliers and calculate stock value per supplier."
        ],
        "files": [
            {
                "name": "inventory_database.sql",
                "code": "CREATE DATABASE IF NOT EXISTS codebook_demo_inventory;\nUSE codebook_demo_inventory;\n\nCREATE TABLE IF NOT EXISTS suppliers (\n  supplier_id INT PRIMARY KEY,\n  supplier_name VARCHAR(80) NOT NULL\n);\n\nCREATE TABLE IF NOT EXISTS products (\n  product_id INT PRIMARY KEY,\n  product_name VARCHAR(80) NOT NULL,\n  supplier_id INT NOT NULL,\n  quantity INT NOT NULL CHECK (quantity >= 0),\n  unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price >= 0),\n  FOREIGN KEY (supplier_id) REFERENCES suppliers(supplier_id)\n);\n\nINSERT IGNORE INTO suppliers VALUES\n  (1, 'North Supply'), (2, 'South Supply'), (3, 'Central Supply');\n\nINSERT IGNORE INTO products VALUES\n  (101, 'Keyboard', 1, 10, 800.00),\n  (102, 'Mouse', 1, 20, 300.00),\n  (103, 'Notebook', 2, 25, 60.00);\n\nSELECT p.product_name, s.supplier_name, p.quantity,\n       p.quantity * p.unit_price AS stock_value\nFROM products p JOIN suppliers s ON p.supplier_id = s.supplier_id\nORDER BY p.product_id;\n\nSELECT s.supplier_name, COUNT(p.product_id) AS products,\n       COALESCE(SUM(p.quantity * p.unit_price),0) AS total_value\nFROM suppliers s LEFT JOIN products p ON p.supplier_id = s.supplier_id\nGROUP BY s.supplier_id, s.supplier_name\nORDER BY s.supplier_id;\n"
            }
        ],
        "commands": [
            "Open the .sql file in MySQL Workbench.",
            "Connect to your local MySQL 8 server and execute the complete script."
        ],
        "output": "Supplier totals on sample data:\nNorth Supply | 2 | 14000.00\nSouth Supply | 1 | 1500.00\nCentral Supply | 0 | 0.00",
        "challenges": [
            "Create a low-stock query.",
            "Add stock movement history.",
            "Find suppliers with no products."
        ]
    },
    "sql-03": {
        "introduction": "Build a normalized course analytics database using joins, a view, a CTE and window functions.",
        "requirements": [
            "Local MySQL 8",
            "Foreign keys",
            "Views",
            "CTEs and window functions"
        ],
        "explanation": [
            "Separate students, courses and enrollments.",
            "Insert fictional records with a composite enrollment key.",
            "Create a view joining student, course and score.",
            "Use a CTE to calculate course averages.",
            "Rank scores within each course using DENSE_RANK."
        ],
        "files": [
            {
                "name": "course_analytics.sql",
                "code": "CREATE DATABASE IF NOT EXISTS codebook_demo_course_analytics;\nUSE codebook_demo_course_analytics;\n\nCREATE TABLE IF NOT EXISTS students (\n  student_id INT PRIMARY KEY,\n  name VARCHAR(80) NOT NULL\n);\nCREATE TABLE IF NOT EXISTS courses (\n  course_id INT PRIMARY KEY,\n  title VARCHAR(80) NOT NULL\n);\nCREATE TABLE IF NOT EXISTS enrollments (\n  student_id INT,\n  course_id INT,\n  score DECIMAL(5,2) NOT NULL CHECK (score BETWEEN 0 AND 100),\n  PRIMARY KEY (student_id, course_id),\n  FOREIGN KEY (student_id) REFERENCES students(student_id),\n  FOREIGN KEY (course_id) REFERENCES courses(course_id)\n);\n\nINSERT IGNORE INTO students VALUES (1,'Alex'),(2,'Sam'),(3,'Taylor');\nINSERT IGNORE INTO courses VALUES (1,'Python'),(2,'SQL');\nINSERT IGNORE INTO enrollments VALUES\n  (1,1,90),(2,1,80),(3,1,70),(1,2,85),(2,2,95);\n\nCREATE OR REPLACE VIEW course_results AS\n  SELECT c.course_id, c.title, s.student_id, s.name, e.score\n  FROM enrollments e\n  JOIN students s ON s.student_id=e.student_id\n  JOIN courses c ON c.course_id=e.course_id;\n\nWITH averages AS (\n  SELECT course_id, title, COUNT(*) AS enrollment_count, AVG(score) AS mean_score\n  FROM course_results GROUP BY course_id,title\n)\nSELECT title,enrollment_count,ROUND(mean_score,2) AS average_score\nFROM averages ORDER BY course_id;\n\nSELECT title,name,score,\n  DENSE_RANK() OVER(PARTITION BY course_id ORDER BY score DESC) AS course_rank\nFROM course_results\nORDER BY course_id,course_rank,student_id;\n"
            }
        ],
        "commands": [
            "Open the .sql file in MySQL Workbench.",
            "Connect to your local MySQL 8 server and execute the complete script."
        ],
        "output": "Course averages: Python | 3 | 80.00; SQL | 2 | 90.00.\nPython ranking: Alex 90 (1), Sam 80 (2), Taylor 70 (3).\nSQL ranking: Sam 95 (1), Alex 85 (2).",
        "challenges": [
            "Calculate pass rates.",
            "Find students enrolled in multiple courses.",
            "Create an index for a frequently used reporting query."
        ]
    }
};
