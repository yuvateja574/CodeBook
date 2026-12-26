
import {
    createNotesService
} from "./accountNotesStorage.js";

import {
    createBookmarkService
} from "./accountBookmarkStorage.js";

import {
    createProgressService
} from "./accountProgressStorage.js";

export const SYNC_TABLES = Object.freeze({
    notes: "codebook_notes",
    bookmarks: "codebook_bookmarks",
    progress: "codebook_progress"
});

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isRecord(value) {

    return value !== null &&
        typeof value === "object" &&
        !Array.isArray(value);
}

function isText(value, maxLength) {

    return typeof value === "string" &&
        value.length > 0 &&
        value.length <= maxLength;
}

function jsonSize(value) {

    return new TextEncoder()
        .encode(JSON.stringify(value))
        .length;
}

// Validate personal notes

export function validateNote(note) {

    return isRecord(note) &&
        typeof note.id === "string" &&
        UUID_PATTERN.test(note.id) &&
        typeof note.title === "string" &&
        typeof note.content === "string" &&
        typeof note.code === "string" &&
        typeof note.subject === "string" &&
        typeof note.color === "string" &&
        typeof note.pinned === "boolean" &&
        jsonSize(note) <= 262144;
}

// Validate bookmarks

export function validateBookmark(bookmark) {

    return isRecord(bookmark) &&
        isText(bookmark.subjectId, 100) &&
        isText(bookmark.lessonId, 200) &&
        typeof bookmark.title === "string" &&
        jsonSize(bookmark) <= 16384;
}

// Validate lesson progress

export function validateProgress(lessonId) {

    return isText(lessonId, 200);
}

// Create account-specific sync service

