
import { useState } from "react";

import {
    BookOpen,
    Sparkles
} from "lucide-react";

import StaticQuiz from "./StaticQuiz";
import AIQuiz from "./AIQuiz";

import "../styles/ai-quiz.css";

export default function Quiz(props) {

    const [quizMode, setQuizMode] =
        useState("static");

    return (

        <div className="quiz-workspace">

            <div className="aiq-mode-tabs">

                <button
                    aria-pressed={quizMode === "static"}
                    className={
                        quizMode === "static"
                            ? "active"
                            : ""
                    }
                    onClick={() => setQuizMode("static")}
                >
                    <BookOpen size={19} />
                    Practice Quiz
                </button>

                <button
                    aria-pressed={quizMode === "ai"}
                    className={
                        quizMode === "ai"
                            ? "active"
                            : ""
                    }
                    onClick={() => setQuizMode("ai")}
                >
                    <Sparkles size={19} />
                    AI Quiz Generator
                </button>

            </div>

            <div hidden={quizMode !== "static"}>
                <StaticQuiz {...props} />
            </div>

            {quizMode === "ai" && <AIQuiz />}

        </div>
    );
}
