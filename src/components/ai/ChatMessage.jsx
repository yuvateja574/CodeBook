
import { memo } from "react";

import {
    Bot,
    User
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";

const markdownPlugins = [remarkGfm];

const markdownComponents = {

    pre: CodeBlock,

    // Prevent loading external images automatically
    img: () => null,

    // Preserve existing non-clickable link behavior
    a: ({ children }) => (
        <span className="cb-markdown-link">
            {children}
        </span>
    ),

    table: ({ children }) => (

        <div className="cb-table-wrapper">

            <table>
                {children}
            </table>

        </div>
    )
};

function ChatMessage({ message }) {

    const assistant =
        message.role === "assistant";

    return (

        <div className={`ai-message ${message.role}`}>

            <div className="ai-avatar">

                {assistant
                    ? <Bot size={22} />
                    : <User size={22} />}

            </div>

            <div className="ai-message-body">

                <strong>

                    {assistant
                        ? "CodeBook AI"
                        : "You"}

                </strong>

                {assistant ? (

                    <div className="ai-markdown cb-markdown">

                        <ReactMarkdown

                            remarkPlugins={markdownPlugins}

                            skipHtml

                            components={markdownComponents}

                        >

                            {message.content}

                        </ReactMarkdown>

                    </div>

                ) : (

                    <p className="ai-user-text">

                        {message.content}

                    </p>
                )}

            </div>

        </div>
    );
}

export default memo(ChatMessage);
