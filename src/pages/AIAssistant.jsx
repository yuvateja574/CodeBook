import ExportButton from "../components/export/ExportButton";
import { exportChatPDF } from "../services/pdfService";

import { useState, useEffect, useRef } from "react";

import {
    Bot, Sparkles, Code, Bug, BookOpen,
    Terminal, GraduationCap, Lightbulb, RefreshCw
} from "lucide-react";

import ChatMessage from "../components/ai/ChatMessage";
import ChatInput from "../components/ai/ChatInput";
import ChatHistory from "../components/ai/ChatHistory";

import {
    checkAIHealth, streamAI
} from "../services/aiService";

import {
    getChats, createChat, saveChat,
    deleteChat, clearChats
} from "../services/aiStorage";

import "../styles/assistant.css";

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

    const controller = useRef(null);
    const bottom = useRef(null);
    const mounted = useRef(false);

    async function checkConnection() {
        setStatus("Checking");

        try {
            const data = await checkAIHealth();

            setStatus(
                data.api_configured ? "Online" : "API Key Missing"
            );

            setModel(data.model);

        } catch {
            setStatus("Offline");
        }
    }

    useEffect(() => {
        mounted.current = true;

        checkConnection();

        try {
            setChats(getChats());
        } catch (e) {
            setError(e.message);
        }

        return () => {
            mounted.current = false;
            controller.current?.abort();
        };
    }, []);

    useEffect(() => {
        bottom.current?.scrollIntoView({
            behavior: "instant",
            block: "end"
        });
    }, [chat.messages, stream, loading]);

    function persist(updated) {
        setChat(updated);

        try {
            setChats(saveChat(updated));
        } catch {
            setError("Could not save conversation locally.");
        }
    }

    function newChat() {
        setChat(createChat());
        setInput("");
        setStream("");
        setError("");
        setTime(null);
    }

    async function send() {
        const message = input.trim();

        if (!message || controller.current) return;

        const previousChat = chat;

        const history = chat.messages
            .slice(-10)
            .map(m => ({
                role: m.role,
                content: m.content.slice(0, 20000)
            }));

        const updated = {
            ...chat,
            title: chat.messages.length
                ? chat.title
                : message.slice(0, 45),
            messages: [
                ...chat.messages,
                {
                    id: crypto.randomUUID(),
                    role: "user",
                    content: message
                }
            ]
        };

        const request = new AbortController();
        controller.current = request;

        setChat(updated);
        setLoading(true);
        setInput("");
        setError("");
        setStream("");
        setTime(null);

        const timeout = setTimeout(
            () => request.abort(), 120000
        );

        try {
            const answer = await streamAI({
                message,
                mode,
                subject,
                history,
                signal: request.signal,

                onChunk: text => {
                    if (mounted.current) setStream(text);
                },

                onDone: seconds => {
                    if (mounted.current) setTime(seconds);
                }
            });

            if (mounted.current) {
                persist({
                    ...updated,
                    messages: [
                        ...updated.messages,
                        {
                            id: crypto.randomUUID(),
                            role: "assistant",
                            content: answer
                        }
                    ]
                });
            }

        } catch (e) {
            if (mounted.current) {
                setChat(previousChat);
                setInput(message);

                setError(
                    request.signal.aborted
                        ? "Response stopped or timed out."
                        : e.message
                );
            }

        } finally {
            clearTimeout(timeout);
            controller.current = null;

            if (mounted.current) {
                setLoading(false);
                setStream("");
            }
        }
    }

    return (
        <div className="ai-page">

            <ChatHistory
                chats={chats}
                activeId={chat.id}
                loading={loading}
                onNew={newChat}
                onOpen={item => {
                    setChat(item);
                    setInput("");
                    setError("");
                    setTime(null);
                }}
                onDelete={id => {
                    if (!window.confirm("Delete this chat?")) return;

                    try {
                        setChats(deleteChat(id));
                        if (chat.id === id) newChat();
                    } catch (e) {
                        setError(e.message);
                    }
                }}
                onClear={() => {
                    if (!window.confirm("Clear all chats?")) return;

                    try {
                        setChats(clearChats());
                        newChat();
                    } catch (e) {
                        setError(e.message);
                    }
                }}
            />

            <section className="ai-main">

                <header className="ai-header">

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

                <div className="ai-chat-area">

                    {!chat.messages.length && (
                        <div className="ai-welcome">

                            <Sparkles size={42} />

                            <h2>What are we learning today?</h2>

                            <p>
                                Learn, code, debug and improve your skills.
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
                                            <Icon size={26} />
                                            <strong>{item.title}</strong>
                                            <span>{item.desc}</span>
                                        </button>
                                    );
                                })}

                            </div>
                        </div>
                    )}

                    {chat.messages.map(message => (
                        <ChatMessage
                            key={message.id}
                            message={message}
                        />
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

            </section>
        </div>
    );
}

