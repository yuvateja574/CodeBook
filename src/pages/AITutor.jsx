
import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    GraduationCap,
    Sparkles,
    BookOpen,
    Lightbulb,
    Code,
    ArrowRight,
    Plus,
    Trash2,
    Send,
    Square,
    History,
    ClipboardList
} from "lucide-react";

import ChatMessage from "../components/ai/ChatMessage";

import {
    askTutor,
    tutorSubjects,
    tutorLevels,
    tutorStyles
} from "../services/aiTutorService";

import { useTutorStorage } from "../hooks/useTutorStorage.js";

import "../styles/ai-tutor.css";

const quickActions = [
    {
        label: "Give me a hint",
        action: "hint",
        icon: Lightbulb
    },
    {
        label: "Another example",
        action: "example",
        icon: Code
    },
    {
        label: "Explain simply",
        action: "simplify",
        icon: BookOpen
    },
    {
        label: "Next concept",
        action: "next",
        icon: ArrowRight
    },
    {
        label: "Learning summary",
        action: "summary",
        icon: ClipboardList
    }
];

const actionMessages = {
    start: "Start teaching this topic.",
    hint: "Give me a hint.",
    example: "Show another practical example.",
    simplify: "Explain this concept more simply.",
    next: "Teach me the next concept.",
    summary: "Summarize my learning session."
};

