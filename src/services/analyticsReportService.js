
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export function exportAnalyticsReport(data) {

    const doc = new jsPDF();

    const period = data.period === "all"
        ? "All time"
        : `Last ${data.period} days`;

    const available = (status, value) =>
        status ? String(value) : "Unavailable";

    doc.setFontSize(25);

    doc.setTextColor(109, 76, 190);

    doc.text("CodeBook", 14, 20);

    doc.setFontSize(16);

    doc.setTextColor(30, 41, 59);

    doc.text("Learning Analytics Report", 14, 31);

    doc.setFontSize(10);

    doc.text(
        `Generated: ${new Date().toLocaleString()}`,
        14,
        41
    );

    doc.text(`Selected period: ${period}`, 14, 48);

    autoTable(doc, {

        startY: 56,

        head: [["Learning Metric", "Value", "Scope"]],

        body: [

            ["Total Lessons", data.totalLessons, "All time"],

            ["Completed Lessons", data.completedLessons, "All time"],

            ["Overall Progress", `${data.overallProgress}%`, "All time"],

            ["Personal Notes", data.totalNotes, "Current"],

            ["Bookmarks", data.totalBookmarks, "Current"],

            ["Completed Quizzes", data.quiz.total, period],

            [
                "Quiz Accuracy",
                data.quiz.accuracy === null
                    ? "N/A"
                    : `${data.quiz.accuracy}%`,
                period
            ],

            ["Completed Challenges", data.challenges.completed, period],

            [
                "Tutor Sessions",
                available(
                    data.tutor.available,
                    data.tutor.sessions
                ),
                period
            ],

            [
                "Saved Roadmaps",
                available(
                    data.roadmaps.available,
                    data.roadmaps.total
                ),
                "Current"
            ],

            [
                "Code Reviews",
                available(
                    data.reviews.available,
                    data.reviews.total
                ),
                period
            ]
        ],

        theme: "grid",

        headStyles: {
            fillColor: [109, 76, 190]
        }
    });

    autoTable(doc, {

        startY: doc.lastAutoTable.finalY + 12,

        head: [[
            "Subject",
            "Completed",
            "Total",
            "Progress"
        ]],

        body: data.subjectProgress.map(item => [

            item.name,

            item.completed,

            item.total,

            `${item.percentage}%`
        ]),

        theme: "striped",

        headStyles: {
            fillColor: [109, 76, 190]
        }
    });

    autoTable(doc, {

        startY: doc.lastAutoTable.finalY + 12,

        head: [["Challenge Difficulty", "Completed"]],

        body: [

            ["Easy", data.challenges.easy],

            ["Medium", data.challenges.medium],

            ["Hard", data.challenges.hard]
        ],

        headStyles: {
            fillColor: [109, 76, 190]
        }
    });

    autoTable(doc, {

        startY: doc.lastAutoTable.finalY + 12,

        head: [["Learning Recommendations"]],

        body: data.recommendations.map(
            item => [item]
        ),

        styles: {
            cellWidth: "wrap",
            overflow: "linebreak"
        },

        headStyles: {
            fillColor: [109, 76, 190]
        }
    });

    autoTable(doc, {

        startY: doc.lastAutoTable.finalY + 12,

        body: [[
            "Statistics reflect retained local records. " +
            "Challenge completion is self-reported. " +
            "Lesson progress does not contain completion dates. " +
            "Unavailable sources are not counted as zero."
        ]],

        styles: {
            fontSize: 9,
            overflow: "linebreak"
        }
    });

    const pageCount = doc.getNumberOfPages();

    for (let page = 1; page <= pageCount; page++) {

        doc.setPage(page);

        doc.setFontSize(9);

        doc.setTextColor(100, 116, 139);

        doc.text(
            `CodeBook | Page ${page} of ${pageCount}`,
            14,
            287
        );
    }

    doc.save(
        `CodeBook-Analytics-${Date.now()}.pdf`
    );
}
