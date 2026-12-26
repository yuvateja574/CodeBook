
import { jsPDF } from "jspdf";
import hljs from "highlight.js";


// ==========================================
// CODEBOOK PREMIUM PDF ENGINE
// ==========================================

const COLORS = {

    dark: [17, 24, 39],

    purple: [124, 58, 237],

    purpleLight: [237, 233, 254],

    text: [30, 41, 59],

    muted: [100, 116, 139],

    white: [255, 255, 255],

    border: [226, 232, 240],

    light: [248, 250, 252],

    green: [22, 101, 52],

    greenLight: [240, 253, 244],

    amber: [146, 64, 14],

    amberLight: [255, 251, 235],

    codeText: [226, 232, 240]
};


// ==========================================
// TEXT UTILITIES
// ==========================================

function hasContent(value) {

    if (value === undefined || value === null) {
        return false;
    }

    if (Array.isArray(value)) {
        return value.length > 0;
    }

    return String(value).trim().length > 0;
}

function formatText(value) {

    if (value === undefined || value === null) {
        return "";
    }

    if (typeof value === "object") {
        return JSON.stringify(value, null, 2);
    }

    return String(value);
}

function getLanguage(subject) {

    const name = String(subject || "")
        .toLowerCase()
        .trim();

    const languages = {

        python: "python",

        c: "c",

        "c programming": "c",

        "c++": "cpp",

        "c++ programming": "cpp",

        cpp: "cpp",

        java: "java",

        html: "xml",

        css: "css",

        javascript: "javascript",

        react: "javascript",

        sql: "sql",

        git: "bash",

        bash: "bash",

        typescript: "typescript",

        json: "json",

        "artificial intelligence": "python",

        "machine learning": "python",

        "ai & ml": "python"
    };

    return languages[name] || null;
}


// ==========================================
// SYNTAX HIGHLIGHTING
// ==========================================

function getTokenColor(classes) {

    const palette = [

        ["hljs-comment", [148, 163, 184]],

        ["hljs-string", [134, 239, 172]],

        ["hljs-keyword", [196, 181, 253]],

        ["hljs-number", [253, 186, 116]],

        ["hljs-built_in", [125, 211, 252]],

        ["hljs-literal", [253, 186, 116]],

        ["hljs-title", [250, 204, 21]],

        ["hljs-function", [147, 197, 253]],

        ["hljs-type", [103, 232, 249]],

        ["hljs-attr", [250, 204, 21]],

        ["hljs-variable", [248, 113, 113]],

        ["hljs-tag", [147, 197, 253]],

        ["hljs-name", [196, 181, 253]],

        ["hljs-meta", [148, 163, 184]],

        ["hljs-operator", [226, 232, 240]]
    ];

    for (const [name, color] of palette) {

        if (classes.includes(name)) {
            return color;
        }
    }

    return COLORS.codeText;
}

function highlightCode(code, language) {

    const text = formatText(code)
        .replace(/\r\n?/g, "\n")
        .replace(/\t/g, "    ");

    const fallback = () => [

        {
            text,
            color: COLORS.codeText
        }
    ];

    if (
        !language ||
        !hljs.getLanguage(language) ||
        typeof DOMParser === "undefined"
    ) {
        return fallback();
    }

    try {

        const highlighted = hljs.highlight(text, {

            language,

            ignoreIllegals: true

        }).value;

        const parser = new DOMParser();

        const document = parser.parseFromString(

            `<pre>${highlighted}</pre>`,

            "text/html"
        );

        const root = document.querySelector("pre");

        if (!root) return fallback();

        const tokens = [];

        function walk(node, inherited = []) {

            if (node.nodeType === 3) {

                tokens.push({

                    text: node.textContent || "",

                    color: getTokenColor(inherited)
                });

                return;
            }

            const classes = [

                ...inherited,

                ...Array.from(node.classList || [])
            ];

            for (const child of node.childNodes) {

                walk(child, classes);
            }
        }

        walk(root);

        // Preserve the original program exactly.

        if (
            tokens.map(token => token.text).join("") !== text
        ) {
            return fallback();
        }

        return tokens;

    } catch {

        return fallback();
    }
}


