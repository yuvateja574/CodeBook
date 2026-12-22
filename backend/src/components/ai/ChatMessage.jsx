import { useState } from "react";

import {
    Bot,
    User,
    Copy,
    Check
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function CopyButton({ content }) {

    const [copied, setCopied] = useState(false);
    const [failed, setFailed] = useState(false);

    async function copy() {

        try {

            await navigator.clipboard.writeText(
                content
            );

            setCopied(true);
            setFailed(false);

            setTimeout(
                () => setCopied(false),
                1500
            );

        } catch {
            setFailed(true);
        }
    }

    return (

        <button
            className="ai-copy-button"
            onClick={copy}
        >

            {copied
                ? <Check size={15} />
                : <Copy size={15} />
            }

            {failed
                ? "Copy failed"
                : copied
                    ? "Copied"
                    : "Copy"
            }

        </button>

    );
}

function CodeBlock({ children }) {

    const codeElement = children;

    const code = String(
        codeElement?.props?.children ?? ""
    );

    const language = (
        codeElement?.props?.className || ""
    ).replace("language-", "") || "Code";

    return (

        <div className="ai-code-block">

            <div className="ai-code-header">

                <span>{language}</span>

                <CopyButton content={code} />

            </div>

            <pre>
                <code>{code}</code>
            </pre>

        </div>

    );
}

export default function ChatMessage({
    message
}) {

    const isAI = message.role === "assistant";

    return (

        <div className={`ai-message ${
            isAI ? "assistant" : "user"
        }`}>

            <div className="ai-avatar">

                {isAI
                    ? <Bot size={22} />
                    : <User size={22} />
                }

            </div>

            <div className="ai-message-content">

                <div className="ai-message-name">

                    {isAI ? "CodeBook AI" : "You"}

                </div>

                <div className="ai-markdown">

                    {isAI ? (

                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            skipHtml
                            components={{
                                pre: CodeBlock,
                                img: () => null,
                                a: ({ children }) => (
                                    <span>{children}</span>
                                )
                            }}
                        >
                            {message.content}
                        </ReactMarkdown>

                    ) : (

                        <div className="ai-user-text">
                            {message.content}
                        </div>

                    )}

                </div>

                {isAI && message.content && (

                    <CopyButton
                        content={message.content}
                    />

                )}

            </div>

        </div>

    );
}