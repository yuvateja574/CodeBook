
import test from "node:test";
import assert from "node:assert/strict";

import {

    SYNC_PREFERENCES_KEY,

    DEFAULT_SYNC_PREFERENCES,

    normalizeSyncPreferences,

    createSyncPreferencesService

} from "./src/services/syncPreferencesStorage.js";

function createStorage(

    scope = "user:11111111-1111-4111-8111-111111111111",

    data = new Map()

) {

    return {

        scope,

        getItem(key) {

            return data.get(
                `${scope}:${key}`
            ) ?? null;
        },

        setJSON(key, value) {

            data.set(

                `${scope}:${key}`,

                JSON.stringify(value)
            );
        },

        removeItem(key) {

            data.delete(`${scope}:${key}`);
        }
    };
}

function createService() {

    return createSyncPreferencesService(
        createStorage()
    );
}

test("1. Automatic preview disabled by default", () => {

    assert.equal(

        DEFAULT_SYNC_PREFERENCES.automaticPreview,

        false
    );
});

test("2. Default interval is five minutes", () => {

    assert.equal(

        DEFAULT_SYNC_PREFERENCES.interval,

        300000
    );
});

test("3. Default preferences returned", () => {

    const service = createService();

    assert.deepEqual(

        service.getPreferences(),

        DEFAULT_SYNC_PREFERENCES
    );
});

test("4. Valid interval normalized", () => {

    const result = normalizeSyncPreferences({

        interval: 600000
    });

    assert.equal(result.interval, 600000);
});

test("5. Invalid interval uses default", () => {

    const result = normalizeSyncPreferences({

        interval: -100
    });

    assert.equal(result.interval, 300000);
});

test("6. Invalid preference object rejected", () => {

    assert.throws(() =>

        normalizeSyncPreferences(null)
    );
});

test("7. Save automatic preview preference", () => {

    const service = createService();

    service.savePreferences({

        automaticPreview: true
    });

    assert.equal(

        service.getPreferences().automaticPreview,

        true
    );
});

test("8. Save custom interval", () => {

    const service = createService();

    service.savePreferences({

        interval: 900000
    });

    assert.equal(

        service.getPreferences().interval,

        900000
    );
});

test("9. Update reconnect preference", () => {

    const service = createService();

    service.updatePreference(

        "checkOnReconnect",

        false
    );

    assert.equal(

        service.getPreferences().checkOnReconnect,

        false
    );
});

test("10. Update notifications preference", () => {

    const service = createService();

    service.updatePreference(

        "showNotifications",

        false
    );

    assert.equal(

        service.getPreferences().showNotifications,

        false
    );
});

test("11. Invalid interval rejected during save", () => {

    const service = createService();

    assert.throws(() =>

        service.savePreferences({

            interval: 100
        })
    );
});

test("12. Invalid boolean rejected", () => {

    const service = createService();

    assert.throws(() =>

        service.savePreferences({

            automaticPreview: "true"
        })
    );
});

test("13. Unknown preference rejected", () => {

    const service = createService();

    assert.throws(() =>

        service.updatePreference(

            "enableCloudWrites",

            true
        )
    );
});

test("14. Reset restores default preferences", () => {

    const service = createService();

    service.savePreferences({

        interval: 600000,

        automaticPreview: true
    });

    service.resetPreferences();

    assert.deepEqual(

        service.getPreferences(),

        DEFAULT_SYNC_PREFERENCES
    );
});

test("15. Guest preferences unavailable", () => {

    const service =
        createSyncPreferencesService(

            createStorage("guest")
        );

    assert.equal(service.isAvailable(), false);

    assert.throws(() =>
        service.getPreferences()
    );
});

test("16. Desktop cloud preferences unavailable", () => {

    const service =
        createSyncPreferencesService(

            createStorage("desktop")
        );

    assert.equal(service.isAvailable(), false);
});

test("17. Account preferences remain separate", () => {

    const data = new Map();

    const accountA =
        createSyncPreferencesService(

            createStorage(

                "user:11111111-1111-4111-8111-111111111111",

                data
            )
        );

    const accountB =
        createSyncPreferencesService(

            createStorage(

                "user:22222222-2222-4222-8222-222222222222",

                data
            )
        );

    accountA.savePreferences({

        interval: 600000
    });

    assert.equal(

        accountB.getPreferences().interval,

        300000
    );
});

test("18. Preferences survive service recreation", () => {

    const storage = createStorage();

    const first =
        createSyncPreferencesService(storage);

    first.savePreferences({

        interval: 900000
    });

    const second =
        createSyncPreferencesService(storage);

    assert.equal(

        second.getPreferences().interval,

        900000
    );
});

test("19. Scheduler remains disabled", () => {

    const service = createService();

    service.savePreferences({

        automaticPreview: true
    });

    const config =
        service.getSchedulerConfig();

    assert.equal(config.enabled, false);

    assert.equal(config.mode, "read-only");
});

test("20. Corrupted storage is detected", () => {

    const storage = createStorage();

    storage.setJSON(

        SYNC_PREFERENCES_KEY,

        null
    );

    const service =
        createSyncPreferencesService(storage);

    assert.throws(() =>
        service.getPreferences()
    );
});

test("21. Reset recovers corrupted preferences", () => {

    const storage = createStorage();

    storage.setJSON(

        SYNC_PREFERENCES_KEY,

        null
    );

    const service =
        createSyncPreferencesService(storage);

    service.resetPreferences();

    assert.deepEqual(

        service.getPreferences(),

        DEFAULT_SYNC_PREFERENCES
    );
});

test("22. Default preferences remain unchanged", () => {

    const service = createService();

    const preferences =
        service.getPreferences();

    preferences.interval = 100;

    assert.equal(

        DEFAULT_SYNC_PREFERENCES.interval,

        300000
    );
});