// ==========================================
// CREATE PREMIUM PDF DOCUMENT
// ==========================================

function createDocument(
    title,
    subtitle = "",
    options = {}
) {

    const doc = new jsPDF({

        orientation: "portrait",

        unit: "mm",

        format: "a4",

        compress: true
    });

    const width = 210;

    const height = 297;

    const margin = 13;

    const contentWidth = width - margin * 2;

    const bottom = height - 22;

    let y = 46;

    let sectionNumber = 0;

    const language = getLanguage(
        options.language || subtitle
    );

    doc.setProperties({

        title: String(title),

        subject: String(subtitle),

        author: "CodeBook",

        creator: "CodeBook Premium PDF Engine",

        keywords: "CodeBook, Programming, Learning"
    });


    // ======================================
    // HEADER
    // ======================================

    function header() {

        doc.setFillColor(...COLORS.dark);

        doc.rect(0, 0, width, 33, "F");

        doc.setFillColor(...COLORS.purple);

        doc.rect(0, 33, width, 1.5, "F");

        // CodeBook logo

        doc.roundedRect(

            margin,
            8,
            17,
            17,
            3,
            3,
            "F"
        );

        doc.setFont("courier", "bold");

        doc.setFontSize(14);

        doc.setTextColor(...COLORS.white);

        doc.text(

            "</>",

            margin + 8.5,

            18.5,

            { align: "center" }
        );

        // Brand name

        doc.setFont("helvetica", "bold");

        doc.setFontSize(21);

        doc.text(

            "CodeBook",

            margin + 22,

            15
        );

        doc.setFont("helvetica", "normal");

        doc.setFontSize(9);

        doc.setTextColor(203, 213, 225);

        doc.text(

            "PROGRAMMING NOTEBOOK",

            margin + 22,

            22
        );

        doc.setFontSize(9);

        doc.setTextColor(196, 181, 253);

        doc.text(

            "LEARN. PRACTICE. MASTER.",

            width - margin,

            15,

            { align: "right" }
        );

        doc.setFontSize(8);

        doc.setTextColor(203, 213, 225);

        doc.text(

            "LEARNING RESOURCE",

            width - margin,

            22,

            { align: "right" }
        );
    }


    // ======================================
    // PAGE BREAK MANAGEMENT
    // ======================================

    function ensureSpace(required = 10) {

        if (y + required > bottom) {

            doc.addPage();

            header();

            y = 44;
        }
    }


    // ======================================
    // NORMAL PARAGRAPHS
    // ======================================

    function paragraph(value, settings = {}) {

        if (!hasContent(value)) return;

        const text = formatText(value);

        const font = settings.font || "helvetica";

        const style = settings.bold
            ? "bold"
            : "normal";

        const size = settings.size || 11;

        const lineHeight = settings.lineHeight || 5.8;

        const color = settings.color || COLORS.text;

        const indent = settings.indent || 0;

        doc.setFont(font, style);

        doc.setFontSize(size);

        const lines = doc.splitTextToSize(

            text,

            contentWidth - indent
        );

        for (const line of lines) {

            ensureSpace(lineHeight + 1);

            doc.setFont(font, style);

            doc.setFontSize(size);

            doc.setTextColor(...color);

            doc.text(

                line,

                margin + indent,

                y + 3.8
            );

            y += lineHeight;
        }

        y += settings.spacing ?? 3;
    }


    // ======================================
    // LESSON INFORMATION
    // ======================================

    function metadata() {

        const date = new Date().toLocaleDateString(

            "en-GB",

            {

                day: "2-digit",

                month: "short",

                year: "numeric"
            }
        );

        const fields = [

            {

                label: "SUBJECT",

                value: subtitle || "Programming"
            },

            {

                label: "LEVEL",

                value: options.level || "Not specified"
            },

            {

                label: "EXPORTED",

                value: date
            }
        ];

        const columnWidth = contentWidth / 3;

        doc.setFont("helvetica", "bold");

        doc.setFontSize(10);

        const wrapped = fields.map(field =>

            doc.splitTextToSize(

                String(field.value),

                columnWidth - 10
            )
        );

        const rows = Math.max(

            ...wrapped.map(lines => lines.length)
        );

        const boxHeight = 12 + rows * 5;

        // Handle unusually long metadata safely.

        if (boxHeight > 60) {

            fields.forEach(field => {

                paragraph(

                    `${field.label}: ${field.value}`,

                    { size: 10 }
                );
            });

            return;
        }

        ensureSpace(boxHeight + 4);

        doc.setFillColor(...COLORS.light);

        doc.setDrawColor(...COLORS.border);

        doc.roundedRect(

            margin,

            y,

            contentWidth,

            boxHeight,

            3,

            3,

            "FD"
        );

        fields.forEach((field, index) => {

            const x = margin + index * columnWidth + 5;

            doc.setFont("helvetica", "normal");

            doc.setFontSize(8);

            doc.setTextColor(...COLORS.muted);

            doc.text(field.label, x, y + 6);

            doc.setFont("helvetica", "bold");

            doc.setFontSize(10);

            doc.setTextColor(...COLORS.text);

            wrapped[index].forEach((line, row) => {

                doc.text(

                    line,

                    x,

                    y + 12 + row * 5
                );
            });
        });

        y += boxHeight + 6;
    }


    // ======================================
    // NUMBERED SECTION HEADINGS
    // ======================================

    function sectionHeading(name) {

        doc.setFont("helvetica", "bold");

        doc.setFontSize(13);

        const lines = doc.splitTextToSize(

            String(name),

            contentWidth - 15
        );

        const headingHeight = Math.max(

            10,

            lines.length * 6 + 3
        );

        ensureSpace(headingHeight + 10);

        sectionNumber++;

        doc.setFillColor(...COLORS.purpleLight);

        doc.roundedRect(

            margin,

            y,

            10,

            9,

            2,

            2,

            "F"
        );

        doc.setFontSize(10);

        doc.setTextColor(...COLORS.purple);

        doc.text(

            String(sectionNumber).padStart(2, "0"),

            margin + 5,

            y + 6,

            { align: "center" }
        );

        doc.setFontSize(13);

        doc.setTextColor(...COLORS.dark);

        lines.forEach((line, index) => {

            doc.text(

                line,

                margin + 14,

                y + 6 + index * 6
            );
        });

        y += headingHeight + 2;
    }


    // ======================================
    // STANDARD CONTENT SECTIONS
    // ======================================

    function section(name, content) {

        if (!hasContent(content)) return;

        sectionHeading(name);

        if (Array.isArray(content)) {

            content.forEach((item, index) => {

                paragraph(

                    `${index + 1}. ${formatText(item)}`,

                    { indent: 2 }
                );
            });

        } else {

            paragraph(content);
        }
    }


    // ======================================
    // PREMIUM PROGRAMMING CODE BLOCKS
    // ======================================

    function codeBlock(code, label = "SOURCE CODE") {

        if (!hasContent(code)) return;

        const tokens = highlightCode(code, language);

        const fontSize = 9.5;

        const lineHeight = 5.2;

        const codeIndent = 15;

        const maxWidth = contentWidth - codeIndent - 5;

        doc.setFont("courier", "normal");

        doc.setFontSize(fontSize);

        const charWidth = doc.getTextWidth("M");

        const maxChars = Math.max(

            1,

            Math.floor(maxWidth / charWidth)
        );

        const rows = [];

        let segments = [];

        let charCount = 0;

        let lineNumber = 1;

        let continuation = false;

        function pushRow() {

            rows.push({

                segments,

                number: continuation
                    ? ""
                    : String(lineNumber)
            });

            segments = [];

            charCount = 0;
        }

        for (const token of tokens) {

            for (const character of token.text) {

                if (character === "\n") {

                    pushRow();

                    lineNumber++;

                    continuation = false;

                    continue;
                }

                if (charCount >= maxChars) {

                    pushRow();

                    continuation = true;
                }

                const previous =
                    segments[segments.length - 1];

                if (
                    previous &&
                    previous.color === token.color
                ) {

                    previous.text += character;

                } else {

                    segments.push({

                        text: character,

                        color: token.color
                    });
                }

                charCount++;
            }
        }

        pushRow();

        let offset = 0;

        while (offset < rows.length) {

            ensureSpace(25);

            const available = bottom - y;

            const capacity = Math.max(

                1,

                Math.floor(

                    (available - 16) / lineHeight
                )
            );

            const pageRows = rows.slice(

                offset,

                offset + capacity
            );

            const boxHeight =

                14 + pageRows.length * lineHeight;

            ensureSpace(boxHeight);

            doc.setFillColor(...COLORS.dark);

            doc.roundedRect(

                margin,

                y,

                contentWidth,

                boxHeight,

                3,

                3,

                "F"
            );

            // Code block header

            doc.setFont("helvetica", "bold");

            doc.setFontSize(8);

            doc.setTextColor(148, 163, 184);

            doc.text(

                offset === 0

                    ? label

                    : `${label} - CONTINUED`,

                margin + 5,

                y + 6
            );

            doc.setTextColor(196, 181, 253);

            doc.text(

                language
                    ? language.toUpperCase()
                    : "CODE",

                width - margin - 5,

                y + 6,

                { align: "right" }
            );

            doc.setDrawColor(51, 65, 85);

            doc.line(

                margin + 4,

                y + 9,

                width - margin - 4,

                y + 9
            );

            // Code and line numbers

            doc.setFont("courier", "normal");

            doc.setFontSize(fontSize);

            pageRows.forEach((row, index) => {

                const rowY =

                    y + 13 + index * lineHeight;

                doc.setTextColor(100, 116, 139);

                doc.text(

                    row.number,

                    margin + 10,

                    rowY,

                    { align: "right" }
                );

                let x = margin + codeIndent;

                for (const segment of row.segments) {

                    doc.setTextColor(...segment.color);

                    doc.text(

                        segment.text,

                        x,

                        rowY
                    );

                    x += doc.getTextWidth(segment.text);
                }
            });

            y += boxHeight + 5;

            offset += pageRows.length;

            if (offset < rows.length) {

                doc.addPage();

                header();

                y = 44;
            }
        }
    }


    // ======================================
    // COLORED INFORMATION BOXES
    // ======================================

    function informationBox(content, settings = {}) {

        if (!hasContent(content)) return;

        const background =

            settings.background || COLORS.light;

        const foreground =

            settings.color || COLORS.text;

        const accent =

            settings.accent || COLORS.purple;

        const font =

            settings.font || "helvetica";

        const size = settings.size || 10.5;

        const lineHeight = 5.5;

        doc.setFont(font, "normal");

        doc.setFontSize(size);

        const text = Array.isArray(content)

            ? content.map((item, index) =>

                `${index + 1}. ${formatText(item)}`

            ).join("\n\n")

            : formatText(content);

        const lines = doc.splitTextToSize(

            text,

            contentWidth - 12
        );

        let offset = 0;

        while (offset < lines.length) {

            ensureSpace(20);

            const capacity = Math.max(

                1,

                Math.floor(

                    (bottom - y - 10) / lineHeight
                )
            );

            const pageLines = lines.slice(

                offset,

                offset + capacity
            );

            const boxHeight =

                pageLines.length * lineHeight + 10;

            doc.setFillColor(...background);

            doc.roundedRect(

                margin,

                y,

                contentWidth,

                boxHeight,

                2,

                2,

                "F"
            );

            doc.setFillColor(...accent);

            doc.rect(

                margin,

                y,

                1.5,

                boxHeight,

                "F"
            );

            doc.setFont(font, "normal");

            doc.setFontSize(size);

            doc.setTextColor(...foreground);

            pageLines.forEach((line, index) => {

                doc.text(

                    line,

                    margin + 6,

                    y + 6 + index * lineHeight
                );
            });

            y += boxHeight + 5;

            offset += pageLines.length;

            if (offset < lines.length) {

                doc.addPage();

                header();

                y = 44;
            }
        }
    }


    // ======================================
    // OUTPUT TERMINAL
    // ======================================

    function outputBlock(output) {

        if (!hasContent(output)) return;

        sectionHeading("Expected Output");

        informationBox(output, {

            background: COLORS.greenLight,

            color: COLORS.green,

            accent: [34, 197, 94],

            font: "courier",

            size: 10
        });
    }


    // ======================================
    // PRACTICE QUESTIONS
    // ======================================

    function practiceBlock(content) {

        if (!hasContent(content)) return;

        sectionHeading("Practice Questions");

        informationBox(content, {

            background: COLORS.amberLight,

            color: COLORS.amber,

            accent: [245, 158, 11]
        });
    }


    // ======================================
    // FINISH DOCUMENT AND DOWNLOAD
    // ======================================

    function finish(filename) {

        const total = doc.getNumberOfPages();

        for (let page = 1; page <= total; page++) {

            doc.setPage(page);

            doc.setDrawColor(...COLORS.border);

            doc.line(

                margin,

                height - 17,

                width - margin,

                height - 17
            );

            doc.setFont("helvetica", "bold");

            doc.setFontSize(9);

            doc.setTextColor(...COLORS.purple);

            doc.text(

                "CodeBook",

                margin,

                height - 10
            );

            doc.setFont("helvetica", "normal");

            doc.setFontSize(8);

            doc.setTextColor(...COLORS.muted);

            doc.text(

                "Learn. Practice. Master.",

                width / 2,

                height - 10,

                { align: "center" }
            );

            doc.text(

                `Page ${page} of ${total}`,

                width - margin,

                height - 10,

                { align: "right" }
            );
        }

        const safeName = String(

            filename || "CodeBook"

        )

            .replace(/[^a-zA-Z0-9_-]/g, "_")

            .slice(0, 100);

        doc.save(

            `${safeName || "CodeBook"}.pdf`
        );
    }


    // ======================================
    // FIRST PAGE TITLE
    // ======================================

    header();

    if (options.chapter) {

        paragraph(

            `${subtitle} / ${options.chapter}`,

            {

                size: 9,

                bold: true,

                color: COLORS.purple,

                lineHeight: 5,

                spacing: 2
            }
        );
    }

    paragraph(title, {

        size: 23,

        bold: true,

        color: COLORS.dark,

        lineHeight: 10,

        spacing: 4
    });

    metadata();

    return {

        paragraph,

        section,

        sectionHeading,

        codeBlock,

        informationBox,

        outputBlock,

        practiceBlock,

        finish
    };
}


