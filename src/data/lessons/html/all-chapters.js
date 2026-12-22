
// =====================================================
// CODEBOOK - COMPLETE HTML PROGRAMMING LIBRARY
// 20 Chapters | 80 Lessons
// =====================================================

// ================= HELPER FUNCTIONS =================

function page(body, head = "") {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">
    <title>CodeBook HTML Example</title>
    ${head}
</head>
<body>
    ${body.replace(/\n/g, "\n    ")}
</body>
</html>`;
}

function ex(
    operator,
    explanation,
    syntax,
    markup,
    output,
    working,
    mistake,
    practice,
    fullDocument = false
) {
    return {
        operator,
        title: operator,
        explanation,
        syntax,
        code: fullDocument ? markup : page(markup),
        output,
        working,
        mistake,
        practice
    };
}

function lesson(
    id,
    category,
    title,
    explanation,
    examples,
    level = "Beginner"
) {
    return {
        id: `html-${id}`,
        category,
        title,
        level,
        explanation,
        points: [
            explanation,
            ...examples.map(item => item.working)
        ],
        examples,
        syntax: examples[0].syntax,
        code: examples[0].code,
        output: examples[0].output,
        practice: examples[0].practice,
        interview: `Explain ${title} with a suitable HTML example.`
    };
}

// Short helper for individual examples

function e(tag, description, markup, output, mistake, practice) {
    return ex(
        tag,
        description,
        markup,
        markup,
        output,
        description,
        mistake,
        practice
    );
}

// ================= CHAPTER 1 =================
// HTML FUNDAMENTALS - 5 LESSONS

const ch1 = "HTML Fundamentals";

const fundamentals = [

    lesson("introduction", ch1, "Introduction to HTML",
        "HTML stands for HyperText Markup Language. It defines the structure and meaning of web content.",
        [
            e("Hello HTML",
                "A heading introduces a webpage.",
                `<h1>Hello, World!</h1>`,
                "Hello, World! appears as a large heading.",
                "HTML is a markup language, not a general-purpose programming language.",
                "Display your name using a heading.")
        ]),

    lesson("structure", ch1, "HTML Document Structure",
        "An HTML document contains a document type, root element, head and body.",
        [
            ex("Document",
                "A complete HTML document.",
                "<!DOCTYPE html>",
                page("<h1>Welcome to CodeBook</h1>"),
                "A webpage containing the Welcome heading.",
                "The head contains metadata and the body contains visible content.",
                "Do not place ordinary visible content inside head.",
                "Create a complete student webpage.",
                true)
        ]),

    lesson("doctype", ch1, "DOCTYPE Declaration",
        "The HTML doctype tells browsers to use standards mode.",
        [
            ex("DOCTYPE",
                "Declare the modern HTML document type.",
                "<!DOCTYPE html>",
                page("<p>Modern HTML document</p>"),
                "Modern HTML document",
                "The doctype appears before the html element.",
                "Do not write DOCTYPE as a normal opening and closing tag.",
                "Create a document using the HTML doctype.",
                true)
        ]),

    lesson("head-body", ch1, "Head and Body Elements",
        "The head describes the document while the body contains page content.",
        [
            ex("head",
                "The title element defines the browser tab title.",
                "<head>...</head>",
                `<!DOCTYPE html>
<html lang="en">
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome</h1>
</body>
</html>`,
                "Browser tab: My Website. Page: Welcome.",
                "The title is displayed in the browser tab.",
                "Do not confuse title with h1.",
                "Change the browser tab title.",
                true),

            e("body",
                "The body contains visible webpage elements.",
                `<h1>Student Portal</h1>
<p>Welcome to our portal.</p>`,
                "Student Portal followed by a paragraph.",
                "Avoid creating multiple body elements.",
                "Add your course details.")
        ]),

    lesson("comments", ch1, "HTML Comments",
        "Comments document HTML source code without appearing as ordinary page content.",
        [
            e("Comment",
                "HTML comments use special opening and closing markers.",
                `<!-- This is a comment -->
<p>Visible content</p>`,
                "Visible content",
                "Never store passwords or secrets in HTML comments.",
                "Add comments to describe three page sections.")
        ])
];

// ================= CHAPTER 2 =================
// ELEMENTS AND ATTRIBUTES - 4 LESSONS

const ch2 = "Elements and Attributes";

const elements = [

    lesson("elements", ch2, "HTML Elements",
        "An HTML element represents a structural or semantic part of a document.",
        [
            e("p",
                "A paragraph element contains text.",
                `<p>Learning HTML</p>`,
                "Learning HTML",
                "Close elements when required.",
                "Create three paragraphs."),

            e("h1",
                "A heading represents a section heading.",
                `<h1>Web Development</h1>`,
                "Web Development as a heading.",
                "Choose heading levels by structure, not appearance.",
                "Create a heading for your website.")
        ]),

    lesson("attributes", ch2, "HTML Attributes",
        "Attributes provide additional information about elements.",
        [
            e("title",
                "The title attribute provides supplementary information.",
                `<p title="HyperText Markup Language">HTML</p>`,
                "HTML; a tooltip may appear on mouse hover.",
                "Do not rely on title for essential accessible information.",
                "Add a title attribute to a paragraph."),

            e("lang",
                "The lang attribute identifies the content language.",
                `<p lang="en">Good morning</p>`,
                "Good morning",
                "Use a valid language code.",
                "Mark a paragraph with its language."),

            e("style",
                "The style attribute applies inline CSS.",
                `<p style="color: blue;">Blue text</p>`,
                "Blue text displayed in blue.",
                "Use stylesheets for reusable styling.",
                "Change the text color.")
        ]),

    lesson("void-elements", ch2, "Void Elements",
        "Void elements cannot contain child content and do not have closing tags.",
        [
            e("br",
                "The br element inserts a line break.",
                `First line<br>Second line`,
                "First line and Second line on separate lines.",
                "Do not use br for general page spacing.",
                "Display a postal address on multiple lines."),

            e("hr",
                "The hr element represents a thematic break.",
                `<p>Chapter One</p>
<hr>
<p>Chapter Two</p>`,
                "Two paragraphs separated by a horizontal rule.",
                "Use hr for a meaningful thematic break.",
                "Separate two topics."),

            e("img",
                "The img element embeds an image.",
                `<img src="photo.jpg" alt="A mountain">`,
                "The image appears if photo.jpg exists.",
                "Do not add a closing img tag.",
                "Display a local image.")
        ]),

    lesson("nesting", ch2, "Nested HTML Elements",
        "HTML elements can contain other elements according to their content rules.",
        [
            e("Nesting",
                "A strong element can appear inside a paragraph.",
                `<p>Learn <strong>HTML</strong> today.</p>`,
                "Learn HTML today, with HTML emphasized strongly.",
                "Avoid incorrectly overlapping opening and closing tags.",
                "Create a paragraph containing emphasized text.")
        ])
];

// ================= CHAPTER 3 =================
// HEADINGS AND PARAGRAPHS - 3 LESSONS

const ch3 = "Headings and Paragraphs";

const headings = [

    lesson("headings", ch3, "HTML Heading Levels",
        "HTML provides six heading levels from h1 to h6.",
        [
            ...Array.from({ length: 6 }, (_, i) => {
                const n = i + 1;
                return e(
                    `h${n}`,
                    `Heading level ${n} represents a level in the document hierarchy.`,
                    `<h${n}>Heading Level ${n}</h${n}>`,
                    `Heading Level ${n}, using the browser's default heading style.`,
                    "Do not choose heading levels only for font size.",
                    `Create a meaningful level ${n} heading.`
                );
            })
        ]),

    lesson("paragraphs", ch3, "Paragraph Elements",
        "The p element represents a paragraph of text.",
        [
            e("p",
                "Each paragraph is a separate text block.",
                `<p>HTML defines structure.</p>
<p>CSS defines presentation.</p>`,
                "Two separate paragraphs.",
                "Do not place a div inside a p element.",
                "Write two paragraphs about your college.")
        ]),

    lesson("line-breaks", ch3, "Line Breaks and Whitespace",
        "Browsers normally collapse consecutive whitespace in HTML text.",
        [
            e("Whitespace",
                "Multiple spaces normally appear as a single space.",
                `<p>Hello       World</p>`,
                "Hello World",
                "Do not use repeated spaces for layout.",
                "Test multiple spaces."),

            e("br",
                "A line break preserves a meaningful new line.",
                `<p>HTML<br>CSS<br>JavaScript</p>`,
                "HTML, CSS and JavaScript on separate lines.",
                "Use CSS margins for spacing between sections.",
                "Display three address lines."),

            e("pre",
                "Preformatted text preserves spaces and line breaks.",
                `<pre>HTML
    CSS
        JavaScript</pre>`,
                "Indented text with preserved whitespace.",
                "Escape markup characters when displaying source code.",
                "Display a text pattern.")
        ])
];