export function createSyncService({
    storage,
    supabase
} = {}) {

    if (!storage) {

        throw new Error(
            "Account storage is required."
        );
    }

    const notesService =
        createNotesService(storage);

    const bookmarkService =
        createBookmarkService(storage);

    const progressService =
        createProgressService(storage);

    // Check sync availability

    function isSyncAvailable() {

        return Boolean(
            supabase &&
            storage.scope?.startsWith("user:")
        );
    }

    // Verify the current authenticated account

    async function verifyAccount() {

        if (!isSyncAvailable()) {

            throw new Error(
                "Cloud sync requires a signed-in web account."
            );
        }

        const { data, error } =
            await supabase.auth.getUser();

        if (error || !data?.user) {

            throw new Error(
                "Unable to verify your account."
            );
        }

        const userId = data.user.id;

        if (
            typeof userId !== "string" ||
            !UUID_PATTERN.test(userId) ||
            storage.scope !==
                `user:${userId.toLowerCase()}`
        ) {

            throw new Error(
                "Account changed. Restart synchronization."
            );
        }

        return userId;
    }

    // Read local learning records

    function getLocalSnapshot() {

        const notes =
            notesService.getNotes();

        const bookmarks =
            bookmarkService.getBookmarks();

        const progress =
            progressService.getProgress();

        if (!notes.every(validateNote)) {

            throw new Error(
                "Invalid local note records."
            );
        }

        if (!bookmarks.every(validateBookmark)) {

            throw new Error(
                "Invalid local bookmark records."
            );
        }

        if (!progress.every(validateProgress)) {

            throw new Error(
                "Invalid local progress records."
            );
        }

        return {
            notes,
            bookmarks,
            progress
        };
    }

    // Local synchronization statistics

    function getLocalStatistics() {

        const snapshot = getLocalSnapshot();

        return {
            notes: snapshot.notes.length,

            bookmarks: snapshot.bookmarks.length,

            progress: snapshot.progress.length,

            total:
                snapshot.notes.length +
                snapshot.bookmarks.length +
                snapshot.progress.length
        };
    }

    // Count cloud records without downloading content

    async function countCloudRecords(
        table,
        userId,
        filterColumn,
        filterValue
    ) {

        let query = supabase
            .from(table)
            .select("*", {
                count: "exact",
                head: true
            })
            .eq("user_id", userId);

        query = query.eq(
            filterColumn,
            filterValue
        );

        const { count, error } = await query;

        if (
            error ||
            !Number.isInteger(count) ||
            count < 0
        ) {

            throw new Error(
                "Unable to read cloud statistics."
            );
        }

        return count;
    }

    // Read-only cloud statistics

    async function getCloudStatistics() {

        const userId = await verifyAccount();

        const [notes, bookmarks, progress] =
            await Promise.all([

                countCloudRecords(
                    SYNC_TABLES.notes,
                    userId,
                    "deleted",
                    false
                ),

                countCloudRecords(
                    SYNC_TABLES.bookmarks,
                    userId,
                    "deleted",
                    false
                ),

                countCloudRecords(
                    SYNC_TABLES.progress,
                    userId,
                    "completed",
                    true
                )
            ]);

        const currentUserId =
            await verifyAccount();

        if (currentUserId !== userId) {

            throw new Error(
                "Account changed during synchronization."
            );
        }

        return {
            notes,
            bookmarks,
            progress,
            total: notes + bookmarks + progress
        };
    }


    // Retrieve personal notes from Supabase

    
    async function getCloudNotes() {

        const userId = await verifyAccount();

        const notes = [];

        const seen = new Set();

        const pageSize = 100;

        const maximumRecords = 5000;

        let offset = 0;

        while (true) {

            const { data, error } = await supabase
                .from(SYNC_TABLES.notes)
                .select(
                    "user_id,note_id,data,deleted,revision,updated_at"
                )
                .eq("user_id", userId)
                .order("note_id", {
                    ascending: true
                })
                .range(
                    offset,
                    offset + pageSize - 1
                );

            if (error || !Array.isArray(data)) {

                throw new Error(
                    "Unable to retrieve cloud notes."
                );
            }

            if (await verifyAccount() !== userId) {

                throw new Error(
                    "Account changed during preview."
                );
            }

            for (const row of data) {

                if (
                    row.user_id !== userId ||
                    typeof row.note_id !== "string" ||
                    !UUID_PATTERN.test(row.note_id) ||
                    typeof row.deleted !== "boolean" ||
                    seen.has(row.note_id)
                ) {

                    throw new Error(
                        "Invalid cloud note record."
                    );
                }

                if (
                    !row.deleted &&
                    (
                        !validateNote(row.data) ||
                        row.data.id !== row.note_id
                    )
                ) {

                    throw new Error(
                        "Invalid cloud note content."
                    );
                }

                seen.add(row.note_id);

                notes.push({

                    noteId: row.note_id,

                    note: row.deleted
                        ? null
                        : row.data,

                    deleted: row.deleted,

                    revision: row.revision,

                    updatedAt: row.updated_at

                });

                if (notes.length > maximumRecords) {

                    throw new Error(
                        "Cloud notes exceed the preview limit."
                    );
                }
            }

            if (data.length < pageSize) break;

            offset += pageSize;
        }

        return notes;
    }

    // Compare local notes with cloud notes

    
    async function getNotesSyncPreview() {

        const userId = await verifyAccount();

        const localNotes =
            notesService.getNotes();

        if (!localNotes.every(validateNote)) {

            throw new Error(
                "Invalid local notes."
            );
        }

        const localMap = new Map(

            localNotes.map(note => [
                note.id,
                note
            ])
        );

        if (localMap.size !== localNotes.length) {

            throw new Error(
                "Duplicate local note IDs."
            );
        }

        const cloudRecords =
            await getCloudNotes();

        const cloudMap = new Map(

            cloudRecords.map(record => [
                record.noteId,
                record
            ])
        );

        const localOnly = [];

        const cloudOnly = [];

        const matching = [];

        const conflicts = [];

        const deletedInCloud = [];

        for (const note of localNotes) {

            const remote = cloudMap.get(note.id);

            if (!remote) {

                localOnly.push(note.id);

                continue;
            }

            if (remote.deleted) {

                deletedInCloud.push(note.id);

                continue;
            }

            const fields = [

                "title",

                "content",

                "code",

                "subject",

                "color",

                "pinned",

                "createdAt",

                "updatedAt"

            ];

            const identical = fields.every(

                field =>
                    note[field] === remote.note[field]
            );

            if (identical) {

                matching.push(note.id);

            } else {

                conflicts.push(note.id);
            }
        }

        for (const record of cloudRecords) {

            if (
                !record.deleted &&
                !localMap.has(record.noteId)
            ) {

                cloudOnly.push(record.noteId);
            }
        }

        if (await verifyAccount() !== userId) {

            throw new Error(
                "Account changed during preview."
            );
        }

        return {

            localCount: localNotes.length,

            cloudCount: cloudRecords.filter(
                record => !record.deleted
            ).length,

            localOnly,

            cloudOnly,

            matching,

            conflicts,

            deletedInCloud,

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }


    // Retrieve cloud bookmarks

    async function getCloudBookmarks() {

        const userId = await verifyAccount();

        const bookmarks = [];

        const seen = new Set();

        const pageSize = 100;

        const maximumRecords = 5000;

        let offset = 0;

        while (true) {

            const { data, error } = await supabase
                .from(SYNC_TABLES.bookmarks)
                .select(
                    "user_id,subject_id,lesson_id,data,deleted,revision,updated_at"
                )
                .eq("user_id", userId)
                .order("subject_id", {
                    ascending: true
                })
                .order("lesson_id", {
                    ascending: true
                })
                .range(
                    offset,
                    offset + pageSize - 1
                );

            if (error || !Array.isArray(data)) {

                throw new Error(
                    "Unable to retrieve cloud bookmarks."
                );
            }

            if (await verifyAccount() !== userId) {

                throw new Error(
                    "Account changed during download."
                );
            }

            for (const row of data) {

                if (
                    row.user_id !== userId ||
                    !isText(row.subject_id, 100) ||
                    !isText(row.lesson_id, 200) ||
                    typeof row.deleted !== "boolean"
                ) {

                    throw new Error(
                        "Invalid cloud bookmark record."
                    );
                }

                const key = JSON.stringify([
                    row.subject_id,
                    row.lesson_id
                ]);

                if (seen.has(key)) {

                    throw new Error(
                        "Duplicate cloud bookmark."
                    );
                }

                seen.add(key);

                if (
                    !row.deleted &&
                    (
                        !validateBookmark(row.data) ||
                        row.data.subjectId !== row.subject_id ||
                        row.data.lessonId !== row.lesson_id
                    )
                ) {

                    throw new Error(
                        "Invalid bookmark content."
                    );
                }

                bookmarks.push({

                    key,

                    bookmark: row.deleted
                        ? null
                        : row.data,

                    deleted: row.deleted,

                    revision: row.revision,

                    updatedAt: row.updated_at

                });

                if (bookmarks.length > maximumRecords) {

                    throw new Error(
                        "Cloud bookmarks exceed the download limit."
                    );
                }
            }

            if (data.length < pageSize) {

                break;
            }

            offset += pageSize;
        }

        return bookmarks;
    }

    // Generate bookmark synchronization preview

    async function getBookmarksSyncPreview() {

        const userId = await verifyAccount();

        const localBookmarks =
            bookmarkService.getBookmarks();

        if (!localBookmarks.every(validateBookmark)) {

            throw new Error(
                "Invalid local bookmarks."
            );
        }

        function getBookmarkKey(bookmark) {

            return JSON.stringify([
                bookmark.subjectId,
                bookmark.lessonId
            ]);
        }

        const localMap = new Map(

            localBookmarks.map(bookmark => [
                getBookmarkKey(bookmark),
                bookmark
            ])
        );

        if (localMap.size !== localBookmarks.length) {

            throw new Error(
                "Duplicate local bookmarks."
            );
        }

        const cloudRecords =
            await getCloudBookmarks();

        const cloudMap = new Map(

            cloudRecords.map(record => [
                record.key,
                record
            ])
        );

        const localOnly = [];

        const cloudOnly = [];

        const matching = [];

        const conflicts = [];

        const deletedInCloud = [];

        for (const [key, bookmark] of localMap) {

            const remote = cloudMap.get(key);

            if (!remote) {

                localOnly.push(key);

                continue;
            }

            if (remote.deleted) {

                deletedInCloud.push(key);

                continue;
            }

            const fields = [
                "subjectId",
                "subjectName",
                "lessonId",
                "title",
                "chapter",
                "color"
            ];

            const identical = fields.every(

                field =>
                    bookmark[field] ===
                    remote.bookmark[field]
            );

            if (identical) {

                matching.push(key);

            } else {

                conflicts.push(key);
            }
        }

        for (const record of cloudRecords) {

            if (
                !record.deleted &&
                !localMap.has(record.key)
            ) {

                cloudOnly.push(record.key);
            }
        }

        if (await verifyAccount() !== userId) {

            throw new Error(
                "Account changed during preview."
            );
        }

        return {

            localCount: localBookmarks.length,

            cloudCount: cloudRecords.filter(
                record => !record.deleted
            ).length,

            localOnly,

            cloudOnly,

            matching,

            conflicts,

            deletedInCloud,

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }

    // Retrieve cloud lesson progress

    async function getCloudProgress() {

        const userId = await verifyAccount();

        const progress = [];

        const seen = new Set();

        const pageSize = 100;

        const maximumRecords = 10000;

        let offset = 0;

        while (true) {

            const { data, error } = await supabase
                .from(SYNC_TABLES.progress)
                .select(
                    "user_id,lesson_id,completed,revision,updated_at"
                )
                .eq("user_id", userId)
                .order("lesson_id", {
                    ascending: true
                })
                .range(
                    offset,
                    offset + pageSize - 1
                );

            if (error || !Array.isArray(data)) {

                throw new Error(
                    "Unable to retrieve cloud progress."
                );
            }

            if (await verifyAccount() !== userId) {

                throw new Error(
                    "Account changed during download."
                );
            }

            for (const row of data) {

                if (
                    row.user_id !== userId ||
                    !validateProgress(row.lesson_id) ||
                    typeof row.completed !== "boolean" ||
                    seen.has(row.lesson_id)
                ) {

                    throw new Error(
                        "Invalid cloud progress record."
                    );
                }

                seen.add(row.lesson_id);

                progress.push({

                    lessonId: row.lesson_id,

                    completed: row.completed,

                    revision: row.revision,

                    updatedAt: row.updated_at

                });

                if (progress.length > maximumRecords) {

                    throw new Error(
                        "Cloud progress exceeds the download limit."
                    );
                }
            }

            if (data.length < pageSize) {

                break;
            }

            offset += pageSize;
        }

        return progress;
    }

    // Generate lesson progress preview

    async function getProgressSyncPreview() {

        const userId = await verifyAccount();

        const localProgress =
            progressService.getProgress();

        if (!localProgress.every(validateProgress)) {

            throw new Error(
                "Invalid local lesson progress."
            );
        }

        const localSet = new Set(localProgress);

        const cloudRecords =
            await getCloudProgress();

        const cloudMap = new Map(

            cloudRecords.map(record => [
                record.lessonId,
                record
            ])
        );

        const localOnly = [];

        const cloudOnly = [];

        const matching = [];

        const conflicts = [];

        const incompleteInCloud = [];

        for (const lessonId of localSet) {

            const remote = cloudMap.get(lessonId);

            if (!remote) {

                localOnly.push(lessonId);

                continue;
            }

            if (remote.completed) {

                matching.push(lessonId);

            } else {

                conflicts.push(lessonId);

                incompleteInCloud.push(lessonId);
            }
        }

        for (const record of cloudRecords) {

            if (
                record.completed &&
                !localSet.has(record.lessonId)
            ) {

                cloudOnly.push(record.lessonId);
            }
        }

        if (await verifyAccount() !== userId) {

            throw new Error(
                "Account changed during preview."
            );
        }

        return {

            localCount: localSet.size,

            cloudCount: cloudRecords.filter(
                record => record.completed
            ).length,

            localOnly,

            cloudOnly,

            matching,

            conflicts,

            incompleteInCloud,

            checkedAt: new Date().toISOString(),

            mode: "read-only"

        };
    }

    // Preview local and cloud data

    async function getSyncPreview() {

        const userId = await verifyAccount();

        const local = getLocalStatistics();

        const cloud = await getCloudStatistics();

        if (await verifyAccount() !== userId) {

            throw new Error(
                "Account changed during preview."
            );
        }

        return {
            local,
            cloud,
            checkedAt: new Date().toISOString(),
            mode: "read-only"
        };
    }

          
    return Object.freeze({

        isSyncAvailable,

        verifyAccount,

        getLocalSnapshot,

        getLocalStatistics,

        getCloudStatistics,

        getSyncPreview,

        getCloudNotes,

        getNotesSyncPreview,

        getCloudBookmarks,

        getBookmarksSyncPreview,

        getCloudProgress,

        getProgressSyncPreview

    });
}
