
const STORAGE_KEY = "codebook-search-history-v1";

const MAX_HISTORY = 20;

export function createSearchHistoryService(storage) {

    if (!storage) {
        throw new Error("Account storage is required.");
    }

    function getSearchHistory() {

        try {

            const data = storage.getJSON(
                STORAGE_KEY,
                []
            );

            return Array.isArray(data)
                ? data.filter(item =>
                    typeof item === "string"
                )
                : [];

        } catch {

            return [];
        }
    }

    function saveSearchHistory(query) {

        const text = String(query ?? "")
            .trim()
            .slice(0, 200);

        if (!text) {
            return getSearchHistory();
        }

        const history = getSearchHistory().filter(
            item =>
                item.toLowerCase() !==
                text.toLowerCase()
        );

        const updated = [
            text,
            ...history
        ].slice(0, MAX_HISTORY);

        storage.setJSON(
            STORAGE_KEY,
            updated
        );

        return updated;
    }

    function removeSearchHistory(query) {

        const updated = getSearchHistory().filter(
            item => item !== query
        );

        storage.setJSON(
            STORAGE_KEY,
            updated
        );

        return updated;
    }

    function clearSearchHistory() {

        storage.removeItem(STORAGE_KEY);

        return [];
    }

    return Object.freeze({

        getSearchHistory,

        saveSearchHistory,

        removeSearchHistory,

        clearSearchHistory
    });
}