// ================= CHAPTER 4 =================
// TEXT FORMATTING - 5 LESSONS

const ch4 = "Text Formatting Tags";

const formatting = [

    lesson("bold", ch4, "Bold and Strong Text",
        "The b element draws attention while strong indicates importance.",
        [
            e("b", "Draw attention to text.",
                `<b>HTML</b>`, "HTML in bold.",
                "Do not use b to express importance when strong is appropriate.",
                "Display a keyword in bold."),

            e("strong", "Indicate strong importance.",
                `<strong>Important notice</strong>`,
                "Important notice, normally bold.",
                "Do not use strong only to change font weight.",
                "Highlight an important instruction.")
        ]),

    lesson("italic", ch4, "Italic and Emphasized Text",
        "The i element marks alternate voice or terminology, while em indicates stress emphasis.",
        [
            e("i", "Mark a technical term.",
                `<i>Hypertext</i>`, "Hypertext in italic.",
                "Use em when stress emphasis is intended.",
                "Display a technical term."),

            e("em", "Add stress emphasis.",
                `<p>You <em>must</em> save the file.</p>`,
                "The word must appears emphasized.",
                "Do not use em purely for decoration.",
                "Emphasize a word.")
        ]),

    lesson("highlight", ch4, "Highlighted and Small Text",
        "HTML includes elements for highlighted text and side comments.",
        [
            e("mark", "Highlight relevant text.",
                `<p>Learn <mark>HTML</mark></p>`,
                "HTML appears highlighted.",
                "Do not use mark as a substitute for arbitrary background styling.",
                "Highlight a search result."),

            e("small", "Represent side comments or fine print.",
                `<small>Terms and conditions apply.</small>`,
                "Smaller text by default.",
                "Keep text readable.",
                "Create a copyright notice.")
        ]),

    lesson("insert-delete", ch4, "Inserted and Deleted Text",
        "HTML can represent edits made to document content.",
        [
            e("del", "Represent deleted content.",
                `<del>Old price: 1000</del>`,
                "Old price with a strikethrough.",
                "Use del for actual content changes.",
                "Display an old product price."),

            e("ins", "Represent inserted content.",
                `<ins>New price: 800</ins>`,
                "New price, normally underlined.",
                "Do not use ins purely for decoration.",
                "Display updated information."),

            e("s", "Represent content that is no longer accurate.",
                `<s>Available</s> Sold out`,
                "Available crossed out, followed by Sold out.",
                "Use del for document edits.",
                "Mark an outdated announcement.")
        ]),

    lesson("special-format", ch4, "Subscript, Superscript and Code",
        "Special text elements communicate mathematical and technical meaning.",
        [
            e("sub", "Display subscript text.",
                `H<sub>2</sub>O`, "H₂O",
                "Do not use sub for ordinary small text.",
                "Display CO2 using subscript."),

            e("sup", "Display superscript text.",
                `x<sup>2</sup>`, "x²",
                "Use sup for appropriate notation.",
                "Display a squared value."),

            e("code", "Represent computer code.",
                `<code>print("Hello")</code>`,
                "A code fragment in a monospace font.",
                "Escape HTML tags inside code examples.",
                "Display a JavaScript statement."),

            e("kbd", "Represent user keyboard input.",
                `<kbd>Ctrl</kbd> + <kbd>S</kbd>`,
                "Ctrl + S",
                "Use kbd for user input.",
                "Display a keyboard shortcut.")
        ])
];

// ================= CHAPTER 5 =================
// LINKS AND NAVIGATION - 4 LESSONS

const ch5 = "Links and Navigation";

const links = [

    lesson("anchor", ch5, "Anchor Elements",
        "The anchor element creates hyperlinks when an href is provided.",
        [
            e("href", "Link to another resource.",
                `<a href="https://example.com">Visit Website</a>`,
                "A clickable Visit Website link.",
                "Use meaningful link text.",
                "Create a link to an educational website."),

            e("Relative URL", "Link to a local page.",
                `<a href="about.html">About Us</a>`,
                "A link to about.html.",
                "Ensure the destination file exists.",
                "Create a link to contact.html.")
        ]),

    lesson("targets", ch5, "Link Target Attributes",
        "The target attribute selects the browsing context for a link.",
        [
            e("_self", "Open a link in the current context.",
                `<a href="https://example.com" target="_self">Open</a>`,
                "The link opens in the current tab or frame.",
                "Do not assume every link needs a new tab.",
                "Create a same-tab link."),

            e("_blank", "Request a new browsing context.",
                `<a href="https://example.com"
   target="_blank"
   rel="noopener noreferrer">Open Website</a>`,
                "The website normally opens in a new tab.",
                "Use appropriate rel protection with external links.",
                "Create a new-tab link.")
        ]),

    lesson("special-links", ch5, "Email, Telephone and Download Links",
        "Links can reference email handlers, telephone handlers and downloadable resources.",
        [
            e("mailto", "Request an email application.",
                `<a href="mailto:student@example.com">Email</a>`,
                "Opens a configured email application if available.",
                "Do not expose private email addresses unnecessarily.",
                "Create a sample email link."),

            e("tel", "Request a telephone handler.",
                `<a href="tel:+12025550123">Call</a>`,
                "Opens a supported telephone handler.",
                "Use fictional numbers for practice.",
                "Create a telephone link."),

            e("download", "Suggest downloading a resource.",
                `<a href="notes.pdf" download>Download Notes</a>`,
                "A download link for an available local PDF.",
                "The download attribute is subject to browser restrictions.",
                "Create a link to a practice document.")
        ]),

    lesson("bookmarks", ch5, "Internal Page Navigation",
        "Fragment identifiers link to elements within a document.",
        [
            e("#id", "Navigate to an element with a matching id.",
                `<a href="#chapter2">Go to Chapter 2</a>
<h2 id="chapter2">Chapter 2</h2>
<p>Chapter content</p>`,
                "Clicking the link navigates to Chapter 2.",
                "The destination id must match the fragment.",
                "Create a table of contents.")
        ])
];

// ================= CHAPTER 6 =================
// IMAGES - 4 LESSONS

const ch6 = "Images";

const images = [

    lesson("image-tag", ch6, "HTML Image Elements",
        "The img element embeds an image into a webpage.",
        [
            e("src", "Specify the image resource.",
                `<img src="flower.jpg" alt="A flower">`,
                "Displays flower.jpg if the file exists.",
                "Check the file path and extension.",
                "Display a local nature image."),

            e("alt", "Provide a text alternative.",
                `<img src="mountain.jpg" alt="Snow-covered mountain">`,
                "An image with an accessible text alternative.",
                "Do not omit meaningful alternative text.",
                "Write descriptive alternative text.")
        ]),

    lesson("image-size", ch6, "Image Width and Height",
        "Image dimensions help browsers reserve layout space.",
        [
            e("width", "Set an image width.",
                `<img src="photo.jpg" alt="Landscape" width="300">`,
                "Image displayed at a width of 300 CSS pixels.",
                "Avoid stretching images.",
                "Set an image width of 200."),

            e("height", "Set an image height.",
                `<img src="photo.jpg" alt="Landscape" height="150">`,
                "Image displayed at a height of 150 CSS pixels.",
                "Preserve the image aspect ratio.",
                "Set an appropriate image height.")
        ]),

    lesson("image-links", ch6, "Clickable Images",
        "An image inside an anchor element can act as a hyperlink.",
        [
            e("Image link", "Use an image as link content.",
                `<a href="about.html">
    <img src="logo.png" alt="About our website">
</a>`,
                "A clickable logo if the image exists.",
                "Alternative text should describe the link purpose.",
                "Create a linked website logo.")
        ]),

    lesson("responsive-images", ch6, "Responsive Images and Figures",
        "Responsive image markup allows browsers to select appropriate resources.",
        [
            e("picture", "Provide alternative image sources.",
                `<picture>
    <source media="(min-width: 800px)" srcset="large.jpg">
    <img src="small.jpg" alt="Landscape">
</picture>`,
                "The browser selects a suitable available image.",
                "Always include the fallback img element.",
                "Create mobile and desktop image sources."),

            e("srcset", "Provide multiple image resolutions.",
                `<img src="photo.jpg"
     srcset="photo.jpg 1x, photo-hd.jpg 2x"
     alt="Landscape">`,
                "The browser selects an appropriate resolution.",
                "Ensure all referenced image files exist.",
                "Create two image resolution options."),

            e("figure", "Group an image with its caption.",
                `<figure>
    <img src="flower.jpg" alt="A rose">
    <figcaption>A beautiful rose</figcaption>
</figure>`,
                "An image with a caption.",
                "Use figcaption inside figure.",
                "Create a captioned photograph."),

            e("loading", "Allow deferred loading of off-screen images.",
                `<img src="photo.jpg" alt="Landscape" loading="lazy">`,
                "The browser may defer loading until needed.",
                "Avoid lazy loading important above-the-fold images.",
                "Add lazy loading to a gallery image.")
        ], "Intermediate")
];

