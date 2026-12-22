
const STORAGE_KEY =
    "codebook-search-history-v1";

const MAX_HISTORY = 20;

export function getSearchHistory() {

    try {

        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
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

export function saveSearchHistory(query) {

    const text = String(query).trim().slice(0, 200);

    if (!text) return getSearchHistory();

    const history = getSearchHistory().filter(

        item => item.toLowerCase() !==
            text.toLowerCase()
    );

    const updated = [

        text,

        ...history

    ].slice(0, MAX_HISTORY);

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(updated)
    );

    return updated;
}

export function removeSearchHistory(query) {

    const updated = getSearchHistory().filter(

        item => item !== query
    );

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(updated)
    );

    return updated;
}

export function clearSearchHistory() {

    localStorage.removeItem(STORAGE_KEY);

    return [];
}
