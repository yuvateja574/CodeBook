
/* ==================================================
   CODEBOOK - COMPLETE SQL LIBRARY
   30 Chapters | 180 Lessons | 540 Examples
   Database: MySQL 8.0+
================================================== */

// Common practice database

export const sqlPracticeDatabase = `
CREATE DATABASE IF NOT EXISTS codebook_sql;
USE codebook_sql;

CREATE TABLE IF NOT EXISTS departments (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS students (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    marks DECIMAL(5,2),
    branch VARCHAR(20),
    department_id INT,
    joined DATE
);

CREATE TABLE IF NOT EXISTS courses (
    id INT PRIMARY KEY,
    title VARCHAR(50),
    fee DECIMAL(10,2)
);

CREATE TABLE IF NOT EXISTS enrollments (
    student_id INT,
    course_id INT,
    PRIMARY KEY(student_id, course_id)
);

INSERT IGNORE INTO departments VALUES
(1,'Computer Science'),
(2,'Electronics'),
(3,'Mechanical');

INSERT IGNORE INTO students VALUES
(101,'Arun',19,85,'CSE',1,'2026-06-01'),
(102,'Priya',20,92,'CSE',1,'2026-06-02'),
(103,'Ravi',19,76,'ECE',2,'2026-06-03'),
(104,'Divya',21,88,'ECE',2,'2026-06-04'),
(105,'Kiran',20,65,'CSE',1,'2026-06-05');

INSERT IGNORE INTO courses VALUES
(1,'Python',2000),
(2,'Java',2500),
(3,'SQL',1500);

INSERT IGNORE INTO enrollments VALUES
(101,1),(101,3),(102,2),(103,3);
`;

// ==================================================
// REUSABLE LESSON GENERATOR
// ==================================================

function ex(operator, code, output) {
    return {
        operator,
        title: operator,
        explanation: `Demonstration of ${operator} in MySQL.`,
        syntax: code,
        code,
        output,
        working: `MySQL processes the following statement:\n${code}\nExpected result:\n${output}`,
        mistake: "Check SQL syntax, table names, column names and data types. Use a separate practice database.",
        practice: `Modify this ${operator} example and observe the result.`
    };
}

function topic(title, explanation, ...examples) {
    return {
        title,
        explanation,
        examples: examples.map(item => ex(...item))
    };
}

function chapter(number, category, lessons, level = "Beginner") {
    return lessons.map((item, index) => ({
        id: `sql-${number}-${index + 1}`,
        title: item.title,
        category: `${String(number).padStart(2, "0")}. ${category}`,
        level,
        explanation: item.explanation,
        points: [
            item.explanation,
            "SQL statements operate on relational database objects.",
            "Review the individual examples and expected results."
        ],
        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,
        examples: item.examples,
        interview: `Explain ${item.title} with a suitable SQL example.`
    }));
}

// ==================================================
// CHAPTER 01 - SQL FUNDAMENTALS
// ==================================================

const chapter01 = chapter(1, "SQL Fundamentals", [

    topic("Introduction to SQL",
        "SQL is used to store, retrieve and manage relational data.",
        ["Text", "SELECT 'Hello SQL';", "Hello SQL"],
        ["Number", "SELECT 100;", "100"],
        ["Expression", "SELECT 10 + 20;", "30"]
    ),

    topic("MySQL Environment",
        "MySQL provides a database server and SQL execution environment.",
        ["VERSION", "SELECT VERSION();", "Installed MySQL version"],
        ["DATABASE", "SELECT DATABASE();", "Current database name"],
        ["USER", "SELECT CURRENT_USER();", "Authenticated MySQL account"]
    ),

    topic("SQL Statements",
        "A SQL statement expresses a database operation.",
        ["SELECT", "SELECT 25 AS value;", "25"],
        ["Multiple columns", "SELECT 10 AS a, 20 AS b;", "10 | 20"],
        ["Multiple statements", "SELECT 1; SELECT 2;", "Two result sets: 1 and 2"]
    ),

    topic("SQL Comments",
        "Comments document SQL code without executing the comment text.",
        ["Single line", "-- Example comment\nSELECT 10;", "10"],
        ["Hash comment", "# MySQL comment\nSELECT 20;", "20"],
        ["Block comment", "/* SQL example */ SELECT 30;", "30"]
    ),

    topic("SQL Literals",
        "Literals represent fixed values.",
        ["String", "SELECT 'CodeBook';", "CodeBook"],
        ["Decimal", "SELECT 99.50;", "99.50"],
        ["NULL", "SELECT NULL;", "NULL"]
    ),

    topic("Column Aliases",
        "Aliases provide readable names for result columns.",
        ["AS", "SELECT 100 AS marks;", "marks: 100"],
        ["Text alias", "SELECT 'SQL' AS subject;", "subject: SQL"],
        ["Quoted alias", "SELECT 90 AS `Total Marks`;", "Total Marks: 90"]
    )
]);

// ==================================================
// CHAPTER 02 - DBMS AND RDBMS
// ==================================================

const chapter02 = chapter(2, "DBMS and RDBMS", [

    topic("Relational Tables",
        "Relational databases organize information into tables.",
        ["Students", "SELECT * FROM students;", "Five student records"],
        ["Departments", "SELECT * FROM departments;", "Three departments"],
        ["Courses", "SELECT * FROM courses;", "Three courses"]
    ),

    topic("Rows and Columns",
        "Rows represent records and columns represent attributes.",
        ["Row", "SELECT * FROM students WHERE id=101;", "Arun's record"],
        ["Column", "SELECT name FROM students;", "Five student names"],
        ["Projection", "SELECT name,marks FROM students;", "Names and marks"]
    ),

    topic("Database Metadata",
        "Metadata describes database objects.",
        ["SHOW DATABASES", "SHOW DATABASES;", "Available databases"],
        ["SHOW TABLES", "SHOW TABLES;", "Tables in current database"],
        ["DESCRIBE", "DESCRIBE students;", "Student column definitions"]
    ),

    topic("Relational Relationships",
        "Related tables can be connected using common attributes.",
        ["Department", "SELECT department_id FROM students;", "Department identifiers"],
        ["Enrollment", "SELECT * FROM enrollments;", "Four enrollment records"],
        ["Relationship", "SELECT s.name,d.name FROM students s JOIN departments d ON s.department_id=d.id;", "Students with departments"]
    ),

    topic("Schema Information",
        "Information Schema provides database metadata.",
        ["TABLES", "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA='codebook_sql';", "Practice table names"],
        ["COLUMNS", "SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA='codebook_sql' AND TABLE_NAME='students';", "Student column names"],
        ["SCHEMATA", "SELECT SCHEMA_NAME FROM information_schema.SCHEMATA;", "Accessible schemas"]
    ),

    topic("Database Storage",
        "Storage engines determine how MySQL manages table data.",
        ["ENGINES", "SHOW ENGINES;", "Supported storage engines"],
        ["InnoDB", "SHOW CREATE TABLE students;", "Table definition and engine"],
        ["Table status", "SHOW TABLE STATUS LIKE 'students';", "Student table metadata"]
    )
]);

// ==================================================
// CHAPTER 03 - SQL DATA TYPES
// ==================================================

const chapter03 = chapter(3, "SQL Data Types", [

    topic("Integer Data Types",
        "Integer types store whole numbers.",
        ["INT", "CREATE TEMPORARY TABLE int_demo(value INT);", "Temporary integer table created"],
        ["SMALLINT", "CREATE TEMPORARY TABLE small_demo(value SMALLINT);", "Small integer table created"],
        ["BIGINT", "CREATE TEMPORARY TABLE big_demo(value BIGINT);", "Large integer table created"]
    ),

    topic("Decimal and Floating Point",
        "Numeric types store fractional values with different precision.",
        ["DECIMAL", "SELECT CAST(123.456 AS DECIMAL(6,2));", "123.46"],
        ["FLOAT", "CREATE TEMPORARY TABLE float_demo(value FLOAT);", "FLOAT column created"],
        ["DOUBLE", "CREATE TEMPORARY TABLE double_demo(value DOUBLE);", "DOUBLE column created"]
    ),

    topic("Character Data Types",
        "Character types store textual information.",
        ["CHAR", "CREATE TEMPORARY TABLE char_demo(code CHAR(5));", "Fixed-length character column"],
        ["VARCHAR", "CREATE TEMPORARY TABLE varchar_demo(name VARCHAR(50));", "Variable-length character column"],
        ["TEXT", "CREATE TEMPORARY TABLE text_demo(note TEXT);", "Text column created"]
    ),

    topic("Date and Time Types",
        "Temporal types store dates and times.",
        ["DATE", "SELECT CAST('2026-06-01' AS DATE);", "2026-06-01"],
        ["TIME", "SELECT CAST('10:30:00' AS TIME);", "10:30:00"],
        ["DATETIME", "SELECT CAST('2026-06-01 10:30:00' AS DATETIME);", "2026-06-01 10:30:00"]
    ),

    topic("Boolean and NULL",
        "MySQL represents boolean values using numeric truth values.",
        ["TRUE", "SELECT TRUE;", "1"],
        ["FALSE", "SELECT FALSE;", "0"],
        ["NULL", "SELECT NULL IS NULL;", "1"]
    ),

    topic("Type Conversion",
        "CAST and CONVERT transform values into compatible data types.",
        ["SIGNED", "SELECT CAST('123' AS SIGNED);", "123"],
        ["CHAR", "SELECT CAST(456 AS CHAR);", "456 as text"],
        ["CONVERT", "SELECT CONVERT('12.50',DECIMAL(5,2));", "12.50"]
    )
]);

// ==================================================
// CHAPTER 04 - DATABASE AND TABLE CREATION
// ==================================================

const chapter04 = chapter(4, "Database and Table Creation", [

    topic("Creating Databases",
        "CREATE DATABASE creates a database namespace.",
        ["CREATE", "CREATE DATABASE IF NOT EXISTS cb_practice;", "Database available"],
        ["SCHEMA", "CREATE SCHEMA IF NOT EXISTS cb_learning;", "Schema available"],
        ["Character set", "CREATE DATABASE IF NOT EXISTS cb_unicode CHARACTER SET utf8mb4;", "Unicode database available"]
    ),

    topic("Selecting Databases",
        "USE selects the default database for subsequent statements.",
        ["USE", "USE codebook_sql;", "Database selected"],
        ["Current", "SELECT DATABASE();", "codebook_sql"],
        ["Qualified name", "SELECT * FROM codebook_sql.students;", "Five student records"]
    ),

    topic("Creating Tables",
        "CREATE TABLE defines columns and their types.",
        ["Basic", "CREATE TEMPORARY TABLE book_demo(id INT,title VARCHAR(50));", "Table created"],
        ["Primary key", "CREATE TEMPORARY TABLE key_demo(id INT PRIMARY KEY);", "Key column created"],
        ["Default", "CREATE TEMPORARY TABLE status_demo(status VARCHAR(20) DEFAULT 'Active');", "Default column created"]
    ),

    topic("Copying Tables",
        "Tables can be copied with structure or selected data.",
        ["LIKE", "CREATE TEMPORARY TABLE student_structure LIKE students;", "Empty structure copied"],
        ["AS SELECT", "CREATE TEMPORARY TABLE student_copy AS SELECT * FROM students;", "Five records copied"],
        ["Filtered copy", "CREATE TEMPORARY TABLE cse_copy AS SELECT * FROM students WHERE branch='CSE';", "Three records copied"]
    ),

    topic("Inspecting Tables",
        "MySQL provides statements for examining table definitions.",
        ["DESC", "DESC courses;", "Course structure"],
        ["SHOW COLUMNS", "SHOW COLUMNS FROM students;", "Student columns"],
        ["SHOW CREATE", "SHOW CREATE TABLE departments;", "Department creation statement"]
    ),

    topic("Temporary Tables",
        "Temporary tables exist only within the current database session.",
        ["CREATE", "CREATE TEMPORARY TABLE temp_marks(value INT);", "Temporary table created"],
        ["INSERT", "CREATE TEMPORARY TABLE temp_values(value INT); INSERT INTO temp_values VALUES(90);", "One row inserted"],
        ["SELECT", "CREATE TEMPORARY TABLE temp_names AS SELECT name FROM students; SELECT * FROM temp_names;", "Five names"]
    )
]);