// ================= CHAPTER 7 =================
// HTML LISTS - 3 LESSONS

const ch7 = "HTML Lists";

const lists = [

    lesson("unordered-list", ch7, "Unordered Lists",
        "Unordered lists group items without a meaningful sequence.",
        [
            e("ul", "Create a bulleted list.",
                `<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>`,
                "A three-item bulleted list.",
                "Place list items inside ul.",
                "Create a list of programming languages."),

            e("Nested list", "Create a list inside another list item.",
                `<ul>
    <li>Frontend
        <ul>
            <li>HTML</li>
            <li>CSS</li>
        </ul>
    </li>
</ul>`,
                "Frontend with two nested list items.",
                "Place nested lists inside li elements.",
                "Create a nested course list.")
        ]),

    lesson("ordered-list", ch7, "Ordered Lists",
        "Ordered lists represent items whose sequence is meaningful.",
        [
            e("ol", "Create a numbered list.",
                `<ol>
    <li>Open VS Code</li>
    <li>Create a file</li>
    <li>Save the file</li>
</ol>`,
                "A numbered list of three steps.",
                "Use ol when order matters.",
                "Create a list of installation steps."),

            e("type", "Change the numbering style.",
                `<ol type="A">
    <li>HTML</li>
    <li>CSS</li>
</ol>`,
                "A. HTML and B. CSS",
                "Use supported numbering types.",
                "Create a Roman numeral list."),

            e("start", "Set the starting number.",
                `<ol start="5">
    <li>Chapter Five</li>
    <li>Chapter Six</li>
</ol>`,
                "5. Chapter Five; 6. Chapter Six",
                "The start value must be an integer.",
                "Start a list at number ten."),

            e("reversed", "Display descending numbering.",
                `<ol reversed>
    <li>Third</li>
    <li>Second</li>
    <li>First</li>
</ol>`,
                "3. Third; 2. Second; 1. First",
                "Reversed changes numbering, not item order.",
                "Create a countdown list.")
        ]),

    lesson("description-list", ch7, "Description Lists",
        "Description lists associate terms or names with descriptions.",
        [
            e("dl / dt / dd", "Create a term and description.",
                `<dl>
    <dt>HTML</dt>
    <dd>Defines webpage structure.</dd>
    <dt>CSS</dt>
    <dd>Controls presentation.</dd>
</dl>`,
                "Two terms with their descriptions.",
                "Use dt and dd in a description list.",
                "Create a programming glossary.")
        ])
];

// ================= CHAPTER 8 =================
// HTML TABLES - 5 LESSONS

const ch8 = "HTML Tables";

const tables = [

    lesson("table-basics", ch8, "Creating HTML Tables",
        "Tables represent data organized into rows and columns.",
        [
            e("table", "Create a basic data table.",
                `<table>
    <tr><td>101</td><td>Ravi</td></tr>
    <tr><td>102</td><td>Priya</td></tr>
</table>`,
                "A table with two rows and two columns.",
                "Do not use tables for general page layout.",
                "Create a three-row student table.")
        ]),

    lesson("table-cells", ch8, "Table Rows and Cells",
        "The tr, th and td elements define table rows and cells.",
        [
            e("tr", "Define a table row.",
                `<table><tr><td>One row</td></tr></table>`,
                "A table containing one row.",
                "Place cells inside rows.",
                "Create two table rows."),

            e("th", "Define a header cell.",
                `<table>
    <tr><th scope="col">Name</th></tr>
    <tr><td>Ravi</td></tr>
</table>`,
                "A Name column heading with one data cell.",
                "Use th for actual headers.",
                "Create column headings."),

            e("td", "Define a data cell.",
                `<table><tr><td>85</td><td>90</td></tr></table>`,
                "Two data cells.",
                "Keep table cells within tr.",
                "Create a marks table.")
        ]),

    lesson("table-sections", ch8, "Table Header, Body and Footer",
        "Table sections group rows according to their roles.",
        [
            e("thead", "Group table header rows.",
                `<table>
    <thead><tr><th>Subject</th></tr></thead>
    <tbody><tr><td>HTML</td></tr></tbody>
</table>`,
                "A table with a header and data section.",
                "Use thead for header rows.",
                "Add a table header."),

            e("tbody", "Group the main table data.",
                `<table>
    <tbody>
        <tr><td>HTML</td></tr>
        <tr><td>CSS</td></tr>
    </tbody>
</table>`,
                "Two body rows.",
                "Place tr elements inside tbody.",
                "Create three body rows."),

            e("tfoot", "Group summary or footer rows.",
                `<table>
    <tbody><tr><td>Marks</td><td>90</td></tr></tbody>
    <tfoot><tr><th>Total</th><td>90</td></tr></tfoot>
</table>`,
                "A data row followed by a total row.",
                "Use footer rows for relevant summary information.",
                "Create a total marks row.")
        ]),

    lesson("merged-cells", ch8, "Rowspan and Colspan",
        "Table cells can span multiple rows or columns.",
        [
            e("colspan", "Merge space across columns.",
                `<table style="border-collapse:collapse">
    <tr><th colspan="2">Student Details</th></tr>
    <tr><td>101</td><td>Ravi</td></tr>
</table>`,
                "Student Details spans two columns.",
                "Keep the overall table grid consistent.",
                "Create a heading spanning three columns."),

            e("rowspan", "Merge space across rows.",
                `<table>
    <tr><th rowspan="2">CSE</th><td>Ravi</td></tr>
    <tr><td>Priya</td></tr>
</table>`,
                "CSE spans two student rows.",
                "Account for cells occupied by rowspan.",
                "Create a two-row merged cell.")
        ]),

    lesson("table-caption", ch8, "Table Captions and Styling",
        "Captions describe a table and CSS controls its visual appearance.",
        [
            e("caption", "Provide a table title.",
                `<table>
    <caption>Student Marks</caption>
    <tr><th>Name</th><th>Marks</th></tr>
    <tr><td>Ravi</td><td>90</td></tr>
</table>`,
                "A table titled Student Marks.",
                "Place caption at the beginning of the table.",
                "Add a caption to a timetable."),

            e("CSS border", "Use CSS to style table cells.",
                `<table style="border-collapse:collapse">
    <tr>
        <td style="border:1px solid black">HTML</td>
        <td style="border:1px solid black">90</td>
    </tr>
</table>`,
                "Two cells with visible borders.",
                "Prefer CSS over obsolete table border attributes.",
                "Style a student marks table.")
        ])
];

// ================= CHAPTER 9 =================
// FORMS AND INPUT TYPES - 8 LESSONS

const ch9 = "Forms and Input Types";

