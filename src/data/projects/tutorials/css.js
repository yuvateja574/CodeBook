// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "css-01": {
        "introduction": "Style a responsive profile card using typography, spacing and a hover effect.",
        "requirements": [
            "HTML basics",
            "CSS box model",
            "Browser"
        ],
        "explanation": [
            "Create a card with an initials avatar and descriptive text.",
            "Use padding, border radius and shadow to create a clear card.",
            "Apply font sizes and an accessible color palette.",
            "Add hover and keyboard-focus effects that respect reduced motion."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Profile Card</title><link rel=\"stylesheet\" href=\"style.css\"></head>\n<body><main><article class=\"card\"><div class=\"avatar\" aria-hidden=\"true\">A</div><h1>Alex Morgan</h1><p class=\"role\">Learning developer</p><p>Practicing Python, HTML and JavaScript with small projects.</p><a href=\"#skills\">View skills</a><ul id=\"skills\"><li>Python</li><li>HTML</li><li>CSS</li></ul></article></main></body></html>\n"
            },
            {
                "name": "style.css",
                "code": "* { box-sizing: border-box; }\nbody { margin: 0; background: #eef2ff; color: #1e293b; font: 16px/1.6 system-ui, sans-serif; }\nmain { min-height: 100vh; display: grid; place-items: center; padding: 20px; }\n.card { width: min(100%, 360px); background: white; padding: 32px; border-radius: 24px; text-align: center; box-shadow: 0 12px 40px #33415520; transition: transform .2s; }\n.card:hover { transform: translateY(-4px); }\n.avatar { width: 76px; height: 76px; display: grid; place-items: center; border-radius: 50%; margin: auto; background: #4f46e5; color: white; font-size: 36px; font-weight: 700; }\nh1 { margin-bottom: 0; font-size: 1.5rem; }\n.role { color: #475569; margin-top: 4px; }\na { display: inline-block; background: #4338ca; color: white; padding: 10px 20px; border-radius: 9px; text-decoration: none; }\na:focus-visible { outline: 3px solid #111827; outline-offset: 3px; }\nul { list-style: none; padding: 0; display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }\nli { background: #eef2ff; padding: 5px 10px; border-radius: 12px; }\n@media (prefers-reduced-motion: reduce) { .card { transition: none; } .card:hover { transform: none; } }\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "A centered white card with an initials avatar, role, skills and a focusable View skills link. The card lifts slightly on hover.",
        "challenges": [
            "Add a second card.",
            "Create a dark color theme.",
            "Use a CSS grid for a team list."
        ]
    },
    "css-02": {
        "introduction": "Build a responsive dashboard with CSS grid, flexbox and media queries.",
        "requirements": [
            "HTML sections",
            "Flexbox and Grid",
            "Media queries"
        ],
        "explanation": [
            "Create a sidebar with real section links.",
            "Create a header and summary cards.",
            "Use a responsive grid for the cards.",
            "Change the sidebar into a horizontal navigation area on narrow screens."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Study Dashboard</title><link rel=\"stylesheet\" href=\"style.css\"></head>\n<body class=\"layout\">\n  <aside><h1>Study Desk</h1><nav aria-label=\"Dashboard\"><a href=\"#overview\">Overview</a><a href=\"#tasks\">Tasks</a><a href=\"#activity\">Activity</a></nav></aside>\n  <main><header><h2>Learning dashboard</h2><p>Example learning data</p></header>\n    <section id=\"overview\" class=\"stats\"><article><h3>Lessons</h3><strong>12</strong></article><article><h3>Projects</h3><strong>3</strong></article><article><h3>Bookmarks</h3><strong>8</strong></article></section>\n    <section class=\"panel\" id=\"tasks\"><h2>Study tasks</h2><ul><li>Review arrays</li><li>Practice loops</li><li>Build a portfolio</li></ul></section>\n    <section class=\"panel\" id=\"activity\"><h2>Recent activity</h2><p>Completed a sample HTML lesson.</p></section>\n  </main>\n</body></html>\n"
            },
            {
                "name": "style.css",
                "code": "* { box-sizing: border-box; }\nbody { margin: 0; font: 16px/1.5 system-ui, sans-serif; background: #f3f5f8; color: #162034; }\n.layout { min-height: 100vh; display: grid; grid-template-columns: 215px minmax(0, 1fr); }\naside { padding: 24px; background: #19263a; color: #fff; }\naside h1 { font-size: 1.4rem; }\nnav { display: flex; flex-direction: column; gap: 12px; }\nnav a { color: white; padding: 10px; border-radius: 8px; text-decoration: none; }\nnav a:hover, nav a:focus-visible { background: #475569; }\nmain { padding: clamp(16px, 4vw, 40px); min-width: 0; }\nheader p { color: #475569; }\n.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); gap: 16px; }\narticle, .panel { background: white; border: 1px solid #dce1e9; border-radius: 16px; padding: 20px; }\narticle h3 { font-size: 1rem; margin-top: 0; }\narticle strong { color: #4338ca; font-size: 2rem; }\n.panel { margin-top: 16px; }\n@media (max-width: 700px) {\n  .layout { grid-template-columns: 1fr; }\n  aside { padding: 16px; }\n  nav { flex-direction: row; flex-wrap: wrap; }\n  nav a { padding: 8px; }\n}\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "Desktop: sidebar on the left with three overview cards. Mobile: sidebar becomes horizontal navigation and cards wrap without horizontal page scrolling.",
        "challenges": [
            "Add a responsive activity chart.",
            "Design a light/dark theme.",
            "Add an accessible skip link."
        ]
    },
    "css-03": {
        "introduction": "Create an animated, responsive landing page using reusable CSS variables and reduced-motion support.",
        "requirements": [
            "CSS variables",
            "Transitions and animations",
            "Responsive design"
        ],
        "explanation": [
            "Define colors, spacing and radius in :root.",
            "Build a responsive hero and feature grid.",
            "Animate the hero entering once and use subtle hover transitions.",
            "Respect prefers-reduced-motion and keep content visible."
        ],
        "files": [
            {
                "name": "index.html",
                "code": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Learn by Building</title><link rel=\"stylesheet\" href=\"style.css\"></head>\n<body>\n  <header><strong>BuildLab</strong><nav><a href=\"#features\">Features</a><a href=\"#start\">Get started</a></nav></header>\n  <main>\n    <section class=\"hero\"><h1>Learn by building small projects.</h1><p>Turn programming concepts into useful practice.</p><a class=\"action\" href=\"#features\">Explore features</a></section>\n    <section id=\"features\" class=\"features\"><article><h2>Learn</h2><p>Read a short lesson.</p></article><article><h2>Practice</h2><p>Try a hands-on example.</p></article><article><h2>Build</h2><p>Complete an independent project.</p></article></section>\n    <section id=\"start\"><h2>Start a project</h2><p>Choose a small problem and write your first solution.</p></section>\n  </main>\n</body></html>\n"
            },
            {
                "name": "style.css",
                "code": ":root { --bg: #0f172a; --panel: #1e293b; --text: #f8fafc; --muted: #cbd5e1; --accent: #a5b4fc; --radius: 18px; --gap: 18px; }\n* { box-sizing: border-box; }\nbody { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.6 system-ui, sans-serif; }\nheader { max-width: 1050px; margin: auto; padding: 22px; display: flex; flex-wrap: wrap; gap: var(--gap); justify-content: space-between; }\nnav { display: flex; gap: var(--gap); }\na { color: var(--accent); }\nmain { max-width: 1050px; padding: 24px; margin: auto; }\n.hero { padding: clamp(30px, 7vw, 80px) 0; animation: enter .6s ease-out both; }\n.hero h1 { font-size: clamp(2.1rem, 6vw, 4.3rem); max-width: 14ch; line-height: 1.15; }\np { color: var(--muted); }\n.action { display: inline-block; padding: 12px 20px; background: var(--accent); color: #172554; text-decoration: none; font-weight: 700; border-radius: 10px; transition: transform .2s; }\n.action:hover { transform: translateY(-3px); }\na:focus-visible { outline: 3px solid white; outline-offset: 4px; }\n.features { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,220px),1fr)); gap: var(--gap); }\narticle, #start { background: var(--panel); border-radius: var(--radius); padding: 25px; }\n#start { margin-top: var(--gap); }\n@keyframes enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n@media (prefers-reduced-motion: reduce) { .hero { animation: none; } .action { transition: none; } .action:hover { transform: none; } }\n"
            }
        ],
        "commands": [
            "Start-Process .\\index.html"
        ],
        "output": "A dark responsive hero, three feature cards and a get-started section. Reduced-motion mode displays content without animation.",
        "challenges": [
            "Add a feature illustration.",
            "Make a light theme using variables.",
            "Add a second page using the design tokens."
        ]
    }
};
