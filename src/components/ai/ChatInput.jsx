import { Send, Square } from "lucide-react";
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
    input, setInput,
    mode, setMode,
    subject, setSubject,
    loading, onSend, onStop
}) {
    return (
        <div className="ai-input-wrapper">

            <div className="ai-input-box">

                <textarea
                    value={input}
                    maxLength={20000}
                    aria-label="Message"
                    placeholder="Ask anything about programming..."
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => {
                        if (
                            e.key === "Enter" &&
                            !e.shiftKey &&
                            !e.nativeEvent.isComposing
                        ) {
                            e.preventDefault();
                            if (!loading) onSend();
                        }
                    }}
                />

                <div className="ai-toolbar">

                    <select
                        value={mode}
                        disabled={loading}
                        onChange={e => setMode(e.target.value)}
                        aria-label="Learning mode"
                    >
                        {modes.map(([id, name]) => (
                            <option key={id} value={id}>
                                {name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={subject}
                        disabled={loading}
                        onChange={e => setSubject(e.target.value)}
                        aria-label="Subject"
                    >
                        <option value="General">
                            All Subjects
                        </option>

                        {subjects.map(s => (
                            <option key={s.id} value={s.name}>
                                {s.name}
                            </option>
                        ))}
                    </select>

                    <div className="ai-spacer" />

                    {loading ? (
                        <button
                            className="ai-send ai-stop"
                            onClick={onStop}
                            aria-label="Stop response"
                        >
                            <Square size={20} />
                        </button>
                    ) : (
                        <button
                            className="ai-send"
                            onClick={onSend}
                            disabled={!input.trim()}
                            aria-label="Send message"
                        >
                            <Send size={20} />
                        </button>
                    )}

                </div>
            </div>

            <p className="ai-disclaimer">
                Messages are sent to Gemini and saved locally.
                Never share passwords or API keys.
                Verify AI-generated code.
            </p>

        </div>
    );
}
