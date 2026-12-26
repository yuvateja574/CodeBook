
import assert from "node:assert/strict";

import {
    createAIStorageService
} from "./src/services/accountAIStorage.js";


// ==========================================
// TEMPORARY STORAGE
// ==========================================

function createTestStorage() {

    const data = new Map();

    return {

        getItem(key) {

            return data.get(key) ?? null;
        },

        setJSON(key, value) {

            data.set(key, JSON.stringify(value));
        },

        removeItem(key) {

            data.delete(key);
        }
    };
}


// ==========================================
// CREATE TEST ACCOUNTS
// ==========================================

const accountA = createAIStorageService(
    createTestStorage()
);

const accountB = createAIStorageService(
    createTestStorage()
);

const guest = createAIStorageService(
    createTestStorage()
);


// ==========================================
// TEST 1: CREATE CONVERSATION
// ==========================================

const chat = accountA.createChat();

assert.ok(chat.id);

assert.equal(chat.title, "New Conversation");

assert.equal(chat.messages.length, 0);

console.log("PASS: Create conversation");


// ==========================================
// TEST 2: SAVE CONVERSATION
// ==========================================

chat.title = "Python Learning";

chat.messages = [

    {
        id: crypto.randomUUID(),
        role: "user",
        content: "Explain Python variables."
    },

    {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Variables store values."
    }
];

accountA.saveChat(chat);

assert.equal(accountA.getChats().length, 1);

console.log("PASS: Save conversation");


// ==========================================
// TEST 3: ACCOUNT ISOLATION
// ==========================================

assert.equal(accountB.getChats().length, 0);

console.log("PASS: Account isolation");


// ==========================================
// TEST 4: GUEST ISOLATION
// ==========================================

assert.equal(guest.getChats().length, 0);

console.log("PASS: Guest isolation");


// ==========================================
// TEST 5: RENAME CONVERSATION
// ==========================================

accountA.saveChat({

    ...chat,

    title: "Python Variables"
});

assert.equal(

    accountA.getChatById(chat.id).title,

    "Python Variables"
);

assert.equal(accountA.getChats().length, 1);

console.log("PASS: Rename conversation");


// ==========================================
// TEST 6: SEARCH CONVERSATIONS
// ==========================================

assert.equal(

    accountA.searchChats("python").length,

    1
);

assert.equal(

    accountA.searchChats("store values").length,

    1
);

console.log("PASS: Search conversations");


// ==========================================
// TEST 7: CHAT STATISTICS
// ==========================================

const stats = accountA.getChatStatistics();

assert.equal(stats.totalChats, 1);

assert.equal(stats.totalMessages, 2);

assert.equal(stats.userMessages, 1);

assert.equal(stats.assistantMessages, 1);

console.log("PASS: Conversation statistics");


// ==========================================
// TEST 8: INVALID CHAT VALIDATION
// ==========================================

assert.throws(() => {

    accountA.saveChat({

        id: "invalid-chat",

        title: "Invalid",

        messages: null
    });
});

console.log("PASS: Reject invalid conversation");


// ==========================================
// TEST 9: DELETE CONVERSATION
// ==========================================

accountA.deleteChat(chat.id);

assert.equal(accountA.getChats().length, 0);

console.log("PASS: Delete conversation");


// ==========================================
// TEST 10: CLEAR ACCOUNT HISTORY
// ==========================================

accountA.saveChat(accountA.createChat());

accountB.saveChat(accountB.createChat());

accountA.clearChats();

assert.equal(accountA.getChats().length, 0);

assert.equal(accountB.getChats().length, 1);

console.log("PASS: Clear history preserves other accounts");


// ==========================================
// FINAL REPORT
// ==========================================

console.log("\n================================");

console.log("ACCOUNT AI STORAGE TEST REPORT");

console.log("================================");

console.log("Passed: 10");

console.log("Failed: 0");

console.log("Total: 10");

console.log("================================");

console.log("All AI storage tests passed.");
