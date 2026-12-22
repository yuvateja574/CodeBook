
import { jsPDF } from "jspdf";

export function exportSmartNotesPDF({

    title,
    subject,
    content

}) {

    if (!content.trim()) {
        throw new Error("No notes to export.");
    }

    const doc = new jsPDF();

    const pageWidth =
        doc.internal.pageSize.getWidth();

    const pageHeight =
        doc.internal.pageSize.getHeight();

    const margin = 15;

    const textWidth =
        pageWidth - margin * 2;

    let y = 20;

    function newPage() {

        doc.addPage();

        y = 20;
    }

    function writeText(
        text,
        size = 11,
        style = "normal",
        font = "helvetica"
    ) {

        doc.setFont(font, style);

        doc.setFontSize(size);

        const lines = doc.splitTextToSize(
            String(text),
            textWidth
        );

        const lineHeight = size * 0.45;

        for (const line of lines) {

            if (y + lineHeight > pageHeight - 20) {
                newPage();
            }

            doc.text(line, margin, y);

            y += lineHeight;
        }
    }

    doc.setTextColor(109, 76, 190);

    writeText("CodeBook", 24, "bold");

    y += 5;

    doc.setTextColor(30, 41, 59);

    writeText(title, 19, "bold");

    y += 3;

    writeText(`Subject: ${subject}`, 11);

    writeText(
        `Generated: ${new Date().toLocaleDateString()}`,
        10
    );

    y += 7;

    let insideCode = false;

    for (const line of content.split("\n")) {

        if (line.trim().startsWith("```")) {

            insideCode = !insideCode;

            y += 3;

            continue;
        }

        if (insideCode) {

            doc.setTextColor(51, 65, 85);

            writeText(
                line || " ",
                9,
                "normal",
                "courier"
            );

            continue;
        }

        doc.setTextColor(30, 41, 59);

        if (/^#{1,6}\s/.test(line)) {

            y += 4;

            writeText(
                line.replace(/^#{1,6}\s+/, ""),
                14,
                "bold"
            );

            y += 2;

        } else if (!line.trim()) {

            y += 3;

        } else {

            const cleaned = line
                .replace(/\*\*/g, "")
                .replace(/`/g, "")
                .replace(/^\s*[-*]\s/, "- ");

            writeText(cleaned);
        }
    }

    const pages = doc.getNumberOfPages();

    for (let page = 1; page <= pages; page++) {

        doc.setPage(page);

        doc.setFont("helvetica", "normal");

        doc.setFontSize(9);

        doc.setTextColor(100, 116, 139);

        doc.text(
            `CodeBook Smart Notes | Page ${page} of ${pages}`,
            margin,
            pageHeight - 10
        );
    }

    const filename = title
        .replace(/[^a-zA-Z0-9_-]/g, "-")
        .slice(0, 80);

    doc.save(
        `CodeBook-${filename || "Notes"}.pdf`
    );
}
