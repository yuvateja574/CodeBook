// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "html-01": {
        "introduction": "Build a semantic, accessible personal portfolio using fictional sample information.",
        "requirements": [
            "Modern browser",
            "HTML headings, links and sections",
            "Text editor"
        ],
        "explanation": [
            "Create an HTML document with a title and viewport.",
            "Add header, navigation, main and footer landmarks.",
            "Describe sample skills and project work.",
            "Add internal links to sections; use sample information instead of private contact details."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Alex | Learning Portfolio</title>\n</head>\n<body>\n  <header>\n    <h1>Alex's Learning Portfolio</h1>\n    <p>Student developer exploring programming.</p>\n    <nav aria-label=\"Page navigation\">\n      <a href=\"#about\">About</a> |\n      <a href=\"#skills\">Skills</a> |\n      <a href=\"#projects\">Projects</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"about\">\n      <h2>About</h2>\n      <p>I enjoy building simple tools to practice coding.</p>\n    </section>\n    <section id=\"skills\">\n      <h2>Skills</h2>\n      <ul><li>Python</li><li>HTML</li><li>JavaScript</li></ul>\n    </section>\n    <section id=\"projects\">\n      <h2>Projects</h2>\n      <article><h3>Study Planner</h3><p>Organizes daily learning tasks.</p></article>\n      <article><h3>Expense Tracker</h3><p>Summarizes sample spending records.</p></article>\n    </section>\n  </main>\n  <footer><p>Sample portfolio for learning HTML.</p></footer>\n</body>\n</html>\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "Browser: a portfolio with an introduction, navigation, skills, and two sample projects. Clicking Skills jumps to its section.",
        "challenges": [
            "Add an accessible project image of your own.",
            "Create a separate projects page.",
            "Style the layout using CSS."
        ]
    },
    "html-02": {
        "introduction": "Build a college event information page using semantic HTML, tables, and a demonstration registration form.",
        "requirements": [
            "Browser",
            "HTML tables",
            "Forms and labels"
        ],
        "explanation": [
            "Create an event header describing a fictional coding workshop.",
            "Use a captioned table to show the schedule.",
            "Add labeled form fields and built-in validation.",
            "Keep registration as a local demonstration; do not collect actual attendee information."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Campus Code Day</title>\n</head>\n<body>\n  <header><h1>Campus Code Day</h1><p>A fictional college coding workshop.</p></header>\n  <main>\n    <section>\n      <h2>Schedule</h2>\n      <table>\n        <caption>Workshop sessions</caption>\n        <thead><tr><th scope=\"col\">Time</th><th scope=\"col\">Activity</th></tr></thead>\n        <tbody>\n          <tr><td>10:00</td><td>Welcome</td></tr>\n          <tr><td>10:30</td><td>HTML practice</td></tr>\n          <tr><td>11:30</td><td>Project presentations</td></tr>\n        </tbody>\n      </table>\n    </section>\n    <section>\n      <h2>Practice registration form</h2>\n      <p>Enter fictional sample details. This demonstration has no server and does not store your information.</p>\n      <form id=\"registration\">\n        <p><label for=\"alias\">Sample attendee name</label>\n          <input id=\"alias\" required maxlength=\"50\"></p>\n        <p><label for=\"session\">Session</label>\n          <select id=\"session\" required>\n            <option value=\"\">Select a session</option>\n            <option>HTML practice</option><option>Project presentations</option>\n          </select></p>\n        <button type=\"submit\">Test registration</button>\n        <p id=\"message\" role=\"status\"></p>\n      </form>\n    </section>\n  </main>\n  <script>\n    document.getElementById(\"registration\").addEventListener(\"submit\", function(event) {\n      event.preventDefault();\n      document.getElementById(\"message\").textContent =\n        \"Demo form validated. No registration was sent.\";\n    });\n  </script>\n</body>\n</html>\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "The schedule appears in a table. Enter a sample name and select a session; submitting displays: Demo form validated. No registration was sent.",
        "challenges": [
            "Add a fieldset for session preferences.",
            "Make the table responsive with CSS.",
            "Add an event FAQ section."
        ]
    },
    "html-03": {
        "introduction": "Create a small multi-page programming documentation site with accessible navigation.",
        "requirements": [
            "HTML landmarks",
            "Relative links",
            "Tables and forms"
        ],
        "explanation": [
            "Create index.html as the documentation home.",
            "Add a syntax reference page with a table and code block.",
            "Add a practice page with a labeled self-check form.",
            "Use relative links between pages and aria-current for the current page."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>HTML Reference | Home</title></head>\n<body>\n  <header><h1>HTML Reference</h1><nav aria-label=\"Documentation\"><a href=\"index.html\" aria-current=\"page\">Home</a> | <a href=\"syntax.html\">Syntax</a> | <a href=\"practice.html\">Practice</a></nav></header>\n  <main><h2>Start learning</h2><p>HTML describes the structure and meaning of a web page.</p><ul><li><a href=\"syntax.html\">Learn basic tags</a></li><li><a href=\"practice.html\">Practice with a self-check</a></li></ul></main>\n  <footer>Learning reference</footer>\n</body></html>\n"
            },
            {
                "name": "syntax.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>HTML Reference | Syntax</title></head>\n<body>\n  <header><h1>Syntax Reference</h1><nav aria-label=\"Documentation\"><a href=\"index.html\">Home</a> | <a href=\"syntax.html\" aria-current=\"page\">Syntax</a> | <a href=\"practice.html\">Practice</a></nav></header>\n  <main><h2>Common elements</h2><table><caption>HTML tag reference</caption><thead><tr><th scope=\"col\">Tag</th><th scope=\"col\">Purpose</th></tr></thead><tbody><tr><th scope=\"row\">h1</th><td>Page heading</td></tr><tr><th scope=\"row\">p</th><td>Paragraph</td></tr><tr><th scope=\"row\">a</th><td>Link</td></tr></tbody></table>\n  <h2>Example</h2><pre><code>&lt;h1&gt;Hello&lt;/h1&gt;\n&lt;p&gt;Learning HTML&lt;/p&gt;</code></pre></main>\n  <footer>Learning reference</footer>\n</body></html>\n"
            },
            {
                "name": "practice.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>HTML Reference | Practice</title></head>\n<body>\n  <header><h1>Practice</h1><nav aria-label=\"Documentation\"><a href=\"index.html\">Home</a> | <a href=\"syntax.html\">Syntax</a> | <a href=\"practice.html\" aria-current=\"page\">Practice</a></nav></header>\n  <main>\n    <form onsubmit=\"event.preventDefault(); document.getElementById('feedback').textContent = document.getElementById('answer').value === 'p' ? 'Correct!' : 'Review the syntax reference.';\">\n      <label for=\"answer\">Which tag represents a paragraph?</label>\n      <select id=\"answer\" required><option value=\"\">Choose</option><option value=\"h1\">h1</option><option value=\"p\">p</option><option value=\"a\">a</option></select>\n      <button>Check answer</button><p id=\"feedback\" role=\"status\"></p>\n    </form>\n  </main>\n  <footer>Learning reference</footer>\n</body></html>\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "The Home, Syntax and Practice links open three local pages. The syntax table lists three tags. Choosing p and checking the answer displays Correct!",
        "challenges": [
            "Add CSS navigation styling.",
            "Document additional HTML tags.",
            "Add a skip-to-content link."
        ]
    }
};
