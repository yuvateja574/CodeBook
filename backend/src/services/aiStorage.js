const STORAGE_KEY = "codebook-ai-history-v1";

export function getChats() {

    const chats = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(chats)) {
        throw new Error("Invalid chat history.");
    }

    return chats;
}

export function saveChats(chats) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(chats)
    );

    return chats;
}

export function createChat() {

    return {
        id: crypto.randomUUID(),
        title: "New Conversation",
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
}

export function saveChat(chat) {

    const chats = getChats();

    const updatedChat = {
        ...chat,
        updatedAt: new Date().toISOString()
    };

    const updated = [
        updatedChat,
        ...chats.filter(
            item => item.id !== chat.id
        )
    ];

    saveChats(updated);

    return updatedChat;
}

export function deleteChat(id) {

    return saveChats(
        getChats().filter(
            chat => chat.id !== id
        )
    );
}

export function clearChats() {
    return saveChats([]);
}