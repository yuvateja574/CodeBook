
/* =====================================================
   CODEBOOK - COMPLETE CSS PROGRAMMING LIBRARY
   25 Chapters | 150 Lessons | 300+ Examples
   ===================================================== */

// =====================================================
// REUSABLE HTML AND CSS GENERATORS
// =====================================================

const defaultHTML = `<div class="box">CodeBook</div>`;

const baseCSS = `
body {
    font-family: Arial, sans-serif;
    padding: 30px;
    background: #f1f5f9;
    color: #1e293b;
}

.box {
    padding: 20px;
    background-color: #dbeafe;
    border: 1px solid #93c5fd;
}
`;

function htmlProgram(css, html = defaultHTML, head = "") {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">
    <title>CodeBook CSS Example</title>
    ${head}
    <style>
${baseCSS}
${css}
    </style>
</head>
<body>
    ${html}
</body>
</html>`;
}

function example(
    operator,
    css,
    output,
    html = defaultHTML,
    explanation = output,
    head = ""
) {
    return {
        operator,
        title: operator,
        explanation,
        syntax: css,
        code: htmlProgram(css, html, head),
        output,
        working: explanation,
        mistake:
            "Check the selector, property spelling, supported values and browser compatibility.",
        practice:
            `Change the values in the ${operator} example and observe the browser output.`
    };
}

// Generate an individual CSS property example.

function p(property, value, output, html = defaultHTML, extra = "") {
    return example(
        `${property}: ${value}`,
        `.box {\n    ${extra ? extra + "\n    " : ""}${property}: ${value};\n}`,
        output,
        html
    );
}

// Generate an individual selector example.

function s(selector, html, output, declarations = "color: red;") {
    return example(
        selector,
        `${selector} {\n    ${declarations}\n}`,
        output,
        html
    );
}

// Generate a lesson.

function lesson(title, explanation, examples) {
    return {
        title,
        explanation,
        examples,
        points: [
            explanation,
            "CSS rules contain selectors and declarations.",
            "Study the individual examples and browser results.",
            "Experiment with different values to understand the property."
        ]
    };
}

// Generate a chapter with unique lesson IDs.

function chapter(number, category, lessons, level = "Beginner") {
    return lessons.map((item, index) => ({
        id: `css-${number}-${index + 1}`,
        title: item.title,
        category: `${String(number).padStart(2, "0")}. ${category}`,
        level,
        explanation: item.explanation,
        points: item.points,
        examples: item.examples,
        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,
        interview: `Explain ${item.title} in CSS with a suitable example.`
    }));
}

// Common HTML structures.

const itemsHTML = `
<div class="container">
    <div class="box">Item 1</div>
    <div class="box">Item 2</div>
    <div class="box">Item 3</div>
</div>`;

const textHTML = `
<div class="box">
    CSS makes websites attractive and responsive.
    Learn CSS with CodeBook.
</div>`;

const flexBase = `
.container {
    display: flex;
    min-height: 180px;
    gap: 10px;
    border: 2px solid #64748b;
}
`;

const gridBase = `
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    min-height: 180px;
}
`;

function flex(property, value, output) {
    return example(
        `${property}: ${value}`,
        `${flexBase}\n.container { ${property}: ${value}; }`,
        output,
        itemsHTML
    );
}

function grid(property, value, output) {
    return example(
        `${property}: ${value}`,
        `${gridBase}\n.container { ${property}: ${value}; }`,
        output,
        itemsHTML
    );
}

// =====================================================
// CHAPTER 1 - CSS FUNDAMENTALS
// =====================================================

const chapter01 = chapter(1, "CSS Fundamentals", [

    lesson("Introduction to CSS",
        "CSS controls the appearance and layout of HTML documents.",
        [
            p("color", "blue", "The text appears blue."),
            p("background-color", "lightgreen", "The box has a light green background."),
            p("font-size", "28px", "The text appears larger.")
        ]),

    lesson("CSS Syntax",
        "A CSS rule contains a selector and a declaration block.",
        [
            s("h1", "<h1>CodeBook</h1>", "The heading appears red."),
            s("p", "<p>Learn CSS</p>", "The paragraph appears green.", "color: green;")
        ]),

    lesson("Inline CSS",
        "Inline CSS uses the style attribute directly on an HTML element.",
        [
            example("Inline color", "",
                "The heading appears purple.",
                '<h1 style="color: purple;">CodeBook</h1>'),

            example("Inline background", "",
                "The paragraph has a yellow background.",
                '<p style="background-color: yellow;">CSS</p>')
        ]),

    lesson("Internal CSS",
        "Internal CSS is written inside a style element in the HTML document.",
        [
            s("h2", "<h2>Internal CSS</h2>",
                "The heading appears orange.", "color: orange;"),

            s(".card", '<div class="card">Card</div>',
                "The card has padding and a blue border.",
                "padding: 20px; border: 2px solid blue;")
        ]),

    lesson("External CSS",
        "External stylesheets allow multiple HTML pages to share CSS rules.",
        [
            {
                ...example("link stylesheet", "",
                    "The heading appears blue when style.css is available.",
                    "<h1>External CSS</h1>"),
                syntax: '<link rel="stylesheet" href="style.css">',
                code: `<!-- index.html -->
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>External CSS</h1>
</body>
</html>

/* Save separately as style.css */
h1 {
    color: blue;
}`
            },

            {
                ...example("Reusable stylesheet", "",
                    "Both pages can use the same stylesheet."),
                syntax: '<link rel="stylesheet" href="style.css">',
                code: `<!-- page1.html -->
<link rel="stylesheet" href="style.css">
<h1>Page One</h1>

<!-- page2.html -->
<link rel="stylesheet" href="style.css">
<h1>Page Two</h1>

