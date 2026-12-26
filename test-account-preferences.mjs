
import assert from "node:assert/strict";

import {
    createPreferencesStorageService,
    DEFAULT_PREFERENCES
} from "./src/services/accountPreferencesStorage.js";


// TEMPORARY STORAGE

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

const storageA = createTestStorage();

const accountA =
    createPreferencesStorageService(storageA);

const accountB =
    createPreferencesStorageService(
        createTestStorage()
    );

const guest =
    createPreferencesStorageService(
        createTestStorage()
    );


// TEST 1: DEFAULT PREFERENCES

assert.deepEqual(
    accountA.getPreferences(),
    DEFAULT_PREFERENCES
);

console.log("PASS: Default preferences");


// TEST 2: SAVE PREFERENCES

accountA.savePreferences({

    editorTheme: "vs",

    editorFontSize: 20,

    minimap: false,

    wordWrap: true

});

assert.equal(
    accountA.getPreferences().editorTheme,
    "vs"
);

assert.equal(
    accountA.getPreferences().editorFontSize,
    20
);

console.log("PASS: Save preferences");


// TEST 3: ACCOUNT ISOLATION

assert.deepEqual(
    accountB.getPreferences(),
    DEFAULT_PREFERENCES
);

console.log("PASS: Account isolation");


// TEST 4: GUEST ISOLATION

assert.deepEqual(
    guest.getPreferences(),
    DEFAULT_PREFERENCES
);

console.log("PASS: Guest isolation");


// TEST 5: PERSISTENCE

const reopened =
    createPreferencesStorageService(storageA);

assert.equal(
    reopened.getPreferences().editorFontSize,
    20
);

console.log("PASS: Preference persistence");


// TEST 6: UPDATE SINGLE PREFERENCE

accountA.updatePreference(
    "editorFontSize",
    24
);

assert.equal(
    accountA.getPreferences().editorFontSize,
    24
);

assert.equal(
    accountA.getPreferences().editorTheme,
    "vs"
);

console.log("PASS: Update single preference");


// TEST 7: INVALID FONT SIZE

accountA.updatePreference(
    "editorFontSize",
    100
);

assert.equal(
    accountA.getPreferences().editorFontSize,
    16
);

console.log("PASS: Invalid font size validation");


// TEST 8: INVALID THEME

accountA.updatePreference(
    "editorTheme",
    "unknown"
);

assert.equal(
    accountA.getPreferences().editorTheme,
    "vs-dark"
);

console.log("PASS: Invalid theme validation");


// TEST 9: BOOLEAN VALIDATION

accountA.updatePreference(
    "minimap",
    "invalid"
);

assert.equal(
    accountA.getPreferences().minimap,
    true
);

console.log("PASS: Boolean validation");


// TEST 10: UNKNOWN PREFERENCE

assert.throws(() => {

    accountA.updatePreference(
        "unknownSetting",
        true
    );

});

console.log("PASS: Reject unknown preference");


// TEST 11: SAVED PREFERENCES CHECK

assert.equal(
    accountA.hasPreferences(),
    true
);

assert.equal(
    accountB.hasPreferences(),
    false
);

console.log("PASS: Saved preferences check");


// TEST 12: RESET PREFERENCES

accountA.resetPreferences();

assert.deepEqual(
    accountA.getPreferences(),
    DEFAULT_PREFERENCES
);

assert.equal(
    accountA.hasPreferences(),
    false
);

console.log("PASS: Reset preferences");


// TEST 13: RESET ISOLATION

accountB.savePreferences({

    editorFontSize: 22

});

accountA.resetPreferences();

assert.equal(
    accountB.getPreferences().editorFontSize,
    22
);

console.log("PASS: Reset isolation");


// FINAL REPORT

console.log("\n================================");

console.log("ACCOUNT PREFERENCES TEST REPORT");

console.log("================================");

console.log("Passed: 13");

console.log("Failed: 0");

console.log("Total: 13");

console.log("================================");

console.log("All preference storage tests passed.");
