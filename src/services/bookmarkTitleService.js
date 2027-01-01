import { createBookmarkService } from "./accountBookmarkStorage.js";
import { getBookmarkKey } from "./bookmarksSyncService.js";
import { recordsEqual } from "./conflictResolutionService.js";
import { validateBookmark } from "./syncService.js";

export function renameLocalBookmark(storage, expected, input) {

    if (!validateBookmark(expected) || typeof input !== "string") {
        throw new Error("Invalid bookmark title.");
    }

    const title = input.trim();

    if (!title || title.length > 200) {
        throw new Error("Enter a title of 1 to 200 characters.");
    }

    const service = createBookmarkService(storage);
    const before = service.getBookmarks();

    const key = getBookmarkKey(expected);

    const matches = before.filter(
        b => getBookmarkKey(b) === key
    );

    if (
        matches.length !== 1 ||
        !recordsEqual(matches[0], expected)
    ) {
        throw new Error(
            "Bookmark changed. Cancel and reopen the editor."
        );
    }

    if (title === matches[0].title) {
        return before;
    }

    const next = {
        ...matches[0],
        title
    };

    if (!validateBookmark(next)) {
        throw new Error("Invalid bookmark.");
    }

    return service.saveBookmarks(
        before.map(b =>
            getBookmarkKey(b) === key ? next : b
        )
    );
}