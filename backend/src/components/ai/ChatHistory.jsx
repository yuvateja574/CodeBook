import {
    Plus,
    MessageSquare,
    Trash2,
    History
} from "lucide-react";

export default function ChatHistory({
    chats,
    activeChatId,
    onNewChat,
    onOpenChat,
    onDeleteChat,
    onClear,
    isLoading
}) {

    return (

        <aside className="ai-history">

            <div className="ai-history-heading">

                <History size={19} />

                <h3>Chat History</h3>

            </div>

            <button
                className="ai-new-chat"
                onClick={onNewChat}
                disabled={isLoading}
            >

                <Plus size={18} />

                New Chat

            </button>

            <div className="ai-history-list">

                {chats.length === 0 && (

                    <p className="ai-empty-history">
                        No conversations yet.
                    </p>

                )}

                {chats.map(chat => (

                    <div
                        key={chat.id}
                        className={`ai-history-item ${
                            activeChatId === chat.id
                                ? "active"
                                : ""
                        }`}
                    >

                        <button
                            className="ai-history-open"
                            disabled={isLoading}
                            onClick={() => onOpenChat(chat)}
                            title={chat.title}
                        >

                            <MessageSquare size={16} />

                            <span>{chat.title}</span>

                        </button>

                        <button
                            className="ai-delete-chat"
                            disabled={isLoading}
                            onClick={() =>
                                onDeleteChat(chat.id)
                            }
                            aria-label="Delete conversation"
                        >

                            <Trash2 size={15} />

                        </button>

                    </div>

                ))}

            </div>

            {chats.length > 0 && (

                <button
                    className="ai-clear-history"
                    disabled={isLoading}
                    onClick={onClear}
                >

                    <Trash2 size={16} />

                    Clear History

                </button>

            )}

        </aside>

    );
}