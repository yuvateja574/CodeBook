const KEY = "codebook-ai-history-v1";

export function getChats() {
    const data = JSON.parse(
        localStorage.getItem(KEY) || "[]"
    );

    if (!Array.isArray(data)) {
        throw new Error("Invalid chat history.");
    }

    return data;
}

export function createChat() {
    return {
        id: crypto.randomUUID(),
        title: "New Conversation",
        messages: []
    };
}

export function saveChat(chat) {
    const chats = [
        chat,
        ...getChats().filter(c => c.id !== chat.id)
    ];

    localStorage.setItem(KEY, JSON.stringify(chats));

    return chats;
}

export function deleteChat(id) {
    const chats = getChats().filter(c => c.id !== id);

    localStorage.setItem(KEY, JSON.stringify(chats));

    return chats;
}

export function clearChats() {
    localStorage.removeItem(KEY);
    return [];
}