/* style.css */
h1 {
    color: green;
    font-family: Arial;
}`
            }
        ]),

    lesson("Cascade and Inheritance",
        "The cascade resolves competing declarations. Some properties inherit from parent elements.",
        [
            example("Source order",
                "p { color: red; }\np { color: blue; }",
                "The paragraph appears blue.",
                "<p>CSS Cascade</p>"),

            example("Inheritance",
                ".parent { color: purple; }",
                "The child paragraph inherits purple text.",
                '<div class="parent"><p>Child text</p></div>'),

            example("Specificity",
                "p { color: red; }\n#message { color: green; }",
                "The ID selector wins and the text appears green.",
                '<p id="message">CodeBook</p>')
        ])

]);

// =====================================================
// CHAPTER 2 - CSS SELECTORS
// =====================================================

const chapter02 = chapter(2, "CSS Selectors", [

    lesson("Basic Selectors",
        "Basic selectors target elements by tag, class, ID or universal matching.",
        [
            s("*", "<h2>Heading</h2><p>Paragraph</p>",
                "All elements receive the selected font.", "font-family: Georgia;"),

            s("p", "<p>Paragraph</p><h2>Heading</h2>",
                "Only the paragraph becomes red."),

            s(".highlight", '<p class="highlight">Selected</p><p>Normal</p>',
                "Only the highlighted paragraph becomes red."),

            s("#title", '<h1 id="title">CodeBook</h1>',
                "The element with ID title becomes red.")
        ]),

    lesson("Grouping and Compound Selectors",
        "Selectors can be grouped or combined to target specific elements.",
        [
            s("h1, h2, p", "<h1>One</h1><h2>Two</h2><p>Three</p>",
                "All three elements become red."),

            s("p.note", '<p class="note">Note</p><div class="note">Other</div>',
                "Only the paragraph with class note becomes red."),

            s(".card.active", '<div class="card active">Active</div><div class="card">Normal</div>',
                "Only the element having both classes becomes red.")
        ]),

    lesson("Descendant and Child Selectors",
        "Combinators describe relationships between HTML elements.",
        [
            s("div p", "<div><section><p>Nested</p></section></div>",
                "The nested paragraph becomes red."),

            s("div > p", "<div><p>Direct child</p><section><p>Nested</p></section></div>",
                "Only the direct child paragraph becomes red.")
        ]),

    lesson("Sibling Selectors",
        "Sibling combinators target elements sharing the same parent.",
        [
            s("h2 + p", "<h2>Heading</h2><p>First</p><p>Second</p>",
                "Only the immediately following paragraph becomes red."),

            s("h2 ~ p", "<h2>Heading</h2><p>First</p><p>Second</p>",
                "Both following paragraphs become red.")
        ]),

    lesson("Attribute Selectors",
        "Attribute selectors match elements using HTML attribute values.",
        [
            s("[title]", '<p title="Information">Info</p><p>Normal</p>',
                "The element containing title becomes red."),

            s('[type="text"]', '<input type="text"><input type="number">',
                "The text input receives a blue border.", "border: 2px solid blue;"),

            s('[class^="card"]', '<p class="card-main">Card</p><p class="note">Note</p>',
                "The class beginning with card becomes red."),

            s('[class$="end"]', '<p class="section-end">End</p>',
                "The class ending with end becomes red."),

            s('[class*="book"]', '<p class="codebook">CodeBook</p>',
                "The class containing book becomes red."),

            s('[class~="active"]', '<p class="item active">Active</p>',
                "The element with the active class becomes red.")
        ]),

    lesson("Modern Functional Selectors",
        "Functional pseudo-classes simplify complex selector expressions.",
        [
            s(":is(h1, h2)", "<h1>One</h1><h2>Two</h2><p>Three</p>",
                "Both headings become red."),

            s(":where(h1, h2)", "<h1>One</h1><h2>Two</h2>",
                "Both headings become red using a zero-specificity selector."),

            s("p:not(.normal)", '<p>Selected</p><p class="normal">Normal</p>',
                "Only the paragraph without normal becomes red."),

            s("div:has(h2)", "<div><h2>Heading</h2></div><div>Other</div>",
                "The div containing a heading receives a border.", "border: 2px solid blue;")
        ])

]);

// =====================================================
// CHAPTER 3 - COLORS AND COLOR FUNCTIONS
// =====================================================

const chapter03 = chapter(3, "Colors and Color Functions", [

    lesson("Named Colors",
        "CSS supports predefined color names.",
        [
            p("color", "red", "Red text."),
            p("color", "royalblue", "Royal blue text."),
            p("background-color", "gold", "Gold background.")
        ]),

    lesson("Hexadecimal Colors",
        "Hexadecimal notation represents RGB color channels.",
        [
            p("color", "#ff0000", "Red text."),
            p("background-color", "#00ff00", "Bright green background."),
            p("background-color", "#369", "Muted blue background.")
        ]),

    lesson("RGB Colors",
        "The rgb function combines red, green and blue channels.",
        [
            p("color", "rgb(255, 0, 0)", "Red text."),
            p("background-color", "rgb(0, 100, 255)", "Blue background."),
            p("background-color", "rgb(100% 50% 0%)", "Orange background.")
        ]),

    lesson("Alpha Transparency",
        "An alpha channel controls the transparency of a color.",
        [
            p("background-color", "rgba(255, 0, 0, 0.3)", "Translucent red background."),
            p("background-color", "rgb(0 0 255 / 50%)", "Half-transparent blue background."),
            p("background-color", "#ff000080", "Approximately half-transparent red.")
        ]),

    lesson("HSL Colors",
        "HSL represents hue, saturation and lightness.",
        [
            p("background-color", "hsl(120, 100%, 50%)", "Bright green background."),
            p("background-color", "hsl(240, 100%, 50%)", "Blue background."),
            p("background-color", "hsl(0 100% 50% / 0.4)", "Translucent red background.")
        ]),

    lesson("Modern Color Values",
        "Modern CSS supports color mixing, perceptual color spaces and inherited color values.",
        [
            p("background-color", "transparent", "The background becomes transparent."),

            p("border-color", "currentColor", "The border uses the text color.",
                defaultHTML, "color: purple;"),

            p("background-color", "color-mix(in srgb, red 50%, blue)",
                "A mixture of red and blue produces purple."),

            p("background-color", "oklch(70% 0.15 250)",
                "A light blue color in the OKLCH color space.")
        ])

]);

// =====================================================
// CHAPTER 4 - BACKGROUND PROPERTIES
// =====================================================

const pattern = "repeating-linear-gradient(45deg, #60a5fa 0 10px, #dbeafe 10px 20px)";

const chapter04 = chapter(4, "Background Properties", [

    lesson("Background Color",
        "background-color fills an element's background painting area.",
        [
            p("background-color", "lightblue", "Light blue background."),
            p("background-color", "#fef3c7", "Pale yellow background.")
        ]),

    lesson("Background Image",
        "background-image places an image or generated gradient behind content.",
        [
            p("background-image", "linear-gradient(red, yellow)",
                "A vertical red-to-yellow gradient."),

            p("background-image", pattern,
                "Repeating diagonal blue stripes.")
        ]),

    lesson("Background Repeat",
        "background-repeat determines whether a background image repeats.",
        [
            ...["repeat", "no-repeat", "repeat-x", "repeat-y"].map(value =>
                p("background-repeat", value,
                    `The small background tile uses ${value} repetition.`,
                    defaultHTML,
                    "height: 120px; background-image: linear-gradient(blue, cyan); background-size: 30px 30px;"))
        ]),

    lesson("Background Position",
        "background-position controls the placement of a background image.",
        [
            ...["left top", "center", "right bottom"].map(value =>
                p("background-position", value,
                    `The background tile is positioned at ${value}.`,
                    defaultHTML,
                    "height: 120px; background-image: linear-gradient(blue, cyan); background-size: 50px 50px; background-repeat: no-repeat;"))
        ]),

    lesson("Background Size",
        "background-size controls the rendered dimensions of background images.",
        [
            ...["cover", "contain", "50px 50px", "100% 100%"].map(value =>
                p("background-size", value,
                    `The background is sized using ${value}.`,
                    defaultHTML,
                    "height: 120px; background-image: linear-gradient(45deg, blue, cyan); background-repeat: no-repeat;"))
        ]),

    lesson("Background Attachment and Shorthand",
        "The background shorthand combines multiple background properties.",
        [
            p("background-attachment", "fixed",
                "The gradient is positioned relative to the viewport while scrolling.",
                '<div class="box">Scroll the page</div><div style="height:1000px"></div>',
                "height: 200px; background-image: linear-gradient(blue, cyan);"),

            p("background-attachment", "scroll",
                "The background scrolls with the element.",
                defaultHTML, "background-image: linear-gradient(blue, cyan);"),

            p("background", "linear-gradient(135deg, blue, purple)",
                "A diagonal blue-to-purple background."),

            p("background-clip", "content-box",
                "The background is painted only inside the content box.",
                defaultHTML, "border: 8px dashed gray; padding: 30px;")
        ])

]);

// =====================================================
// CHAPTER 5 - BORDERS AND OUTLINES
// =====================================================

const chapter05 = chapter(5, "Borders and Outlines", [

    lesson("Border Styles",
        "border-style controls the appearance of an element's border.",
        [
            ...["solid", "dashed", "dotted", "double", "groove", "ridge", "inset", "outset", "none"].map(value =>
                p("border-style", value, `The box uses a ${value} border.`,
                    defaultHTML, "border-width: 6px; border-color: #64748b;"))
        ]),

    lesson("Border Width and Color",
        "Border width controls thickness and border color controls appearance.",
        [
            p("border-width", "5px", "A five-pixel border."),
            p("border-width", "thick", "A thick border."),
            p("border-color", "red", "A red border."),
            p("border-color", "blue green", "Blue top and bottom borders with green side borders.")
        ]),

    lesson("Individual Borders",
        "Each side of an element can have its own border.",
        [
            p("border-top", "5px solid red", "A red top border."),
            p("border-right", "5px solid green", "A green right border."),
            p("border-bottom", "5px solid blue", "A blue bottom border."),
            p("border-left", "5px solid purple", "A purple left border.")
        ]),

    lesson("Border Radius",
        "border-radius rounds the corners of an element.",
        [
            p("border-radius", "12px", "All corners are rounded."),
            p("border-radius", "50%", "A circular box.",
                defaultHTML, "width: 100px; height: 100px; box-sizing: border-box;"),

            p("border-top-left-radius", "30px", "Only the top-left corner is rounded."),
            p("border-bottom-right-radius", "30px", "Only the bottom-right corner is rounded.")
        ]),

    lesson("Outline Properties",
        "Outlines are drawn around elements without occupying normal layout space.",
        [
            p("outline", "3px solid purple", "A purple outline surrounds the box."),
            p("outline-style", "dashed", "A dashed outline.", defaultHTML, "outline-width: 3px;"),
            p("outline-color", "red", "A red outline.", defaultHTML, "outline-style: solid;"),
            p("outline-offset", "8px", "The outline is separated from the border.", defaultHTML, "outline: 3px solid blue;")
        ]),

    lesson("Border Images and Shorthand",
        "Border shorthand and border-image provide additional border styling options.",
        [
            p("border", "4px solid #6366f1", "A four-pixel purple-blue border."),

            p("border-image", "linear-gradient(red, blue) 1",
                "A gradient border.", defaultHTML, "border: 8px solid;"),

            p("border-collapse", "collapse",
                "Adjacent table borders are collapsed.",
                '<table class="box"><tr><td>A</td><td>B</td></tr></table>',
                "border: 2px solid black;")
        ])

]);

// =====================================================
// CHAPTER 6 - MARGINS AND PADDING
// =====================================================

const chapter06 = chapter(6, "Margins and Padding", [

    lesson("Margin Fundamentals",
        "Margins create space outside an element's border.",
        [
            p("margin", "30px", "Thirty pixels of margin on all sides."),
            p("margin", "10px 40px", "Ten pixels vertically and forty horizontally.")
        ]),

    lesson("Individual Margins",
        "Individual margin properties control spacing on each side.",
        [
            p("margin-top", "40px", "Extra space above the box."),
            p("margin-right", "40px", "Extra space to the right."),
            p("margin-bottom", "40px", "Extra space below."),
            p("margin-left", "40px", "The box is shifted inward from the left.")
        ]),

    lesson("Automatic and Negative Margins",
        "Auto margins distribute available space. Negative margins can reduce spacing.",
        [
            p("margin", "0 auto", "A fixed-width box is horizontally centered.",
                defaultHTML, "width: 180px;"),

            p("margin-left", "-10px", "The box moves ten pixels toward the left.")
        ]),

    lesson("Padding Fundamentals",
        "Padding creates space between content and the border.",
        [
            p("padding", "40px", "Forty pixels of internal spacing."),
            p("padding", "10px 30px", "Different vertical and horizontal padding.")
        ]),

    lesson("Individual Padding",
        "Each side of an element can have different internal spacing.",
        [
            p("padding-top", "50px", "Extra space above the text."),
            p("padding-right", "50px", "Extra internal space on the right."),
            p("padding-bottom", "50px", "Extra space below the text."),
            p("padding-left", "50px", "Extra space before the text.")
        ]),

    lesson("Logical Spacing Properties",
        "Logical properties follow the document's writing direction.",
        [
            p("margin-inline", "30px", "Margin on both inline sides."),
            p("margin-block", "25px", "Margin on both block sides."),
            p("padding-inline", "40px", "Padding on both inline sides."),
            p("padding-block", "30px", "Padding on both block sides.")
        ])

]);

// =====================================================
// CHAPTER 7 - CSS BOX MODEL
// =====================================================

const chapter07 = chapter(7, "CSS Box Model", [

    lesson("Content Box",
        "The content box contains the element's actual content.",
        [
            p("width", "200px", "The content width is 200 pixels."),
            p("height", "100px", "The content height is 100 pixels.")
        ]),

    lesson("Padding Box",
        "The padding box includes the content and padding areas.",
        [
            p("padding", "30px", "The padding area expands around the content."),
            p("background-clip", "padding-box", "The background stops at the padding edge.",
                defaultHTML, "border: 10px dashed gray;")
        ]),

    lesson("Border Box",
        "The border box includes content, padding and borders.",
        [
            p("border", "10px solid blue", "The border adds to the outer dimensions."),
            p("background-clip", "border-box", "The background extends under the border.")
        ]),

    lesson("Margin Box",
        "The margin box includes the border box and surrounding margins.",
        [
            p("margin", "40px", "The element occupies additional surrounding space."),
            p("margin-block", "20px", "Spacing is added on the block axis.")
        ]),

    lesson("Box Sizing",
        "box-sizing determines how declared width and height are calculated.",
        [
            p("box-sizing", "content-box",
                "The total width is 250px: 200px content, 40px padding and 10px border.",
                defaultHTML, "width: 200px; padding: 20px; border: 5px solid blue;"),

            p("box-sizing", "border-box",
                "The total border-box width remains 200px.",
                defaultHTML, "width: 200px; padding: 20px; border: 5px solid blue;")
        ]),

    lesson("Margin Collapsing and Box Calculations",
        "Adjacent vertical margins can collapse in normal block layout.",
        [
            example("Margin collapse",
                "p { margin: 30px 0; }",
                "The vertical gap between adjacent paragraphs is 30px rather than 60px.",
                "<p>First</p><p>Second</p>"),

            example("Box sizing reset",
                "* { box-sizing: border-box; }\n.box { width: 200px; padding: 30px; }",
                "The box remains 200px wide including padding and border.")
        ])

]);

// =====================================================
// CHAPTER 8 - HEIGHT, WIDTH AND UNITS
// =====================================================

const chapter08 = chapter(8, "Height, Width and Units", [

    lesson("Width and Height",
        "Width and height specify an element's dimensions.",
        [
            p("width", "250px", "A fixed content width of 250px."),
            p("height", "150px", "A fixed content height of 150px."),
            p("width", "auto", "The block uses available width according to layout.")
        ]),

    lesson("Minimum Dimensions",
        "Minimum dimensions prevent an element from becoming smaller than a specified size.",
        [
            p("min-width", "200px", "The box cannot shrink below the specified minimum width."),
            p("min-height", "150px", "The box has a minimum content height of 150px.")
        ]),

    lesson("Maximum Dimensions",
        "Maximum dimensions limit the size of an element.",
        [
            p("max-width", "300px", "The box does not exceed 300px content width."),
            p("max-height", "80px", "The content height is limited to 80px.",
                textHTML, "overflow: auto;")
        ]),

    lesson("Absolute and Percentage Units",
        "CSS supports absolute units and percentages relative to a reference size.",
        [
            p("width", "200px", "Width measured in CSS pixels."),
            p("width", "5cm", "Width expressed using CSS centimeters."),
            p("width", "50%", "Content width is half the containing block width.")
        ]),

    lesson("Font Relative Units",
        "Relative units adapt to font sizes or font metrics.",
        [
            p("font-size", "1.5em", "Text is 1.5 times the inherited font size."),
            p("font-size", "2rem", "Text is twice the root font size."),
            p("width", "20ch", "Width is approximately twenty zero-character advances.")
        ]),

    lesson("Viewport and Intrinsic Units",
        "Viewport units relate to the viewport, while intrinsic values depend on content.",
        [
            p("width", "50vw", "Width equals half the viewport width."),
            p("height", "30vh", "Height equals thirty percent of the viewport height."),
            p("height", "30dvh", "Height follows the dynamic viewport height."),
            p("width", "fit-content", "The width adapts to the content and available space."),
            p("aspect-ratio", "16 / 9", "The box uses a preferred 16:9 aspect ratio.",
                defaultHTML, "width: 240px;")
        ])

]);

// =====================================================
// CHAPTER 9 - TEXT PROPERTIES
// =====================================================

const chapter09 = chapter(9, "Text Properties", [

    lesson("Text Color and Alignment",
        "Text color and alignment control the appearance and horizontal placement of text.",
        [
            p("color", "darkblue", "Dark blue text."),
            p("text-align", "left", "Text aligned left."),
            p("text-align", "center", "Centered text."),
            p("text-align", "right", "Text aligned right."),
            p("text-align", "justify", "Wrapped text is justified.", textHTML, "width: 220px;")
        ]),

    lesson("Text Decoration",
        "Text decoration adds lines to text.",
        [
            p("text-decoration", "underline", "Underlined text."),
            p("text-decoration", "overline", "A line above the text."),
            p("text-decoration", "line-through", "A line through the text."),
            p("text-decoration-style", "wavy", "A wavy underline.", defaultHTML, "text-decoration-line: underline;"),
            p("text-decoration-color", "red", "A red underline.", defaultHTML, "text-decoration-line: underline;")
        ]),

    lesson("Text Transformation",
        "text-transform changes the displayed capitalization.",
        [
            p("text-transform", "uppercase", "CODEBOOK"),
            p("text-transform", "lowercase", "codebook"),
            p("text-transform", "capitalize", "Learn Css",
                '<div class="box">learn css</div>')
        ]),

    lesson("Text Spacing",
        "Spacing properties control characters, words and indentation.",
        [
            p("letter-spacing", "4px", "Extra spacing between characters."),
            p("word-spacing", "12px", "Extra spacing between words.", textHTML),
            p("text-indent", "40px", "The first line is indented.", textHTML),
            p("line-height", "2", "Increased spacing between text lines.", textHTML, "width: 200px;")
        ]),

    lesson("Whitespace and Word Wrapping",
        "Whitespace properties determine how text wraps and preserves spacing.",
        [
            p("white-space", "nowrap", "Text remains on one line.", textHTML, "width: 150px;"),
            p("white-space", "pre-wrap", "Spaces and newlines are preserved while wrapping.",
                '<div class="box">A    B\nC</div>'),

            p("overflow-wrap", "anywhere", "Long words can break to prevent overflow.",
                '<div class="box">VeryLongProgrammingWord</div>', "width: 100px;"),

            p("word-break", "break-all", "Words can break between characters.",
                textHTML, "width: 100px;")
        ]),

    lesson("Text Overflow and Writing Direction",
        "Text overflow and direction properties control text presentation.",
        [
            p("text-overflow", "ellipsis", "Long text is shortened with an ellipsis.",
                textHTML, "width: 130px; white-space: nowrap; overflow: hidden;"),

            p("direction", "rtl", "The inline base direction becomes right-to-left."),

            p("writing-mode", "vertical-rl", "Text uses a vertical writing mode."),

            p("text-shadow", "2px 2px 3px gray", "A shadow appears behind the text.")
        ])

]);

// =====================================================
// CHAPTER 10 - FONTS AND TYPOGRAPHY
// =====================================================

const chapter10 = chapter(10, "Fonts and Typography", [

    lesson("Font Families",
        "font-family specifies a prioritized list of typefaces.",
        [
            p("font-family", "Arial, sans-serif", "Sans-serif text."),
            p("font-family", "Georgia, serif", "Serif text."),
            p("font-family", "monospace", "Fixed-width text.")
        ]),

    lesson("Font Size",
        "font-size controls the size of displayed text.",
        [
            p("font-size", "12px", "Small text."),
            p("font-size", "32px", "Large text."),
            p("font-size", "2rem", "Text twice the root font size.")
        ]),

    lesson("Font Weight",
        "font-weight controls the thickness of characters.",
        [
            p("font-weight", "normal", "Normal weight text."),
            p("font-weight", "bold", "Bold text."),
            p("font-weight", "300", "Light text when supported by the font."),
            p("font-weight", "900", "Heavy text when supported by the font.")
        ]),

    lesson("Font Style and Variant",
        "Font styles and variants change the appearance of characters.",
        [
            p("font-style", "italic", "Italic text."),
            p("font-style", "oblique", "Slanted text."),
            p("font-variant", "small-caps", "Lowercase letters appear as small capitals.")
        ]),

    lesson("Font Shorthand",
        "The font shorthand combines multiple font properties.",
        [
            p("font", "italic bold 24px Arial", "Large bold italic Arial text."),
            p("font", "20px/1.8 Georgia, serif", "Serif text with increased line height.")
        ]),

    lesson("Custom Fonts and Font Features",
        "CSS can define custom fonts and control supported typographic features.",
        [
            example("@font-face",
                '@font-face { font-family: LocalDemo; src: local("Arial"); }\n.box { font-family: LocalDemo, sans-serif; }',
                "The locally available Arial font is used, otherwise the fallback font."),

            p("font-kerning", "normal", "Normal kerning adjustments are enabled."),

            p("font-variant-numeric", "tabular-nums",
                "Digits use equal widths when supported by the font.",
                '<div class="box">1234567890</div>')
        ])

]);

// =====================================================
// CHAPTER 11 - DISPLAY AND VISIBILITY
// =====================================================

const chapter11 = chapter(11, "Display and Visibility", [

    lesson("Block Display",
        "Block elements participate in block layout and normally start on a new line.",
        [
            s("span", "<span>First</span><span>Second</span>",
                "The spans appear on separate lines.", "display: block;"),

            p("display", "block", "The box participates in block layout.")
        ]),

    lesson("Inline Display",
        "Inline elements flow within lines of text.",
        [
            s("div", "<div>First</div><div>Second</div>",
                "The div elements appear on the same line when space permits.", "display: inline;"),

            s("p", "<p>One</p><p>Two</p>",
                "Paragraphs participate in inline layout.", "display: inline;")
        ]),

    lesson("Inline Block",
        "Inline-block combines inline placement with block-like dimensions.",
        [
            s(".item", '<span class="item">One</span><span class="item">Two</span>',
                "Two sized boxes appear side by side.",
                "display: inline-block; width: 100px; padding: 15px; background: lightblue;"),

            p("display", "inline-block", "The box can sit alongside inline content.")
        ]),

    lesson("Display None and Contents",
        "display:none removes an element from layout. display:contents removes its own layout box.",
        [
            p("display", "none", "The box is not displayed and occupies no layout space."),

            example("display: contents",
                ".wrapper { display: contents; border: 5px solid red; }",
                "The wrapper's own border box disappears while its children remain.",
                '<div class="wrapper"><p>Visible child</p></div>')
        ]),

    lesson("Visibility and Opacity",
        "Visibility hides elements without necessarily removing their layout space.",
        [
            p("visibility", "hidden", "The box is hidden but retains layout space."),
            p("visibility", "visible", "The box is visible."),
            p("opacity", "0.5", "The entire box is half transparent."),
            p("opacity", "0", "The box is transparent but still occupies space.")
        ]),

    lesson("Layout Display Modes",
        "CSS provides specialized display modes for different layout systems.",
        [
            flex("display", "flex", "Items form a flex layout."),
            grid("display", "grid", "Items form a grid layout."),
            flex("display", "inline-flex", "The flex container participates in inline layout."),
            grid("display", "inline-grid", "The grid container participates in inline layout.")
        ])

]);

// =====================================================
// CHAPTER 12 - POSITIONING AND Z-INDEX
// =====================================================

const chapter12 = chapter(12, "Positioning and Z-index", [

    lesson("Static Position",
        "Static positioning is the default normal-flow positioning.",
        [
            p("position", "static", "The box remains in normal document flow."),
            p("top", "50px", "Top has no positioning effect on a static box.",
                defaultHTML, "position: static;")
        ]),

    lesson("Relative Position",
        "Relative positioning offsets an element from its normal position.",
        [
            p("top", "20px", "The box moves downward by 20px.", defaultHTML, "position: relative;"),
            p("left", "30px", "The box moves right by 30px.", defaultHTML, "position: relative;")
        ]),

    lesson("Absolute Position",
        "Absolute positioning removes an element from normal flow and positions it using its containing block.",
        [
            example("top and right",
                ".parent { position: relative; height: 180px; border: 2px solid gray; }\n.box { position: absolute; top: 10px; right: 10px; }",
                "The box appears near the parent's top-right corner.",
                '<div class="parent"><div class="box">Absolute</div></div>'),

            example("bottom and left",
                ".parent { position: relative; height: 180px; border: 2px solid gray; }\n.box { position: absolute; bottom: 10px; left: 10px; }",
                "The box appears near the parent's bottom-left corner.",
                '<div class="parent"><div class="box">Absolute</div></div>')
        ]),

    lesson("Fixed Position",
        "Fixed elements are generally positioned relative to the viewport.",
        [
            p("position", "fixed", "The box remains at the bottom-right while scrolling.",
                '<div class="box">Fixed</div><div style="height:1200px"></div>',
                "bottom: 20px; right: 20px;"),

            p("position", "fixed", "The box remains at the top of the viewport.",
                defaultHTML, "top: 0; left: 0; right: 0;")
        ]),

    lesson("Sticky Position",
        "Sticky positioning follows normal flow until a scrolling threshold is reached.",
        [
            p("position", "sticky", "The heading sticks near the top during scrolling.",
                '<div class="box">Sticky Header</div><div style="height:1200px"></div>',
                "top: 0;"),

            example("Sticky container",
                ".container { height: 180px; overflow: auto; }\n.box { position: sticky; top: 0; }",
                "The box sticks inside its scrolling container.",
                '<div class="container"><div class="box">Sticky</div><div style="height:500px">Scroll</div></div>')
        ]),

    lesson("Z-index and Stacking",
        "z-index controls stacking order within applicable stacking contexts.",
        [
            example("Higher z-index",
                ".a,.b { position:absolute; width:100px; height:100px; }\n.a { background:red; z-index:2; }\n.b { background:blue; left:60px; z-index:1; }",
                "The red box appears above the blue box.",
                '<div class="a"></div><div class="b"></div>'),

            example("Lower z-index",
                ".a,.b { position:absolute; width:100px; height:100px; }\n.a { background:red; z-index:1; }\n.b { background:blue; left:60px; z-index:2; }",
                "The blue box appears above the red box.",
                '<div class="a"></div><div class="b"></div>')
        ])

], "Intermediate");

// =====================================================
// CHAPTER 13 - OVERFLOW, FLOAT AND CLEAR
// =====================================================

const overflowHTML = `
<div class="box">
    This is a long paragraph demonstrating how CSS
    handles content that does not fit inside a box.
    Scroll to read the remaining content.