// ==================================================
// CHAPTER 05 - DDL COMMANDS
// ==================================================

const chapter05 = chapter(5, "DDL Commands", [

    topic("CREATE",
        "CREATE defines new database objects.",
        ["Table", "CREATE TEMPORARY TABLE ddl_create(id INT);", "Table created"],
        ["Default", "CREATE TEMPORARY TABLE ddl_default(value INT DEFAULT 0);", "Table created"],
        ["Unique", "CREATE TEMPORARY TABLE ddl_unique(email VARCHAR(100) UNIQUE);", "Unique column created"]
    ),

    topic("ALTER ADD",
        "ALTER TABLE ADD introduces new columns.",
        ["Column", "CREATE TEMPORARY TABLE add_demo(id INT); ALTER TABLE add_demo ADD name VARCHAR(50);", "Name column added"],
        ["Default", "CREATE TEMPORARY TABLE add_default(id INT); ALTER TABLE add_default ADD active BOOLEAN DEFAULT TRUE;", "Active column added"],
        ["Multiple", "CREATE TEMPORARY TABLE add_multi(id INT); ALTER TABLE add_multi ADD age INT, ADD city VARCHAR(50);", "Two columns added"]
    ),

    topic("ALTER MODIFY",
        "MODIFY changes an existing column definition.",
        ["Length", "CREATE TEMPORARY TABLE mod_demo(name VARCHAR(20)); ALTER TABLE mod_demo MODIFY name VARCHAR(100);", "Length increased"],
        ["Type", "CREATE TEMPORARY TABLE mod_type(value INT); ALTER TABLE mod_type MODIFY value BIGINT;", "Type changed"],
        ["Nullability", "CREATE TEMPORARY TABLE mod_null(id INT); ALTER TABLE mod_null MODIFY id INT NOT NULL;", "NOT NULL added"]
    ),

    topic("Renaming Columns and Tables",
        "Database object names can be changed.",
        ["Column", "CREATE TEMPORARY TABLE rename_demo(old_name INT); ALTER TABLE rename_demo RENAME COLUMN old_name TO new_name;", "Column renamed"],
        ["Table", "CREATE TEMPORARY TABLE rename_old(id INT); ALTER TABLE rename_old RENAME TO rename_new;", "Table renamed"],
        ["CHANGE", "CREATE TEMPORARY TABLE change_demo(a INT); ALTER TABLE change_demo CHANGE a b INT;", "Column renamed to b"]
    ),

    topic("DROP",
        "DROP removes a database object and its definition.",
        ["Temporary table", "CREATE TEMPORARY TABLE drop_demo(id INT); DROP TEMPORARY TABLE drop_demo;", "Temporary table removed"],
        ["IF EXISTS", "DROP TEMPORARY TABLE IF EXISTS cb_unused_temp;", "No error if absent"],
        ["Column", "CREATE TEMPORARY TABLE drop_col(a INT,b INT); ALTER TABLE drop_col DROP COLUMN b;", "Column b removed"]
    ),

    topic("TRUNCATE",
        "TRUNCATE removes all records while retaining the table definition.",
        ["Truncate", "CREATE TEMPORARY TABLE trunc_demo(id INT); INSERT INTO trunc_demo VALUES(1),(2); TRUNCATE TABLE trunc_demo;", "Zero records"],
        ["Count", "CREATE TEMPORARY TABLE trunc_count AS SELECT * FROM students; TRUNCATE TABLE trunc_count; SELECT COUNT(*) FROM trunc_count;", "0"],
        ["Structure", "CREATE TEMPORARY TABLE trunc_struct(id INT); TRUNCATE TABLE trunc_struct; DESC trunc_struct;", "Column id remains"]
    )
]);

// ==================================================
// CHAPTER 06 - DML COMMANDS
// ==================================================

const chapter06 = chapter(6, "DML Commands", [

    topic("INSERT",
        "INSERT adds records to a table.",
        ["Single row", "CREATE TEMPORARY TABLE ins_one(id INT); INSERT INTO ins_one VALUES(1);", "One row inserted"],
        ["Multiple rows", "CREATE TEMPORARY TABLE ins_many(id INT); INSERT INTO ins_many VALUES(1),(2),(3);", "Three rows inserted"],
        ["Named columns", "CREATE TEMPORARY TABLE ins_cols(id INT,name VARCHAR(50)); INSERT INTO ins_cols(name,id) VALUES('Arun',1);", "One row inserted"]
    ),

    topic("INSERT SELECT",
        "INSERT SELECT copies query results into another table.",
        ["All rows", "CREATE TEMPORARY TABLE ins_copy LIKE students; INSERT INTO ins_copy SELECT * FROM students;", "Five rows inserted"],
        ["Filtered", "CREATE TEMPORARY TABLE ins_cse LIKE students; INSERT INTO ins_cse SELECT * FROM students WHERE branch='CSE';", "Three rows inserted"],
        ["Columns", "CREATE TEMPORARY TABLE ins_names(name VARCHAR(50)); INSERT INTO ins_names SELECT name FROM students;", "Five names inserted"]
    ),

    topic("UPDATE",
        "UPDATE changes existing records.",
        ["Single row", "CREATE TEMPORARY TABLE upd_one AS SELECT * FROM students; UPDATE upd_one SET marks=90 WHERE id=101;", "Arun's marks become 90"],
        ["Expression", "CREATE TEMPORARY TABLE upd_expr AS SELECT * FROM students; UPDATE upd_expr SET marks=marks+2;", "Five records updated"],
        ["Multiple columns", "CREATE TEMPORARY TABLE upd_multi AS SELECT * FROM students; UPDATE upd_multi SET age=20,marks=95 WHERE id=101;", "Two attributes updated"]
    ),

    topic("DELETE",
        "DELETE removes selected records.",
        ["Single", "CREATE TEMPORARY TABLE del_one AS SELECT * FROM students; DELETE FROM del_one WHERE id=101;", "Four records remain"],
        ["Conditional", "CREATE TEMPORARY TABLE del_low AS SELECT * FROM students; DELETE FROM del_low WHERE marks<70;", "Four records remain"],
        ["All rows", "CREATE TEMPORARY TABLE del_all AS SELECT * FROM students; DELETE FROM del_all;", "Zero records remain"]
    ),

    topic("INSERT IGNORE",
        "INSERT IGNORE can turn certain insertion errors into warnings.",
        ["Duplicate", "CREATE TEMPORARY TABLE ign_demo(id INT PRIMARY KEY); INSERT INTO ign_demo VALUES(1); INSERT IGNORE INTO ign_demo VALUES(1);", "Duplicate skipped"],
        ["Mixed", "CREATE TEMPORARY TABLE ign_mix(id INT PRIMARY KEY); INSERT IGNORE INTO ign_mix VALUES(1),(1),(2);", "Two distinct rows"],
        ["Warnings", "CREATE TEMPORARY TABLE ign_warn(id INT PRIMARY KEY); INSERT IGNORE INTO ign_warn VALUES(1),(1); SHOW WARNINGS;", "Duplicate-key warning"]
    ),

    topic("Upsert and Replace",
        "MySQL supports alternative handling of duplicate keys.",
        ["Upsert", "CREATE TEMPORARY TABLE ups_demo(id INT PRIMARY KEY,n INT); INSERT INTO ups_demo VALUES(1,10); INSERT INTO ups_demo VALUES(1,20) ON DUPLICATE KEY UPDATE n=20;", "n becomes 20"],
        ["REPLACE", "CREATE TEMPORARY TABLE rep_demo(id INT PRIMARY KEY,n INT); INSERT INTO rep_demo VALUES(1,10); REPLACE INTO rep_demo VALUES(1,30);", "n becomes 30"],
        ["New key", "CREATE TEMPORARY TABLE ups_new(id INT PRIMARY KEY,n INT); INSERT INTO ups_new VALUES(2,50) ON DUPLICATE KEY UPDATE n=50;", "New record inserted"]
    )
]);

// ==================================================
// CHAPTER 07 - SELECT STATEMENTS
// ==================================================

const chapter07 = chapter(7, "DQL and SELECT Statements", [

    topic("SELECT Basics",
        "SELECT retrieves data without changing stored records.",
        ["All", "SELECT * FROM students;", "Five records"],
        ["Name", "SELECT name FROM students;", "Five names"],
        ["Marks", "SELECT name,marks FROM students;", "Five names with marks"]
    ),

    topic("Computed Columns",
        "Expressions can produce calculated result columns.",
        ["Addition", "SELECT name,marks+5 AS bonus FROM students;", "Marks increased by 5 in result"],
        ["Multiplication", "SELECT title,fee*2 AS double_fee FROM courses;", "4000, 5000, 3000"],
        ["Percentage", "SELECT name,marks/100 AS ratio FROM students;", "Marks represented as ratios"]
    ),

    topic("SELECT Aliases",
        "Aliases improve result readability.",
        ["Column", "SELECT name AS student_name FROM students;", "student_name column"],
        ["Table", "SELECT s.name FROM students AS s;", "Student names"],
        ["Expression", "SELECT fee*0.9 AS discounted_fee FROM courses;", "1800, 2250, 1350"]
    ),

    topic("CASE Expressions",
        "CASE returns a value based on conditions.",
        ["Pass", "SELECT name,CASE WHEN marks>=40 THEN 'Pass' ELSE 'Fail' END AS result FROM students;", "All Pass"],
        ["Grade", "SELECT name,CASE WHEN marks>=90 THEN 'A' WHEN marks>=75 THEN 'B' ELSE 'C' END AS grade FROM students;", "B, A, B, B, C"],
        ["Simple CASE", "SELECT name,CASE branch WHEN 'CSE' THEN 'Computing' ELSE 'Other' END AS stream FROM students;", "Stream labels"]
    ),

    topic("NULL Handling",
        "NULL represents an absent or unknown value.",
        ["IFNULL", "SELECT IFNULL(NULL,'Unknown');", "Unknown"],
        ["COALESCE", "SELECT COALESCE(NULL,NULL,100);", "100"],
        ["NULLIF", "SELECT NULLIF(10,10);", "NULL"]
    ),

    topic("Conditional Functions",
        "MySQL functions can select values conditionally.",
        ["IF", "SELECT IF(85>=40,'Pass','Fail');", "Pass"],
        ["GREATEST", "SELECT GREATEST(10,20,30);", "30"],
        ["LEAST", "SELECT LEAST(10,20,30);", "10"]
    )
]);

// ==================================================
// CHAPTER 08 - DCL COMMANDS
// ==================================================

