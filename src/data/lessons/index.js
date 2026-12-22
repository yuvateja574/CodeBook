
import { pythonLessons } from "./python.js";

import { expandedPythonLessons } from "./python/index.js";

import { expandedCLessons } from "./c/index.js";

import { expandedCppLessons } from "./cpp/index.js";

import { javaLessons } from "./java.js";

import { expandedHtmlLessons } from "./html/index.js";

import { cssLessons } from "./css.js";

import { expandedJavaScriptLessons } from "./javascript/index.js";

import { expandedReactLessons } from "./react/index.js";

import { expandedSQLLessons } from "./sql/index.js";

import { expandedDSALessons } from "./dsa/index.js";

import { expandedAIMLLessons } from "./aiml/index.js";

import { expandedGitLessons } from "./git/index.js";


export const lessonLibrary = {

    python: [
        ...pythonLessons,
        ...expandedPythonLessons
    ],

    c: expandedCLessons,

    cpp: expandedCppLessons,

    java: javaLessons,

    html: expandedHtmlLessons,

    css: cssLessons,

    javascript: expandedJavaScriptLessons,

    react: expandedReactLessons,

    sql: expandedSQLLessons,

    dsa: expandedDSALessons,

    aiml: expandedAIMLLessons,

    git: expandedGitLessons

};


export function getLessons(subjectId) {

    return lessonLibrary[subjectId] || [];

}