// ==========================================
// EXPORT PROGRAMMING LESSON
// ==========================================

export function exportLessonPDF(subject, lesson) {

    if (!lesson) {

        throw new Error("No lesson selected.");
    }

    const subjectName =

        typeof subject === "string"

            ? subject

            : subject?.name || "Programming";

    const pdf = createDocument(

        lesson.title || "Programming Lesson",

        subjectName,

        {

            chapter: lesson.chapter || lesson.category,

            level: lesson.level,

            language: subjectName
        }
    );

    pdf.section(

        "Description",

        lesson.description
    );

    pdf.section(

        "Explanation",

        lesson.explanation || lesson.content
    );

    pdf.section(

        "Key Points",

        hasContent(lesson.keyPoints)

            ? lesson.keyPoints

            : lesson.points
    );

    // Syntax

    if (hasContent(lesson.syntax)) {

        pdf.sectionHeading("Syntax");

        pdf.codeBlock(

            lesson.syntax,

            "SYNTAX"
        );
    }

    // Multiple programming examples

    const examples =

        Array.isArray(lesson.examples) &&
        lesson.examples.length

            ? lesson.examples

            : lesson.example

                ? [lesson.example]

                : [];

    examples.forEach((example, index) => {

        const exampleTitle =

            typeof example === "object"

                ? example?.title

                : null;

        pdf.sectionHeading(

            `Example ${index + 1}` +

            (exampleTitle ? ` - ${exampleTitle}` : "")
        );

        if (typeof example === "string") {

            pdf.codeBlock(

                example,

                `EXAMPLE ${index + 1}`
            );

            return;
        }

        pdf.paragraph(

            example?.explanation ||
            example?.description
        );

        if (hasContent(example?.syntax)) {

            pdf.codeBlock(

                example.syntax,

                "SYNTAX"
            );
        }

        pdf.codeBlock(

            example?.code,

            `EXAMPLE ${index + 1}`
        );

        pdf.outputBlock(example?.output);
    });

    // Main programming example

    if (hasContent(lesson.code)) {

        pdf.sectionHeading("Program");

        pdf.codeBlock(

            lesson.code,

            "PROGRAM"
        );
    }

    // Expected output

    pdf.outputBlock(lesson.output);

    // Practice exercises

    pdf.practiceBlock(

        lesson.practice || lesson.exercises
    );

    // Interview questions

    pdf.section(

        "Interview Questions",

        lesson.interview ||
        lesson.interviewQuestions
    );

    pdf.finish(

        `CodeBook_${subjectName}_${lesson.title || "Lesson"}`
    );
}


