
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export function exportAnalyticsReport(data) {

    if (!data || !data.sources) {
        throw new Error("Analytics data is unavailable.");
    }

    const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    const purple = [109, 76, 190];
    const dark = [15, 23, 42];

    const period = data.period === "all"
        ? "All time"
        : `Last ${data.period} days`;

    const available = (status, value) =>
        status ? String(value ?? "N/A") : "Unavailable";

    const percent = value =>
        value == null ? "N/A" : `${value}%`;

    let y = 62;

    // ==========================================
    // REPORT HEADER
    // ==========================================

    doc.setFillColor(...dark);
    doc.rect(0, 0, 210, 52, "F");

    doc.setFillColor(...purple);
    doc.rect(0, 52, 210, 2, "F");

    doc.setTextColor(255, 255, 255);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.text("CodeBook", 14, 17);

    doc.setFontSize(16);
    doc.text("Learning Analytics Report", 14, 29);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    doc.text(
        `Generated: ${new Date(
            data.generatedAt || Date.now()
        ).toLocaleString("en-IN")}`,
        14,
        39
    );

    doc.text(`Selected period: ${period}`, 14, 46);

    // ==========================================
    // REUSABLE TABLE GENERATOR
    // ==========================================

    function addTable(title, headers, rows) {

        if (y > 245) {
            doc.addPage();
            y = 18;
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(...purple);

        doc.text(title, 14, y);

        autoTable(doc, {

            startY: y + 5,

            head: [headers],

            body: rows,

            theme: "striped",

            margin: {
                top: 18,
                bottom: 20,
                left: 14,
                right: 14
            },

            styles: {
                font: "helvetica",
                fontSize: 10,
                cellPadding: 3,
                overflow: "linebreak",
                textColor: dark
            },

            headStyles: {
                fillColor: purple,
                textColor: [255, 255, 255],
                fontStyle: "bold"
            },

            alternateRowStyles: {
                fillColor: [245, 243, 255]
            },

            rowPageBreak: "avoid"
        });

        y = doc.lastAutoTable.finalY + 12;
    }

    // ==========================================
    // 1. LEARNING OVERVIEW
    // ==========================================

    addTable(
        "1. Learning Overview",
        ["Metric", "Value", "Scope"],
        [
            ["Total Lessons", data.totalLessons, "All time"],
            ["Completed Lessons", data.completedLessons, "All time"],
            ["Remaining Lessons", data.remainingLessons, "Current"],
            ["Overall Progress", percent(data.overallProgress), "All time"],
            ["Completed Subjects", data.completedSubjects, "All time"],
            ["Personal Notes", data.totalNotes, "Current"],
            ["Bookmarks", data.totalBookmarks, "Current"]
        ]
    );

    // ==========================================
    // 2. SUBJECT PROGRESS
    // ==========================================

    addTable(
        "2. Subject-wise Progress",
        ["Subject", "Completed", "Total", "Progress"],
        data.subjectProgress.map(item => [
            item.name,
            item.completed,
            item.total,
            percent(item.percentage)
        ])
    );

    // ==========================================
    // 3. QUIZ PERFORMANCE
    // ==========================================

    const quiz = data.quiz;

    addTable(
        "3. Quiz Performance",
        ["Metric", "Value"],
        [
            ["Completed Quizzes", available(quiz.available, quiz.total)],
            ["Total Questions", available(quiz.available, quiz.totalQuestions)],
            ["Correct Answers", available(quiz.available, quiz.correctAnswers)],
            ["Accuracy", available(quiz.available, percent(quiz.accuracy))],
            ["Best Score", available(quiz.available, percent(quiz.bestScore))]
        ]
    );

    // ==========================================
    // 4. RECENT QUIZ RESULTS
    // ==========================================

    addTable(
        "4. Recent Quiz Results",
        ["Subject", "Score", "Date"],
        quiz.available && quiz.recent.length
            ? quiz.recent.map(item => [
                item.subjectName || item.subjectId || "Quiz",
                percent(item.percentage),
                new Date(item.completedAt).toLocaleDateString("en-IN")
            ])
            : [[
                quiz.available ? "No saved quizzes" : "Unavailable",
                "-",
                "-"
            ]]
    );

    // ==========================================
    // 5. CODING CHALLENGES
    // ==========================================

    const challenges = data.challenges;

    addTable(
        "5. Coding Challenges",
        ["Metric", "Value"],
        [
            ["Saved Challenges - Current", available(challenges.available, challenges.total)],
            ["Completed - Selected Period", available(challenges.available, challenges.completed)],
            ["Pending - Overall", available(challenges.available, challenges.pending)],
            ["Easy Completed", available(challenges.available, challenges.easy)],
            ["Medium Completed", available(challenges.available, challenges.medium)],
            ["Hard Completed", available(challenges.available, challenges.hard)]
        ]
    );

    // ==========================================
    // 6. AI LEARNING TOOLS
    // ==========================================

    addTable(
        "6. AI Learning Tools",
        ["Feature", "Value", "Scope"],
        [
            [
                "Tutor Sessions",
                available(data.tutor.available, data.tutor.sessions),
                period
            ],
            [
                "Tutor Answers",
                available(data.tutor.available, data.tutor.interactions),
                "All time"
            ],
            [
                "Saved Roadmaps",
                available(data.roadmaps.available, data.roadmaps.total),
                "Current"
            ],
            [
                "Code Reviews",
                available(data.reviews.available, data.reviews.total),
                period
            ]
        ]
    );

    // ==========================================
    // 7. LEARNING ACTIVITY
    // ==========================================

    addTable(
        `7. Learning Activity - Last ${data.activity.length} Days`,
        ["Date", "Recorded Activities"],
        data.activityAvailable
            ? data.activity.map(item => [
                item.label,
                item.count
            ])
            : [["Unavailable", "-"]]
    );

    // ==========================================
    // 8. ACHIEVEMENTS
    // ==========================================

    addTable(
        "8. Learning Achievements - All Time",
        ["Achievement", "Progress", "Status"],
        data.achievements.map(item => [
            item.title,
            percent(item.percentage),
            item.unlocked ? "Unlocked" : "In progress"
        ])
    );

    // ==========================================
    // 9. RECOMMENDATIONS
    // ==========================================

    addTable(
        "9. Learning Recommendations",
        ["Recommendation"],
        data.recommendations.map(item => [item])
    );

    // ==========================================
    // 10. STORAGE AVAILABILITY
    // ==========================================

    addTable(
        "10. Account Data Sources",
        ["Storage Source", "Status"],
        Object.entries(data.sources).map(([key, value]) => [
            key.charAt(0).toUpperCase() + key.slice(1),
            value ? "Available" : "Unavailable"
        ])
    );

    // ==========================================
    // REPORT INFORMATION
    // ==========================================

    addTable(
        "Report Information",
        ["Important Notes"],
        [
            ["Statistics are calculated from retained account records on this device."],
            ["Challenge completion is self-reported."],
            ["Lesson progress does not contain completion dates."],
            ["Unavailable sources are not counted as zero."],
            ["Learning activity covers timestamped quizzes, completed challenges, tutor sessions and reviews."],
            ["All-time filtering displays the last 30 days in the activity section."],
            ["Saved reviews and roadmaps may include offline sample records."]
        ]
    );

    // ==========================================
    // PAGE FOOTERS
    // ==========================================

    const pageCount = doc.getNumberOfPages();

    for (let page = 1; page <= pageCount; page++) {

        doc.setPage(page);

        const height = doc.internal.pageSize.getHeight();

        doc.setDrawColor(...purple);
        doc.line(14, height - 15, 196, height - 15);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);

        doc.text(
            "CodeBook | Personal Learning Analytics",
            14,
            height - 9
        );

        doc.text(
            `Page ${page} of ${pageCount}`,
            196,
            height - 9,
            { align: "right" }
        );
    }

    // ==========================================
    // DOWNLOAD REPORT
    // ==========================================

    const date = new Date().toISOString().slice(0, 10);

    doc.save(`CodeBook_Analytics_${date}.pdf`);
}