export default function AITutor() {

    const {
        getTutorSessions,
        createTutorSession,
        saveTutorSession,
        deleteTutorSession
    } = useTutorStorage();

    const [subject, setSubject] = useState("Python");

    const [topic, setTopic] = useState(
        "Object-Oriented Programming"
    );

    const [level, setLevel] = useState("Beginner");

    const [style, setStyle] = useState("Step-by-step");

    const [sessions, setSessions] = useState(
        getTutorSessions
    );

    const [session, setSession] = useState(null);

    const [input, setInput] = useState("");

    const [stream, setStream] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [responseTime, setResponseTime] =
        useState(null);

    const controller = useRef(null);

    const mounted = useRef(false);

    const chatArea = useRef(null);

    const bottom = useRef(null);

    const followScroll = useRef(true);

    useEffect(() => {

        mounted.current = true;

        return () => {

            mounted.current = false;

            controller.current?.abort();
        };

    }, []);

    useEffect(() => {

        if (followScroll.current) {

            bottom.current?.scrollIntoView({
                block: "end",
                behavior: "instant"
            });
        }

    }, [session, stream, loading]);

    function handleScroll() {

        const element = chatArea.current;

        if (!element) return;

        followScroll.current =
            element.scrollHeight -
            element.scrollTop -
            element.clientHeight < 100;
    }

    function persist(updated) {

        setSession(updated);

        try {

            setSessions(
                saveTutorSession(updated)
            );

        } catch {

            setError(
                "Session could not be saved. Local storage may be full."
            );
        }
    }

    async function generateResponse(
        baseSession,
        action,
        message = ""
    ) {

        if (controller.current) return;

        const request = new AbortController();

        controller.current = request;

        const previousSession = baseSession;

        const userMessage = {
            id: crypto.randomUUID(),
            role: "user",
            content:
                action === "answer"
                    ? message
                    : actionMessages[action]
        };

        const updated = {
            ...baseSession,
            messages: [
                ...baseSession.messages,
                userMessage
            ]
        };

        setSession(updated);
        setLoading(true);
        setError("");
        setStream("");
        setInput("");
        setResponseTime(null);

        followScroll.current = true;

        const timeout = setTimeout(
            () => request.abort(),
            120000
        );

        try {

            const response = await askTutor({

                configuration:
                    baseSession.configuration,

                messages:
                    baseSession.messages,

                action,

                message,

                signal: request.signal,

                onChunk: text => {

                    if (mounted.current) {
                        setStream(text);
                    }
                },

                onDone: time => {

                    if (mounted.current) {
                        setResponseTime(time);
                    }
                }
            });

            request.signal.throwIfAborted();

            if (!mounted.current) return;

            const completed = {

                ...updated,

                interactions:
                    (updated.interactions || 0) +
                    (action === "answer" ? 1 : 0),

                messages: [

                    ...updated.messages,

                    {
                        id: crypto.randomUUID(),
                        role: "assistant",
                        content: response
                    }
                ]
            };

            persist(completed);

        } catch (err) {

            if (!mounted.current) return;

            setSession(previousSession);

            if (action === "answer") {
                setInput(message);
            }

            setError(
                request.signal.aborted
                    ? "Tutor response stopped or timed out."
                    : err.message || "Unable to load tutor response."
            );

        } finally {

            clearTimeout(timeout);

            if (controller.current === request) {

                controller.current = null;

                if (mounted.current) {

                    setLoading(false);
                    setStream("");
                }
            }
        }
    }

    
function startLearning() {

    if (!topic.trim() || controller.current) {
        return;
    }

    const configuration = {
        subject,
        topic: topic.trim(),
        level,
        style
    };

    try {

        const newSession =
            createTutorSession(configuration);

        // Save before requesting an AI response
        const updatedSessions =
            saveTutorSession(newSession);

        setSessions(updatedSessions);

        setSession(newSession);

        setError("");

        generateResponse(
            newSession,
            "start"
        );

    } catch (err) {

        setError(
            err.message || "Unable to create learning session."
        );
    }
}


    function sendAnswer(event) {

        event?.preventDefault();

        const message = input.trim();

        if (
            !message ||
            !session ||
            controller.current
        ) return;

        generateResponse(
            session,
            "answer",
            message
        );
    }

    function runAction(action) {

        if (!session || controller.current) {
            return;
        }

        if (
            input.trim() &&
            !window.confirm(
                "Discard your unsent message?"
            )
        ) return;

        generateResponse(session, action);
    }

    function newSession() {

        if (controller.current) return;

        setSession(null);
        setInput("");
        setError("");
        setStream("");
        setResponseTime(null);
    }

    function openSession(item) {

        if (controller.current) return;

        setSession(item);
        setInput("");
        setError("");
        setStream("");
        setResponseTime(null);

        followScroll.current = true;
    }

    function removeSession(id) {

        if (controller.current) return;

        if (!window.confirm(
            "Delete this learning session?"
        )) return;

        try {

            setSessions(
                deleteTutorSession(id)
            );

            if (session?.id === id) {
                newSession();
            }

        } catch {

            setError("Unable to delete session.");
        }
    }

    return (

        <div className="tutor-page">

            <aside className="tutor-history">

                <div className="tutor-history-title">

                    <History size={20} />

                    <h3>Learning Sessions</h3>

                </div>

                <button
                    className="tutor-primary"
                    onClick={newSession}
                    disabled={loading}
                >
                    <Plus size={18} />
                    New Session
                </button>

                <div className="tutor-history-list">

                    {sessions.length === 0 && (

                        <p className="tutor-muted">
                            No saved sessions yet.
                        </p>
                    )}

                    {sessions.map(item => (

                        <div
                            key={item.id}
                            className={
                                "tutor-history-item " +
                                (
                                    session?.id === item.id
                                        ? "active"
                                        : ""
                                )
                            }
                        >

                            <button
                                className="tutor-history-open"
                                disabled={loading}
                                onClick={() => openSession(item)}
                            >

                                <strong>{item.title}</strong>

                                <small>
                                    {item.configuration.level}
                                </small>

                            </button>

                            <button
                                className="tutor-delete"
                                title="Delete session"
                                aria-label={`Delete ${item.title}`}
                                disabled={loading}
                                onClick={() =>
                                    removeSession(item.id)
                                }
                            >
                                <Trash2 size={16} />
                            </button>

                        </div>
                    ))}

                </div>

            </aside>

            <main className="tutor-main">

                <header className="tutor-header">

                    <div className="tutor-logo">
                        <GraduationCap size={30} />
                    </div>

                    <div>

                        <h1>CodeBook Programming Tutor</h1>

                        <p>
                            Personalized programming learning
                        </p>

                    </div>

                </header>

                {!session ? (

                    <div className="tutor-setup">

                        <div className="tutor-welcome">

                            <GraduationCap size={48} />

                            <h2>Start Learning</h2>

                            <p>
                                Choose a topic and learn
                                at your own pace.
                            </p>

                        </div>

                        <label htmlFor="tutor-subject">
                            Programming Subject
                        </label>

                        <select
                            id="tutor-subject"
                            value={subject}
                            onChange={event =>
                                setSubject(event.target.value)
                            }
                        >

                            {tutorSubjects.map(item => (

                                <option key={item}>
                                    {item}
                                </option>
                            ))}

                        </select>

                        <label htmlFor="tutor-topic">
                            Learning Topic
                        </label>

                        <input
                            id="tutor-topic"
                            value={topic}
                            maxLength={150}
                            onChange={event =>
                                setTopic(event.target.value)
                            }
                            placeholder="Enter a programming topic"
                        />

                        <label>Knowledge Level</label>

                        <div className="tutor-levels">

                            {tutorLevels.map(item => (

                                <button
                                    key={item}
                                    aria-pressed={level === item}
                                    className={
                                        level === item
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => setLevel(item)}
                                >
                                    {item}
                                </button>
                            ))}

                        </div>

                        <label htmlFor="tutor-style">
                            Teaching Style
                        </label>

                        <select
                            id="tutor-style"
                            value={style}
                            onChange={event =>
                                setStyle(event.target.value)
                            }
                        >

                            {tutorStyles.map(item => (

                                <option key={item}>
                                    {item}
                                </option>
                            ))}

                        </select>

                        {error && (

                            <div
                                className="tutor-error"
                                role="alert"
                            >
                                {error}
                            </div>
                        )}

                        <button
                            className="tutor-primary"
                            disabled={loading || !topic.trim()}
                            onClick={startLearning}
                        >
                            <Sparkles size={20} />
                            Start Learning
                        </button>

                    </div>

                ) : (

                    <>

                        <div className="tutor-session-info">

                            <div>

                                <strong>
                                    {session.configuration.subject}
                                    {" — "}
                                    {session.configuration.topic}
                                </strong>

                                <p>
                                    {session.configuration.level}
                                    {" · "}
                                    {session.configuration.style}
                                </p>

                            </div>

                            <div className="tutor-interactions">

                                <strong>
                                    {session.interactions || 0}
                                </strong>

                                <small>Responses</small>

                            </div>

                        </div>

                        <div
                            className="tutor-chat"
                            ref={chatArea}
                            onScroll={handleScroll}
                        >

                            {session.messages.map(message => (

                                <ChatMessage
                                    key={message.id}
                                    message={message}
                                />
                            ))}

                            {loading && stream && (

                                <ChatMessage
                                    message={{
                                        role: "assistant",
                                        content: stream
                                    }}
                                />
                            )}

                            {loading && !stream && (

                                <div
                                    className="tutor-thinking"
                                    role="status"
                                >
                                    <span />
                                    <span />
                                    <span />

                                    Preparing your lesson...
                                </div>
                            )}

                            {error && (

                                <div
                                    className="tutor-error"
                                    role="alert"
                                >
                                    {error}
                                </div>
                            )}

                            <div ref={bottom} />

                        </div>

                        <div className="tutor-actions">

{session.messages.length === 0 && (

    <button
        disabled={loading}
        onClick={() =>
            generateResponse(session, "start")
        }
    >
        <Sparkles size={16} />

        Retry Learning

    </button>

)}


                            {quickActions.map(item => {

                                const Icon = item.icon;

                                return (

                                    <button
                                        key={item.action}
                                        disabled={loading}
                                        onClick={() =>
                                            runAction(item.action)
                                        }
                                    >
                                        <Icon size={16} />
                                        {item.label}
                                    </button>
                                );
                            })}

                        </div>

                        <form
                            className="tutor-input"
                            onSubmit={sendAnswer}
                        >

                            <textarea
                                value={input}
                                disabled={loading}
                                maxLength={5000}
                                placeholder="Answer the question or ask a doubt..."
                                aria-label="Your response to the tutor"
                                onChange={event =>
                                    setInput(event.target.value)
                                }
                                onKeyDown={event => {

                                    if (
                                        event.key === "Enter" &&
                                        !event.shiftKey &&
                                        !event.nativeEvent.isComposing
                                    ) {

                                        event.preventDefault();

                                        sendAnswer();
                                    }
                                }}
                            />

                            {loading ? (

                                <button
                                    type="button"
                                    className="tutor-stop"
                                    onClick={() =>
                                        controller.current?.abort()
                                    }
                                >
                                    <Square size={18} />
                                    Stop
                                </button>

                            ) : (

                                <button
                                    type="submit"
                                    className="tutor-primary"
                                    disabled={!input.trim()}
                                >
                                    <Send size={18} />
                                    Send
                                </button>
                            )}

                        </form>

                        {responseTime !== null && (

                            <div className="tutor-response-time">

                                Response time: {responseTime}s

                            </div>
                        )}

                    </>
                )}

                <footer className="tutor-footer">

                    AI-generated explanations may contain mistakes.
                    Verify important concepts with your lessons.

                </footer>

            </main>

        </div>
    );
}