</div>`;

const chapter13 = chapter(13, "Overflow, Float and Clear", [

    lesson("Overflow Properties",
        "Overflow controls content extending beyond an element's available area.",
        [
            ...["visible", "hidden", "scroll", "auto", "clip"].map(value =>
                p("overflow", value, `Overflow is handled using ${value}.`,
                    overflowHTML, "width: 150px; height: 60px;"))
        ]),

    lesson("Horizontal and Vertical Overflow",
        "Overflow can be controlled separately on each axis.",
        [
            p("overflow-x", "auto", "Horizontal scrolling appears when necessary.",
                '<div class="box"><div style="width:500px">Wide content</div></div>',
                "width: 150px;"),

            p("overflow-y", "scroll", "The box provides vertical scrolling.",
                overflowHTML, "width: 150px; height: 60px;")
        ]),

    lesson("Float Properties",
        "Floats allow surrounding inline content to wrap around an element.",
        [
            p("float", "left", "The box floats left and text wraps beside it.",
                '<div class="box">Float</div><p>CSS text wraps around the floated box. Learn CSS with CodeBook.</p>'),

            p("float", "right", "The box floats right and text wraps beside it.",
                '<div class="box">Float</div><p>CSS text wraps around the floated box.</p>')
        ]),

    lesson("Clear Properties",
        "clear prevents an element from being placed alongside relevant earlier floats.",
        [
            example("clear: left",
                ".float { float:left; width:100px; height:100px; background:lightblue; }\np { clear:left; }",
                "The paragraph starts below the left float.",
                '<div class="float">Float</div><p>Cleared text</p>'),

            example("clear: both",
                ".float { float:right; width:100px; height:100px; background:lightblue; }\np { clear:both; }",
                "The paragraph starts below the float.",
                '<div class="float">Float</div><p>Cleared text</p>')
        ]),

    lesson("Flow Root and Clearfix",
        "A new block formatting context can contain floated children.",
        [
            example("flow-root",
                ".parent { display:flow-root; border:2px solid blue; }\n.box { float:left; }",
                "The parent encloses its floated child.",
                '<div class="parent"><div class="box">Float</div></div>'),

            example("Clearfix",
                ".parent { border:2px solid blue; }\n.box { float:left; }\n.parent::after { content:''; display:block; clear:both; }",
                "A generated clearing element helps contain the float.",
                '<div class="parent"><div class="box">Float</div></div>')
        ]),

    lesson("Object Fit and Object Position",
        "These properties control replaced content such as images.",
        [
            example("object-fit: cover",
                "img { width:180px; height:100px; object-fit:cover; border:2px solid blue; }",
                "The image fills the frame while preserving its aspect ratio and may be cropped.",
                '<img alt="Sample graphic" src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'200\'%3E%3Crect width=\'100\' height=\'200\' fill=\'orange\'/%3E%3C/svg%3E">'),

            example("object-fit: contain",
                "img { width:180px; height:100px; object-fit:contain; border:2px solid blue; }",
                "The complete image fits inside the frame.",
                '<img alt="Sample graphic" src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'200\'%3E%3Crect width=\'100\' height=\'200\' fill=\'orange\'/%3E%3C/svg%3E">'),

            example("object-position",
                "img { width:180px; height:100px; object-fit:contain; object-position:left; border:2px solid blue; }",
                "The contained image aligns to the left.",
                '<img alt="Sample graphic" src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'200\'%3E%3Crect width=\'100\' height=\'200\' fill=\'orange\'/%3E%3C/svg%3E">')
        ])

], "Intermediate");

// =====================================================
// CHAPTER 14 - FLEXBOX
// =====================================================

const chapter14 = chapter(14, "Flexbox", [

    lesson("Flexbox Fundamentals",
        "Flexbox arranges items along a main axis and a cross axis.",
        [
            flex("display", "flex", "Items appear in a horizontal flex row."),
            flex("display", "inline-flex", "The container uses inline-level flex layout.")
        ]),

    lesson("Flex Direction",
        "flex-direction defines the main axis and item direction.",
        [
            ...["row", "row-reverse", "column", "column-reverse"].map(value =>
                flex("flex-direction", value, `Items follow the ${value} direction.`))
        ]),

    lesson("Justify Content",
        "justify-content distributes available space along the main axis.",
        [
            ...["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"].map(value =>
                flex("justify-content", value, `Main-axis alignment uses ${value}.`))
        ]),

    lesson("Align Items and Align Self",
        "Cross-axis alignment controls item placement perpendicular to the main axis.",
        [
            ...["flex-start", "flex-end", "center", "stretch", "baseline"].map(value =>
                flex("align-items", value, `Cross-axis alignment uses ${value}.`)),

            example("align-self",
                `${flexBase}\n.box:nth-child(2) { align-self:center; }`,
                "Only the second item is individually centered on the cross axis.",
                itemsHTML)
        ]),

    lesson("Flex Wrap and Align Content",
        "Wrapping creates multiple flex lines, and align-content distributes those lines.",
        [
            ...["nowrap", "wrap", "wrap-reverse"].map(value =>
                example(`flex-wrap: ${value}`,
                    `${flexBase}\n.container { width:220px; flex-wrap:${value}; }\n.box { flex:0 0 100px; }`,
                    `Flex items use ${value} wrapping.`,
                    itemsHTML)),

            ...["center", "space-between", "space-around", "stretch"].map(value =>
                example(`align-content: ${value}`,
                    `${flexBase}\n.container { width:220px; flex-wrap:wrap; align-content:${value}; }\n.box { flex:0 0 100px; }`,
                    `Multiple flex lines use ${value} alignment.`,
                    itemsHTML))
        ]),

    lesson("Flex Item Properties and Gap",
        "Flex item properties control growth, shrinking, initial size and ordering.",
        [
            example("flex-grow",
                `${flexBase}\n.box:nth-child(2) { flex-grow:1; }`,
                "The second item receives available extra space.", itemsHTML),

            example("flex-shrink",
                `${flexBase}\n.container { width:240px; }\n.box { flex-basis:120px; min-width:0; }\n.box:first-child { flex-shrink:0; }`,
                "The first item resists shrinking.", itemsHTML),

            example("flex-basis",
                `${flexBase}\n.box { flex-basis:120px; }`,
                "Each item has an initial main-axis size of 120px.", itemsHTML),

            example("flex",
                `${flexBase}\n.box { flex:1; }`,
                "Items share available space equally, subject to their minimum sizes.", itemsHTML),

            example("order",
                `${flexBase}\n.box:first-child { order:2; }`,
                "The first item appears after the other items visually.", itemsHTML),

            flex("gap", "25px", "Twenty-five pixels of spacing between flex items.")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 15 - CSS GRID
// =====================================================

const chapter15 = chapter(15, "CSS Grid", [

    lesson("Grid Fundamentals",
        "Grid provides a two-dimensional layout system for rows and columns.",
        [
            grid("display", "grid", "Items form a three-column grid."),
            grid("grid-template-columns", "1fr 2fr 1fr", "The middle column receives twice the flexible space.")
        ]),

    lesson("Grid Rows and Columns",
        "Grid templates define explicit track sizes.",
        [
            grid("grid-template-columns", "100px 100px 100px", "Three fixed-width columns."),
            grid("grid-template-columns", "repeat(3, 1fr)", "Three equal flexible columns."),
            grid("grid-template-rows", "100px 80px", "Two explicitly sized rows."),
            grid("grid-template-columns", "minmax(100px, 1fr) 1fr", "The first track has a minimum size.")
        ]),

    lesson("Grid Gap",
        "Grid gaps create spacing between tracks.",
        [
            grid("gap", "20px", "Twenty pixels of spacing between tracks."),
            grid("column-gap", "30px", "Thirty pixels between columns."),

            example("row-gap",
                `${gridBase}\n.container { grid-template-columns:1fr 1fr; row-gap:30px; }`,
                "Thirty pixels between grid rows.", itemsHTML)
        ]),

    lesson("Grid Item Placement",
        "Grid items can be positioned using grid lines and spans.",
        [
            example("grid-column",
                `${gridBase}\n.box:first-child { grid-column:1 / 3; }`,
                "The first item spans two columns.", itemsHTML),

            example("grid-row",
                `${gridBase}\n.box:first-child { grid-row:1 / 3; }`,
                "The first item spans two rows.", itemsHTML),

            example("span",
                `${gridBase}\n.box:first-child { grid-column:span 2; }`,
                "The first item occupies two column tracks.", itemsHTML)
        ]),

    lesson("Grid Alignment",
        "Grid alignment controls item and track placement.",
        [
            grid("justify-items", "center", "Items are centered horizontally in their grid areas."),
            grid("align-items", "center", "Items are centered vertically in their grid areas."),
            grid("place-items", "center", "Items are centered on both axes."),

            example("justify-content",
                `${gridBase}\n.container { grid-template-columns:repeat(3,80px); justify-content:center; }`,
                "The fixed-width tracks are centered horizontally.", itemsHTML),

            example("align-content",
                `${gridBase}\n.container { height:300px; grid-template-rows:80px; align-content:center; }`,
                "The grid tracks are centered vertically.", itemsHTML)
        ]),

    lesson("Grid Areas and Responsive Grid",
        "Named grid areas and automatic track creation simplify responsive layouts.",
        [
            example("grid-template-areas",
                `.container {
    display:grid;
    grid-template-columns:1fr 2fr;
    grid-template-areas:
        "header header"
        "sidebar main";
    gap:10px;
}
header { grid-area:header; background:lightblue; }
aside { grid-area:sidebar; background:lightgreen; }
main { grid-area:main; background:lavender; }`,
                "The header spans both columns above the sidebar and main area.",
                '<div class="container"><header>Header</header><aside>Sidebar</aside><main>Main</main></div>'),

            grid("grid-template-columns", "repeat(auto-fit, minmax(120px, 1fr))",
                "Columns adapt to the available width and empty tracks collapse."),

            grid("grid-template-columns", "repeat(auto-fill, minmax(120px, 1fr))",
                "The grid creates as many tracks as fit, including possible empty tracks."),

            grid("grid-auto-flow", "column", "Automatically placed items flow by column.")

        ])

], "Intermediate");

// =====================================================
// CHAPTER 16 - PSEUDO-CLASSES
// =====================================================

const chapter16 = chapter(16, "Pseudo-classes", [

    lesson("Interaction Pseudo-classes",
        "Interaction pseudo-classes respond to user interaction.",
        [
            s("button:hover", "<button>Hover Me</button>",
                "The button becomes blue when hovered.", "background:blue; color:white;"),

            s("button:active", "<button>Press Me</button>",
                "The button becomes green while activated.", "background:green; color:white;"),

            s("input:focus", '<input placeholder="Focus here">',
                "The focused input receives a blue outline.", "outline:3px solid blue;"),

            s("button:focus-visible", "<button>Use Tab</button>",
                "A visible focus indicator appears when appropriate.", "outline:3px solid purple;")
        ]),

    lesson("Link Pseudo-classes",
        "Link pseudo-classes represent hyperlink states.",
        [
            s("a:link", '<a href="#demo">Demo Link</a>',
                "An unvisited link appears green.", "color:green;"),

            s("a:visited", '<a href="#demo">Demo Link</a>',
                "A visited link may appear purple according to browser history.", "color:purple;"),

            s("a:hover", '<a href="#demo">Hover Link</a>',
                "The link becomes red when hovered.")
        ]),

    lesson("Child Position Pseudo-classes",
        "Structural pseudo-classes select elements based on sibling position.",
        [
            s("li:first-child", "<ul><li>One</li><li>Two</li><li>Three</li></ul>",
                "The first item becomes red."),

            s("li:last-child", "<ul><li>One</li><li>Two</li><li>Three</li></ul>",
                "The last item becomes red."),

            s("li:nth-child(2)", "<ul><li>One</li><li>Two</li><li>Three</li></ul>",
                "The second item becomes red."),

            s("li:nth-child(odd)", "<ul><li>One</li><li>Two</li><li>Three</li></ul>",
                "Odd-numbered items become red."),

            s("li:nth-child(even)", "<ul><li>One</li><li>Two</li><li>Three</li></ul>",
                "Even-numbered items become red.")
        ]),

    lesson("Type Position Pseudo-classes",
        "Type-based selectors count siblings of the same element type.",
        [
            s("p:first-of-type", "<h2>Heading</h2><p>One</p><p>Two</p>",
                "The first paragraph becomes red."),

            s("p:last-of-type", "<p>One</p><p>Two</p><h2>Heading</h2>",
                "The last paragraph becomes red."),

            s("p:nth-of-type(2)", "<p>One</p><h2>Heading</h2><p>Two</p>",
                "The second paragraph becomes red.")
        ]),

    lesson("Form State Pseudo-classes",
        "Form state selectors target inputs according to their current state.",
        [
            s("input:checked + label", '<input type="checkbox" id="c" checked><label for="c">Selected</label>',
                "The label becomes green while the checkbox is checked.", "color:green;"),

            s("input:disabled", '<input disabled value="Disabled">',
                "The disabled input has a gray background.", "background:lightgray;"),

            s("input:enabled", '<input value="Enabled">',
                "The enabled input receives a blue border.", "border:2px solid blue;"),

            s("input:required", '<input required placeholder="Required">',
                "The required input receives an orange border.", "border:2px solid orange;"),

            s("input:valid", '<input type="email" value="demo@example.com">',
                "The valid email input receives a green border.", "border:2px solid green;"),

            s("input:invalid", '<input type="email" value="invalid">',
                "The invalid email input receives a red border.", "border:2px solid red;")
        ]),

    lesson("Other Useful Pseudo-classes",
        "Additional pseudo-classes represent document structure and state.",
        [
            s("div:empty", "<div></div><div>Text</div>",
                "The empty div receives a colored background.",
                "height:40px; background:lightblue;"),

            s("p:only-child", "<section><p>Only child</p></section>",
                "The only child paragraph becomes red."),

            s(":root", "<p>Root styling</p>",
                "The document root defines a larger inherited font size.", "font-size:20px;"),

            s(":target", '<a href="#demo">Select</a><p id="demo">Target</p>',
                "The paragraph becomes highlighted after selecting the link.", "background:yellow;"),

            s("form:focus-within", '<form><input placeholder="Focus input"></form>',
                "The form receives an outline when its input has focus.", "outline:3px solid blue;")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 17 - PSEUDO-ELEMENTS
// =====================================================

const chapter17 = chapter(17, "Pseudo-elements", [

    lesson("Before Pseudo-element",
        "::before creates a generated pseudo-element before an element's content.",
        [
            s("p::before", "<p>CodeBook</p>", "A star appears before CodeBook.",
                'content:"★ "; color:orange;'),

            s("h2::before", "<h2>CSS</h2>", "A blue decorative bar appears before the heading.",
                'content:""; display:inline-block; width:6px; height:20px; background:blue; margin-right:8px;')
        ]),

    lesson("After Pseudo-element",
        "::after creates a generated pseudo-element after an element's content.",
        [
            s("p::after", "<p>Completed</p>", "A check mark appears after Completed.",
                'content:" ✓"; color:green;'),

            s("h2::after", "<h2>CodeBook</h2>", "A decorative underline appears below the heading.",
                'content:""; display:block; width:80px; height:4px; background:purple;')
        ]),

    lesson("First Letter",
        "::first-letter styles the first formatted letter of eligible block content.",
        [
            s("p::first-letter", "<p>Learn CSS with CodeBook.</p>",
                "The first letter appears large.", "font-size:40px;"),

            s("p::first-letter", "<p>Programming is interesting.</p>",
                "The first letter appears red and bold.", "color:red; font-weight:bold;")
        ]),

    lesson("First Line",
        "::first-line styles the first formatted line of a block.",
        [
            s("p::first-line", '<p style="width:180px">Learn CSS properties with individual programming examples.</p>',
                "The first rendered line becomes blue.", "color:blue;"),

            s("p::first-line", '<p style="width:180px">CodeBook provides programming lessons for beginners.</p>',
                "The first rendered line becomes bold.", "font-weight:bold;")
        ]),

    lesson("Selection and Placeholder",
        "Pseudo-elements can style selected text and placeholder text.",
        [
            s("::selection", "<p>Select this text using your mouse.</p>",
                "Selected text receives a yellow background.", "background:yellow; color:black;"),

            s("input::placeholder", '<input placeholder="Enter your name">',
                "The placeholder appears purple.", "color:purple;")
        ]),

    lesson("Marker and File Selector Button",
        "Special pseudo-elements target list markers and file input buttons.",
        [
            s("li::marker", "<ul><li>HTML</li><li>CSS</li></ul>",
                "List markers become blue.", "color:blue;"),

            s("li::marker", "<ul><li>Java</li><li>Python</li></ul>",
                "List markers become stars.", 'content:"★ ";'),

            s("input::file-selector-button", '<input type="file">',
                "The file selection button receives a blue background.",
                "background:blue; color:white; padding:8px; border:0;")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 18 - SHADOWS AND GRADIENTS
// =====================================================

const chapter18 = chapter(18, "Shadows and Gradients", [

    lesson("Box Shadow",
        "box-shadow adds shadows around an element's box.",
        [
            p("box-shadow", "4px 4px 8px gray", "A soft shadow appears below and to the right."),
            p("box-shadow", "0 10px 25px #00000040", "A soft translucent card shadow."),
            p("box-shadow", "inset 0 0 10px gray", "An inner shadow appears inside the box.")
        ]),

    lesson("Text Shadow",
        "text-shadow adds one or more shadows to text.",
        [
            p("text-shadow", "2px 2px 4px gray", "Text receives a soft shadow."),
            p("text-shadow", "0 0 8px cyan", "Text receives a cyan glow.")
        ]),

    lesson("Linear Gradients",
        "Linear gradients transition between colors along a straight line.",
        [
            p("background", "linear-gradient(red, yellow)", "A vertical red-to-yellow gradient."),
            p("background", "linear-gradient(to right, blue, cyan)", "A horizontal blue-to-cyan gradient."),
            p("background", "linear-gradient(135deg, purple, pink)", "A diagonal purple-to-pink gradient.")
        ]),

    lesson("Radial Gradients",
        "Radial gradients spread colors outward from a center.",
        [
            p("background", "radial-gradient(circle, yellow, orange)", "A circular yellow-to-orange gradient."),
            p("background", "radial-gradient(ellipse, white, blue)", "An elliptical white-to-blue gradient.")
        ]),

    lesson("Conic and Repeating Gradients",
        "Conic gradients rotate around a center, while repeating gradients repeat color stops.",
        [
            p("background", "conic-gradient(red, yellow, blue, red)", "A rotating color gradient."),
            p("background", "repeating-linear-gradient(45deg, blue 0 10px, white 10px 20px)", "Diagonal repeating stripes."),
            p("background", "repeating-radial-gradient(circle, white 0 10px, blue 10px 20px)", "Repeating circular rings.")
        ]),

    lesson("Multiple Shadows and Backgrounds",
        "Comma-separated values combine multiple visual layers.",
        [
            p("box-shadow", "0 4px 8px gray, 0 12px 25px #00000030", "Two overlapping shadows."),
            p("background", "linear-gradient(#ffffff80, #ffffff80), linear-gradient(blue, purple)", "A translucent white gradient overlays another gradient.")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 19 - CSS TRANSFORMS
// =====================================================

const chapter19 = chapter(19, "CSS Transforms", [

    lesson("Translation",
        "Translation moves an element visually without changing its normal-flow position.",
        [
            p("transform", "translateX(40px)", "The box moves right by 40px."),
            p("transform", "translateY(30px)", "The box moves down by 30px."),
            p("transform", "translate(30px, 20px)", "The box moves right and down.")
        ]),

    lesson("Rotation",
        "Rotation turns an element around a transform origin.",
        [
            p("transform", "rotate(15deg)", "The box rotates clockwise by 15 degrees."),
            p("transform", "rotate(-15deg)", "The box rotates counterclockwise.")
        ]),

    lesson("Scaling",
        "Scaling changes the visual size of an element.",
        [
            p("transform", "scale(1.2)", "The box grows to 120% of its original visual size."),
            p("transform", "scaleX(0.8)", "The box becomes visually narrower."),
            p("transform", "scaleY(1.3)", "The box becomes visually taller.")
        ]),

    lesson("Skewing",
        "Skew transforms slant an element along one or both axes.",
        [
            p("transform", "skewX(15deg)", "The box slants along the horizontal axis."),
            p("transform", "skewY(10deg)", "The box slants along the vertical axis."),
            p("transform", "skew(10deg, 5deg)", "The box slants along both axes.")
        ]),

    lesson("Transform Origin and Combined Transforms",
        "Transform origin changes the reference point for transformations.",
        [
            p("transform-origin", "left top", "The box rotates around its top-left corner.",
                defaultHTML, "transform:rotate(10deg);"),

            p("transform", "translateX(30px) rotate(10deg)", "The box receives combined translation and rotation."),

            p("transform", "matrix(1, 0, 0, 1, 30, 20)", "The transformation matrix translates the box.")
        ]),

    lesson("3D Transforms",
        "Three-dimensional transforms operate in a coordinate space with depth.",
        [
            p("transform", "perspective(500px) rotateX(30deg)", "The box tilts in 3D around the X-axis."),
            p("transform", "perspective(500px) rotateY(30deg)", "The box tilts in 3D around the Y-axis."),
            p("transform", "perspective(500px) translateZ(50px)", "The box appears closer to the viewer.")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 20 - CSS TRANSITIONS
// =====================================================

function transitionExample(property, value, output) {
    return example(
        `${property}: ${value}`,
        `.box {
    width:150px;
    background:#6366f1;
    color:white;
    transition:all 0.5s ease;
    ${property}:${value};
}
.box:hover {
    width:220px;
    background:#16a34a;
    transform:translateX(20px);
}
@media (prefers-reduced-motion: reduce) {
    .box { transition:none; }
}`,
        output,
        '<div class="box" tabindex="0">Hover Me</div>'
    );
}

const chapter20 = chapter(20, "CSS Transitions", [

    lesson("Transition Fundamentals",
        "Transitions animate supported property changes between states.",
        [
            transitionExample("transition", "background-color 0.5s", "The background changes smoothly when hovered."),
            transitionExample("transition", "width 1s", "The width changes smoothly when hovered.")
        ]),

    lesson("Transition Property",
        "transition-property selects which properties should transition.",
        [
            transitionExample("transition-property", "background-color", "Only the background color transitions."),
            transitionExample("transition-property", "transform", "Only the movement transitions."),
            transitionExample("transition-property", "all", "All eligible changed properties transition.")
        ]),

    lesson("Transition Duration",
        "transition-duration specifies how long a transition takes.",
        [
            transitionExample("transition-duration", "200ms", "A short 200ms transition."),
            transitionExample("transition-duration", "1s", "A one-second transition.")
        ]),

    lesson("Transition Timing Functions",
        "Timing functions control the rate of change during a transition.",
        [
            ...["linear", "ease", "ease-in", "ease-out", "ease-in-out", "cubic-bezier(0.4, 0, 0.2, 1)"].map(value =>
                transitionExample("transition-timing-function", value,
                    `The transition follows the ${value} timing curve.`))
        ]),

    lesson("Transition Delay",
        "transition-delay specifies how long to wait before starting.",
        [
            transitionExample("transition-delay", "0.3s", "The transition starts after 300ms."),
            transitionExample("transition-delay", "1s", "The transition starts after one second.")
        ]),

    lesson("Multiple Transitions",
        "Multiple properties can have independent transition settings.",
        [
            transitionExample("transition", "width 1s, background-color 0.3s",
                "Width and background animate with different durations."),

            transitionExample("transition", "transform 0.4s ease-out, background-color 0.6s",
                "Movement and background color transition independently.")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 21 - CSS ANIMATIONS
// =====================================================

function animationExample(property, value, output) {
    return example(
        `${property}: ${value}`,
        `@keyframes move {
    from { transform:translateX(0); }
    to { transform:translateX(100px); }
}

