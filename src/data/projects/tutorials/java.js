// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "java-01": {
        "introduction": "Build a console report card using a Student class and an array of marks.",
        "requirements": [
            "JDK 17 or later",
            "Classes and arrays",
            "Scanner and conditionals"
        ],
        "explanation": [
            "Create a Student class with a name and three marks.",
            "Read marks and reject values outside 0–100.",
            "Compute the average and determine a grade.",
            "Print a formatted report card."
        ],
        "files": [
            {
                "name": "StudentReport.java",
                "code": "import java.util.Scanner;\n\npublic class StudentReport {\n    static class Student {\n        final String name;\n        final double[] marks;\n\n        Student(String name, double[] marks) {\n            this.name = name;\n            this.marks = marks.clone();\n        }\n\n        double average() {\n            double total = 0;\n            for (double mark : marks) total += mark;\n            return total / marks.length;\n        }\n\n        String grade() {\n            double a = average();\n            if (a >= 90) return \"A\";\n            if (a >= 75) return \"B\";\n            if (a >= 60) return \"C\";\n            if (a >= 40) return \"D\";\n            return \"F\";\n        }\n\n        void printReport() {\n            System.out.println(\"\\nSTUDENT REPORT CARD\");\n            System.out.println(\"Name: \" + name);\n            for (int i = 0; i < marks.length; i++)\n                System.out.printf(\"Subject %d: %.2f%n\", i + 1, marks[i]);\n            System.out.printf(\"Average: %.2f%n\", average());\n            System.out.println(\"Grade: \" + grade());\n        }\n    }\n\n    public static void main(String[] args) {\n        try (Scanner in = new Scanner(System.in)) {\n            System.out.print(\"Student name: \");\n            String name = in.nextLine().trim();\n            if (name.isEmpty()) {\n                System.out.println(\"Name is required.\");\n                return;\n            }\n            double[] marks = new double[3];\n            for (int i = 0; i < marks.length; i++) {\n                System.out.print(\"Subject \" + (i + 1) + \" marks: \");\n                if (!in.hasNextDouble()) {\n                    System.out.println(\"Enter a number.\");\n                    return;\n                }\n                marks[i] = in.nextDouble();\n                if (!(marks[i] >= 0 && marks[i] <= 100)) {\n                    System.out.println(\"Marks must be between 0 and 100.\");\n                    return;\n                }\n            }\n            new Student(name, marks).printReport();\n        }\n    }\n}\n"
            }
        ],
        "commands": [
            "javac StudentReport.java",
            "java StudentReport"
        ],
        "output": "Student name: Alex\nSubject 1 marks: 95\nSubject 2 marks: 85\nSubject 3 marks: 90\n\nSTUDENT REPORT CARD\nName: Alex\nSubject 1: 95.00\nSubject 2: 85.00\nSubject 3: 90.00\nAverage: 90.00\nGrade: A",
        "challenges": [
            "Add subject names.",
            "Store multiple student reports.",
            "Find the highest average."
        ]
    },
    "java-02": {
        "introduction": "Register fictional students for courses using classes, maps and sets.",
        "requirements": [
            "JDK 17 or later",
            "OOP",
            "Collections",
            "Exception handling"
        ],
        "explanation": [
            "Store students and courses in maps indexed by IDs.",
            "Represent enrollment with a set of course IDs per student.",
            "Validate both IDs before registering.",
            "Prevent duplicates and show the selected student's courses."
        ],
        "files": [
            {
                "name": "CourseRegistration.java",
                "code": "import java.util.*;\n\npublic class CourseRegistration {\n    record Course(String id, String title) {}\n\n    static class Student {\n        final String id, name;\n        final Set<String> courses = new LinkedHashSet<>();\n        Student(String id, String name) {\n            this.id = id;\n            this.name = name;\n        }\n    }\n\n    static final Map<String, Student> students = new LinkedHashMap<>();\n    static final Map<String, Course> courses = new LinkedHashMap<>();\n\n    static void register(String studentId, String courseId) {\n        Student student = students.get(studentId);\n        if (student == null || !courses.containsKey(courseId))\n            throw new IllegalArgumentException(\"Unknown student or course.\");\n        if (!student.courses.add(courseId))\n            throw new IllegalArgumentException(\"Already registered.\");\n        System.out.println(student.name + \" registered for \" +\n                           courses.get(courseId).title());\n    }\n\n    static void show(String studentId) {\n        Student student = students.get(studentId);\n        if (student == null) {\n            System.out.println(\"Unknown student.\");\n            return;\n        }\n        System.out.println(\"Courses for \" + student.name + \":\");\n        if (student.courses.isEmpty()) System.out.println(\"None\");\n        for (String id : student.courses)\n            System.out.println(id + \" \" + courses.get(id).title());\n    }\n\n    public static void main(String[] args) {\n        students.put(\"S1\", new Student(\"S1\", \"Alex\"));\n        students.put(\"S2\", new Student(\"S2\", \"Sam\"));\n        courses.put(\"C1\", new Course(\"C1\", \"Java\"));\n        courses.put(\"C2\", new Course(\"C2\", \"Databases\"));\n        try (Scanner in = new Scanner(System.in)) {\n            while (true) {\n                System.out.println(\"\\n1. Students and courses  2. Register  3. Show  4. Exit\");\n                System.out.print(\"Choice: \");\n                String choice = in.nextLine().trim();\n                if (choice.equals(\"4\")) return;\n                switch (choice) {\n                    case \"1\" -> {\n                        students.values().forEach(s -> System.out.println(s.id + \" \" + s.name));\n                        courses.values().forEach(c -> System.out.println(c.id() + \" \" + c.title()));\n                    }\n                    case \"2\" -> {\n                        System.out.print(\"Student ID: \");\n                        String studentId = in.nextLine().trim();\n                        System.out.print(\"Course ID: \");\n                        String courseId = in.nextLine().trim();\n                        try { register(studentId, courseId); }\n                        catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n                    }\n                    case \"3\" -> {\n                        System.out.print(\"Student ID: \");\n                        show(in.nextLine().trim());\n                    }\n                    default -> System.out.println(\"Invalid choice.\");\n                }\n            }\n        }\n    }\n}\n"
            }
        ],
        "commands": [
            "javac CourseRegistration.java",
            "java CourseRegistration"
        ],
        "output": "Choice: 2\nStudent ID: S1\nCourse ID: C1\nAlex registered for Java\n\nChoice: 3\nStudent ID: S1\nCourses for Alex:\nC1 Java",
        "challenges": [
            "Add course removal.",
            "Add a course capacity.",
            "Save registrations to a file."
        ]
    },
    "java-03": {
        "introduction": "Create a Swing library application backed by a local SQLite database through JDBC.",
        "requirements": [
            "JDK 17 or later",
            "Apache Maven",
            "SQLite JDBC dependency (Maven downloads it on the first build)",
            "Swing and SQL basics"
        ],
        "explanation": [
            "Set up a Maven project with the SQLite JDBC driver.",
            "Create a database table with a title, author and borrowed status.",
            "Build a Swing form and a table.",
            "Use prepared statements to add, borrow and return books.",
            "Reload the table after writes and display database errors."
        ],
        "files": [
            {
                "name": "pom.xml",
                "code": "<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n  xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n  xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n  <modelVersion>4.0.0</modelVersion>\n  <groupId>example.codebook</groupId>\n  <artifactId>library-desktop</artifactId>\n  <version>1.0.0</version>\n  <properties>\n    <maven.compiler.release>17</maven.compiler.release>\n    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>\n  </properties>\n  <dependencies>\n    <dependency>\n      <groupId>org.xerial</groupId>\n      <artifactId>sqlite-jdbc</artifactId>\n      <version>3.46.1.0</version>\n    </dependency>\n  </dependencies>\n  <build>\n    <plugins>\n      <plugin>\n        <groupId>org.apache.maven.plugins</groupId>\n        <artifactId>maven-compiler-plugin</artifactId>\n        <version>3.13.0</version>\n      </plugin>\n      <plugin>\n        <groupId>org.codehaus.mojo</groupId>\n        <artifactId>exec-maven-plugin</artifactId>\n        <version>3.3.0</version>\n        <configuration><mainClass>LibraryApp</mainClass></configuration>\n      </plugin>\n    </plugins>\n  </build>\n</project>\n"
            },
            {
                "name": "src/main/java/LibraryApp.java",
                "code": "import javax.swing.*;\nimport javax.swing.table.DefaultTableModel;\nimport java.awt.*;\nimport java.sql.*;\n\npublic class LibraryApp {\n    private static final String URL = \"jdbc:sqlite:codebook-library.db\";\n    private final JFrame frame = new JFrame(\"Library Manager\");\n    private final JTextField title = new JTextField(16);\n    private final JTextField author = new JTextField(12);\n    private final DefaultTableModel model =\n        new DefaultTableModel(new String[]{\"ID\", \"Title\", \"Author\", \"Status\"}, 0) {\n            @Override public boolean isCellEditable(int row, int column) { return false; }\n        };\n    private final JTable table = new JTable(model);\n\n    private void initDatabase() throws SQLException {\n        try (Connection con = DriverManager.getConnection(URL);\n             Statement st = con.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE IF NOT EXISTS books (\" +\n                \"id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, \" +\n                \"author TEXT NOT NULL, borrowed INTEGER NOT NULL DEFAULT 0)\");\n        }\n    }\n\n    private void refresh() throws SQLException {\n        try (Connection con = DriverManager.getConnection(URL);\n             Statement st = con.createStatement();\n             ResultSet rs = st.executeQuery(\"SELECT * FROM books ORDER BY id\")) {\n            model.setRowCount(0);\n            while (rs.next())\n                model.addRow(new Object[]{rs.getInt(\"id\"), rs.getString(\"title\"),\n                    rs.getString(\"author\"), rs.getInt(\"borrowed\") == 0 ? \"Available\" : \"Borrowed\"});\n        }\n    }\n\n    private void addBook() throws SQLException {\n        if (title.getText().isBlank() || author.getText().isBlank())\n            throw new IllegalArgumentException(\"Enter both title and author.\");\n        try (Connection con = DriverManager.getConnection(URL);\n             PreparedStatement st = con.prepareStatement(\"INSERT INTO books(title,author) VALUES (?,?)\")) {\n            st.setString(1, title.getText().trim());\n            st.setString(2, author.getText().trim());\n            st.executeUpdate();\n        }\n        title.setText(\"\");\n        author.setText(\"\");\n        refresh();\n    }\n\n    private void changeStatus(int value) throws SQLException {\n        int row = table.getSelectedRow();\n        if (row < 0) throw new IllegalArgumentException(\"Select a book first.\");\n        int id = (Integer) model.getValueAt(table.convertRowIndexToModel(row), 0);\n        try (Connection con = DriverManager.getConnection(URL);\n             PreparedStatement st = con.prepareStatement(\"UPDATE books SET borrowed=? WHERE id=?\")) {\n            st.setInt(1, value);\n            st.setInt(2, id);\n            st.executeUpdate();\n        }\n        refresh();\n    }\n\n    interface Action { void run() throws SQLException; }\n\n    private void safely(Action action) {\n        try { action.run(); }\n        catch (SQLException | IllegalArgumentException e) {\n            JOptionPane.showMessageDialog(frame, e.getMessage(), \"Library\", JOptionPane.ERROR_MESSAGE);\n        }\n    }\n\n    private void start() throws SQLException {\n        initDatabase();\n        refresh();\n        JPanel controls = new JPanel(new FlowLayout(FlowLayout.LEFT));\n        JButton add = new JButton(\"Add book\");\n        JButton borrow = new JButton(\"Borrow\");\n        JButton back = new JButton(\"Return\");\n        controls.add(new JLabel(\"Title:\")); controls.add(title);\n        controls.add(new JLabel(\"Author:\")); controls.add(author);\n        controls.add(add); controls.add(borrow); controls.add(back);\n        add.addActionListener(e -> safely(this::addBook));\n        borrow.addActionListener(e -> safely(() -> changeStatus(1)));\n        back.addActionListener(e -> safely(() -> changeStatus(0)));\n        frame.add(controls, BorderLayout.NORTH);\n        frame.add(new JScrollPane(table), BorderLayout.CENTER);\n        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        frame.setSize(900, 460);\n        frame.setLocationRelativeTo(null);\n        frame.setVisible(true);\n    }\n\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            LibraryApp app = new LibraryApp();\n            app.safely(app::start);\n        });\n    }\n}\n"
            }
        ],
        "commands": [
            "mvn.cmd compile exec:java"
        ],
        "output": "A desktop window opens. Add a book titled Learning Java with author Sample Author.\nThe table shows: 1 | Learning Java | Sample Author | Available\nSelect the row and click Borrow: status changes to Borrowed.\nClose and reopen: the record remains saved in codebook-library.db.",
        "challenges": [
            "Add title searching.",
            "Add a borrower table.",
            "Move database actions to a SwingWorker for larger databases."
        ]
    }
};
