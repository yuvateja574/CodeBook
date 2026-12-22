import {
    Send,
    Square
} from "lucide-react";

import { subjects } from "../../data/subjects";

const modes = [
    ["chat", "AI Chat"],
    ["explain", "Explain Code"],
    ["debug", "Debug Code"],
    ["generate", "Generate Code"],
    ["error", "Explain Error"],
    ["interview", "Interview Prep"],
    ["tutor", "AI Tutor"]
];

export default function ChatInput({
    input,
    setInput,
    mode,
    setMode,
    subject,
    setSubject,
    isLoading,
    onSend,
    onStop
}) {

    function handleKeyDown(event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
        ) {

            event.preventDefault();

            if (!isLoading && input.trim()) {
                onSend();
            }
        }
    }

    return (

        <div className="ai-input-wrapper">

            <div className="ai-input-container">

                <textarea
                    value={input}
                    onChange={event =>
                        setInput(event.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    placeholder="Ask anything about programming..."
                    rows={3}
                    maxLength={20000}
                    aria-label="Your message"
                />

                <div className="ai-input-toolbar">

                    <select
                        value={mode}
                        disabled={isLoading}
                        aria-label="Learning mode"
                        onChange={event =>
                            setMode(event.target.value)
                        }
                    >

                        {modes.map(([id, name]) => (

                            <option key={id} value={id}>
                                {name}
                            </option>

                        ))}

                    </select>

                    <select
                        value={subject}
                        disabled={isLoading}
                        aria-label="Programming subject"
                        onChange={event =>
                            setSubject(event.target.value)
                        }
                    >

                        <option value="General">
                            All Subjects
                        </option>

                        {subjects.map(item => (

                            <option
                                key={item.id}
                                value={item.name}
                            >
                                {item.name}
                            </option>

                        ))}

                    </select>

                    <div className="ai-input-spacer" />

                    {isLoading ? (

                        <button
                            className="ai-send-button stop"
                            onClick={onStop}
                            title="Stop response"
                            aria-label="Stop response"
                        >
                            <Square size={19} />
                        </button>

                    ) : (

                        <button
                            className="ai-send-button"
                            disabled={!input.trim()}
                            onClick={onSend}
                            title="Send message"
                            aria-label="Send message"
                        >
                            <Send size={19} />
                        </button>

                    )}

                </div>

            </div>

            <p className="ai-disclaimer">
                AI can make mistakes. Verify important code.
                Do not share passwords or API keys.
            </p>

        </div>

    );
}