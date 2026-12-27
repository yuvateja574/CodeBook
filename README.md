
# CodeBook

CodeBook is a programming notebook and AI-powered
learning application built using React, Electron,
FastAPI and Gemini AI.

**Live application:** [CodeBook on Vercel](https://code-book-mqj7.vercel.app/)

## Features

- Programming library with 12 subjects
- Programming lessons and individual examples
- Personal notes
- Bookmarks
- Global search
- Quiz and practice
- Learning analytics
- AI programming assistant
- PDF export
- Local data storage
- Backup and restore

## Programming Subjects

1. Python
2. C Programming
3. C++ Programming
4. Java
5. HTML
6. CSS
7. JavaScript
8. React
9. SQL
10. Data Structures and Algorithms
11. Artificial Intelligence and Machine Learning
12. Git and GitHub

## Technology Stack

- React
- Vite
- JavaScript
- Electron
- Python
- FastAPI
- Gemini AI
- Local Storage
- jsPDF

## Frontend Installation

Requirements:

- Node.js
- npm
- Git

Install dependencies:

```bash
npm install
```

Start the web application:

```bash
npm run dev
```

Open http://localhost:5173

## Production Build

```bash
npm run build
```

## AI Backend

The AI backend requires Python and a Gemini API key.

See backend/.env.example for the environment
configuration template.

The current AI authentication workflow is designed
for the Electron desktop application. Browser AI
integration requires additional authentication setup.

Never commit API keys or private environment files.

## Desktop Application

Electron development:

```bash
npm run desktop
```

Production desktop mode:

```bash
npm run desktop:prod
```

Desktop execution requires operating system approval
where organizational security policies apply.

Standalone backend packaging is still under development.

## Testing

Validate the quiz question bank:

```bash
node tests/verify-quizzes.mjs
```

## Project Status

Version 1.0.0

CodeBook is under active development.

The programming library, notes, bookmarks, quizzes,
analytics and PDF export are implemented.

The standalone desktop installer and browser AI
authentication require further development.

## Privacy

Learning progress and personal notes are stored locally.
AI requests are sent to the configured AI provider.

## Author

Yuvateja
