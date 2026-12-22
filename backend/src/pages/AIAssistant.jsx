import {
    useState,
    useEffect,
    useRef
} from "react";

import {
    Bot,
    Sparkles,
    Code2,
    Bug,
    BookOpen,
    Terminal,
    GraduationCap,
    Lightbulb,
    RefreshCw
} from "lucide-react";

import ChatMessage from "../components/ai/ChatMessage";
import ChatInput from "../components/ai/ChatInput";
import ChatHistory from "../components/ai/ChatHistory";

import {
    checkAIHealth,
    streamAI
} from "../services/aiService";

import {
    getChats,
    createChat,
    saveChat,
    deleteChat,
    clearChats
} from "../services/aiStorage";

import "../styles/assistant.css";

const suggestions = [

    {
        title: "Generate Code",
        description: "Create programming examples",
        icon: Code2,
        mode: "generate",
        prompt: "Create a simple Python program using functions."
    },

    {
        title: "Debug Code",
        description: "Find and fix programming errors",
        icon: Bug,
        mode: "debug",
        prompt: "Help me debug the following code:\n"
    },

    {
        title: "Explain Concepts",
        description: "Understand difficult topics",
        icon: BookOpen,
        mode: "explain",
        prompt: "Explain object-oriented programming with examples."
    },

    {
        title: "Explain Errors",
        description: "Understand error messages",
        icon: Terminal,
        mode: "error",
        prompt: "Explain this programming error:\n"
    },

    {
        title: "Interview Prep",
        description: "Practice technical questions",
        icon: GraduationCap,
        mode: "interview",
        prompt: "Give me 5 JavaScript interview questions with answers."
    },

    {
        title: "AI Tutor",
        description: "Learn programming step by step",
        icon: Lightbulb,
        mode: "tutor",
        prompt: "Teach me data structures from the beginning."
    }

];

