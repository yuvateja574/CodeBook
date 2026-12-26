
const STORAGE_KEY = "codebook-ai-history-v1";


// ==========================================
// CHAT VALIDATION
// ==========================================

function isValidChat(chat) {

    return chat !== null &&

        typeof chat === "object" &&

        typeof chat.id === "string" &&

        typeof chat.title === "string" &&

        Array.isArray(chat.messages) &&

        chat.messages.every(message =>

            message !== null &&

            typeof message === "object" &&

            typeof message.content === "string" &&

            ["user", "assistant"].includes(message.role)
        );
}


// ==========================================
// ACCOUNT AI STORAGE SERVICE
// ==========================================

export function createAIStorageService(storage) {

    if (
        !storage ||
        typeof storage.getItem !== "function" ||
        typeof storage.setJSON !== "function" ||
        typeof storage.removeItem !== "function"
    ) {

        throw new Error(
            "Account storage is required."
        );
    }


    // ======================================
    // GET ACCOUNT CONVERSATIONS
    // ======================================

    function getChats() {

        const raw = storage.getItem(STORAGE_KEY);

        if (raw === null) {

            return [];
        }

        const chats = JSON.parse(raw);

        if (
            !Array.isArray(chats) ||
            !chats.every(isValidChat)
        ) {

            throw new Error(
                "Invalid account chat history."
            );
        }

        return chats;
    }


    // ======================================
    // CREATE NEW CONVERSATION
    // ======================================

    function createChat() {

        return {

            id: crypto.randomUUID(),

            title: "New Conversation",

            messages: []
        };
    }


    // ======================================
    // SAVE ALL CONVERSATIONS
    // ======================================

    function saveChats(chats) {

        if (
            !Array.isArray(chats) ||
            !chats.every(isValidChat)
        ) {

            throw new Error(
                "Invalid conversation data."
            );
        }

        storage.setJSON(

            STORAGE_KEY,

            chats
        );

        return chats;
    }


    // ======================================
    // SAVE INDIVIDUAL CONVERSATION
    // ======================================

    function saveChat(chat) {

        if (!isValidChat(chat)) {

            throw new Error(
                "Invalid conversation."
            );
        }

        const chats = [

            chat,

            ...getChats().filter(

                item => item.id !== chat.id
            )
        ];

        return saveChats(chats);
    }


    // ======================================
    // GET CONVERSATION BY ID
    // ======================================

    function getChatById(id) {

        return getChats().find(

            chat => chat.id === id

        ) || null;
    }


    // ======================================
    // DELETE CONVERSATION
    // ======================================

    function deleteChat(id) {

        const chats = getChats().filter(

            chat => chat.id !== id
        );

        return saveChats(chats);
    }


    // ======================================
    // CLEAR CURRENT ACCOUNT CONVERSATIONS
    // ======================================

    function clearChats() {

        storage.removeItem(STORAGE_KEY);

        return [];
    }


    // ======================================
    // SEARCH CONVERSATIONS
    // ======================================

    function searchChats(query = "") {

        const text = String(query)
            .trim()
            .toLowerCase();

        return getChats().filter(chat =>

            chat.title.toLowerCase().includes(text) ||

            chat.messages.some(message =>

                message.content
                    .toLowerCase()
                    .includes(text)
            )
        );
    }


    // ======================================
    // CONVERSATION STATISTICS
    // ======================================

    function getChatStatistics() {

        const chats = getChats();

        const messages = chats.flatMap(

            chat => chat.messages
        );

        return {

            totalChats: chats.length,

            totalMessages: messages.length,

            userMessages: messages.filter(

                message => message.role === "user"

            ).length,

            assistantMessages: messages.filter(

                message => message.role === "assistant"

            ).length
        };
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getChats,

        createChat,

        saveChats,

        saveChat,

        getChatById,

        deleteChat,

        clearChats,

        searchChats,

        getChatStatistics
    });
}