const forms = [

    lesson("form-intro", ch9, "Introduction to HTML Forms",
        "Forms collect user input and can submit it to a destination.",
        [
            e("form", "Group form controls.",
                `<form action="/submit" method="post">
    <label for="student">Name</label>
    <input id="student" name="student">
    <button type="submit">Submit</button>
</form>`,
                "A name field and Submit button. Submission requires a server.",
                "HTML alone does not store submitted data.",
                "Create a simple feedback form.")
        ]),

    lesson("text-inputs", ch9, "Text and Password Inputs",
        "Text controls collect single-line values.",
        [
            e("text", "Collect ordinary text.",
                `<label>Name <input type="text" name="name"></label>`,
                "A single-line text field.",
                "Always provide an accessible label.",
                "Create a student name field."),

            e("password", "Mask the displayed input value.",
                `<label>Password
    <input type="password" name="password">
</label>`,
                "A field that masks entered characters.",
                "Masking is not encryption or secure password storage.",
                "Create a fictional login form.")
        ]),

    lesson("contact-inputs", ch9, "Email, URL, Telephone and Search",
        "Specialized input types communicate the expected input format.",
        [
            e("email", "Collect an email address.",
                `<label>Email <input type="email" name="email"></label>`,
                "An email input field.",
                "Browser validation does not verify ownership.",
                "Create an email field."),

            e("url", "Collect a URL.",
                `<label>Website <input type="url" name="website"></label>`,
                "A URL input field.",
                "Validation does not prove the website exists.",
                "Create a portfolio URL field."),

            e("tel", "Collect a telephone number.",
                `<label>Phone <input type="tel" name="phone"></label>`,
                "A telephone input field.",
                "Telephone formats vary internationally.",
                "Create a sample telephone field."),

            e("search", "Collect search text.",
                `<label>Search <input type="search" name="q"></label>`,
                "A search input field.",
                "A search input alone does not implement searching.",
                "Create a course search field.")
        ]),

    lesson("numeric-inputs", ch9, "Number and Range Inputs",
        "Numeric controls collect values using number fields or sliders.",
        [
            e("number", "Collect numeric values.",
                `<label>Quantity
    <input type="number" min="1" max="10" value="1">
</label>`,
                "A numeric field initially displaying 1.",
                "Validate submitted values on the server.",
                "Create a quantity selector."),

            e("range", "Select a value using a slider.",
                `<label>Volume
    <input type="range" min="0" max="100" value="50">
</label>`,
                "A slider initially positioned at 50.",
                "Use number input when exact entry is important.",
                "Create a brightness slider.")
        ]),

    lesson("choice-inputs", ch9, "Radio Buttons and Checkboxes",
        "Choice controls allow single or multiple selections.",
        [
            e("radio", "Select one option in a named group.",
                `<fieldset>
    <legend>Course</legend>
    <label><input type="radio" name="course" value="html"> HTML</label>
    <label><input type="radio" name="course" value="css"> CSS</label>
</fieldset>`,
                "Two mutually exclusive radio options.",
                "Radio buttons in one group need the same name.",
                "Create a course selector."),

            e("checkbox", "Select independent options.",
                `<label><input type="checkbox" name="skills" value="html"> HTML</label>
<label><input type="checkbox" name="skills" value="css"> CSS</label>`,
                "Two independently selectable checkboxes.",
                "Unchecked checkboxes are normally not submitted.",
                "Create a skills checklist.")
        ]),

    lesson("date-inputs", ch9, "Date and Time Inputs",
        "HTML provides controls for selecting dates and times.",
        [
            ...[
                ["date", "Select a calendar date."],
                ["time", "Select a time of day."],
                ["datetime-local", "Select a local date and time."],
                ["month", "Select a year and month."],
                ["week", "Select a year and week."]
            ].map(([type, desc]) =>
                e(type, desc,
                    `<label>${type}: <input type="${type}" name="selection"></label>`,
                    `A ${type} control or browser fallback.`,
                    "Control appearance and support vary by browser.",
                    `Create a form using the ${type} input.`))
        ]),

    lesson("file-color-inputs", ch9, "File, Color and Hidden Inputs",
        "HTML supports file selection, color selection and hidden form values.",
        [
            e("file", "Allow the user to select a local file.",
                `<label>Document
    <input type="file" name="document" accept=".pdf">
</label>`,
                "A file selection control.",
                "Selecting a file does not automatically upload it.",
                "Create a document selection field."),

            e("color", "Select a color.",
                `<label>Theme
    <input type="color" name="theme" value="#6633ff">
</label>`,
                "A color picker initially set to purple.",
                "Do not assume all browsers show identical pickers.",
                "Create a theme color picker."),

            e("hidden", "Include a non-visible form value.",
                `<input type="hidden" name="course" value="html">
<p>Course registration</p>`,
                "Only Course registration is visible.",
                "Hidden input values are not secret or trustworthy.",
                "Add a fictional course identifier.")
        ]),

    lesson("form-controls", ch9, "Textarea, Select and Buttons",
        "Additional form controls collect multiline text, choices and actions.",
        [
            e("textarea", "Collect multiline text.",
                `<label for="feedback">Feedback</label>
<textarea id="feedback" name="feedback" rows="4" cols="30"></textarea>`,
                "A multiline feedback field.",
                "Use textarea content for its initial value.",
                "Create a comments box."),

            e("select", "Create a dropdown list.",
                `<label>Course
    <select name="course">
        <option value="html">HTML</option>
        <option value="css">CSS</option>
    </select>
</label>`,
                "A dropdown containing HTML and CSS.",
                "Provide meaningful option labels.",
                "Create a branch selection dropdown."),

            e("optgroup", "Group related dropdown options.",
                `<label>Subject
<select>
    <optgroup label="Frontend">
        <option>HTML</option>
        <option>CSS</option>
    </optgroup>
    <optgroup label="Programming">
        <option>Python</option>
    </optgroup>
</select>
</label>`,
                "A dropdown with grouped options.",
                "Do not nest optgroup elements.",
                "Group subjects by category."),

            e("button", "Create a general-purpose button.",
                `<button type="button">Click Me</button>`,
                "A button without an assigned action.",
                "JavaScript is needed for custom button behavior.",
                "Create a button."),

            e("submit", "Submit a form.",
                `<form>
    <label>Name <input name="name"></label>
    <button type="submit">Submit</button>
</form>`,
                "A form with a submission button.",
                "A submission button does not create a database.",
                "Create a submit button."),

            e("reset", "Restore initial form values.",
                `<form>
    <label>Name <input value="Student"></label>
    <button type="reset">Reset</button>
</form>`,
                "Reset restores the field to Student.",
                "Reset restores defaults, not necessarily empty values.",
                "Create a resettable form."),

            e("datalist", "Provide suggested input values.",
                `<label>Language
    <input list="languages" name="language">
</label>
<datalist id="languages">
    <option value="HTML">
    <option value="CSS">
    <option value="JavaScript">
</datalist>`,
                "A text field with language suggestions.",
                "Datalist suggestions do not restrict all possible input.",
                "Create a subject suggestion list.")
        ])
];

// ================= CHAPTER 10 =================
// FORM ATTRIBUTES AND VALIDATION - 5 LESSONS

const ch10 = "Form Attributes and Validation";

const validation = [

    lesson("form-action-method", ch10, "Action and Method Attributes",
        "Form action specifies the destination and method specifies how submission is performed.",
        [
            e("action", "Specify a submission destination.",
                `<form action="/register" method="post">
    <label>Name <input name="name"></label>
    <button>Register</button>
</form>`,
                "A registration form requiring a matching server endpoint.",
                "The endpoint must exist.",
                "Create a fictional registration form."),

            e("GET", "Submit named values through a query string.",
                `<form action="/search" method="get">
    <label>Search <input name="q"></label>
    <button>Search</button>
</form>`,
                "Submitting HTML requests /search?q=HTML.",
                "Do not submit sensitive values using GET.",
                "Create a search form."),

            e("POST", "Submit values in the request body.",
                `<form action="/feedback" method="post">
    <label>Message <textarea name="message"></textarea></label>
    <button>Send</button>
</form>`,
                "A POST request to the feedback endpoint.",
                "POST alone does not encrypt information; HTTPS is needed.",
                "Create a fictional feedback form.")
        ]),

    lesson("input-attributes", ch10, "Common Input Attributes",
        "Input attributes configure values, hints and control behavior.",
        [
            e("placeholder", "Provide a short input hint.",
                `<label>Name <input placeholder="Enter your name"></label>`,
                "A text field with a placeholder.",
                "Placeholder is not a replacement for a label.",
                "Add an input hint."),

            e("value", "Set the initial text value.",
                `<label>Course <input value="HTML"></label>`,
                "A text field initially containing HTML.",
                "Value and placeholder have different meanings.",
                "Set a default course."),

            e("name", "Identify a value during submission.",
                `<label>Student <input name="student"></label>`,
                "A named text field.",
                "Controls without a name are generally not submitted.",
                "Create named form controls."),

            e("readonly", "Prevent editing a supported control.",
                `<label>Course <input name="course" value="HTML" readonly></label>`,
                "A non-editable text field.",
                "Readonly values can still be submitted and modified outside the UI.",
                "Create a read-only field."),

            e("disabled", "Disable a form control.",
                `<button disabled>Unavailable</button>`,
                "An unavailable button.",
                "Disabled controls are normally excluded from form submission.",
                "Disable a practice button."),

            e("checked", "Set an initial checked state.",
                `<label><input type="checkbox" checked> HTML</label>`,
                "An initially selected checkbox.",
                "Checked is a Boolean attribute.",
                "Create a preselected checkbox.")
        ]),

    lesson("required-length", ch10, "Required and Length Validation",
        "Browser constraint validation checks supported form requirements.",
        [
            e("required", "Require a value before normal submission.",
                `<form>
    <label>Name <input name="name" required></label>
    <button>Submit</button>
</form>`,
                "An empty field blocks normal form submission.",
                "Always validate data on the server too.",
                "Create a required name field."),

            e("minlength", "Specify a minimum text length.",
                `<form>
    <label>Username <input minlength="4" required></label>
    <button>Submit</button>
</form>`,
                "User-entered text shorter than four characters fails validation.",
                "Minlength alone does not require a nonempty value.",
                "Create a minimum-length username field."),

            e("maxlength", "Limit the entered text length.",
                `<label>Code <input maxlength="6"></label>`,
                "A text field limited to six characters.",
                "Server-side validation remains necessary.",
                "Create a short code field.")
        ]),

    lesson("numeric-validation", ch10, "Min, Max, Step and Pattern",
        "These attributes define supported numeric and text constraints.",
        [
            e("min", "Set the minimum accepted number.",
                `<input type="number" min="1" aria-label="Quantity">`,
                "A numeric field with minimum value 1.",
                "Min does not automatically make the field required.",
                "Set a minimum quantity."),

            e("max", "Set the maximum accepted number.",
                `<input type="number" max="100" aria-label="Marks">`,
                "A numeric field with maximum value 100.",
                "Max is not a security boundary.",
                "Set a maximum marks value."),

            e("step", "Specify valid numeric increments.",
                `<input type="number" min="0" step="0.5" aria-label="Value">`,
                "A number field supporting half-unit increments.",
                "Ensure the step matches the intended values.",
                "Create a decimal quantity field."),

            e("pattern", "Validate text against a pattern.",
                `<form>
    <label>Code
        <input pattern="[A-Z]{3}" required title="Three uppercase letters">
    </label>
    <button>Submit</button>
</form>`,
                "Accepts three uppercase English letters.",
                "Pattern validation is not server-side security.",
                "Create a three-letter course code.")
        ], "Intermediate"),

    lesson("form-accessibility", ch10, "Labels, Fieldsets and Autocomplete",
        "Accessible forms associate instructions and labels with controls.",
        [
            e("label", "Associate a label with an input.",
                `<label for="email">Email</label>
<input id="email" type="email">`,
                "Clicking Email focuses the associated field.",
                "The for value must match the input id.",
                "Label three input fields."),

            e("fieldset", "Group related controls.",
                `<fieldset>
    <legend>Skills</legend>
    <label><input type="checkbox"> HTML</label>
    <label><input type="checkbox"> CSS</label>
</fieldset>`,
                "A labelled group of skill controls.",
                "Use legend to identify the group.",
                "Group related form controls."),

            e("autocomplete", "Describe the expected autofill value.",
                `<label>Name <input name="name" autocomplete="name"></label>`,
                "A name field that may support browser autofill.",
                "Use valid autocomplete tokens.",
                "Add email autocomplete to a form.")
        ])
];

