
import { useState, useEffect, useRef } from "react";

import {
    Bot,
    Sparkles,
    Code,
    Bug,
    BookOpen,
    Terminal,
    GraduationCap,
    Lightbulb,
    RefreshCw,
    Plus,
    Search,
    Pencil,
    Trash2,
    PanelLeftClose,
    PanelLeftOpen,
    MessageSquare,
    Copy
} from "lucide-react";

import ExportButton from "../components/export/ExportButton";
import { exportChatPDF } from "../services/pdfService";

import ChatMessage from "../components/ai/ChatMessage";
import ChatInput from "../components/ai/ChatInput";

import {
    checkAIHealth,
    streamAI
} from "../services/aiService";

import { useAIStorage } from "../hooks/useAIStorage.js";

import "../styles/assistant.css";
import "../styles/assistant-modern.css";

const suggestions = [
    {
        title: "Generate Code",
        desc: "Create programming examples",
        icon: Code,
        mode: "generate",
        prompt: "Write a simple Python program using functions."
    },
    {
        title: "Debug Code",
        desc: "Find and fix errors",
        icon: Bug,
        mode: "debug",
        prompt: "Help me debug this code:\n"
    },
    {
        title: "Explain Concepts",
        desc: "Understand difficult topics",
        icon: BookOpen,
        mode: "explain",
        prompt: "Explain object-oriented programming."
    },
    {
        title: "Explain Errors",
        desc: "Understand error messages",
        icon: Terminal,
        mode: "error",
        prompt: "Explain this programming error:\n"
    },
    {
        title: "Interview Prep",
        desc: "Practice technical questions",
        icon: GraduationCap,
        mode: "interview",
        prompt: "Give me five JavaScript interview questions."
    },
    {
        title: "AI Tutor",
        desc: "Learn step by step",
        icon: Lightbulb,
        mode: "tutor",
        prompt: "Teach me Python from the beginning."
    }
];

