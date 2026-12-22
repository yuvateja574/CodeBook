import {
    Plus, MessageSquare, Trash2, History
} from "lucide-react";

export default function ChatHistory({
    chats, activeId, loading,
    onNew, onOpen, onDelete, onClear
}) {
    return (
        <aside className="ai-history">

            <h3>
                <History size={19} />
                Chat History
            </h3>

            <button
                className="ai-new"
                onClick={onNew}
                disabled={loading}
            >
                <Plus size={18} />
                New Chat
            </button>

            <div className="ai-history-list">

                {!chats.length && (
                    <p>No conversations yet.</p>
                )}

                {chats.map(chat => (
                    <div
                        key={chat.id}
                        className={`ai-history-item ${
                            activeId === chat.id ? "active" : ""
                        }`}
                    >
                        <button
                            className="ai-history-open"
                            disabled={loading}
                            onClick={() => onOpen(chat)}
                        >
                            <MessageSquare size={16} />
                            <span>{chat.title}</span>
                        </button>

                        <button
                            className="ai-delete"
                            disabled={loading}
                            onClick={() => onDelete(chat.id)}
                            aria-label="Delete conversation"
                        >
                            <Trash2 size={15} />
                        </button>
                    </div>
                ))}

            </div>

            {!!chats.length && (
                <button
                    className="ai-clear"
                    disabled={loading}
                    onClick={onClear}
                >
                    <Trash2 size={16} />
                    Clear History
                </button>
            )}

        </aside>
    );
}