// ================= CHAPTER 11 =================
// BLOCK AND INLINE ELEMENTS - 3 LESSONS

const ch11 = "Block and Inline Elements";

const displayElements = [

    lesson("block-elements", ch11, "Block-Level Display",
        "Elements such as div and p normally generate block boxes.",
        [
            e("div", "Create a generic block container.",
                `<div>First block</div>
<div>Second block</div>`,
                "Two blocks on separate lines.",
                "CSS can change the default display behavior.",
                "Create three block containers."),

            e("p", "Display paragraphs as separate blocks.",
                `<p>Paragraph one</p><p>Paragraph two</p>`,
                "Two separate paragraphs.",
                "Use paragraph elements for text paragraphs.",
                "Write two paragraphs.")
        ]),

    lesson("inline-elements", ch11, "Inline Display",
        "Elements such as span and em normally participate in inline text layout.",
        [
            e("span", "Group a portion of inline content.",
                `<p>Learn <span style="color:blue">HTML</span> today.</p>`,
                "HTML appears blue within the paragraph.",
                "Use semantic elements when available.",
                "Color a word."),

            e("em", "Emphasize inline text.",
                `<p>This is <em>important</em> information.</p>`,
                "Emphasized text within the same paragraph.",
                "Do not use em for layout.",
                "Emphasize part of a sentence.")
        ]),

    lesson("display-comparison", ch11, "Block, Inline and Inline-Block",
        "CSS display controls how an element participates in layout.",
        [
            ...[
                ["block", "Elements normally start on separate lines."],
                ["inline", "Elements flow with surrounding text."],
                ["inline-block", "Elements flow inline while supporting box dimensions."]
            ].map(([value, desc]) =>
                e(value, desc,
                    `<span style="display:${value};background:lightblue">One</span>
<span style="display:${value};background:lightgreen">Two</span>`,
                    desc,
                    "Do not confuse CSS display with HTML content rules.",
                    `Test display:${value}.`))
        ], "Intermediate")
];

// ================= CHAPTER 12 =================
// DIV, SPAN, CLASS AND ID - 4 LESSONS

const ch12 = "Div, Span, Class and ID";

const containers = [

    lesson("div", ch12, "Div Containers",
        "The div element is a generic container for flow content.",
        [
            e("div", "Group related content.",
                `<div style="background:lightgray;padding:20px">
    <h2>HTML Course</h2>
    <p>Learn web development.</p>
</div>`,
                "A gray container containing a heading and paragraph.",
                "Prefer meaningful semantic elements where appropriate.",
                "Create a course card.")
        ]),

    lesson("span", ch12, "Span Containers",
        "The span element groups phrasing content without adding semantic meaning.",
        [
            e("span", "Style a small part of text.",
                `<p>Price: <span style="color:green">500</span></p>`,
                "The price 500 appears green.",
                "Do not place arbitrary block content inside span.",
                "Highlight a product price.")
        ]),

    lesson("class", ch12, "Class Attributes",
        "Classes identify reusable groups of elements.",
        [
            ex("class", "Apply a reusable CSS class.",
                `class="card"`,
                page(`<div class="card">HTML</div>
<div class="card">CSS</div>`,
                    `<style>.card { padding:10px; background:lightblue; margin:5px; }</style>`),
                "Two cards with matching styles.",
                "Both elements match the same class selector.",
                "Class selectors begin with a dot in CSS.",
                "Create three elements using the same class.",
                true),

            e("Multiple classes", "Assign several classes to one element.",
                `<div class="card active">Active card</div>`,
                "A div with two class names.",
                "Separate class names using spaces.",
                "Assign two classes to a paragraph.")
        ]),

    lesson("id", ch12, "ID Attributes",
        "An id identifies a unique element within a document.",
        [
            ex("id", "Select an element using its unique identifier.",
                `id="heading"`,
                page(`<h1 id="heading">CodeBook</h1>`,
                    `<style>#heading { color:purple; }</style>`),
                "CodeBook appears in purple.",
                "The CSS id selector matches the heading.",
                "Do not duplicate an id within the document.",
                "Style an element using its id.",
                true)
        ])
];

// ================= CHAPTER 13 =================
// SEMANTIC HTML - 5 LESSONS

const ch13 = "Semantic HTML";