const chapter08 = chapter(8, "DCL and Database Permissions", [

    topic("Database Accounts",
        "Database accounts identify authenticated users.",
        ["USER", "SELECT USER();", "Client account and host"],
        ["CURRENT_USER", "SELECT CURRENT_USER();", "Authenticated account"],
        ["CURRENT_ROLE", "SELECT CURRENT_ROLE();", "Active roles or NONE"]
    ),

    topic("Viewing Permissions",
        "SHOW GRANTS displays account privileges.",
        ["Current", "SHOW GRANTS;", "Current account grants"],
        ["Explicit", "SHOW GRANTS FOR CURRENT_USER;", "Current account privileges"],
        ["Function", "SELECT CURRENT_USER() AS account;", "Authenticated account name"]
    ),

    topic("Understanding Privileges",
        "Privileges control which database operations are permitted.",
        ["SELECT privilege", "SELECT * FROM information_schema.USER_PRIVILEGES;", "Visible global privileges"],
        ["Schema privilege", "SELECT * FROM information_schema.SCHEMA_PRIVILEGES;", "Visible schema privileges"],
        ["Table privilege", "SELECT * FROM information_schema.TABLE_PRIVILEGES;", "Visible table privileges"]
    ),

    topic("Read-only Access",
        "Read-only operations retrieve information without modifying it.",
        ["Read", "SELECT name FROM students;", "Student names if permitted"],
        ["Metadata", "SHOW TABLES;", "Accessible tables"],
        ["Definition", "SHOW COLUMNS FROM courses;", "Accessible column metadata"]
    ),

    topic("Role Information",
        "Roles group database privileges.",
        ["Enabled roles", "SELECT * FROM information_schema.ENABLED_ROLES;", "Enabled role information"],
        ["Applicable roles", "SELECT * FROM information_schema.APPLICABLE_ROLES;", "Applicable roles"],
        ["Active role", "SELECT CURRENT_ROLE() AS role_name;", "Current active role"]
    ),

    topic("Least Privilege",
        "Accounts should receive only permissions necessary for their tasks.",
        ["Column privileges", "SELECT * FROM information_schema.COLUMN_PRIVILEGES;", "Visible column permissions"],
        ["Database context", "SELECT DATABASE();", "Current database"],
        ["Account review", "SHOW GRANTS FOR CURRENT_USER();", "Account privilege summary"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 09 - TCL COMMANDS
// ==================================================

const chapter09 = chapter(9, "Transaction Control Language", [

    topic("Transactions",
        "Transactions group database operations into a logical unit.",
        ["START", "START TRANSACTION; SELECT * FROM students; COMMIT;", "Read transaction completed"],
        ["BEGIN", "BEGIN; SELECT COUNT(*) FROM students; COMMIT;", "5"],
        ["Read only", "START TRANSACTION READ ONLY; SELECT * FROM courses; COMMIT;", "Three course records"]
    ),

    topic("COMMIT",
        "COMMIT makes transactional changes permanent.",
        ["Commit", "CREATE TEMPORARY TABLE tx_commit(id INT) ENGINE=InnoDB; START TRANSACTION; INSERT INTO tx_commit VALUES(1); COMMIT;", "One committed row"],
        ["Multiple", "CREATE TEMPORARY TABLE tx_multi(id INT) ENGINE=InnoDB; START TRANSACTION; INSERT INTO tx_multi VALUES(1),(2); COMMIT;", "Two committed rows"],
        ["Read", "START TRANSACTION; SELECT 100; COMMIT;", "100"]
    ),

    topic("ROLLBACK",
        "ROLLBACK reverses uncommitted transactional changes.",
        ["Insert", "CREATE TEMPORARY TABLE tx_back(id INT) ENGINE=InnoDB; START TRANSACTION; INSERT INTO tx_back VALUES(1); ROLLBACK; SELECT COUNT(*) FROM tx_back;", "0"],
        ["Update", "CREATE TEMPORARY TABLE tx_up AS SELECT * FROM students; START TRANSACTION; UPDATE tx_up SET marks=0; ROLLBACK; SELECT marks FROM tx_up;", "Original marks"],
        ["Delete", "CREATE TEMPORARY TABLE tx_del AS SELECT * FROM students; START TRANSACTION; DELETE FROM tx_del; ROLLBACK; SELECT COUNT(*) FROM tx_del;", "5"]
    ),

    topic("SAVEPOINT",
        "SAVEPOINT marks a position inside a transaction.",
        ["Create", "START TRANSACTION; SAVEPOINT point1; SELECT 10; COMMIT;", "10"],
        ["Rollback to", "CREATE TEMPORARY TABLE tx_save(id INT) ENGINE=InnoDB; START TRANSACTION; INSERT INTO tx_save VALUES(1); SAVEPOINT p1; INSERT INTO tx_save VALUES(2); ROLLBACK TO p1; COMMIT;", "Only row 1 remains"],
        ["Release", "START TRANSACTION; SAVEPOINT p2; RELEASE SAVEPOINT p2; COMMIT;", "Savepoint released"]
    ),

    topic("Autocommit",
        "Autocommit controls automatic transaction completion.",
        ["Inspect", "SELECT @@autocommit;", "Current autocommit setting"],
        ["Explicit", "START TRANSACTION; SELECT 1; COMMIT;", "1"],
        ["Session", "SHOW SESSION VARIABLES LIKE 'autocommit';", "Session autocommit status"]
    ),

    topic("Transaction Isolation",
        "Isolation determines how transactions observe concurrent changes.",
        ["Current", "SELECT @@transaction_isolation;", "Current isolation level"],
        ["Read committed", "SET TRANSACTION ISOLATION LEVEL READ COMMITTED; START TRANSACTION; SELECT COUNT(*) FROM students; COMMIT;", "5"],
        ["Repeatable read", "SET TRANSACTION ISOLATION LEVEL REPEATABLE READ; START TRANSACTION; SELECT COUNT(*) FROM students; COMMIT;", "5"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 10 - SQL OPERATORS
// ==================================================

const chapter10 = chapter(10, "SQL Operators", [

    topic("Arithmetic Operators",
        "Arithmetic operators perform mathematical calculations.",
        ["+", "SELECT 10+5;", "15"],
        ["-", "SELECT 10-5;", "5"],
        ["*", "SELECT 10*5;", "50"]
    ),

    topic("Division and Modulus",
        "Division operators calculate quotients and remainders.",
        ["/", "SELECT 10/4;", "2.5000"],
        ["DIV", "SELECT 10 DIV 4;", "2"],
        ["%", "SELECT 10%4;", "2"]
    ),

    topic("Comparison Operators",
        "Comparison operators compare values.",
        ["=", "SELECT 10=10;", "1"],
        ["<>", "SELECT 10<>5;", "1"],
        ["!=", "SELECT 10!=10;", "0"]
    ),

    topic("Relational Comparisons",
        "Relational comparisons test ordering.",
        [">", "SELECT 20>10;", "1"],
        ["<", "SELECT 20<10;", "0"],
        [">= and <=", "SELECT 20>=20 AS a,10<=20 AS b;", "1 | 1"]
    ),

    topic("Logical Operators",
        "Logical operators combine boolean conditions.",
        ["AND", "SELECT TRUE AND FALSE;", "0"],
        ["OR", "SELECT TRUE OR FALSE;", "1"],
        ["NOT", "SELECT NOT TRUE;", "0"]
    ),

    topic("Bitwise Operators",
        "Bitwise operators manipulate binary integer values.",
        ["&", "SELECT 5 & 3;", "1"],
        ["|", "SELECT 5 | 3;", "7"],
        ["^", "SELECT 5 ^ 3;", "6"]
    )
]);

// ==================================================
// CHAPTER 11 - WHERE AND FILTERING
// ==================================================

const chapter11 = chapter(11, "WHERE and Filtering", [

    topic("WHERE Clause",
        "WHERE filters records using conditions.",
        ["Equality", "SELECT name FROM students WHERE branch='CSE';", "Arun, Priya, Kiran"],
        ["Greater", "SELECT name FROM students WHERE marks>85;", "Priya, Divya"],
        ["Less", "SELECT name FROM students WHERE age<20;", "Arun, Ravi"]
    ),

    topic("Combined Conditions",
        "Multiple conditions can be combined logically.",
        ["AND", "SELECT name FROM students WHERE branch='CSE' AND marks>80;", "Arun, Priya"],
        ["OR", "SELECT name FROM students WHERE marks>90 OR marks<70;", "Priya, Kiran"],
        ["NOT", "SELECT name FROM students WHERE NOT branch='CSE';", "Ravi, Divya"]
    ),

    topic("BETWEEN",
        "BETWEEN checks an inclusive range.",
        ["Numbers", "SELECT name FROM students WHERE marks BETWEEN 80 AND 90;", "Arun, Divya"],
        ["Dates", "SELECT name FROM students WHERE joined BETWEEN '2026-06-01' AND '2026-06-03';", "Arun, Priya, Ravi"],
        ["NOT BETWEEN", "SELECT name FROM students WHERE marks NOT BETWEEN 70 AND 90;", "Priya, Kiran"]
    ),

    topic("IN Operator",
        "IN tests membership in a collection of values.",
        ["IN", "SELECT name FROM students WHERE id IN(101,103);", "Arun, Ravi"],
        ["NOT IN", "SELECT name FROM students WHERE id NOT IN(101,102);", "Ravi, Divya, Kiran"],
        ["Text", "SELECT name FROM students WHERE branch IN('CSE','ECE');", "All five students"]
    ),

    topic("LIKE Operator",
        "LIKE matches text using wildcard patterns.",
        ["Prefix", "SELECT name FROM students WHERE name LIKE 'A%';", "Arun"],
        ["Suffix", "SELECT name FROM students WHERE name LIKE '%a';", "Priya, Divya"],
        ["Single character", "SELECT name FROM students WHERE name LIKE 'R_vi';", "Ravi"]
    ),

    topic("NULL and Regular Expressions",
        "SQL supports NULL tests and regular expression matching.",
        ["IS NULL", "SELECT NULL IS NULL;", "1"],
        ["IS NOT NULL", "SELECT 10 IS NOT NULL;", "1"],
        ["REGEXP", "SELECT name FROM students WHERE name REGEXP '^[AR]';", "Arun, Ravi"]
    )
]);

// ==================================================
// CHAPTER 12 - SORTING AND LIMITING
// ==================================================

const chapter12 = chapter(12, "ORDER BY, DISTINCT and LIMIT", [

    topic("Ascending Order",
        "ASC sorts values from lowest to highest.",
        ["Numbers", "SELECT marks FROM students ORDER BY marks ASC;", "65, 76, 85, 88, 92"],
        ["Names", "SELECT name FROM students ORDER BY name ASC;", "Arun, Divya, Kiran, Priya, Ravi"],
        ["Dates", "SELECT joined FROM students ORDER BY joined;", "June 1 through June 5"]
    ),

    topic("Descending Order",
        "DESC sorts values from highest to lowest.",
        ["Marks", "SELECT marks FROM students ORDER BY marks DESC;", "92, 88, 85, 76, 65"],
        ["Age", "SELECT age FROM students ORDER BY age DESC;", "21, 20, 20, 19, 19"],
        ["ID", "SELECT id FROM students ORDER BY id DESC;", "105, 104, 103, 102, 101"]
    ),

    topic("Multiple Column Sorting",
        "Multiple sort keys resolve ties and group related records.",
        ["Branch", "SELECT name,branch,marks FROM students ORDER BY branch,marks DESC;", "Branch-wise descending marks"],
        ["Age", "SELECT name FROM students ORDER BY age,id;", "Arun, Ravi, Priya, Kiran, Divya"],
        ["Expression", "SELECT name FROM students ORDER BY CHAR_LENGTH(name),id;", "Arun, Ravi, Priya, Divya, Kiran"]
    ),

    topic("DISTINCT",
        "DISTINCT removes duplicate result rows.",
        ["Branch", "SELECT DISTINCT branch FROM students;", "CSE, ECE"],
        ["Age", "SELECT DISTINCT age FROM students ORDER BY age;", "19, 20, 21"],
        ["Pair", "SELECT DISTINCT branch,age FROM students;", "Four distinct pairs"]
    ),

    topic("LIMIT",
        "LIMIT restricts the number of returned rows.",
        ["Top one", "SELECT name FROM students ORDER BY marks DESC LIMIT 1;", "Priya"],
        ["Top three", "SELECT name FROM students ORDER BY marks DESC LIMIT 3;", "Priya, Divya, Arun"],
        ["Lowest two", "SELECT name FROM students ORDER BY marks LIMIT 2;", "Kiran, Ravi"]
    ),

    topic("OFFSET and Pagination",
        "OFFSET skips a specified number of result rows.",
        ["Offset", "SELECT name FROM students ORDER BY id LIMIT 2 OFFSET 2;", "Ravi, Divya"],
        ["Comma syntax", "SELECT name FROM students ORDER BY id LIMIT 1,2;", "Priya, Ravi"],
        ["Last page", "SELECT name FROM students ORDER BY id LIMIT 2 OFFSET 4;", "Kiran"]
    )
]);

// ==================================================
// CHAPTER 13 - AGGREGATE FUNCTIONS
// ==================================================

const chapter13 = chapter(13, "Aggregate Functions", [

    topic("COUNT",
        "COUNT calculates the number of records or non-NULL values.",
        ["COUNT(*)", "SELECT COUNT(*) FROM students;", "5"],
        ["COUNT(column)", "SELECT COUNT(marks) FROM students;", "5"],
        ["COUNT DISTINCT", "SELECT COUNT(DISTINCT branch) FROM students;", "2"]
    ),

    topic("SUM",
        "SUM calculates the total of numeric values.",
        ["Marks", "SELECT SUM(marks) FROM students;", "406"],
        ["Fees", "SELECT SUM(fee) FROM courses;", "6000"],
        ["Filtered", "SELECT SUM(marks) FROM students WHERE branch='CSE';", "242"]
    ),

    topic("AVG",
        "AVG calculates the arithmetic mean.",
        ["Marks", "SELECT AVG(marks) FROM students;", "81.2"],
        ["Age", "SELECT AVG(age) FROM students;", "19.8"],
        ["Fees", "SELECT AVG(fee) FROM courses;", "2000"]
    ),

    topic("MIN",
        "MIN returns the smallest non-NULL value.",
        ["Marks", "SELECT MIN(marks) FROM students;", "65"],
        ["Age", "SELECT MIN(age) FROM students;", "19"],
        ["Date", "SELECT MIN(joined) FROM students;", "2026-06-01"]
    ),

    topic("MAX",
        "MAX returns the largest non-NULL value.",
        ["Marks", "SELECT MAX(marks) FROM students;", "92"],
        ["Age", "SELECT MAX(age) FROM students;", "21"],
        ["Fee", "SELECT MAX(fee) FROM courses;", "2500"]
    ),

    topic("Statistical Aggregates",
        "Statistical functions describe numeric distributions.",
        ["STDDEV_POP", "SELECT ROUND(STDDEV_POP(marks),2) FROM students;", "9.62"],
        ["VAR_POP", "SELECT VAR_POP(marks) FROM students;", "92.56"],
        ["Range", "SELECT MAX(marks)-MIN(marks) FROM students;", "27"]
    )
]);

// ==================================================
// CHAPTER 14 - STRING FUNCTIONS
// ==================================================

const chapter14 = chapter(14, "String Functions", [

    topic("Case Conversion",
        "Case conversion changes letter capitalization.",
        ["UPPER", "SELECT UPPER('codebook');", "CODEBOOK"],
        ["LOWER", "SELECT LOWER('MYSQL');", "mysql"],
        ["UCASE", "SELECT UCASE('student');", "STUDENT"]
    ),

    topic("String Length and Joining",
        "String functions measure and combine text.",
        ["LENGTH", "SELECT LENGTH('SQL');", "3"],
        ["CHAR_LENGTH", "SELECT CHAR_LENGTH('CodeBook');", "8"],
        ["CONCAT", "SELECT CONCAT('Code','Book');", "CodeBook"]
    ),

    topic("Extracting Text",
        "Substring functions extract portions of strings.",
        ["LEFT", "SELECT LEFT('CodeBook',4);", "Code"],
        ["RIGHT", "SELECT RIGHT('CodeBook',4);", "Book"],
        ["SUBSTRING", "SELECT SUBSTRING('CodeBook',5,4);", "Book"]
    ),

    topic("Removing Spaces",
        "Trimming functions remove surrounding spaces.",
        ["TRIM", "SELECT TRIM('  SQL  ');", "SQL"],
        ["LTRIM", "SELECT LTRIM('  SQL');", "SQL"],
        ["RTRIM", "SELECT RTRIM('SQL  ');", "SQL"]
    ),

    topic("Searching and Replacing",
        "String search functions locate and replace text.",
        ["REPLACE", "SELECT REPLACE('Hello Java','Java','SQL');", "Hello SQL"],
        ["LOCATE", "SELECT LOCATE('Book','CodeBook');", "5"],
        ["INSTR", "SELECT INSTR('Database','base');", "5"]
    ),

    topic("Advanced String Functions",
        "Additional string functions format and transform text.",
        ["REVERSE", "SELECT REVERSE('SQL');", "LQS"],
        ["LPAD", "SELECT LPAD('7',3,'0');", "007"],
        ["RPAD", "SELECT RPAD('SQL',5,'*');", "SQL**"]
    )
]);

// ==================================================
// CHAPTER 15 - NUMERIC FUNCTIONS
// ==================================================

const chapter15 = chapter(15, "Numeric Functions", [

    topic("Rounding Functions",
        "Rounding functions adjust numeric precision.",
        ["ROUND", "SELECT ROUND(12.567,2);", "12.57"],
        ["CEIL", "SELECT CEIL(12.1);", "13"],
        ["FLOOR", "SELECT FLOOR(12.9);", "12"]
    ),

    topic("Powers and Roots",
        "Mathematical functions calculate powers and roots.",
        ["POWER", "SELECT POWER(2,3);", "8"],
        ["SQRT", "SELECT SQRT(81);", "9"],
        ["EXP", "SELECT EXP(0);", "1"]
    ),

    topic("Absolute and Sign",
        "These functions inspect numeric magnitude and sign.",
        ["ABS", "SELECT ABS(-25);", "25"],
        ["SIGN", "SELECT SIGN(-100);", "-1"],
        ["MOD", "SELECT MOD(17,5);", "2"]
    ),

    topic("Logarithmic Functions",
        "Logarithms calculate inverse exponential relationships.",
        ["LN", "SELECT LN(1);", "0"],
        ["LOG10", "SELECT LOG10(1000);", "3"],
        ["LOG2", "SELECT LOG2(8);", "3"]
    ),

    topic("Trigonometric Functions",
        "Trigonometric functions operate on angles in radians.",
        ["SIN", "SELECT SIN(0);", "0"],
        ["COS", "SELECT COS(0);", "1"],
        ["TAN", "SELECT TAN(0);", "0"]
    ),

    topic("Numeric Formatting",
        "Formatting functions adjust numeric representation.",
        ["TRUNCATE", "SELECT TRUNCATE(12.567,2);", "12.56"],
        ["FORMAT", "SELECT FORMAT(12345.678,2,'en_US');", "12,345.68"],
        ["RAND", "SELECT RAND();", "Random value from 0 inclusive to 1 exclusive"]
    )
]);

// ==================================================
// CHAPTER 16 - DATE AND TIME FUNCTIONS
// ==================================================

const chapter16 = chapter(16, "Date and Time Functions", [

    topic("Current Date and Time",
        "MySQL can retrieve the current server-session date and time.",
        ["NOW", "SELECT NOW();", "Current date and time"],
        ["CURDATE", "SELECT CURDATE();", "Current date"],
        ["CURTIME", "SELECT CURTIME();", "Current time"]
    ),

    topic("Extracting Date Parts",
        "Date functions extract individual calendar components.",
        ["YEAR", "SELECT YEAR('2026-06-15');", "2026"],
        ["MONTH", "SELECT MONTH('2026-06-15');", "6"],
        ["DAY", "SELECT DAY('2026-06-15');", "15"]
    ),

    topic("Extracting Time Parts",
        "Time functions extract hours, minutes and seconds.",
        ["HOUR", "SELECT HOUR('10:30:45');", "10"],
        ["MINUTE", "SELECT MINUTE('10:30:45');", "30"],
        ["SECOND", "SELECT SECOND('10:30:45');", "45"]
    ),

    topic("Date Arithmetic",
        "Date arithmetic adds or subtracts intervals.",
        ["DATE_ADD", "SELECT DATE_ADD('2026-06-01',INTERVAL 5 DAY);", "2026-06-06"],
        ["DATE_SUB", "SELECT DATE_SUB('2026-06-10',INTERVAL 2 DAY);", "2026-06-08"],
        ["ADDDATE", "SELECT ADDDATE('2026-06-01',10);", "2026-06-11"]
    ),

    topic("Date Differences",
        "Difference functions measure elapsed calendar time.",
        ["DATEDIFF", "SELECT DATEDIFF('2026-06-10','2026-06-01');", "9"],
        ["TIMESTAMPDIFF", "SELECT TIMESTAMPDIFF(YEAR,'2006-01-01','2026-01-01');", "20"],
        ["TIMEDIFF", "SELECT TIMEDIFF('12:00:00','10:30:00');", "01:30:00"]
    ),

    topic("Date Formatting",
        "Date formatting produces readable representations.",
        ["DATE_FORMAT", "SELECT DATE_FORMAT('2026-06-15','%d-%m-%Y');", "15-06-2026"],
        ["STR_TO_DATE", "SELECT STR_TO_DATE('15/06/2026','%d/%m/%Y');", "2026-06-15"],
        ["LAST_DAY", "SELECT LAST_DAY('2026-06-15');", "2026-06-30"]
    )
]);

// ==================================================
// CHAPTER 17 - GROUP BY AND HAVING
// ==================================================

const chapter17 = chapter(17, "GROUP BY and HAVING", [

    topic("GROUP BY Basics",
        "GROUP BY combines records sharing common values.",
        ["Branch", "SELECT branch,COUNT(*) FROM students GROUP BY branch;", "CSE: 3, ECE: 2"],
        ["Age", "SELECT age,COUNT(*) FROM students GROUP BY age;", "19: 2, 20: 2, 21: 1"],
        ["Department", "SELECT department_id,COUNT(*) FROM students GROUP BY department_id;", "1: 3, 2: 2"]
    ),

    topic("Grouped Aggregates",
        "Aggregate functions summarize individual groups.",
        ["SUM", "SELECT branch,SUM(marks) FROM students GROUP BY branch;", "CSE: 242, ECE: 164"],
        ["AVG", "SELECT branch,ROUND(AVG(marks),2) FROM students GROUP BY branch;", "CSE: 80.67, ECE: 82.00"],
        ["MAX", "SELECT branch,MAX(marks) FROM students GROUP BY branch;", "CSE: 92, ECE: 88"]
    ),

    topic("HAVING Clause",
        "HAVING filters grouped results.",
        ["Count", "SELECT branch,COUNT(*) FROM students GROUP BY branch HAVING COUNT(*)>2;", "CSE: 3"],
        ["Average", "SELECT branch,AVG(marks) FROM students GROUP BY branch HAVING AVG(marks)>81;", "ECE: 82"],
        ["Total", "SELECT branch,SUM(marks) FROM students GROUP BY branch HAVING SUM(marks)>200;", "CSE: 242"]
    ),

    topic("WHERE with GROUP BY",
        "WHERE filters records before aggregation.",
        ["Marks", "SELECT branch,COUNT(*) FROM students WHERE marks>=80 GROUP BY branch;", "CSE: 2, ECE: 1"],
        ["Age", "SELECT branch,COUNT(*) FROM students WHERE age>=20 GROUP BY branch;", "CSE: 2, ECE: 1"],
        ["Combined", "SELECT branch,AVG(marks) FROM students WHERE marks>=70 GROUP BY branch HAVING AVG(marks)>85;", "CSE: 88.5"]
    ),

    topic("Multiple Grouping Columns",
        "Grouping by multiple columns creates finer categories.",
        ["Branch and age", "SELECT branch,age,COUNT(*) FROM students GROUP BY branch,age;", "Four groups"],
        ["Department and age", "SELECT department_id,age,COUNT(*) FROM students GROUP BY department_id,age;", "Four groups"],
        ["Date", "SELECT YEAR(joined),MONTH(joined),COUNT(*) FROM students GROUP BY YEAR(joined),MONTH(joined);", "2026 | 6 | 5"]
    ),

    topic("Advanced Aggregation",
        "Advanced aggregation creates summaries and combined values.",
        ["ROLLUP", "SELECT branch,SUM(marks) FROM students GROUP BY branch WITH ROLLUP;", "242, 164, grand total 406"],
        ["GROUP_CONCAT", "SELECT branch,GROUP_CONCAT(name ORDER BY id) FROM students GROUP BY branch;", "CSE: Arun,Priya,Kiran; ECE: Ravi,Divya"],
        ["Conditional count", "SELECT SUM(CASE WHEN marks>=80 THEN 1 ELSE 0 END) FROM students;", "3"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 18 - SQL CONSTRAINTS
// ==================================================

const chapter18 = chapter(18, "SQL Constraints", [

    topic("NOT NULL",
        "NOT NULL prevents missing values in a column.",
        ["Name", "CREATE TEMPORARY TABLE nn_name(name VARCHAR(50) NOT NULL);", "Required name column"],
        ["Integer", "CREATE TEMPORARY TABLE nn_age(age INT NOT NULL);", "Required age column"],
        ["Inspect", "CREATE TEMPORARY TABLE nn_check(id INT NOT NULL); DESC nn_check;", "Null: NO"]
    ),

    topic("UNIQUE",
        "UNIQUE prevents duplicate non-NULL key values.",
        ["Email", "CREATE TEMPORARY TABLE uq_email(email VARCHAR(100) UNIQUE);", "Unique email column"],
        ["Composite", "CREATE TEMPORARY TABLE uq_pair(a INT,b INT,UNIQUE(a,b));", "Unique pair"],
        ["Named", "CREATE TEMPORARY TABLE uq_named(code INT,CONSTRAINT unique_code UNIQUE(code));", "Named unique constraint"]
    ),

    topic("DEFAULT",
        "DEFAULT supplies a value when a column is omitted.",
        ["Number", "CREATE TEMPORARY TABLE df_num(id INT,n INT DEFAULT 0); INSERT INTO df_num(id) VALUES(1); SELECT n FROM df_num;", "0"],
        ["Text", "CREATE TEMPORARY TABLE df_text(id INT,status VARCHAR(20) DEFAULT 'Active'); INSERT INTO df_text(id) VALUES(1); SELECT status FROM df_text;", "Active"],
        ["Boolean", "CREATE TEMPORARY TABLE df_bool(id INT,active BOOLEAN DEFAULT TRUE); INSERT INTO df_bool(id) VALUES(1); SELECT active FROM df_bool;", "1"]
    ),

    topic("CHECK",
        "CHECK enforces a condition on inserted or updated values.",
        ["Age", "CREATE TEMPORARY TABLE chk_age(age INT CHECK(age>=0));", "Nonnegative age constraint"],
        ["Marks", "CREATE TEMPORARY TABLE chk_marks(marks INT CHECK(marks BETWEEN 0 AND 100));", "Marks range constraint"],
        ["Fee", "CREATE TEMPORARY TABLE chk_fee(fee DECIMAL(8,2) CHECK(fee>=0));", "Nonnegative fee constraint"]
    ),

    topic("AUTO_INCREMENT",
        "AUTO_INCREMENT generates sequential identity values.",
        ["Identity", "CREATE TEMPORARY TABLE ai_demo(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(50)); INSERT INTO ai_demo(name) VALUES('Arun'); SELECT id FROM ai_demo;", "1"],
        ["Multiple", "CREATE TEMPORARY TABLE ai_many(id INT AUTO_INCREMENT PRIMARY KEY,n INT); INSERT INTO ai_many(n) VALUES(10),(20); SELECT id FROM ai_many;", "1, 2"],
        ["Custom start", "CREATE TEMPORARY TABLE ai_start(id INT AUTO_INCREMENT PRIMARY KEY) AUTO_INCREMENT=100; INSERT INTO ai_start VALUES(NULL); SELECT id FROM ai_start;", "100"]
    ),

    topic("Constraint Metadata",
        "Database metadata exposes defined constraints.",
        ["Constraints", "SELECT CONSTRAINT_NAME,CONSTRAINT_TYPE FROM information_schema.TABLE_CONSTRAINTS WHERE TABLE_SCHEMA='codebook_sql';", "Practice constraints"],
        ["Keys", "SHOW INDEX FROM students;", "Primary key index"],
        ["Columns", "SHOW FULL COLUMNS FROM students;", "Column definitions and attributes"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 19 - PRIMARY AND FOREIGN KEYS
// ==================================================

const chapter19 = chapter(19, "Primary and Foreign Keys", [

    topic("Primary Keys",
        "A primary key uniquely identifies each record.",
        ["Single", "CREATE TEMPORARY TABLE pk_one(id INT PRIMARY KEY);", "Primary key created"],
        ["Composite", "CREATE TEMPORARY TABLE pk_pair(a INT,b INT,PRIMARY KEY(a,b));", "Composite key created"],
        ["Inspect", "SHOW KEYS FROM students WHERE Key_name='PRIMARY';", "Primary key on id"]
    ),

    topic("Candidate and Alternate Keys",
        "Candidate keys uniquely identify rows; one may become the primary key.",
        ["Candidate", "CREATE TEMPORARY TABLE ck_demo(id INT PRIMARY KEY,email VARCHAR(100) NOT NULL UNIQUE);", "Two candidate keys"],
        ["Alternate", "CREATE TEMPORARY TABLE ak_demo(id INT PRIMARY KEY,code INT NOT NULL UNIQUE);", "Alternate unique key"],
        ["Composite", "CREATE TEMPORARY TABLE ck_pair(a INT NOT NULL,b INT NOT NULL,UNIQUE(a,b));", "Composite candidate key"]
    ),

    topic("Foreign Key Concepts",
        "Foreign keys reference candidate keys in related tables.",
        ["Parent lookup", "SELECT * FROM departments WHERE id=1;", "Computer Science"],
        ["Child lookup", "SELECT name FROM students WHERE department_id=1;", "Arun, Priya, Kiran"],
        ["Matching keys", "SELECT s.id,d.id FROM students s JOIN departments d ON s.department_id=d.id;", "Five matching relationships"]
    ),

    topic("Referential Integrity",
        "Referential integrity prevents invalid relationships.",
        ["Orphan check", "SELECT s.* FROM students s LEFT JOIN departments d ON s.department_id=d.id WHERE d.id IS NULL;", "No rows"],
        ["Missing student", "SELECT e.* FROM enrollments e LEFT JOIN students s ON e.student_id=s.id WHERE s.id IS NULL;", "No rows"],
        ["Missing course", "SELECT e.* FROM enrollments e LEFT JOIN courses c ON e.course_id=c.id WHERE c.id IS NULL;", "No rows"]
    ),

    topic("Foreign Key Creation",
        "Foreign key constraints enforce relationships between persistent InnoDB tables.",
        ["Parent", "CREATE TABLE IF NOT EXISTS cb_parent(id INT PRIMARY KEY) ENGINE=InnoDB;", "Parent table available"],
        ["Child", "CREATE TABLE IF NOT EXISTS cb_child(id INT PRIMARY KEY,parent_id INT,FOREIGN KEY(parent_id) REFERENCES cb_parent(id)) ENGINE=InnoDB;", "Child table with foreign key"],
        ["Metadata", "SELECT CONSTRAINT_NAME FROM information_schema.REFERENTIAL_CONSTRAINTS WHERE CONSTRAINT_SCHEMA='codebook_sql';", "Defined foreign key constraints"]
    ),

    topic("Referential Actions",
        "Referential actions define how parent updates and deletions affect children.",
        ["CASCADE", "CREATE TABLE IF NOT EXISTS cb_cascade(id INT PRIMARY KEY,pid INT,FOREIGN KEY(pid) REFERENCES cb_parent(id) ON DELETE CASCADE);", "Cascade rule defined"],
        ["SET NULL", "CREATE TABLE IF NOT EXISTS cb_setnull(id INT PRIMARY KEY,pid INT,FOREIGN KEY(pid) REFERENCES cb_parent(id) ON DELETE SET NULL);", "SET NULL rule defined"],
        ["RESTRICT", "CREATE TABLE IF NOT EXISTS cb_restrict(id INT PRIMARY KEY,pid INT,FOREIGN KEY(pid) REFERENCES cb_parent(id) ON DELETE RESTRICT);", "Restrict rule defined"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 20 - SQL JOINS
// ==================================================

const chapter20 = chapter(20, "SQL Joins", [

    topic("INNER JOIN",
        "INNER JOIN returns matching records from both tables.",
        ["Departments", "SELECT s.name,d.name FROM students s INNER JOIN departments d ON s.department_id=d.id;", "Five matches"],
        ["Enrollments", "SELECT s.name,e.course_id FROM students s JOIN enrollments e ON s.id=e.student_id;", "Four matches"],
        ["Courses", "SELECT e.student_id,c.title FROM enrollments e JOIN courses c ON e.course_id=c.id;", "Four matches"]
    ),

    topic("LEFT JOIN",
        "LEFT JOIN retains every record from the left table.",
        ["Students", "SELECT s.name,e.course_id FROM students s LEFT JOIN enrollments e ON s.id=e.student_id;", "Six rows"],
        ["Departments", "SELECT d.name,s.name FROM departments d LEFT JOIN students s ON d.id=s.department_id;", "Six rows"],
        ["Unenrolled", "SELECT s.name FROM students s LEFT JOIN enrollments e ON s.id=e.student_id WHERE e.student_id IS NULL;", "Divya, Kiran"]
    ),

    topic("RIGHT JOIN",
        "RIGHT JOIN retains every record from the right table.",
        ["Departments", "SELECT s.name,d.name FROM students s RIGHT JOIN departments d ON s.department_id=d.id;", "Six rows"],
        ["Students", "SELECT e.course_id,s.name FROM enrollments e RIGHT JOIN students s ON e.student_id=s.id;", "Six rows"],
        ["Unmatched", "SELECT d.name FROM students s RIGHT JOIN departments d ON s.department_id=d.id WHERE s.id IS NULL;", "Mechanical"]
    ),

    topic("CROSS JOIN",
        "CROSS JOIN produces all combinations of rows.",
        ["Students and courses", "SELECT s.name,c.title FROM students s CROSS JOIN courses c;", "15 combinations"],
        ["Count", "SELECT COUNT(*) FROM departments CROSS JOIN courses;", "9"],
        ["Literals", "SELECT * FROM (SELECT 1 AS a UNION ALL SELECT 2) x CROSS JOIN (SELECT 'A' AS b UNION ALL SELECT 'B') y;", "1A, 1B, 2A, 2B"]
    ),

    topic("SELF JOIN",
        "A self join compares records within the same table.",
        ["Same branch", "SELECT a.name,b.name FROM students a JOIN students b ON a.branch=b.branch AND a.id<b.id;", "Four student pairs"],
        ["Same age", "SELECT a.name,b.name FROM students a JOIN students b ON a.age=b.age AND a.id<b.id;", "Arun/Ravi, Priya/Kiran"],
        ["Higher marks", "SELECT a.name,b.name FROM students a JOIN students b ON a.marks>b.marks;", "Ten ordered pairs"]
    ),

    topic("Multiple and Full Joins",
        "Multiple joins combine several tables; full joins can be emulated in MySQL.",
        ["Three tables", "SELECT s.name,c.title FROM students s JOIN enrollments e ON s.id=e.student_id JOIN courses c ON e.course_id=c.id;", "Four student-course records"],
        ["Full join", "SELECT s.name AS student,d.name AS department FROM students s LEFT JOIN departments d ON s.department_id=d.id UNION ALL SELECT s.name,d.name FROM students s RIGHT JOIN departments d ON s.department_id=d.id WHERE s.id IS NULL;", "Six rows"],
        ["Filtered join", "SELECT s.name,c.title FROM students s JOIN enrollments e ON s.id=e.student_id JOIN courses c ON e.course_id=c.id WHERE c.title='SQL';", "Arun, Ravi"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 21 - SUBQUERIES
// ==================================================

const chapter21 = chapter(21, "Subqueries", [

    topic("Scalar Subqueries",
        "Scalar subqueries return one value.",
        ["Average", "SELECT name FROM students WHERE marks>(SELECT AVG(marks) FROM students);", "Arun, Priya, Divya"],
        ["Maximum", "SELECT name FROM students WHERE marks=(SELECT MAX(marks) FROM students);", "Priya"],
        ["Minimum", "SELECT title FROM courses WHERE fee=(SELECT MIN(fee) FROM courses);", "SQL"]
    ),

    topic("IN Subqueries",
        "IN compares values against a subquery result.",
        ["Enrolled", "SELECT name FROM students WHERE id IN(SELECT student_id FROM enrollments);", "Arun, Priya, Ravi"],
        ["SQL course", "SELECT name FROM students WHERE id IN(SELECT student_id FROM enrollments WHERE course_id=3);", "Arun, Ravi"],
        ["Departments", "SELECT name FROM students WHERE department_id IN(SELECT id FROM departments WHERE name='Computer Science');", "Arun, Priya, Kiran"]
    ),

    topic("EXISTS",
        "EXISTS tests whether a subquery returns any records.",
        ["Exists", "SELECT name FROM students s WHERE EXISTS(SELECT 1 FROM enrollments e WHERE e.student_id=s.id);", "Arun, Priya, Ravi"],
        ["Not exists", "SELECT name FROM students s WHERE NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.student_id=s.id);", "Divya, Kiran"],
        ["Department", "SELECT name FROM departments d WHERE EXISTS(SELECT 1 FROM students s WHERE s.department_id=d.id);", "Computer Science, Electronics"]
    ),

    topic("ANY and ALL",
        "ANY and ALL compare a value against multiple subquery values.",
        ["ANY", "SELECT name FROM students WHERE marks>ANY(SELECT marks FROM students WHERE branch='ECE');", "Arun, Priya, Divya"],
        ["ALL", "SELECT name FROM students WHERE marks>ALL(SELECT marks FROM students WHERE branch='ECE');", "Priya"],
        ["SOME", "SELECT name FROM students WHERE marks=SOME(SELECT marks FROM students WHERE branch='ECE');", "Ravi, Divya"]
    ),

    topic("Correlated Subqueries",
        "A correlated subquery refers to values from the outer query.",
        ["Branch average", "SELECT name FROM students s WHERE marks>(SELECT AVG(marks) FROM students t WHERE t.branch=s.branch);", "Arun, Priya, Divya"],
        ["Enrollment count", "SELECT name,(SELECT COUNT(*) FROM enrollments e WHERE e.student_id=s.id) AS total FROM students s;", "2, 1, 1, 0, 0"],
        ["Branch maximum", "SELECT name FROM students s WHERE marks=(SELECT MAX(marks) FROM students t WHERE t.branch=s.branch);", "Priya, Divya"]
    ),

    topic("Derived Tables",
        "A derived table is a subquery used in the FROM clause.",
        ["Average", "SELECT * FROM (SELECT AVG(marks) AS average_marks FROM students) x;", "81.2"],
        ["Grouped", "SELECT * FROM (SELECT branch,COUNT(*) AS total FROM students GROUP BY branch) x WHERE total>2;", "CSE: 3"],
        ["Top two", "SELECT AVG(marks) FROM (SELECT marks FROM students ORDER BY marks DESC LIMIT 2) x;", "90"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 22 - SET OPERATIONS
// ==================================================

const chapter22 = chapter(22, "UNION and Set Operations", [

    topic("UNION",
        "UNION combines results and removes duplicates.",
        ["Numbers", "SELECT 1 AS n UNION SELECT 2;", "1, 2"],
        ["Duplicates", "SELECT 1 AS n UNION SELECT 1;", "1"],
        ["Branches", "SELECT branch FROM students WHERE age=19 UNION SELECT branch FROM students WHERE age=20;", "CSE, ECE"]
    ),

    topic("UNION ALL",
        "UNION ALL combines results while retaining duplicates.",
        ["Numbers", "SELECT 1 AS n UNION ALL SELECT 1;", "1, 1"],
        ["Three values", "SELECT 1 AS n UNION ALL SELECT 2 UNION ALL SELECT 3;", "1, 2, 3"],
        ["Branches", "SELECT branch FROM students UNION ALL SELECT branch FROM students;", "Ten rows"]
    ),

    topic("INTERSECT Concepts",
        "Intersection returns values present in both sets.",
        ["Branch", "SELECT DISTINCT a.branch FROM students a JOIN students b ON a.branch=b.branch WHERE a.age=19 AND b.age=20;", "CSE"],
        ["IN", "SELECT DISTINCT branch FROM students WHERE age=19 AND branch IN(SELECT branch FROM students WHERE age=20);", "CSE"],
        ["Native", "SELECT 1 AS n INTERSECT SELECT 1;", "1; requires MySQL 8.0.31+"]
    ),

    topic("EXCEPT Concepts",
        "Set difference returns values present only in the first set.",
        ["NOT EXISTS", "SELECT name FROM students s WHERE NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.student_id=s.id);", "Divya, Kiran"],
        ["LEFT JOIN", "SELECT s.name FROM students s LEFT JOIN enrollments e ON s.id=e.student_id WHERE e.student_id IS NULL;", "Divya, Kiran"],
        ["Native", "SELECT 1 AS n EXCEPT SELECT 2;", "1; requires MySQL 8.0.31+"]
    ),

    topic("Sorting Combined Results",
        "Combined results can be sorted and limited.",
        ["Ascending", "SELECT 3 AS n UNION SELECT 1 ORDER BY n;", "1, 3"],
        ["Descending", "SELECT 3 AS n UNION SELECT 1 ORDER BY n DESC;", "3, 1"],
        ["Limit", "SELECT 3 AS n UNION SELECT 1 ORDER BY n LIMIT 1;", "1"]
    ),

    topic("Set Compatibility",
        "Set operations require compatible result-column counts.",
        ["Two columns", "SELECT 1 AS id,'A' AS label UNION ALL SELECT 2,'B';", "1 A | 2 B"],
        ["Text", "SELECT 'Python' AS subject UNION SELECT 'SQL';", "Python, SQL"],
        ["NULL placeholder", "SELECT 1 AS id,NULL AS note UNION ALL SELECT 2,'Ready';", "1 NULL | 2 Ready"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 23 - VIEWS
// ==================================================

const chapter23 = chapter(23, "Views", [

    topic("Creating Views",
        "A view stores a reusable query definition.",
        ["Basic", "CREATE OR REPLACE VIEW cb_student_view AS SELECT id,name FROM students;", "View created"],
        ["Filtered", "CREATE OR REPLACE VIEW cb_cse_view AS SELECT * FROM students WHERE branch='CSE';", "Filtered view created"],
        ["Aggregate", "CREATE OR REPLACE VIEW cb_avg_view AS SELECT branch,AVG(marks) AS average_marks FROM students GROUP BY branch;", "Summary view created"]
    ),

    topic("Querying Views",
        "Views can be queried similarly to tables.",
        ["All", "SELECT * FROM cb_student_view;", "Five student records"],
        ["Filter", "SELECT * FROM cb_student_view WHERE id=101;", "Arun"],
        ["Aggregate", "SELECT * FROM cb_avg_view;", "Two branch averages"]
    ),

    topic("Views with Joins",
        "Views can simplify multi-table queries.",
        ["Create", "CREATE OR REPLACE VIEW cb_department_view AS SELECT s.name AS student,d.name AS department FROM students s JOIN departments d ON s.department_id=d.id;", "Join view created"],
        ["Read", "SELECT * FROM cb_department_view;", "Five student-department records"],
        ["Filter", "SELECT student FROM cb_department_view WHERE department='Electronics';", "Ravi, Divya"]
    ),

    topic("View Metadata",
        "MySQL stores metadata describing view definitions.",
        ["Definition", "SHOW CREATE VIEW cb_student_view;", "View creation statement"],
        ["List", "SHOW FULL TABLES WHERE Table_type='VIEW';", "Available views"],
        ["Information schema", "SELECT TABLE_NAME FROM information_schema.VIEWS WHERE TABLE_SCHEMA='codebook_sql';", "Practice view names"]
    ),

    topic("Updating View Definitions",
        "View definitions can be replaced or altered.",
        ["Replace", "CREATE OR REPLACE VIEW cb_marks_view AS SELECT name,marks FROM students;", "View created"],
        ["Alter", "ALTER VIEW cb_marks_view AS SELECT name,marks,branch FROM students;", "Branch included"],
        ["Read", "SELECT * FROM cb_marks_view;", "Five records with branch"]
    ),

    topic("View Check Options",
        "CHECK OPTION restricts modifications through certain updatable views.",
        ["Local", "CREATE OR REPLACE VIEW cb_local_view AS SELECT * FROM students WHERE marks>=80 WITH LOCAL CHECK OPTION;", "Local check option"],
        ["Cascaded", "CREATE OR REPLACE VIEW cb_check_view AS SELECT * FROM students WHERE branch='CSE' WITH CASCADED CHECK OPTION;", "Cascaded check option"],
        ["Inspect", "SHOW CREATE VIEW cb_check_view;", "Definition includes check option"]
    )
], "Intermediate");

// ==================================================
// CHAPTER 24 - INDEXES
// ==================================================

const chapter24 = chapter(24, "Indexes", [

    topic("Index Fundamentals",
        "Indexes help the database locate records efficiently.",
        ["Primary", "SHOW INDEX FROM students;", "Primary index on id"],
        ["Lookup", "EXPLAIN SELECT * FROM students WHERE id=101;", "Execution plan"],
        ["Range", "EXPLAIN SELECT * FROM students WHERE id BETWEEN 101 AND 103;", "Range query plan"]
    ),

    topic("Creating Indexes",
        "CREATE INDEX defines an additional access structure.",
        ["Single", "CREATE TEMPORARY TABLE ix_one AS SELECT * FROM students; CREATE INDEX ix_marks ON ix_one(marks);", "Marks index created"],
        ["Text", "CREATE TEMPORARY TABLE ix_text AS SELECT * FROM students; CREATE INDEX ix_name ON ix_text(name);", "Name index created"],
        ["Unique", "CREATE TEMPORARY TABLE ix_unique AS SELECT * FROM students; CREATE UNIQUE INDEX ix_id ON ix_unique(id);", "Unique index created"]
    ),

    topic("Composite Indexes",
        "Composite indexes contain multiple columns in a specified order.",
        ["Branch marks", "CREATE TEMPORARY TABLE ix_comp AS SELECT * FROM students; CREATE INDEX ix_bm ON ix_comp(branch,marks);", "Composite index created"],
        ["Age branch", "CREATE TEMPORARY TABLE ix_age AS SELECT * FROM students; CREATE INDEX ix_ab ON ix_age(age,branch);", "Composite index created"],
        ["Inspect", "CREATE TEMPORARY TABLE ix_show AS SELECT * FROM students; CREATE INDEX ix_demo ON ix_show(branch,marks); SHOW INDEX FROM ix_show;", "Two index-column entries"]
    ),

    topic("Removing Indexes",
        "DROP INDEX removes an index without deleting table records.",
        ["DROP", "CREATE TEMPORARY TABLE ix_drop(id INT); CREATE INDEX ix_d ON ix_drop(id); DROP INDEX ix_d ON ix_drop;", "Index removed"],
        ["ALTER", "CREATE TEMPORARY TABLE ix_alt(id INT); CREATE INDEX ix_a ON ix_alt(id); ALTER TABLE ix_alt DROP INDEX ix_a;", "Index removed"],
        ["Verify", "CREATE TEMPORARY TABLE ix_verify(id INT); CREATE INDEX ix_v ON ix_verify(id); DROP INDEX ix_v ON ix_verify; SHOW INDEX FROM ix_verify;", "No indexes"]
    ),

    topic("Execution Plans",
        "EXPLAIN describes how MySQL intends to execute a query.",
        ["Simple", "EXPLAIN SELECT * FROM students;", "Table access plan"],
        ["Filter", "EXPLAIN SELECT * FROM students WHERE marks>80;", "Filtered access plan"],
        ["Join", "EXPLAIN SELECT s.name,d.name FROM students s JOIN departments d ON s.department_id=d.id;", "Join execution plan"]
    ),

    topic("Index Optimization",
        "Query structure and selectivity influence index usefulness.",
        ["Equality", "EXPLAIN SELECT * FROM students WHERE id=103;", "Primary-key lookup plan"],
        ["Function", "EXPLAIN SELECT * FROM students WHERE id+1=104;", "Expression-based filter plan"],
        ["Rewrite", "EXPLAIN SELECT * FROM students WHERE id=104-1;", "Direct key comparison plan"]
    )
], "Advanced");

// ==================================================
// CHAPTER 25 - STORED PROCEDURES
// ==================================================

const chapter25 = chapter(25, "Stored Procedures", [

    topic("Procedure Creation",
        "A stored procedure saves a reusable SQL operation.",
        ["Create", "CREATE PROCEDURE cb_list_students() SELECT * FROM students;", "Procedure created"],
        ["Call", "CALL cb_list_students();", "Five records"],
        ["Definition", "SHOW CREATE PROCEDURE cb_list_students;", "Procedure definition"]
    ),

    topic("IN Parameters",
        "IN parameters provide input values to procedures.",
        ["Create", "CREATE PROCEDURE cb_find_student(IN sid INT) SELECT * FROM students WHERE id=sid;", "Procedure created"],
        ["Call 101", "CALL cb_find_student(101);", "Arun"],
        ["Call 102", "CALL cb_find_student(102);", "Priya"]
    ),

    topic("OUT Parameters",
        "OUT parameters return values to the caller.",
        ["Create", "CREATE PROCEDURE cb_student_count(OUT total INT) SELECT COUNT(*) INTO total FROM students;", "Procedure created"],
        ["Call", "CALL cb_student_count(@total);", "Output variable assigned"],
        ["Read", "SELECT @total;", "5 after procedure call"]
    ),

    topic("INOUT Parameters",
        "INOUT parameters receive and return values.",
        ["Create", "CREATE PROCEDURE cb_add_ten(INOUT n INT) SET n=n+10;", "Procedure created"],
        ["Initialize", "SET @number=20; CALL cb_add_ten(@number);", "Variable updated"],
        ["Result", "SELECT @number;", "30 after previous example"]
    ),

    topic("Procedure Filtering",
        "Procedures can encapsulate parameterized queries.",
        ["Create", "CREATE PROCEDURE cb_by_branch(IN b VARCHAR(20)) SELECT name,marks FROM students WHERE branch=b;", "Procedure created"],
        ["CSE", "CALL cb_by_branch('CSE');", "Three records"],
        ["ECE", "CALL cb_by_branch('ECE');", "Two records"]
    ),

    topic("Procedure Management",
        "Routine metadata helps inspect and manage stored procedures.",
        ["Status", "SHOW PROCEDURE STATUS WHERE Db='codebook_sql';", "Practice procedures"],
        ["Metadata", "SELECT ROUTINE_NAME FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA='codebook_sql' AND ROUTINE_TYPE='PROCEDURE';", "Procedure names"],
        ["Drop demo", "CREATE PROCEDURE cb_drop_proc() SELECT 1; DROP PROCEDURE cb_drop_proc;", "Demonstration procedure removed"]
    )
], "Advanced");

// ==================================================
// CHAPTER 26 - STORED FUNCTIONS
// ==================================================

const chapter26 = chapter(26, "Stored Functions", [

    topic("Function Creation",
        "A stored function returns a value that can be used in expressions.",
        ["Create", "CREATE FUNCTION cb_square(n INT) RETURNS INT DETERMINISTIC NO SQL RETURN n*n;", "Function created"],
        ["Call", "SELECT cb_square(5);", "25"],
        ["Another input", "SELECT cb_square(10);", "100"]
    ),

    topic("Multiple Parameters",
        "Functions can accept multiple input parameters.",
        ["Create", "CREATE FUNCTION cb_add(a INT,b INT) RETURNS INT DETERMINISTIC NO SQL RETURN a+b;", "Function created"],
        ["Call", "SELECT cb_add(10,20);", "30"],
        ["Expression", "SELECT cb_add(5,6)*2;", "22"]
    ),

    topic("Conditional Functions",
        "Stored functions can return condition-dependent values.",
        ["Create", "CREATE FUNCTION cb_result(m INT) RETURNS VARCHAR(10) DETERMINISTIC NO SQL RETURN IF(m>=40,'Pass','Fail');", "Function created"],
        ["Pass", "SELECT cb_result(85);", "Pass"],
        ["Fail", "SELECT cb_result(30);", "Fail"]
    ),

    topic("String Functions",
        "Custom functions can encapsulate text transformations.",
        ["Create", "CREATE FUNCTION cb_greet(n VARCHAR(50)) RETURNS VARCHAR(100) DETERMINISTIC NO SQL RETURN CONCAT('Hello ',n);", "Function created"],
        ["Call", "SELECT cb_greet('Arun');", "Hello Arun"],
        ["Table", "SELECT cb_greet(name) FROM students;", "Five greetings"]
    ),

    topic("Numeric Functions",
        "Custom numeric functions can encapsulate calculations.",
        ["Create", "CREATE FUNCTION cb_discount(f DECIMAL(10,2)) RETURNS DECIMAL(10,2) DETERMINISTIC NO SQL RETURN f*0.9;", "Function created"],
        ["Value", "SELECT cb_discount(1000);", "900.00"],
        ["Courses", "SELECT title,cb_discount(fee) FROM courses;", "1800, 2250, 1350"]
    ),

    topic("Function Management",
        "Stored function definitions can be inspected and removed.",
        ["Definition", "SHOW CREATE FUNCTION cb_square;", "Function definition"],
        ["Status", "SHOW FUNCTION STATUS WHERE Db='codebook_sql';", "Practice functions"],
        ["Drop demo", "CREATE FUNCTION cb_drop_func() RETURNS INT DETERMINISTIC NO SQL RETURN 1; DROP FUNCTION cb_drop_func;", "Demonstration function removed"]
    )
], "Advanced");

// ==================================================
// CHAPTER 27 - TRIGGERS
// ==================================================

const chapter27 = chapter(27, "Triggers", [

    topic("Trigger Practice Tables",
        "Triggers automatically respond to table modification events.",
        ["Data table", "CREATE TABLE IF NOT EXISTS cb_trigger_data(id INT PRIMARY KEY,n INT);", "Practice table created"],
        ["Audit table", "CREATE TABLE IF NOT EXISTS cb_trigger_log(message VARCHAR(100));", "Audit table created"],
        ["Inspect", "SHOW TRIGGERS FROM codebook_sql;", "Current triggers"]
    ),

    topic("BEFORE INSERT",
        "A BEFORE INSERT trigger can adjust incoming row values.",
        ["Create", "CREATE TRIGGER cb_before_insert BEFORE INSERT ON cb_trigger_data FOR EACH ROW SET NEW.n=ABS(NEW.n);", "Trigger created"],
        ["Insert", "INSERT INTO cb_trigger_data VALUES(1,-20);", "Value stored as 20"],
        ["Verify", "SELECT n FROM cb_trigger_data WHERE id=1;", "20"]
    ),

    topic("AFTER INSERT",
        "An AFTER INSERT trigger runs after a row is inserted.",
        ["Create", "CREATE TRIGGER cb_after_insert AFTER INSERT ON cb_trigger_data FOR EACH ROW INSERT INTO cb_trigger_log VALUES(CONCAT('Inserted ',NEW.id));", "Audit trigger created"],
        ["Insert", "INSERT INTO cb_trigger_data VALUES(2,30);", "Row and audit message inserted"],
        ["Log", "SELECT * FROM cb_trigger_log;", "Inserted 2"]
    ),

    topic("BEFORE UPDATE",
        "A BEFORE UPDATE trigger can validate or transform new values.",
        ["Create", "CREATE TRIGGER cb_before_update BEFORE UPDATE ON cb_trigger_data FOR EACH ROW SET NEW.n=ABS(NEW.n);", "Trigger created"],
        ["Update", "UPDATE cb_trigger_data SET n=-50 WHERE id=2;", "Value becomes 50"],
        ["Verify", "SELECT n FROM cb_trigger_data WHERE id=2;", "50"]
    ),

    topic("AFTER DELETE",
        "An AFTER DELETE trigger can record information about deleted rows.",
        ["Create", "CREATE TRIGGER cb_after_delete AFTER DELETE ON cb_trigger_data FOR EACH ROW INSERT INTO cb_trigger_log VALUES(CONCAT('Deleted ',OLD.id));", "Trigger created"],
        ["Delete", "DELETE FROM cb_trigger_data WHERE id=2;", "Practice row removed"],
        ["Log", "SELECT * FROM cb_trigger_log;", "Inserted 2 and Deleted 2"]
    ),

    topic("Trigger Management",
        "Trigger metadata describes automatic database operations.",
        ["Definition", "SHOW CREATE TRIGGER cb_before_insert;", "Trigger definition"],
        ["Metadata", "SELECT TRIGGER_NAME,EVENT_MANIPULATION,ACTION_TIMING FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA='codebook_sql';", "Practice trigger metadata"],
        ["List", "SHOW TRIGGERS FROM codebook_sql;", "Four practice triggers"]
    )
], "Advanced");

// ==================================================
// CHAPTER 28 - WINDOW FUNCTIONS AND CTES
// ==================================================

const chapter28 = chapter(28, "Window Functions and CTEs", [

    topic("ROW_NUMBER",
        "ROW_NUMBER assigns sequential numbers within a window.",
        ["Overall", "SELECT name,ROW_NUMBER() OVER(ORDER BY marks DESC) AS rn FROM students;", "Ranks 1 through 5"],
        ["Branch", "SELECT name,ROW_NUMBER() OVER(PARTITION BY branch ORDER BY marks DESC) AS rn FROM students;", "Branch-wise row numbers"],
        ["ID", "SELECT name,ROW_NUMBER() OVER(ORDER BY id) AS rn FROM students;", "Arun 1 through Kiran 5"]
    ),

    topic("Ranking Functions",
        "Ranking functions assign positions according to ordering.",
        ["RANK", "SELECT name,RANK() OVER(ORDER BY age) AS r FROM students ORDER BY age,id;", "1, 1, 3, 3, 5"],
        ["DENSE_RANK", "SELECT name,DENSE_RANK() OVER(ORDER BY age) AS r FROM students ORDER BY age,id;", "1, 1, 2, 2, 3"],
        ["NTILE", "SELECT name,NTILE(2) OVER(ORDER BY marks DESC) AS bucket FROM students;", "1, 1, 1, 2, 2"]
    ),

    topic("Window Aggregates",
        "Window aggregates calculate summaries without collapsing rows.",
        ["SUM", "SELECT name,SUM(marks) OVER() AS total FROM students;", "406 on every row"],
        ["AVG", "SELECT name,AVG(marks) OVER(PARTITION BY branch) AS average FROM students;", "Branch average on each row"],
        ["Running total", "SELECT id,SUM(marks) OVER(ORDER BY id ROWS UNBOUNDED PRECEDING) AS total FROM students;", "85, 177, 253, 341, 406"]
    ),

    topic("LAG and LEAD",
        "Navigation functions access nearby rows in a window.",
        ["LAG", "SELECT name,LAG(marks) OVER(ORDER BY id) AS previous_marks FROM students;", "NULL, 85, 92, 76, 88"],
        ["LEAD", "SELECT name,LEAD(marks) OVER(ORDER BY id) AS next_marks FROM students;", "92, 76, 88, 65, NULL"],
        ["FIRST_VALUE", "SELECT name,FIRST_VALUE(marks) OVER(ORDER BY marks DESC) AS highest FROM students;", "92 on every row"]
    ),

    topic("Common Table Expressions",
        "CTEs define named temporary query results.",
        ["Basic", "WITH high_marks AS (SELECT * FROM students WHERE marks>=85) SELECT name FROM high_marks;", "Arun, Priya, Divya"],
        ["Aggregate", "WITH totals AS (SELECT branch,COUNT(*) AS n FROM students GROUP BY branch) SELECT * FROM totals;", "CSE: 3, ECE: 2"],
        ["Multiple", "WITH a AS (SELECT 10 AS n),b AS (SELECT 20 AS n) SELECT a.n+b.n FROM a CROSS JOIN b;", "30"]
    ),

    topic("Recursive CTEs",
        "Recursive CTEs generate results through repeated evaluation.",
        ["Numbers", "WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n<5) SELECT n FROM nums;", "1, 2, 3, 4, 5"],
        ["Even numbers", "WITH RECURSIVE nums AS (SELECT 2 AS n UNION ALL SELECT n+2 FROM nums WHERE n<10) SELECT n FROM nums;", "2, 4, 6, 8, 10"],
        ["Sum", "WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n<10) SELECT SUM(n) FROM nums;", "55"]
    )
], "Advanced");

// ==================================================
// CHAPTER 29 - NORMALIZATION AND OPTIMIZATION
// ==================================================

const chapter29 = chapter(29, "Normalization and Optimization", [

    topic("First Normal Form",
        "1NF requires atomic attribute values rather than repeating groups.",
        ["Student", "SELECT id,name FROM students;", "One student name per record"],
        ["Course", "SELECT id,title FROM courses;", "One course title per record"],
        ["Enrollment", "SELECT student_id,course_id FROM enrollments;", "One student-course pair per row"]
    ),

    topic("Second Normal Form",
        "2NF removes partial dependencies on composite candidate keys.",
        ["Student attributes", "SELECT id,name FROM students;", "Student-specific attributes"],
        ["Course attributes", "SELECT id,title,fee FROM courses;", "Course-specific attributes"],
        ["Relationship", "SELECT * FROM enrollments;", "Composite relationship key"]
    ),

    topic("Third Normal Form",
        "3NF removes inappropriate transitive dependencies.",
        ["Departments", "SELECT * FROM departments;", "Independent department information"],
        ["Reference", "SELECT id,department_id FROM students;", "Student department references"],
        ["Reconstruct", "SELECT s.name,d.name FROM students s JOIN departments d ON s.department_id=d.id;", "Combined normalized information"]
    ),

    topic("BCNF Concepts",
        "BCNF requires every determinant of a nontrivial functional dependency to be a superkey.",
        ["Key", "SHOW INDEX FROM departments;", "Primary department key"],
        ["Dependency", "SELECT id,name FROM departments;", "Department ID determines name"],
        ["Composite", "SHOW INDEX FROM enrollments;", "Composite primary key"]
    ),

    topic("Query Optimization",
        "Efficient queries retrieve necessary data using appropriate access paths.",
        ["Projection", "SELECT name,marks FROM students WHERE id=101;", "Arun | 85"],
        ["Existence", "SELECT EXISTS(SELECT 1 FROM students WHERE id=101);", "1"],
        ["Range", "SELECT name FROM students WHERE joined>='2026-06-01' AND joined<'2026-06-04';", "Arun, Priya, Ravi"]
    ),

    topic("Performance Analysis",
        "Execution plans and metadata help evaluate query performance.",
        ["EXPLAIN", "EXPLAIN SELECT name FROM students WHERE id=101;", "Estimated execution plan"],
        ["JSON plan", "EXPLAIN FORMAT=JSON SELECT * FROM students WHERE marks>=80;", "JSON execution plan"],
        ["Analyze", "EXPLAIN ANALYZE SELECT * FROM students WHERE id=101;", "Actual read-query execution statistics; MySQL 8.0.18+"]
    )
], "Advanced");

// ==================================================
// CHAPTER 30 - PRACTICE AND MINI PROJECTS
// ==================================================

const chapter30 = chapter(30, "Practice Programs and Mini Projects", [

    topic("Student Management System",
        "SQL supports student record management and academic reporting.",
        ["Student list", "SELECT id,name,branch FROM students ORDER BY id;", "Five students"],
        ["Topper", "SELECT name,marks FROM students ORDER BY marks DESC LIMIT 1;", "Priya | 92"],
        ["Branch report", "SELECT branch,COUNT(*) AS total,ROUND(AVG(marks),2) AS average FROM students GROUP BY branch;", "CSE: 3, 80.67; ECE: 2, 82"]
    ),

    topic("Course Registration System",
        "Registration systems connect students and available courses.",
        ["Registrations", "SELECT s.name,c.title FROM enrollments e JOIN students s ON e.student_id=s.id JOIN courses c ON e.course_id=c.id;", "Four registrations"],
        ["Popular course", "SELECT c.title,COUNT(*) AS total FROM enrollments e JOIN courses c ON e.course_id=c.id GROUP BY c.id,c.title ORDER BY total DESC LIMIT 1;", "SQL | 2"],
        ["Unregistered", "SELECT name FROM students s WHERE NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.student_id=s.id);", "Divya, Kiran"]
    ),

    topic("Fee Management System",
        "Fee reports calculate enrollment costs and totals.",
        ["Student fees", "SELECT s.name,SUM(c.fee) AS total FROM students s JOIN enrollments e ON s.id=e.student_id JOIN courses c ON e.course_id=c.id GROUP BY s.id,s.name;", "Arun: 3500, Priya: 2500, Ravi: 1500"],
        ["Total fees", "SELECT SUM(c.fee) FROM enrollments e JOIN courses c ON e.course_id=c.id;", "7500"],
        ["Discount", "SELECT title,fee*0.9 AS discounted FROM courses;", "Python: 1800, Java: 2250, SQL: 1350"]
    ),

    topic("Academic Result System",
        "Academic result queries calculate grades and rankings.",
        ["Grades", "SELECT name,CASE WHEN marks>=90 THEN 'A' WHEN marks>=75 THEN 'B' ELSE 'C' END AS grade FROM students;", "B, A, B, B, C"],
        ["Rank", "SELECT name,RANK() OVER(ORDER BY marks DESC) AS student_rank FROM students;", "Priya, Divya, Arun, Ravi, Kiran"],
        ["Above average", "SELECT name,marks FROM students WHERE marks>(SELECT AVG(marks) FROM students);", "Arun, Priya, Divya"]
    ),

    topic("Department Management",
        "Department reports summarize organizational information.",
        ["Counts", "SELECT d.name,COUNT(s.id) AS total FROM departments d LEFT JOIN students s ON d.id=s.department_id GROUP BY d.id,d.name;", "Computer Science: 3, Electronics: 2, Mechanical: 0"],
        ["Empty", "SELECT d.name FROM departments d LEFT JOIN students s ON d.id=s.department_id WHERE s.id IS NULL;", "Mechanical"],
        ["Average", "SELECT d.name,ROUND(AVG(s.marks),2) FROM departments d JOIN students s ON d.id=s.department_id GROUP BY d.id,d.name;", "Computer Science: 80.67, Electronics: 82"]
    ),

    topic("Analytics Dashboard",
        "Dashboard queries provide key database statistics.",
        ["Statistics", "SELECT COUNT(*) AS total,AVG(marks) AS average,MAX(marks) AS highest FROM students;", "5 | 81.2 | 92"],
        ["Course summary", "SELECT COUNT(*) AS courses,SUM(fee) AS total_fee FROM courses;", "3 | 6000"],
        ["Enrollment summary", "SELECT COUNT(*) AS registrations,COUNT(DISTINCT student_id) AS registered_students FROM enrollments;", "4 | 3"]
    )
], "Advanced");

// ==================================================
// EXPORT ALL 30 CHAPTERS
// ==================================================

export const sqlLessons = [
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

export const sqlChapters = [
    ...new Set(sqlLessons.map(lesson => lesson.category))
];

export const sqlStatistics = {
    chapters: sqlChapters.length,

    lessons: sqlLessons.length,

    examples: sqlLessons.reduce(
        (total, lesson) => total + lesson.examples.length,
        0
    ),

    duplicateIds:
        sqlLessons.length -
        new Set(sqlLessons.map(lesson => lesson.id)).size
};

if (
    sqlStatistics.chapters !== 30 ||
    sqlStatistics.lessons !== 180 ||
    sqlStatistics.examples < 500 ||
    sqlStatistics.duplicateIds !== 0
) {
    throw new Error("SQL library validation failed.");
}
