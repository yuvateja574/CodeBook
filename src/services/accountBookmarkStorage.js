
const STORAGE_KEY = "codebook-bookmarks-v1";

export function createBookmarkService(storage) {

    if (!storage) {
        throw new Error("Account storage is required.");
    }

    function getBookmarks() {
        const bookmarks = storage.getJSON(STORAGE_KEY, []);

        if (!Array.isArray(bookmarks)) {
            throw new Error("Invalid bookmark storage.");
        }

        return bookmarks;
    }

    function saveBookmarks(bookmarks) {
        if (!Array.isArray(bookmarks)) {
            throw new Error("Invalid bookmarks.");
        }

        storage.setJSON(STORAGE_KEY, bookmarks);

        return bookmarks;
    }

    function isBookmarked(subjectId, lessonId) {
        return getBookmarks().some(
            item =>
                item.subjectId === subjectId &&
                item.lessonId === lessonId
        );
    }

    function addBookmark(subject, lesson) {
        const bookmarks = getBookmarks();

        const exists = bookmarks.some(
            item =>
                item.subjectId === subject.id &&
                item.lessonId === lesson.id
        );

        if (exists) {
            return bookmarks;
        }

        const bookmark = {
            id: crypto.randomUUID(),
            subjectId: subject.id,
            subjectName: subject.name,
            lessonId: lesson.id,
            title: lesson.title,
            chapter: lesson.category || lesson.chapter || "",
            color: subject.color || "#8b5cf6",
            createdAt: new Date().toISOString()
        };

        bookmarks.unshift(bookmark);

        return saveBookmarks(bookmarks);
    }

    function removeBookmark(subjectId, lessonId) {
        const bookmarks = getBookmarks().filter(
            item =>
                !(
                    item.subjectId === subjectId &&
                    item.lessonId === lessonId
                )
        );

        return saveBookmarks(bookmarks);
    }

    function toggleBookmark(subject, lesson) {
        if (isBookmarked(subject.id, lesson.id)) {
            removeBookmark(subject.id, lesson.id);
            return false;
        }

        addBookmark(subject, lesson);

        return true;
    }

    function searchBookmarks(query = "") {
        const text = String(query).trim().toLowerCase();

        return getBookmarks().filter(item =>
            [
                item.title,
                item.subjectName,
                item.chapter
            ].some(value =>
                String(value || "")
                    .toLowerCase()
                    .includes(text)
            )
        );
    }

    function getBookmarkStatistics() {
        const bookmarks = getBookmarks();

        return {
            total: bookmarks.length,
            subjects: new Set(
                bookmarks.map(item => item.subjectId)
            ).size
        };
    }

    return Object.freeze({
        getBookmarks,
        saveBookmarks,
        isBookmarked,
        addBookmark,
        removeBookmark,
        toggleBookmark,
        searchBookmarks,
        getBookmarkStatistics
    });
}
