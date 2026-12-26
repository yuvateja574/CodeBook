import assert from "node:assert/strict";
import { createAccountStorage } from "./src/services/accountStorage.js";

const data = new Map();

globalThis.localStorage = {
    getItem: key => data.get(key) ?? null,

    setItem: (key, value) => {
        data.set(key, String(value));
    },

    removeItem: key => {
        data.delete(key);
    }
};

const userA = createAccountStorage({
    userId: "11111111-1111-4111-8111-111111111111"
});

const userB = createAccountStorage({
    userId: "22222222-2222-4222-8222-222222222222"
});

const guest = createAccountStorage();

const desktop = createAccountStorage({
    isDesktop: true
});

const key = "codebook-personal-notes-v1";

// Test 1: Save User A's notes
userA.setJSON(key, [{ title: "Python Notes" }]);

assert.equal(
    userA.getJSON(key)[0].title,
    "Python Notes"
);

console.log("PASS: User A storage");

// Test 2: User B cannot see User A's notes
assert.equal(userB.getJSON(key), null);

console.log("PASS: Account namespace isolation");

// Test 3: Save User B's notes
userB.setJSON(key, [{ title: "Java Notes" }]);

assert.equal(
    userB.getJSON(key)[0].title,
    "Java Notes"
);

assert.equal(
    userA.getJSON(key)[0].title,
    "Python Notes"
);

console.log("PASS: Independent account storage");

// Test 4: Guest storage
guest.setJSON(key, [{ title: "Guest Notes" }]);

assert.equal(
    guest.getJSON(key)[0].title,
    "Guest Notes"
);

assert.equal(
    userA.getJSON(key)[0].title,
    "Python Notes"
);

console.log("PASS: Guest storage separation");

// Test 5: Preserve desktop storage key
assert.equal(desktop.getKey(key), key);

console.log("PASS: Desktop compatibility");

// Test 6: Remove only User B's notes
userB.removeItem(key);

assert.equal(userB.getJSON(key), null);

assert.equal(
    userA.getJSON(key)[0].title,
    "Python Notes"
);

console.log("PASS: Account-specific removal");

console.log("\nAll 6 storage tests passed.");