const semantic = [

    lesson("header-footer", ch13, "Header and Footer",
        "Semantic elements communicate the role of webpage content.",
        [
            e("header", "Represent introductory content.",
                `<header><h1>CodeBook</h1></header>`,
                "A website heading.",
                "A header is not automatically fixed to the top.",
                "Create a website header."),

            e("footer", "Represent footer information.",
                `<footer><p>CodeBook - All rights reserved.</p></footer>`,
                "Footer information.",
                "A footer is not automatically fixed to the bottom.",
                "Create a website footer.")
        ]),

    lesson("navigation", ch13, "Navigation and Main Content",
        "Nav identifies major navigation and main identifies dominant page content.",
        [
            e("nav", "Group major navigation links.",
                `<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
</nav>`,
                "Home and About navigation links.",
                "Not every group of links needs nav.",
                "Create a navigation menu."),

            e("main", "Identify the main page content.",
                `<main>
    <h1>Programming Courses</h1>
    <p>Choose a subject.</p>
</main>`,
                "A main content area.",
                "Use only one visible main landmark.",
                "Create the main content of a website.")
        ]),

    lesson("section-article", ch13, "Section and Article",
        "Sections group thematic content while articles represent self-contained compositions.",
        [
            e("section", "Group related content under a heading.",
                `<section>
    <h2>HTML Basics</h2>
    <p>Learn HTML elements.</p>
</section>`,
                "A section with a heading and paragraph.",
                "Use div if no meaningful section is intended.",
                "Create two course sections."),

            e("article", "Represent independent content.",
                `<article>
    <h2>Learning HTML</h2>
    <p>HTML is the foundation of web content.</p>
</article>`,
                "An independent article.",
                "Do not use article for every generic container.",
                "Create a blog article.")
        ]),

    lesson("aside-details", ch13, "Aside, Details and Summary",
        "These elements represent supplementary and expandable content.",
        [
            e("aside", "Represent related supplementary information.",
                `<aside>
    <h2>Related Courses</h2>
    <p>CSS and JavaScript</p>
</aside>`,
                "Supplementary course information.",
                "Aside does not automatically appear as a sidebar.",
                "Create a related links section."),

            e("details", "Create a disclosure widget.",
                `<details>
    <summary>What is HTML?</summary>
    <p>HyperText Markup Language.</p>
</details>`,
                "A clickable question that expands to reveal an answer.",
                "Use summary as the disclosure label.",
                "Create an FAQ section."),

            e("open", "Initially expand a details element.",
                `<details open>
    <summary>Course Details</summary>
    <p>Beginner level</p>
</details>`,
                "An initially expanded disclosure.",
                "Open is a Boolean attribute.",
                "Create an expanded information panel.")
        ]),

    lesson("semantic-extra", ch13, "Time, Address and Quotations",
        "Additional semantic elements describe specialized content.",
        [
            e("time", "Represent a machine-readable date or time.",
                `<time datetime="2027-01-01">January 1, 2027</time>`,
                "January 1, 2027",
                "Use a valid datetime value.",
                "Mark an event date."),

            e("address", "Represent relevant contact information.",
                `<address>Contact: student@example.com</address>`,
                "Contact information, often italicized.",
                "Address is not intended for every postal address.",
                "Create fictional author contact details."),

            e("blockquote", "Represent an extended quotation.",
                `<blockquote>Learning begins with curiosity.</blockquote>`,
                "An indented quotation.",
                "Use blockquote for quotations, not indentation.",
                "Display an original quotation."),

            e("q", "Represent a short inline quotation.",
                `<p>She said <q>Keep learning.</q></p>`,
                "She said “Keep learning.”",
                "Do not manually duplicate quotation marks.",
                "Add an inline quotation."),

            e("abbr", "Represent an abbreviation.",
                `<abbr title="HyperText Markup Language">HTML</abbr>`,
                "HTML with supplementary expansion information.",
                "Explain important abbreviations in visible text too.",
                "Define the abbreviation CSS.")
        ])
];

// ================= CHAPTER 14 =================
// AUDIO AND VIDEO - 3 LESSONS

const ch14 = "Audio and Video";

const multimedia = [

    lesson("audio", ch14, "HTML Audio Elements",
        "The audio element embeds playable audio resources.",
        [
            e("audio", "Display an audio player.",
                `<audio controls src="sample.mp3">
    Your browser does not support audio.
</audio>`,
                "An audio player if sample.mp3 is available.",
                "Ensure the audio file exists and is supported.",
                "Embed an original audio recording."),

            e("source", "Provide alternative audio formats.",
                `<audio controls>
    <source src="sample.ogg" type="audio/ogg">
    <source src="sample.mp3" type="audio/mpeg">
</audio>`,
                "The browser selects a supported audio source.",
                "Use correct media types.",
                "Provide two audio formats.")
        ]),

    lesson("video", ch14, "HTML Video Elements",
        "The video element embeds video playback.",
        [
            e("video", "Display a video player.",
                `<video controls width="320">
    <source src="sample.mp4" type="video/mp4">
</video>`,
                "A video player if the source exists.",
                "Check file paths and supported codecs.",
                "Embed an original practice video."),

            e("poster", "Provide an image before video playback.",
                `<video controls width="320" poster="cover.jpg" src="sample.mp4"></video>`,
                "A video player with a poster if the image exists.",
                "Poster does not replace the video source.",
                "Add a video cover image."),

            e("track", "Provide timed text such as captions.",
                `<video controls src="sample.mp4">
    <track kind="captions"
           src="captions.vtt"
           srclang="en"
           label="English"
           default>
</video>`,
                "A video player with captions if valid files exist.",
                "Caption files must use a supported format such as WebVTT.",
                "Add captions to an original video.")
        ]),

    lesson("media-attributes", ch14, "Multimedia Attributes",
        "Media attributes configure playback behavior.",
        [
            ...[
                ["controls", "Display native playback controls."],
                ["muted", "Initially mute the media."],
                ["loop", "Repeat playback after reaching the end."],
                ["playsinline", "Request inline video playback."],
                ['preload="metadata"', "Suggest loading media metadata."],
                ["autoplay muted", "Request automatic muted playback."]
            ].map(([attr, desc]) =>
                e(attr, desc,
                    `<video src="sample.mp4" width="320" ${attr.includes("controls") ? attr : "controls " + attr}></video>`,
                    desc + " A valid local video file is required.",
                    "Playback behavior is subject to browser policies.",
                    `Test the ${attr} media attribute.`))
        ])
];

// ================= CHAPTER 15 =================
// IFRAMES - 2 LESSONS

const ch15 = "Iframes";

const frames = [

    lesson("iframe", ch15, "Embedding Iframes",
        "An iframe embeds another document in a nested browsing context.",
        [
            e("src", "Load another local HTML document.",
                `<iframe src="about.html"
        title="About page"
        width="300"
        height="200"></iframe>`,
                "An embedded About page if the file exists.",
                "Some websites prohibit iframe embedding.",
                "Embed a local practice webpage."),

            e("srcdoc", "Provide inline document content.",
                `<iframe title="Example"
        srcdoc="<h2>Hello HTML</h2><p>Embedded content</p>">
</iframe>`,
                "An embedded document containing Hello HTML.",
                "Never insert untrusted HTML directly into srcdoc.",
                "Create a static embedded document.")
        ]),

    lesson("iframe-attributes", ch15, "Iframe Attributes and Security",
        "Iframe attributes control dimensions, loading and restrictions.",
        [
            e("title", "Provide an accessible iframe description.",
                `<iframe src="about.html" title="About CodeBook"></iframe>`,
                "An iframe with an accessible title.",
                "Do not omit descriptive titles.",
                "Give an iframe a meaningful title."),

            e("loading", "Allow deferred iframe loading.",
                `<iframe src="about.html" title="About" loading="lazy"></iframe>`,
                "An iframe that may load when needed.",
                "Do not assume lazy loading is immediate.",
                "Add lazy loading to an iframe."),

            e("sandbox", "Restrict embedded document capabilities.",
                `<iframe sandbox
        title="Restricted example"
        srcdoc="<p>Sandboxed content</p>"></iframe>`,
                "Static embedded content under sandbox restrictions.",
                "Sandboxing is not a substitute for validating untrusted content.",
                "Create a sandboxed static iframe.")
        ], "Intermediate")
];

// ================= CHAPTER 16 =================
// ENTITIES AND SYMBOLS - 3 LESSONS

const ch16 = "HTML Entities and Symbols";

const entities = [

    lesson("reserved-characters", ch16, "Reserved HTML Characters",
        "Character references allow reserved characters to appear as text.",
        [
            ...[
                ["&lt;", "<", "Less-than symbol"],
                ["&gt;", ">", "Greater-than symbol"],
                ["&amp;", "&", "Ampersand"],
                ["&quot;", '"', "Double quotation mark"],
                ["&apos;", "'", "Apostrophe"]
            ].map(([entity, symbol, desc]) =>
                e(entity, `Display the ${desc}.`,
                    `<p>${entity}</p>`,
                    symbol,
                    "Use the correct character reference.",
                    `Display the ${desc} in a paragraph.`))
        ]),

    lesson("common-symbols", ch16, "Common HTML Symbols",
        "Named character references represent commonly used symbols.",
        [
            ...[
                ["&copy;", "©", "Copyright"],
                ["&reg;", "®", "Registered trademark"],
                ["&trade;", "™", "Trademark"],
                ["&euro;", "€", "Euro"],
                ["&#8377;", "₹", "Indian rupee"],
                ["&hearts;", "♥", "Heart"],
                ["&rarr;", "→", "Right arrow"],
                ["&larr;", "←", "Left arrow"],
                ["&times;", "×", "Multiplication"],
                ["&divide;", "÷", "Division"]
            ].map(([entity, symbol, desc]) =>
                e(entity, `Display the ${desc} symbol.`,
                    `<p>${entity}</p>`,
                    symbol,
                    "Terminate character references correctly.",
                    `Display the ${desc} symbol.`))
        ]),

    lesson("spaces-unicode", ch16, "Spaces and Unicode Characters",
        "HTML supports Unicode characters and special spacing references.",
        [
            e("&nbsp;", "Insert a non-breaking space.",
                `<p>Chapter&nbsp;1</p>`,
                "Chapter 1 without a normal line break between the words.",
                "Do not use repeated non-breaking spaces for layout.",
                "Keep a number and its unit together."),

            e("Decimal reference", "Use a decimal Unicode reference.",
                `<p>&#9733;</p>`,
                "★",
                "Use the correct Unicode code point.",
                "Display a star."),

            e("Hex reference", "Use a hexadecimal Unicode reference.",
                `<p>&#x2605;</p>`,
                "★",
                "Hexadecimal references begin with &#x.",
                "Display a symbol using hexadecimal notation.")
        ])
];