// ==========================================
// EXPORT PERSONAL NOTE
// ==========================================

export function exportNotePDF(note) {

    if (!note) {

        throw new Error("No note selected.");
    }

    const pdf = createDocument(

        note.title || "Personal Note",

        note.subject || "My Notes"
    );

    pdf.section(

        "Personal Notes",

        note.content
    );

    if (hasContent(note.code)) {

        pdf.sectionHeading("Programming Code");

        pdf.codeBlock(

            note.code,

            "SOURCE CODE"
        );
    }

    pdf.finish(

        `CodeBook_Note_${note.title || "Untitled"}`
    );
}


// ==========================================
// EXPORT AI CONVERSATION
// ==========================================

export function exportChatPDF(chat) {

    if (!chat?.messages?.length) {

        throw new Error("Conversation is empty.");
    }

    const pdf = createDocument(

        chat.title || "AI Conversation",

        "CodeBook AI Assistant"
    );

    chat.messages.forEach(message => {

        const isAssistant =

            message.role === "assistant";

        pdf.sectionHeading(

            isAssistant

                ? "CodeBook AI"

                : "You"
        );

        pdf.informationBox(message.content, {

            background: isAssistant

                ? COLORS.purpleLight

                : COLORS.light,

            color: COLORS.text,

            accent: isAssistant

                ? COLORS.purple

                : COLORS.muted
        });
    });

    pdf.finish(

        `CodeBook_AI_${chat.title || "Conversation"}`
    );
}


// ==========================================
// TEST PREMIUM PDF GENERATION
// ==========================================

export function exportTestPDF() {

    const pdf = createDocument(

        "Premium PDF Export Test",

        "Python",

        {

            chapter: "Fundamentals",

            level: "Beginner",

            language: "Python"
        }
    );

    pdf.section(

        "Introduction",

        "The CodeBook Premium PDF export engine is working successfully."
    );

    pdf.sectionHeading("Python Syntax");

    pdf.codeBlock(

        'print("message")',

        "SYNTAX"
    );

    pdf.sectionHeading("Python Example");

    pdf.codeBlock(

        '# My first Python program\n' +

        'name = "CodeBook"\n' +

        'print("Hello, World!")\n' +

        'print(name)',

        "PYTHON PROGRAM"
    );

    pdf.outputBlock(

        "Hello, World!\nCodeBook"
    );

    pdf.section("Key Features", [

        "Professional document branding",

        "Programming syntax highlighting",

        "Automatic line numbering",

        "Automatic page breaks",

        "Multiple programming examples",

        "Offline PDF generation"
    ]);

    pdf.practiceBlock(

        "Write a Python program to display your name and branch."
    );

    pdf.finish("CodeBook_Premium_PDF_Test");
}