@keyframes fade {
    from { opacity:0.3; }
    to { opacity:1; }
}

.box {
    width:100px;
    animation:move 2s ease 0s 1 normal forwards;
    ${property}:${value};
}

@media (prefers-reduced-motion: reduce) {
    .box { animation:none; }
}`,
        output
    );
}

const chapter21 = chapter(21, "CSS Animations", [

    lesson("Keyframe Animations",
        "@keyframes defines the intermediate states of an animation.",
        [
            animationExample("animation-name", "move", "The box moves horizontally."),
            animationExample("animation-name", "fade", "The box fades into full opacity.")
        ]),

    lesson("Animation Duration and Delay",
        "Duration controls animation length, and delay controls its starting time.",
        [
            animationExample("animation-duration", "1s", "The animation takes one second."),
            animationExample("animation-duration", "3s", "The animation takes three seconds."),
            animationExample("animation-delay", "1s", "The animation starts after one second.")
        ]),

    lesson("Animation Iteration Count",
        "Iteration count specifies how many times an animation repeats.",
        [
            animationExample("animation-iteration-count", "1", "The animation plays once."),
            animationExample("animation-iteration-count", "3", "The animation plays three times.")
        ]),

    lesson("Animation Direction",
        "Animation direction controls the playback direction of keyframes.",
        [
            animationExample("animation-direction", "normal", "Keyframes play forward."),
            animationExample("animation-direction", "reverse", "Keyframes play backward."),
            animationExample("animation", "move 2s 2 alternate", "Two iterations alternate direction."),
            animationExample("animation", "move 2s 2 alternate-reverse", "Two iterations alternate starting in reverse.")
        ]),

    lesson("Animation Fill Mode",
        "Fill mode controls whether keyframe styles apply outside the active animation period.",
        [
            animationExample("animation-fill-mode", "none", "The box returns to its underlying style."),
            animationExample("animation-fill-mode", "forwards", "The final animation style remains applied."),
            animationExample("animation-fill-mode", "backwards", "The starting keyframe applies during any delay."),
            animationExample("animation-fill-mode", "both", "Forward and backward fill behavior are combined.")
        ]),

    lesson("Animation Shorthand and Play State",
        "The animation shorthand combines animation properties. Play state controls playback.",
        [
            animationExample("animation", "fade 2s ease-in forwards", "A smooth fade-in animation."),
            animationExample("animation-play-state", "paused", "The animation remains paused."),
            animationExample("animation-play-state", "running", "The animation runs normally."),
            animationExample("animation-timing-function", "linear", "The animation follows a constant timing rate.")
        ])

], "Intermediate");

// =====================================================
// CHAPTER 22 - RESPONSIVE DESIGN
// =====================================================

const chapter22 = chapter(22, "Media Queries and Responsive Design", [

    lesson("Media Query Fundamentals",
        "Media queries apply styles when specified media conditions match.",
        [
            example("max-width",
                ".box { background:lightblue; }\n@media (max-width:600px) { .box { background:lightgreen; } }",
                "The box becomes green when the viewport is 600px wide or smaller."),

            example("min-width",
                ".box { background:lightblue; }\n@media (min-width:900px) { .box { background:orange; } }",
                "The box becomes orange at viewport widths of at least 900px.")
        ]),

    lesson("Responsive Breakpoints",
        "Breakpoints change layouts when content needs more or less available space.",
        [
            example("Mobile-first",
                ".container { display:grid; grid-template-columns:1fr; }\n@media (min-width:768px) { .container { grid-template-columns:repeat(2,1fr); } }",
                "One column on narrow screens and two columns on wider screens.", itemsHTML),

            example("Multiple breakpoints",
                ".container { display:grid; grid-template-columns:1fr; }\n@media (min-width:600px) { .container { grid-template-columns:repeat(2,1fr); } }\n@media (min-width:1000px) { .container { grid-template-columns:repeat(3,1fr); } }",
                "The grid changes between one, two and three columns.", itemsHTML)
        ]),

    lesson("Responsive Dimensions",
        "Flexible dimensions allow content to adapt to different screen sizes.",
        [
            p("width", "100%", "The box fills the available width.", defaultHTML, "box-sizing:border-box;"),
            p("max-width", "600px", "The box stops growing beyond 600px."),
            p("font-size", "clamp(16px, 4vw, 32px)", "Font size adapts between 16px and 32px.")
        ]),

    lesson("Responsive Flexbox and Grid",
        "Flexible layout systems can respond without many explicit breakpoints.",
        [
            example("Responsive flex",
                ".container { display:flex; flex-wrap:wrap; gap:10px; }\n.box { flex:1 1 180px; }",
                "Items wrap onto new rows when available width decreases.", itemsHTML),

            grid("grid-template-columns", "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                "Grid columns automatically adapt to the available width.")
        ]),

    lesson("Orientation and Input Media Queries",
        "Media features describe viewport orientation and available interaction methods.",
        [
            example("orientation: portrait",
                "@media (orientation:portrait) { .box { background:lightgreen; } }",
                "The box becomes green in portrait orientation."),

            example("orientation: landscape",
                "@media (orientation:landscape) { .box { background:orange; } }",
                "The box becomes orange in landscape orientation."),

            example("hover",
                "@media (hover:hover) { .box:hover { background:yellow; } }",
                "Hover styling applies when the primary input supports hover.")
        ]),

    lesson("User Preference Media Queries",
        "Media queries can respect accessibility and appearance preferences.",
        [
            example("prefers-color-scheme",
                "@media (prefers-color-scheme:dark) { body { background:#111827; color:white; } .box { background:#334155; } }",
                "The document uses a dark appearance when dark mode is preferred."),

            example("prefers-reduced-motion",
                ".box { transition:background-color 0.5s; }\n.box:hover { background:orange; }\n@media (prefers-reduced-motion:reduce) { .box { transition:none; } }",
                "Transitions are disabled when reduced motion is preferred."),

            example("print",
                "@media print { body { background:white; color:black; } .box { border:1px solid black; } }",
                "The print preview uses a simple print-friendly design.")
        ])

], "Advanced");

// =====================================================
// CHAPTER 23 - CSS VARIABLES AND FUNCTIONS
// =====================================================

const chapter23 = chapter(23, "CSS Variables and Functions", [

    lesson("CSS Custom Properties",
        "Custom properties store reusable CSS values.",
        [
            example("Custom property",
                ":root { --primary:#6366f1; }\n.box { background:var(--primary); color:white; }",
                "The box uses the reusable primary color."),

            example("Local variable",
                ".box { --spacing:30px; padding:var(--spacing); }",
                "The box uses a locally defined spacing value.")
        ]),

    lesson("Variable Fallback and Scope",
        "The var function can provide fallback values and custom properties follow the cascade.",
        [
            p("background-color", "var(--missing, lightgreen)", "The fallback green color is used."),

            example("Variable override",
                ":root { --theme:blue; }\n.box { --theme:purple; background:var(--theme); color:white; }",
                "The local purple value overrides the inherited blue value.")
        ]),

    lesson("Calc Function",
        "calc performs calculations involving compatible CSS values.",
        [
            p("width", "calc(100% - 60px)", "Width is the available percentage minus 60px."),
            p("font-size", "calc(16px + 0.5vw)", "Font size combines a fixed and viewport-relative value."),
            p("padding", "calc(10px * 2)", "Padding becomes 20px.")
        ]),

    lesson("Min and Max Functions",
        "min selects the smallest value and max selects the largest.",
        [
            p("width", "min(100%, 500px)", "Width is limited to the smaller available value."),
            p("font-size", "max(16px, 2vw)", "Font size never falls below 16px."),
            p("padding", "max(10px, 2vw)", "Padding uses the larger calculated value.")
        ]),

    lesson("Clamp Function",
        "clamp limits a preferred value between minimum and maximum values.",
        [
            p("font-size", "clamp(16px, 3vw, 36px)", "Responsive text between 16px and 36px."),
            p("width", "clamp(150px, 50vw, 500px)", "Responsive width between 150px and 500px."),
            p("padding", "clamp(10px, 3vw, 40px)", "Responsive padding between 10px and 40px.")
        ]),

    lesson("Additional CSS Functions",
        "CSS functions generate values for content, colors, transformations and layout.",
        [
            s("p::after", '<p data-info="Completed">CSS </p>',
                "The generated content displays Completed.", "content:attr(data-info);"),

            p("background-color", "color-mix(in srgb, blue 30%, white)", "A pale blue color."),
            p("transform", "rotate(calc(5deg * 2))", "The box rotates by ten degrees."),
            grid("grid-template-columns", "repeat(3, minmax(0, 1fr))", "Three equally flexible grid tracks.")
        ])

], "Advanced");

// =====================================================
// CHAPTER 24 - ADVANCED CSS
// =====================================================

const chapter24 = chapter(24, "Advanced CSS and Modern Features", [

    lesson("CSS Filters",
        "Filters apply graphical effects to rendered elements.",
        [
            p("filter", "blur(2px)", "The entire box appears slightly blurred."),
            p("filter", "brightness(1.2)", "The box becomes brighter."),
            p("filter", "contrast(1.5)", "The box receives increased contrast."),
            p("filter", "grayscale(1)", "The box becomes grayscale."),
            p("filter", "sepia(1)", "The box receives a sepia effect."),
            p("filter", "saturate(2)", "The box colors become more saturated."),
            p("filter", "hue-rotate(90deg)", "The color hues shift."),
            p("filter", "invert(1)", "The rendered colors are inverted."),
            p("filter", "drop-shadow(4px 4px 5px gray)", "A shadow follows the rendered shape.")
        ]),

    lesson("Backdrop Filter and Blending",
        "Backdrop filters affect content behind an element, and blending combines colors.",
        [
            example("backdrop-filter",
                ".parent { background:repeating-linear-gradient(45deg,blue 0 15px,white 15px 30px); padding:40px; }\n.box { background:#ffffff50; backdrop-filter:blur(5px); }",
                "The background behind the translucent box appears blurred.",
                '<div class="parent"><div class="box">Glass Effect</div></div>'),

            p("mix-blend-mode", "multiply", "The box colors blend with the underlying background."),

            p("background-blend-mode", "multiply", "The background layers are multiplied.",
                defaultHTML, "background-color:lightblue; background-image:linear-gradient(red,white);")
        ]),

    lesson("Clip Path and Masking",
        "Clipping and masking control which parts of an element remain visible.",
        [
            p("clip-path", "circle(45%)", "The box is clipped into a circular shape.",
                defaultHTML, "width:150px; height:150px;"),

            p("clip-path", "polygon(50% 0, 100% 100%, 0 100%)",
                "The box is clipped into a triangle.", defaultHTML, "width:150px; height:150px;"),

            p("clip-path", "inset(10px round 20px)", "The box receives a rounded inset clipping region."),

            p("mask-image", "linear-gradient(black, transparent)", "The box gradually fades toward transparency.")
        ]),

    lesson("Container Queries",
        "Container queries apply styles according to a containing element's size.",
        [
            example("container-type",
                ".container { container-type:inline-size; width:350px; max-width:100%; }\n@container (min-width:300px) { .box { background:lightgreen; } }",
                "The box becomes green when its query container is at least 300px wide.",
                '<div class="container"><div class="box">Container Query</div></div>'),

            example("Named container",
                ".container { container-name:card; container-type:inline-size; width:250px; }\n@container card (max-width:300px) { .box { font-size:14px; } }",
                "The box uses smaller text when the named container is narrow.",
                '<div class="container"><div class="box">Responsive Card</div></div>')
        ]),

    lesson("Feature Queries and Cascade Layers",
        "Feature queries detect CSS support, and cascade layers organize declaration priority.",
        [
            example("@supports",
                "@supports (display:grid) { .container { display:grid; grid-template-columns:repeat(3,1fr); } }",
                "Grid layout is applied if the browser supports it.", itemsHTML),

            example("@layer",
                "@layer base, theme;\n@layer base { p { color:red; } }\n@layer theme { p { color:blue; } }",
                "The later theme layer gives the paragraph blue text.",
                "<p>Layered CSS</p>"),

            example("CSS nesting",
                ".card { padding:20px; background:lightblue; & h2 { color:purple; } }",
                "The nested rule styles headings inside the card.",
                '<div class="card"><h2>Nested CSS</h2></div>')
        ]),

    lesson("Interaction and Performance Properties",
        "Modern properties control interaction, rendering containment and scrolling behavior.",
        [
            p("cursor", "pointer", "The pointer cursor appears over the box."),
            p("user-select", "none", "Ordinary text selection is disabled for this example."),
            p("contain", "layout", "The element establishes layout containment."),
            p("content-visibility", "auto", "The browser may skip rendering work when content is not relevant."),

            example("scroll-behavior",
                "html { scroll-behavior:smooth; }\n@media (prefers-reduced-motion:reduce) { html { scroll-behavior:auto; } }",
                "Selecting the link scrolls toward the target smoothly unless reduced motion is preferred.",
                '<a href="#end">Go to End</a><div style="height:1000px"></div><p id="end">End</p>'),

            p("resize", "both", "The box can be resized in supporting browsers.",
                defaultHTML, "overflow:auto; width:180px; height:80px;")
        ])

], "Advanced");

// =====================================================
// CHAPTER 25 - PRACTICE PROGRAMS AND MINI PROJECTS
// =====================================================

const chapter25 = chapter(25, "Practice Programs and Mini Projects", [

    lesson("Button Design",
        "Buttons combine spacing, color, borders and interaction states.",
        [
            example("Primary button",
                `button {
    background:#6366f1;
    color:white;
    border:none;
    border-radius:8px;
    padding:12px 24px;
    cursor:pointer;
}
button:hover {
    background:#4338ca;
}
button:focus-visible {
    outline:3px solid #1e293b;
    outline-offset:3px;
}`,
                "A purple rounded button with hover and keyboard focus styling.",
                '<button type="button">Get Started</button>'),

            example("Outline button",
                `button {
    background:transparent;
    color:#4338ca;
    border:2px solid #6366f1;
    border-radius:8px;
    padding:12px 24px;
}
button:hover {
    background:#6366f1;
    color:white;
}`,
                "An outlined button that fills with color on hover.",
                '<button type="button">Learn More</button>')
        ]),

    lesson("Card and Product Design",
        "Cards organize related content using spacing and visual hierarchy.",
        [
            example("Product card",
                `.card {
    max-width:250px;
    padding:20px;
    background:white;
    border-radius:16px;
    box-shadow:0 8px 25px #00000020;
}
.price {
    color:#4338ca;
    font-weight:bold;
}`,
                "A clean product card containing a title, description and price.",
                '<article class="card"><h2>Laptop</h2><p>Sample electronics product</p><p class="price">₹49,999</p></article>'),

            example("Profile card",
                `.card {
    max-width:240px;
    background:white;
    text-align:center;
    padding:25px;
    border-radius:16px;
}
.avatar {
    width:70px;
    height:70px;
    margin:auto;
    display:grid;
    place-items:center;
    background:#6366f1;
    color:white;
    border-radius:50%;
    font-size:28px;
}`,
                "A centered profile card with a circular initials avatar.",
                '<article class="card"><div class="avatar">A</div><h2>Alex</h2><p>Web Developer</p></article>')
        ]),

    lesson("Navigation Bar Design",
        "Navigation bars organize links using responsive layout techniques.",
        [
            example("Horizontal navbar",
                `nav {
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    justify-content:space-between;
    gap:20px;
    background:#111827;
    color:white;
    padding:20px;
}
.links {
    display:flex;
    flex-wrap:wrap;
    gap:20px;
}
a {
    color:white;
    text-decoration:none;
}
a:hover {
    text-decoration:underline;
}`,
                "A dark horizontal navigation bar.",
                '<nav aria-label="Main navigation"><strong>CodeBook</strong><div class="links"><a href="#home">Home</a><a href="#library">Library</a><a href="#about">About</a></div></nav>'),

            example("Vertical sidebar",
                `nav {
    width:180px;
    background:#111827;
    padding:20px;
    border-radius:10px;
}
a {
    display:block;
    color:white;
    padding:12px;
    text-decoration:none;
}
a:hover {
    background:#374151;
}`,
                "A vertical dark sidebar with interactive links.",
                '<nav aria-label="Sidebar"><a href="#dashboard">Dashboard</a><a href="#notes">My Notes</a><a href="#settings">Settings</a></nav>')
        ]),

    lesson("Form Styling",
        "Form styling improves readability and usability.",
        [
            example("Login form layout",
                `form {
    max-width:300px;
    margin:auto;
    padding:25px;
    background:white;
    border-radius:12px;
}
label {
    display:block;
    margin-top:12px;
}
input,button {
    box-sizing:border-box;
    width:100%;
    padding:12px;
    margin-top:8px;
}
input {
    border:1px solid #94a3b8;
    border-radius:6px;
}
button {
    background:#4338ca;
    color:white;
    border:0;
    border-radius:6px;
}`,
                "A centered demonstration login form. It does not submit or store credentials.",
                '<form><h2>Login Design</h2><label for="email">Email</label><input id="email" type="email" placeholder="demo@example.com"><label for="password">Password</label><input id="password" type="password" placeholder="Demo only"><button type="button">Login</button></form>'),

            example("Focus styling",
                "input { padding:12px; border:1px solid gray; border-radius:6px; }\ninput:focus { outline:3px solid #6366f1; outline-offset:2px; }",
                "The input receives a prominent focus indicator.",
                '<label for="name">Name</label><input id="name" placeholder="Enter sample name">')
        ]),

    lesson("Dashboard and Gallery Layouts",
        "Grid and Flexbox can create complete responsive interface layouts.",
        [
            example("Dashboard",
                `.dashboard {
    display:grid;
    grid-template-columns:180px 1fr;
    gap:15px;
}
aside {
    background:#111827;
    color:white;
    padding:20px;
    border-radius:10px;
}
.stats {
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(120px,1fr));
    gap:10px;
}
.stat {
    background:white;
    padding:20px;
    border-radius:10px;
}
@media (max-width:600px) {
    .dashboard {
        grid-template-columns:1fr;
    }
}`,
                "A responsive dashboard with sidebar and statistic cards.",
                '<div class="dashboard"><aside>CodeBook<br>Dashboard<br>Library</aside><main><h2>Overview</h2><div class="stats"><div class="stat">Subjects: 6</div><div class="stat">CSS Lessons: 150</div><div class="stat">Progress: 50%</div></div></main></div>'),

            example("Responsive gallery",
                `.gallery {
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(120px,1fr));
    gap:15px;
}
.tile {
    aspect-ratio:1;
    display:grid;
    place-items:center;
    border-radius:12px;
    background:linear-gradient(135deg,#6366f1,#9333ea);
    color:white;
}`,
                "A responsive gallery of square gradient tiles.",
                '<div class="gallery"><div class="tile">HTML</div><div class="tile">CSS</div><div class="tile">Java</div><div class="tile">Python</div></div>')
        ]),

    lesson("Complete Website Mini Projects",
        "Mini projects combine multiple CSS concepts into complete page designs.",
        [
            example("Portfolio website",
                `body {
    margin:0;
    padding:0;
    background:#0f172a;
    color:white;
}
header {
    padding:25px;
    background:#1e293b;
}
.hero {
    text-align:center;
    padding:60px 20px;
}
.hero h1 {
    font-size:clamp(28px,5vw,50px);
    color:#a5b4fc;
}
.projects {
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(160px,1fr));
    gap:20px;
    padding:25px;
}
.project {
    background:#1e293b;
    padding:25px;
    border-radius:12px;
}
footer {
    text-align:center;
    padding:25px;
}`,
                "A responsive dark portfolio with a hero section and project cards.",
                `<header>My Portfolio</header>