// ================= CHAPTER 17 =================
// CANVAS AND SVG - 3 LESSONS

const ch17 = "Canvas and SVG";

const graphics = [

    lesson("canvas", ch17, "HTML Canvas",
        "Canvas provides a bitmap drawing surface that can be controlled using JavaScript.",
        [
            e("canvas", "Create a drawing surface.",
                `<canvas id="drawing" width="300" height="150"
        style="border:1px solid black">
    Canvas drawing area
</canvas>`,
                "An empty rectangular drawing area.",
                "Canvas alone does not draw graphics.",
                "Create a 400 by 200 canvas."),

            e("fillRect", "Draw a rectangle using the Canvas API.",
                `<canvas id="drawing" width="300" height="150"></canvas>
<script>
    const ctx = document.getElementById("drawing").getContext("2d");
    ctx.fillStyle = "blue";
    ctx.fillRect(20, 20, 100, 60);
</script>`,
                "A blue rectangle inside the canvas.",
                "The canvas must exist before accessing its context.",
                "Change the rectangle color and dimensions.")
        ], "Intermediate"),

    lesson("svg-shapes", ch17, "SVG Shapes",
        "SVG describes scalable vector graphics using markup.",
        [
            e("rect", "Draw a rectangle.",
                `<svg width="200" height="120">
    <rect x="10" y="10" width="150" height="80" fill="blue"/>
</svg>`,
                "A blue rectangle.",
                "Provide appropriate dimensions.",
                "Draw a green rectangle."),

            e("circle", "Draw a circle.",
                `<svg width="200" height="120">
    <circle cx="60" cy="60" r="40" fill="orange"/>
</svg>`,
                "An orange circle.",
                "The radius must be nonnegative.",
                "Create a purple circle."),

            e("ellipse", "Draw an ellipse.",
                `<svg width="200" height="120">
    <ellipse cx="100" cy="60" rx="80" ry="35" fill="green"/>
</svg>`,
                "A green ellipse.",
                "Use rx and ry for the radii.",
                "Change the ellipse dimensions."),

            e("line", "Draw a line.",
                `<svg width="200" height="120">
    <line x1="10" y1="10" x2="180" y2="100"
          stroke="black" stroke-width="3"/>
</svg>`,
                "A diagonal black line.",
                "Specify a visible stroke.",
                "Draw a horizontal line."),

            e("polygon", "Draw a closed polygon.",
                `<svg width="200" height="120">
    <polygon points="100,10 20,100 180,100" fill="purple"/>
</svg>`,
                "A purple triangle.",
                "Provide valid coordinate pairs.",
                "Create a four-sided polygon."),

            e("polyline", "Draw connected line segments.",
                `<svg width="200" height="120">
    <polyline points="10,100 50,20 100,80 180,10"
              fill="none" stroke="blue" stroke-width="3"/>
</svg>`,
                "A blue zigzag line.",
                "Use fill none for an unfilled line.",
                "Create a simple line graph.")
        ], "Intermediate"),

    lesson("svg-advanced", ch17, "SVG Text, Paths and ViewBox",
        "SVG supports text, custom paths and scalable coordinate systems.",
        [
            e("text", "Display text inside SVG.",
                `<svg width="250" height="100">
    <text x="10" y="50" font-size="24">CodeBook</text>
</svg>`,
                "CodeBook rendered as SVG text.",
                "The y coordinate normally specifies the text baseline.",
                "Create an SVG text logo."),

            e("path", "Describe a custom vector shape.",
                `<svg width="150" height="150">
    <path d="M20 20 L120 20 L70 120 Z" fill="teal"/>
</svg>`,
                "A teal triangle.",
                "Path commands require valid coordinates.",
                "Change the path coordinates."),

            e("viewBox", "Define a scalable coordinate system.",
                `<svg width="200" height="200" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="40" fill="purple"/>
</svg>`,
                "A scaled purple circle.",
                "ViewBox contains four numeric values.",
                "Display the same SVG at different sizes.")
        ], "Intermediate")
];

// ================= CHAPTER 18 =================
// METADATA AND SEO - 4 LESSONS

const ch18 = "Metadata and SEO";

