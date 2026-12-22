const STORAGE_KEY = "codebook-bookmarks-v1";

// Retrieve bookmarks
export function getBookmarks() {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const bookmarks = JSON.parse(stored);

    if (!Array.isArray(bookmarks)) {
        throw new Error("Invalid bookmark storage.");
    }

    return bookmarks;
}

// Save bookmarks
export function saveBookmarks(bookmarks) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bookmarks)
    );

    return bookmarks;
}

// Check bookmark
export function isBookmarked(subjectId, lessonId) {
    return getBookmarks().some(
        item =>
            item.subjectId === subjectId &&
            item.lessonId === lessonId
    );
}

// Add bookmark
export function addBookmark(subject, lesson) {
    const bookmarks = getBookmarks();

    if (isBookmarked(subject.id, lesson.id)) {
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

// Remove bookmark
export function removeBookmark(subjectId, lessonId) {
    const bookmarks = getBookmarks().filter(
        item =>
            !(
                item.subjectId === subjectId &&
                item.lessonId === lessonId
            )
    );

    return saveBookmarks(bookmarks);
}

// Toggle bookmark
export function toggleBookmark(subject, lesson) {
    if (isBookmarked(subject.id, lesson.id)) {
        removeBookmark(subject.id, lesson.id);

        return false;
    }

    addBookmark(subject, lesson);

    return true;
}

// Search bookmarks
export function searchBookmarks(query = "") {
    const text = query.trim().toLowerCase();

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

// Bookmark statistics
export function getBookmarkStatistics() {
    const bookmarks = getBookmarks();

    return {
        total: bookmarks.length,
        subjects: new Set(
            bookmarks.map(item => item.subjectId)
        ).size
    };
}