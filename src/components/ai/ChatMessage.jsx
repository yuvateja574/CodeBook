import { useState } from "react";
import { Bot, User, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function CopyButton({ content }) {
    const [status, setStatus] = useState("Copy");

    async function copy() {
        try {
            await navigator.clipboard.writeText(content);
            setStatus("Copied");
        } catch {
            setStatus("Copy failed");
        }
    }

    return (
        <button className="ai-copy" onClick={copy}>
            {status === "Copied"
                ? <Check size={14} />
                : <Copy size={14} />}
            {status}
        </button>
    );
}

function CodeBlock({ children }) {
    const code = String(
        children?.props?.children ?? ""
    );

    const language = (
        children?.props?.className || ""
    ).replace("language-", "") || "Code";

    return (
        <div className="ai-code">
            <div className="ai-code-header">
                <span>{language}</span>
                <CopyButton content={code} />
            </div>

            <pre><code>{code}</code></pre>
        </div>
    );
}

export default function ChatMessage({ message }) {
    const assistant = message.role === "assistant";

    return (
        <div className={`ai-message ${message.role}`}>

            <div className="ai-avatar">
                {assistant
                    ? <Bot size={22} />
                    : <User size={22} />}
            </div>

            <div className="ai-message-body">

                <strong>
                    {assistant ? "CodeBook AI" : "You"}
                </strong>

                {assistant ? (
                    <div className="ai-markdown">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            skipHtml
                            components={{
                                pre: CodeBlock,
                                img: () => null,
                                a: ({ children }) =>
                                    <span>{children}</span>
                            }}
                        >
                            {message.content}
                        </ReactMarkdown>
                    </div>
                ) : (
                    <p className="ai-user-text">
                        {message.content}
                    </p>
                )}

                {assistant && (
                    <CopyButton content={message.content} />
                )}

            </div>
        </div>
    );
}