const metadata = [

    lesson("meta-tags", ch18, "HTML Meta Elements",
        "Metadata describes document characteristics and content.",
        [
            ex("charset", "Declare the character encoding.",
                `<meta charset="UTF-8">`,
                page("<p>HTML supports Unicode: ₹ ★</p>"),
                "HTML supports Unicode: ₹ ★",
                "UTF-8 supports a wide range of characters.",
                "Place the encoding declaration early in head.",
                "Create a UTF-8 document.",
                true),

            ex("viewport", "Configure the mobile viewport.",
                `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
                page("<h1>Responsive webpage</h1>"),
                "A page configured for the device viewport.",
                "The viewport declaration supports responsive layouts.",
                "Do not disable user zoom.",
                "Create a mobile-friendly document.",
                true),

            ex("description", "Provide a page description.",
                `<meta name="description" content="Learn HTML with CodeBook">`,
                page("<h1>HTML Course</h1>",
                    `<meta name="description" content="Learn HTML with CodeBook">`),
                "The description is metadata, not visible body content.",
                "Search engines may use it in search snippets.",
                "Descriptions do not guarantee search ranking.",
                "Write a meaningful page description.",
                true)
        ]),

    lesson("title-seo", ch18, "Page Titles and SEO Basics",
        "Descriptive titles and meaningful content help users and search systems understand pages.",
        [
            ex("title", "Set a descriptive document title.",
                "<title>HTML Course | CodeBook</title>",
                `<!DOCTYPE html>
<html lang="en">
<head>
    <title>HTML Course | CodeBook</title>
</head>
<body>
    <h1>Learn HTML</h1>
    <p>Beginner programming lessons.</p>
</body>
</html>`,
                "Browser tab: HTML Course | CodeBook",
                "The title identifies the document.",
                "Avoid misleading or duplicate page titles.",
                "Write a title for a portfolio.",
                true),

            e("Semantic SEO", "Use meaningful headings and text.",
                `<main>
    <h1>HTML Programming Course</h1>
    <h2>HTML Fundamentals</h2>
    <p>Learn elements and attributes.</p>
</main>`,
                "A clearly structured course page.",
                "Avoid excessive keyword repetition.",
                "Create a descriptive course page.")
        ]),

    lesson("external-resources", ch18, "Link and Script Elements",
        "HTML can reference external stylesheets, icons and scripts.",
        [
            ex("stylesheet", "Connect an external CSS file.",
                `<link rel="stylesheet" href="style.css">`,
                page("<h1>Styled webpage</h1>",
                    `<link rel="stylesheet" href="style.css">`),
                "The heading uses styles from style.css if available.",
                "The browser loads the referenced stylesheet.",
                "Check the stylesheet path.",
                "Connect a local stylesheet.",
                true),

            ex("favicon", "Specify a website icon.",
                `<link rel="icon" href="favicon.png">`,
                page("<h1>CodeBook</h1>",
                    `<link rel="icon" href="favicon.png">`),
                "The browser may display the icon in its tab.",
                "The link element identifies an icon resource.",
                "Ensure the icon file exists.",
                "Add a local favicon.",
                true),

            e("script", "Execute JavaScript within a document.",
                `<p id="message">Before</p>
<script>
    document.getElementById("message").textContent = "Hello JavaScript";
</script>`,
                "Hello JavaScript",
                "Ensure the target element exists before accessing it.",
                "Change the paragraph using JavaScript.")
        ], "Intermediate"),

    lesson("social-metadata", ch18, "Social Sharing and Canonical URLs",
        "Additional metadata can describe preferred URLs and social sharing previews.",
        [
            ex("og:title", "Describe a title for compatible social previews.",
                `<meta property="og:title" content="CodeBook">`,
                page("<h1>CodeBook</h1>",
                    `<meta property="og:title" content="CodeBook">
<meta property="og:description" content="Programming lessons">`),
                "Metadata may be used by compatible sharing services.",
                "Open Graph properties describe shared content.",
                "Social platforms may cache or override previews.",
                "Add Open Graph metadata.",
                true),

            ex("canonical", "Indicate a preferred document URL.",
                `<link rel="canonical" href="https://example.com/html">`,
                page("<h1>HTML Course</h1>",
                    `<link rel="canonical" href="https://example.com/html">`),
                "No visible page change.",
                "Canonical links provide a preference signal to search engines.",
                "Use the actual preferred URL in production.",
                "Add a sample canonical URL.",
                true)
        ], "Intermediate")
];

// ================= CHAPTER 19 =================
// ACCESSIBILITY AND BEST PRACTICES - 4 LESSONS

const ch19 = "Accessibility and Best Practices";

const accessibility = [

    lesson("accessible-images", ch19, "Accessible Images",
        "Alternative text communicates the purpose of images to users who cannot see them.",
        [
            e("Meaningful alt", "Describe an informative image.",
                `<img src="chart.png" alt="Sales increased from January to March">`,
                "An image with a meaningful text alternative.",
                "Complex charts may require a longer description.",
                "Write alternative text for a diagram."),

            e("Decorative alt", "Mark a purely decorative image.",
                `<img src="decoration.png" alt="">`,
                "A decorative image with an empty text alternative.",
                "Do not use empty alt for meaningful images.",
                "Identify decorative images on a sample page.")
        ]),

    lesson("aria", ch19, "ARIA Attributes",
        "ARIA supplements accessibility information when native HTML is insufficient.",
        [
            e("aria-label", "Provide an accessible name.",
                `<button aria-label="Close dialog">×</button>`,
                "A close button with an accessible name.",
                "Prefer visible labels where possible.",
                "Label an icon-only button."),

            e("aria-describedby", "Associate supplementary instructions.",
                `<label for="username">Username</label>
<input id="username" aria-describedby="hint">
<p id="hint">Use at least four characters.</p>`,
                "An input associated with its instructions.",
                "Referenced ids must exist.",
                "Associate instructions with a field."),

            e("aria-hidden", "Hide decorative content from accessibility APIs.",
                `<span aria-hidden="true">★</span>
<span>Featured course</span>`,
                "A decorative star and visible course text.",
                "Never hide focusable controls using aria-hidden.",
                "Mark a decorative symbol.")
        ], "Intermediate"),

    lesson("keyboard-accessibility", ch19, "Keyboard Accessibility",
        "Interactive content should support keyboard operation and visible focus.",
        [
            e("Native button", "Use a native interactive control.",
                `<button type="button">Continue</button>`,
                "A keyboard-focusable button.",
                "Avoid replacing buttons with noninteractive div elements.",
                "Navigate to a button using Tab."),

            e("tabindex", "Allow programmatic focus on a target.",
                `<main id="content" tabindex="-1">
    <h1>Main Content</h1>
</main>`,
                "A main content element that can receive programmatic focus.",
                "Avoid positive tabindex values.",
                "Create a focus target."),

            e("Skip link", "Provide a way to bypass repeated navigation.",
                `<a href="#main">Skip to content</a>
<nav><a href="index.html">Home</a></nav>
<main id="main" tabindex="-1">
    <h1>Course Content</h1>
</main>`,
                "A link that navigates directly to the main content.",
                "Ensure the target exists.",
                "Add a skip link to a website.")
        ]),

    lesson("best-practices", ch19, "Clean HTML and Validation",
        "Well-structured HTML is easier to maintain, understand and validate.",
        [
            e("Indentation", "Indent nested elements consistently.",
                `<section>
    <h2>Course</h2>
    <p>Learn HTML.</p>
</section>`,
                "A structured section.",
                "Avoid inconsistent or misleading nesting.",
                "Format a complete webpage."),

            e("Semantic markup", "Use elements matching their intended meaning.",
                `<article>
    <h2>HTML Tutorial</h2>
    <p>Start with the basics.</p>
</article>`,
                "An article with a heading.",
                "Do not use generic containers for every element.",
                "Convert a generic page into semantic HTML."),

            e("Valid nesting", "Follow HTML content rules.",
                `<div>
    <p>First paragraph</p>
    <p>Second paragraph</p>
</div>`,
                "Two correctly nested paragraphs.",
                "Do not place block containers inside p elements.",
                "Check your page using an HTML validator.")
        ])
];

// ================= CHAPTER 20 =================
// PRACTICAL PROGRAMS AND MINI PROJECTS - 3 LESSONS

const ch20 = "Practical Programs and Mini Projects";

const projects = [

    lesson("portfolio-project", ch20, "Personal Portfolio Website",
        "A portfolio combines headings, navigation, sections, lists and contact information.",
        [
            e("Portfolio",
                "Build a complete static student portfolio.",
                `<header>
    <h1>My Portfolio</h1>
    <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
    </nav>
</header>

<main>
    <section id="about">
        <h2>About Me</h2>
        <p>I am a computer science student.</p>
    </section>

    <section id="skills">
        <h2>Technical Skills</h2>
        <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Python</li>
        </ul>
    </section>

    <section id="projects">
        <h2>My Projects</h2>
        <article>
            <h3>CodeBook</h3>
            <p>A programming learning application.</p>
        </article>
    </section>
</main>

<footer>
    <p>Student Portfolio</p>
</footer>`,
                "A static portfolio with navigation, skills and project sections.",
                "Do not publish private personal details.",
                "Customize the portfolio with your own projects.")
        ], "Intermediate"),

    lesson("registration-project", ch20, "Student Registration Form",
        "A registration form combines input controls, labels and validation.",
        [
            e("Registration Form",
                "Create a structured demonstration registration form.",
                `<h1>Student Registration</h1>

<form action="/register" method="post">

    <p>
        <label for="name">Student Name</label>
        <input id="name" name="name" required>
    </p>

    <p>
        <label for="email">Email</label>
        <input id="email" type="email" name="email" required>
    </p>

    <p>
        <label for="branch">Branch</label>
        <select id="branch" name="branch" required>
            <option value="">Select Branch</option>
            <option value="cse">CSE</option>
            <option value="ece">ECE</option>
            <option value="eee">EEE</option>
        </select>
    </p>

    <fieldset>
        <legend>Programming Skills</legend>
        <label>
            <input type="checkbox" name="skills" value="html"> HTML
        </label>
        <label>
            <input type="checkbox" name="skills" value="python"> Python
        </label>
    </fieldset>

    <p>
        <label for="message">Comments</label>
        <textarea id="message" name="message"></textarea>
    </p>

    <button type="submit">Register</button>
    <button type="reset">Reset</button>

</form>`,
                "A student registration form with validation and selection controls.",
                "This demo requires a backend to process submissions. Use fictional data.",
                "Add a semester selection field.")
        ], "Intermediate"),

    lesson("store-project", ch20, "Electronics Store Webpage",
        "A product catalogue combines semantic elements, images, product information and navigation.",
        [
            e("Electronics Store",
                "Build a static electronics product catalogue.",
                `<header>
    <h1>Electronics Store</h1>
    <nav>
        <a href="#phones">Smartphones</a>
        <a href="#laptops">Laptops</a>
    </nav>
</header>

<main>
    <section id="phones">
        <h2>Smartphones</h2>

        <article>
            <h3>Smartphone X</h3>
            <img src="phone.jpg"
                 alt="Smartphone X"
                 width="180">
            <p>Storage: 128 GB</p>
            <p>Price: ₹20,000</p>
            <button type="button">Add to Cart</button>
        </article>
    </section>

    <section id="laptops">
        <h2>Laptops</h2>

        <article>
            <h3>Laptop Pro</h3>
            <img src="laptop.jpg"
                 alt="Laptop Pro"
                 width="180">
            <p>RAM: 16 GB</p>
            <p>Storage: 512 GB SSD</p>
            <p>Price: ₹50,000</p>
            <button type="button">Add to Cart</button>
        </article>
    </section>
</main>

<footer>
    <p>Demo Electronics Store</p>
</footer>`,
                "A static product catalogue with two electronics products.",
                "Images require local files. Cart buttons need JavaScript functionality.",
                "Add a third product and an accessories section.")
        ], "Intermediate")
];

// =====================================================
// EXPORT ALL 20 HTML CHAPTERS
// =====================================================

export const htmlLessons = [

    ...fundamentals,
    ...elements,
    ...headings,
    ...formatting,
    ...links,
    ...images,
    ...lists,
    ...tables,
    ...forms,
    ...validation,
    ...displayElements,
    ...containers,
    ...semantic,
    ...multimedia,
    ...frames,
    ...entities,
    ...graphics,
    ...metadata,
    ...accessibility,
    ...projects

];

// ================= END OF HTML LIBRARY =================