export default function AIAssistant() {

    const [chats, setChats] = useState([]);
    const [activeChat, setActiveChat] =
        useState(createChat);

    const [input, setInput] = useState("");
    const [mode, setMode] = useState("chat");
    const [subject, setSubject] = useState("General");

    const [isLoading, setIsLoading] = useState(false);
    const [streamingText, setStreamingText] = useState("");
    const [error, setError] = useState("");

    const [status, setStatus] = useState("Checking");
    const [model, setModel] = useState("");
    const [responseTime, setResponseTime] = useState(null);

    const bottomRef = useRef(null);
    const controllerRef = useRef(null);

    async function checkConnection() {

        try {

            setStatus("Checking");

            const health = await checkAIHealth();

            setStatus(
                health.api_configured
                    ? "Online"
                    : "API Key Missing"
            );

            setModel(health.model);

        } catch {

            setStatus("Offline");

        }
    }

    useEffect(() => {

        checkConnection();

        try {
            setChats(getChats());
        } catch (err) {
            setError(err.message);
        }

        return () => {
            controllerRef.current?.abort();
        };

    }, []);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "instant"
        });

    }, [
        activeChat.messages,
        streamingText,
        isLoading
    ]);

    function persistChat(chat) {

        setActiveChat(chat);

        try {

            saveChat(chat);
            setChats(getChats());

        } catch {

            setError(
                "Conversation could not be saved locally."
            );
        }
    }

    function handleNewChat() {

        setActiveChat(createChat());
        setInput("");
        setError("");
        setResponseTime(null);
    }

    function handleOpenChat(chat) {

        setActiveChat(chat);
        setInput("");
        setError("");
        setResponseTime(null);
    }

    function handleDeleteChat(id) {

        if (!window.confirm("Delete this conversation?")) {
            return;
        }

        try {

            setChats(deleteChat(id));

            if (activeChat.id === id) {
                handleNewChat();
            }

        } catch (err) {
            setError(err.message);
        }
    }

    function handleClearHistory() {

        if (!window.confirm("Delete all AI conversations?")) {
            return;
        }

        try {

            setChats(clearChats());
            handleNewChat();

        } catch (err) {
            setError(err.message);
        }
    }

    async function handleSend() {

        const message = input.trim();

        if (
            !message ||
            isLoading ||
            controllerRef.current
        ) {
            return;
        }

        const history = activeChat.messages
            .filter(item => !item.incomplete)
            .slice(-10)
            .map(item => ({
                role: item.role,
                content: item.content.slice(0, 20000)
            }));

        const userMessage = {

            id: crypto.randomUUID(),
            role: "user",
            content: message

        };

        const updatedChat = {

            ...activeChat,

            title: activeChat.messages.length
                ? activeChat.title
                : message.slice(0, 45),

            messages: [
                ...activeChat.messages,
                userMessage
            ]

        };

        const controller = new AbortController();

        controllerRef.current = controller;

        setInput("");
        setError("");
        setStreamingText("");
        setResponseTime(null);
        setIsLoading(true);

        persistChat(updatedChat);

        let partialResponse = "";

        const timeout = setTimeout(
            () => controller.abort(),
            120000
        );

        try {

            const answer = await streamAI({

                message,
                mode,
                subject,
                history,

                signal: controller.signal,

                onChunk: (chunk, fullText) => {

                    partialResponse = fullText;
                    setStreamingText(fullText);

                },

                onDone: data => {

                    setResponseTime(
                        data.response_time
                    );

                }

            });

            persistChat({

                ...updatedChat,

                messages: [
                    ...updatedChat.messages,
                    {
                        id: crypto.randomUUID(),
                        role: "assistant",
                        content: answer
                    }
                ]

            });

        } catch (err) {

            if (partialResponse.trim()) {

                persistChat({

                    ...updatedChat,

                    messages: [
                        ...updatedChat.messages,
                        {
                            id: crypto.randomUUID(),
                            role: "assistant",
                            content: partialResponse,
                            incomplete: true
                        }
                    ]

                });
            }

            setError(
                err.name === "AbortError"
                    ? "Response stopped or timed out."
                    : err.message
            );

        } finally {

            clearTimeout(timeout);

            setStreamingText("");
            setIsLoading(false);

            controllerRef.current = null;

        }
    }

    function handleStop() {

        controllerRef.current?.abort();

    }

    return (

        <div className="ai-page">

            <ChatHistory

                chats={chats}
                activeChatId={activeChat.id}
                onNewChat={handleNewChat}
                onOpenChat={handleOpenChat}
                onDeleteChat={handleDeleteChat}
                onClear={handleClearHistory}
                isLoading={isLoading}

            />

            <section className="ai-main">

                <header className="ai-header">

                    <div className="ai-header-icon">

                        <Bot size={28} />

                    </div>

                    <div className="ai-header-title">

                        <h1>CodeBook AI</h1>

                        <p>
                            Your programming learning assistant
                        </p>

                    </div>

                    <div className="ai-connection">

                        <span
                            className={`ai-status-dot ${
                                status === "Online"
                                    ? "online"
                                    : ""
                            }`}
                        />

                        {status}

                        <button
                            onClick={checkConnection}
                            title="Check connection"
                            aria-label="Check connection"
                        >

                            <RefreshCw size={16} />

                        </button>

                    </div>

                </header>

                <div className="ai-chat-area">

                    {activeChat.messages.length === 0 && (

                        <div className="ai-welcome">

                            <div className="ai-welcome-icon">

                                <Sparkles size={38} />

                            </div>

                            <h2>
                                What are we learning today?
                            </h2>

                            <p>
                                Explore programming, solve errors
                                and improve your coding skills.
                            </p>

                            <div className="ai-suggestions">

                                {suggestions.map(item => {

                                    const Icon = item.icon;

                                    return (

                                        <button

                                            key={item.title}

                                            className="ai-suggestion"

                                            onClick={() => {

                                                setMode(item.mode);
                                                setInput(item.prompt);

                                            }}

                                        >

                                            <Icon size={25} />

                                            <strong>
                                                {item.title}
                                            </strong>

                                            <span>
                                                {item.description}
                                            </span>

                                        </button>

                                    );

                                })}

                            </div>

                        </div>

                    )}

                    {activeChat.messages.map(message => (

                        <div key={message.id}>

                            <ChatMessage
                                message={message}
                            />

                            {message.incomplete && (

                                <p className="ai-disclaimer">
                                    Incomplete response
                                </p>

                            )}

                        </div>

                    ))}

                    {isLoading && (

                        streamingText ? (

                            <ChatMessage
                                message={{
                                    role: "assistant",
                                    content: streamingText
                                }}
                            />

                        ) : (

                            <div className="ai-thinking">

                                <Bot size={23} />

                                <span />

                                <span />

                                <span />

                                Thinking...

                            </div>

                        )

                    )}

                    {error && (

                        <div
                            className="ai-error"
                            role="alert"
                        >

                            {error}

                        </div>

                    )}

                    <div ref={bottomRef} />

                </div>

                {responseTime !== null && (

                    <div className="ai-response-time">

                        {model} · {responseTime}s

                    </div>

                )}

                <ChatInput

                    input={input}
                    setInput={setInput}
                    mode={mode}
                    setMode={setMode}
                    subject={subject}
                    setSubject={setSubject}
                    isLoading={isLoading}
                    onSend={handleSend}
                    onStop={handleStop}

                />

            </section>

        </div>

    );
}