<main>
    <section class="hero">
        <h1>Web Developer</h1>
        <p>Building modern websites.</p>
    </section>
    <section class="projects">
        <article class="project">ShopEase</article>
        <article class="project">QuizMaster</article>
        <article class="project">CodeBook</article>
    </section>
</main>
<footer>My Portfolio</footer>`),

            example("Pricing cards",
                `.pricing {
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
    gap:20px;
}
.plan {
    background:white;
    padding:25px;
    border-radius:14px;
    text-align:center;
    border:2px solid #e2e8f0;
}
.featured {
    border-color:#6366f1;
}
.price {
    font-size:32px;
    font-weight:bold;
    color:#4338ca;
}`,
                "Three responsive demonstration pricing cards with one highlighted plan.",
                '<div class="pricing"><article class="plan"><h2>Basic</h2><p class="price">Free</p><p>Core Lessons</p></article><article class="plan featured"><h2>Standard</h2><p class="price">₹199</p><p>Extra Examples</p></article><article class="plan"><h2>Advanced</h2><p class="price">₹499</p><p>Practice Projects</p></article></div>')
        ])

], "Advanced");

// =====================================================
// COMPLETE CSS CHAPTER MANAGER
// =====================================================

export const cssLessons = [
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
    ...chapter25
];

// =====================================================
// CSS CHAPTER LIST
// =====================================================

export const cssChapters = [
    ...new Set(cssLessons.map(item => item.category))
];

// =====================================================
// CSS LIBRARY STATISTICS
// =====================================================

export const cssStatistics = {
    chapters: cssChapters.length,

    lessons: cssLessons.length,

    examples: cssLessons.reduce(
        (total, item) => total + item.examples.length,
        0
    ),

    duplicateIds:
        cssLessons.length -
        new Set(cssLessons.map(item => item.id)).size
};