export default function AIAssistant() {

    const {
        getChats,
        createChat,
        saveChat,
        deleteChat,
        clearChats
    } = useAIStorage();

    const [chats, setChats] = useState([]);
    const [chat, setChat] = useState(createChat);

    const [input, setInput] = useState("");
    const [mode, setMode] = useState("chat");
    const [subject, setSubject] = useState("General");

    const [loading, setLoading] = useState(false);
    const [stream, setStream] = useState("");
    const [error, setError] = useState("");

    const [status, setStatus] = useState("Checking");
    const [model, setModel] = useState("");
    const [time, setTime] = useState(null);

    const [historyOpen, setHistoryOpen] = useState(true);
    const [historySearch, setHistorySearch] = useState("");
    const [copiedId, setCopiedId] = useState(null);

    const controller = useRef(null);
    const mounted = useRef(false);
    const bottom = useRef(null);
    const chatArea = useRef(null);
    const followScroll = useRef(true);
    const copyTimer = useRef(null);

    async function checkConnection() {

        setStatus("Checking");

        try {

            const data = await checkAIHealth();

            if (!mounted.current) return;

            setStatus(
                data.api_configured
                    ? "Online"
                    : "API Key Missing"
            );

            setModel(data.model || "");

        } catch {

            if (mounted.current) {
                setStatus("Offline");
            }
        }
    }

    useEffect(() => {

        mounted.current = true;

        checkConnection();

        try {
            setChats(getChats());
        } catch {
            setError("Unable to load saved conversations.");
        }

        return () => {

            mounted.current = false;

            controller.current?.abort();

            clearTimeout(copyTimer.current);
        };

    }, []);

    useEffect(() => {

        if (followScroll.current) {

            bottom.current?.scrollIntoView({
                behavior: "instant",
                block: "end"
            });
        }

    }, [chat.messages, stream, loading]);

    function handleScroll() {

        const element = chatArea.current;

        if (!element) return;

        followScroll.current =
            element.scrollHeight -
            element.scrollTop -
            element.clientHeight < 100;
    }

    function persist(updated) {

        setChat(updated);

        try {
            setChats(saveChat(updated));
        } catch {
            setError("Unable to save conversation locally.");
        }
    }

    function newChat() {

        if (controller.current) return;

        followScroll.current = true;

        setChat(createChat());
        setInput("");
        setStream("");
        setError("");
        setTime(null);
    }

    function openChat(item) {

        if (controller.current) return;

        followScroll.current = true;

        setChat(item);
        setInput("");
        setStream("");
        setError("");
        setTime(null);
    }

    function renameChat(item) {

        if (controller.current) return;

        const name = window.prompt(
            "Enter conversation name:",
            item.title
        );

        if (!name?.trim()) return;

        const updated = {
            ...item,
            title: name.trim().slice(0, 80)
        };

        try {

            setChats(saveChat(updated));

            if (chat.id === item.id) {
                setChat(updated);
            }

        } catch {
            setError("Unable to rename conversation.");
        }
    }

    function removeChat(id) {

        if (controller.current) return;

        if (!window.confirm("Delete this conversation?")) {
            return;
        }

        try {

            setChats(deleteChat(id));

            if (chat.id === id) {
                newChat();
            }

        } catch {
            setError("Unable to delete conversation.");
        }
    }

    function removeAllChats() {

        if (controller.current) return;

        if (!window.confirm("Delete all conversations?")) {
            return;
        }

        try {

            setChats(clearChats());

            newChat();

        } catch {
            setError("Unable to clear conversations.");
        }
    }

    async function copyResponse(message) {

        try {

            await navigator.clipboard.writeText(
                message.content
            );

            setCopiedId(message.id);

            clearTimeout(copyTimer.current);

            copyTimer.current = setTimeout(() => {
                setCopiedId(null);
            }, 1800);

        } catch {
            setError("Unable to copy response.");
        }
    }

    async function generateResponse(
        message,
        baseChat,
        selectedMode,
        selectedSubject
    ) {

        if (controller.current || !message.trim()) {
            return;
        }

        if (message.length > 20000) {
            setError("Message is too long.");
            return;
        }

        const previousChat = chat;

        const history = baseChat.messages
            .slice(-10)
            .map(item => ({
                role: item.role,
                content: item.content.slice(0, 20000)
            }));

        const updated = {
            ...baseChat,

            title: baseChat.messages.length
                ? baseChat.title
                : message.slice(0, 45),

            messages: [
                ...baseChat.messages,
                {
                    id: crypto.randomUUID(),
                    role: "user",
                    content: message,
                    mode: selectedMode,
                    subject: selectedSubject
                }
            ]
        };

        const request = new AbortController();

        controller.current = request;

        followScroll.current = true;

        setChat(updated);
        setLoading(true);
        setInput("");
        setStream("");
        setError("");
        setTime(null);

        let responseTime = null;

        const timeout = setTimeout(
            () => request.abort(),
            120000
        );

        try {

            const answer = await streamAI({

                message,

                mode: selectedMode,

                subject: selectedSubject,

                history,

                signal: request.signal,

                onChunk: text => {

                    if (
                        mounted.current &&
                        !request.signal.aborted
                    ) {
                        setStream(text);
                    }
                },

                onDone: seconds => {

                    responseTime = seconds;

                    if (mounted.current) {
                        setTime(seconds);
                    }
                }
            });

            request.signal.throwIfAborted();

            if (mounted.current) {

                persist({
                    ...updated,

                    messages: [
                        ...updated.messages,
                        {
                            id: crypto.randomUUID(),
                            role: "assistant",
                            content: answer,
                            responseTime
                        }
                    ]
                });
            }

        } catch (err) {

            if (mounted.current) {

                setChat(previousChat);

                setInput(message);

                setError(
                    request.signal.aborted
                        ? "Response stopped or timed out."
                        : err.message || "AI request failed."
                );
            }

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

    function send() {

        return generateResponse(
            input.trim(),
            chat,
            mode,
            subject
        );
    }

    function regenerate() {

        if (controller.current) return;

        const messages = chat.messages;

        let index = messages.length - 1;

        while (
            index >= 0 &&
            messages[index].role !== "user"
        ) {
            index--;
        }

        if (index < 0) return;

        const previous = messages[index];

        const baseChat = {
            ...chat,
            messages: messages.slice(0, index)
        };

        return generateResponse(
            previous.content,
            baseChat,
            previous.mode || mode,
            previous.subject || subject
        );
    }

    const filteredChats = chats.filter(item =>

        (item.title || "New conversation")
            .toLowerCase()
            .includes(historySearch.toLowerCase())
    );

    return (

        <div className="ai-page modern-ai">

            {historyOpen && (

                <aside className="modern-ai-history">

                    <div className="modern-history-heading">

                        <MessageSquare size={19} />

                        <strong>Conversations</strong>

                        <button
                            title="Hide history"
                            aria-label="Hide history"
                            onClick={() => setHistoryOpen(false)}
                        >
                            <PanelLeftClose size={18} />
                        </button>

                    </div>

                    <button
                        className="modern-new-chat"
                        onClick={newChat}
                        disabled={loading}
                    >
                        <Plus size={19} />
                        New Chat
                    </button>

                    <div className="modern-chat-search">

                        <Search size={17} />

                        <input
                            placeholder="Search conversations"
                            aria-label="Search conversations"
                            value={historySearch}
                            onChange={event =>
                                setHistorySearch(event.target.value)
                            }
                        />

                    </div>

                    <div className="modern-history-label">
                        RECENT CHATS
                    </div>

                    <div className="modern-history-list">

                        {filteredChats.map(item => (

                            <div
                                key={item.id}
                                className={
                                    "modern-history-item " +
                                    (chat.id === item.id
                                        ? "selected"
                                        : "")
                                }
                            >

                                <button
                                    className="modern-chat-title"
                                    disabled={loading}
                                    onClick={() => openChat(item)}
                                    title={item.title}
                                >
                                    <MessageSquare size={16} />
                                    <span>
                                        {item.title || "New conversation"}
                                    </span>
                                </button>

                                <button
                                    title="Rename conversation"
                                    aria-label="Rename conversation"
                                    disabled={loading}
                                    onClick={() => renameChat(item)}
                                >
                                    <Pencil size={14} />
                                </button>

                                <button
                                    title="Delete conversation"
                                    aria-label="Delete conversation"
                                    disabled={loading}
                                    onClick={() => removeChat(item.id)}
                                >
                                    <Trash2 size={14} />
                                </button>

                            </div>
                        ))}

                        {!filteredChats.length && (
                            <p className="modern-history-empty">
                                No conversations found.
                            </p>
                        )}

                    </div>

                    <button
                        className="modern-clear-chats"
                        disabled={loading || !chats.length}
                        onClick={removeAllChats}
                    >
                        <Trash2 size={16} />
                        Clear History
                    </button>

                </aside>
            )}

            <section className="ai-main">

                <header className="ai-header">

                    {!historyOpen && (

                        <button
                            className="modern-icon-button"
                            title="Show history"
                            aria-label="Show history"
                            onClick={() => setHistoryOpen(true)}
                        >
                            <PanelLeftOpen size={21} />
                        </button>
                    )}

                    <div className="ai-logo">
                        <Bot size={30} />
                    </div>

                    <div className="ai-heading">
                        <h1>CodeBook AI</h1>
                        <p>Programming Learning Assistant</p>
                    </div>

                    <ExportButton
                        label="Export Chat"
                        disabled={loading || !chat.messages.length}
                        onExport={() => exportChatPDF(chat)}
                    />

                    <div className="ai-status">

                        <span className={
                            status === "Online"
                                ? "ai-online"
                                : "ai-offline"
                        } />

                        {status}

                        <button
                            onClick={checkConnection}
                            aria-label="Check connection"
                        >
                            <RefreshCw size={16} />
                        </button>

                    </div>

                </header>

                <div
                    className="ai-chat-area"
                    ref={chatArea}
                    onScroll={handleScroll}
                >

                    {!chat.messages.length && (

                        <div className="ai-welcome">

                            <div className="modern-welcome-icon">
                                <Sparkles size={38} />
                            </div>

                            <h2>What are we learning today?</h2>

                            <p>
                                Learn, code, debug and improve
                                your programming skills.
                            </p>

                            <div className="ai-suggestions">

                                {suggestions.map(item => {

                                    const Icon = item.icon;

                                    return (

                                        <button
                                            key={item.title}
                                            onClick={() => {
                                                setMode(item.mode);
                                                setInput(item.prompt);
                                            }}
                                        >
                                            <Icon size={25} />
                                            <strong>{item.title}</strong>
                                            <span>{item.desc}</span>
                                        </button>
                                    );
                                })}

                            </div>

                        </div>
                    )}

                    {chat.messages.map((message, index) => (

                        <div
                            className="modern-message-wrapper"
                            key={message.id}
                        >

                            <ChatMessage message={message} />

                            {message.role === "assistant" && (

                                <div className="modern-message-actions">

                                    <button
                                        onClick={() =>
                                            copyResponse(message)
                                        }
                                    >
                                        <Copy size={15} />
                                        {copiedId === message.id
                                            ? "Copied!"
                                            : "Copy"}
                                    </button>

                                    {index === chat.messages.length - 1 && (
                                        <button
                                            disabled={loading}
                                            onClick={regenerate}
                                        >
                                            <RefreshCw size={15} />
                                            Regenerate
                                        </button>
                                    )}

                                    {message.responseTime != null && (
                                        <span>
                                            {message.responseTime}s
                                        </span>
                                    )}

                                </div>
                            )}

                        </div>
                    ))}

                    {loading && (

                        stream ? (

                            <ChatMessage
                                message={{
                                    role: "assistant",
                                    content: stream
                                }}
                            />

                        ) : (

                            <div className="ai-thinking">

                                <Bot size={22} />

                                <span className="modern-thinking-dots">
                                    <i />
                                    <i />
                                    <i />
                                </span>

                                CodeBook AI is thinking...

                            </div>
                        )
                    )}

                    {error && (

                        <div className="ai-error" role="alert">
                            {error}
                        </div>
                    )}

                    <div ref={bottom} />

                </div>

                {time !== null && (

                    <div className="ai-time">
                        {model} | {time}s
                    </div>
                )}

                <ChatInput
                    input={input}
                    setInput={setInput}
                    mode={mode}
                    setMode={setMode}
                    subject={subject}
                    setSubject={setSubject}
                    loading={loading}
                    onSend={send}
                    onStop={() => controller.current?.abort()}
                />

                <div className="modern-ai-footer">
                    AI can make mistakes. Verify important code
                    and explanations.
                </div>

            </section>

        </div>
    );
}

