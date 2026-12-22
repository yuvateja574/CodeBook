const STORAGE_KEYS = [
    "codebook-personal-notes-v1",
    "codebook-bookmarks-v1",
    "codebook-progress",
    "codebook-quiz-history-v1",
    "codebook-ai-history-v1"
];

export function getStorageStats() {
    let bytes = 0;
    let records = 0;

    const details = STORAGE_KEYS.map(key => {
        const raw = localStorage.getItem(key);
        const size = new Blob([raw || ""]).size;

        let count = 0;

        try {
            const data = JSON.parse(raw || "[]");
            count = Array.isArray(data) ? data.length : 0;
        } catch {
            count = 0;
        }

        bytes += size;
        records += count;

        return { key, size, count };
    });

    return {
        bytes,
        records,
        kilobytes: (bytes / 1024).toFixed(2),
        details
    };
}

export function createBackup() {
    const data = {};

    STORAGE_KEYS.forEach(key => {
        const value = localStorage.getItem(key);

        if (value !== null) {
            data[key] = JSON.parse(value);
        }
    });

    return {
        application: "CodeBook",
        version: 1,
        exportedAt: new Date().toISOString(),
        data
    };
}

export function downloadBackup() {
    const backup = createBackup();

    const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download =
        `CodeBook_Backup_${new Date().toISOString().slice(0, 10)}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function validString(value) {
    return typeof value === "string";
}

function validRecord(item) {
    return item && typeof item === "object"
        && !Array.isArray(item);
}

function validateItem(key, item) {
    if (key === "codebook-progress") {
        return validString(item);
    }

    if (!validRecord(item)) return false;

    switch (key) {
        case "codebook-personal-notes-v1":
            return validString(item.id)
                && validString(item.title)
                && validString(item.content)
                && validString(item.code);

        case "codebook-bookmarks-v1":
            return validString(item.id)
                && validString(item.subjectId)
                && validString(item.lessonId);

        case "codebook-quiz-history-v1":
            return validString(item.id)
                && Number.isFinite(item.percentage)
                && item.percentage >= 0
                && item.percentage <= 100
                && Number.isInteger(item.totalQuestions)
                && item.totalQuestions > 0;

        case "codebook-ai-history-v1":
            return validString(item.id)
                && validString(item.title)
                && Array.isArray(item.messages)
                && item.messages.every(message =>
                    validRecord(message)
                    && validString(message.id)
                    && ["user", "assistant"].includes(message.role)
                    && validString(message.content)
                );

        default:
            return false;
    }
}

export function validateBackup(backup) {
    if (
        backup?.application !== "CodeBook" ||
        backup.version !== 1 ||
        !validRecord(backup.data)
    ) {
        throw new Error("Invalid CodeBook backup file.");
    }

    const entries = Object.entries(backup.data);

    if (!entries.length) {
        throw new Error("Backup contains no learning data.");
    }

    for (const [key, value] of entries) {
        if (!STORAGE_KEYS.includes(key)) {
            throw new Error("Unsupported backup data.");
        }

        if (
            !Array.isArray(value) ||
            !value.every(item => validateItem(key, item))
        ) {
            throw new Error(`Invalid records in ${key}`);
        }
    }

    return backup;
}

export async function readBackupFile(file) {
    if (!file) {
        throw new Error("Select a backup file.");
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("Backup exceeds the 5 MB limit.");
    }

    const text = await file.text();

    return validateBackup(JSON.parse(text));
}

export function restoreBackup(backup) {
    validateBackup(backup);

    const previous = {};
    const keys = Object.keys(backup.data);

    keys.forEach(key => {
        previous[key] = localStorage.getItem(key);
    });

    try {
        keys.forEach(key => {
            localStorage.setItem(
                key,
                JSON.stringify(backup.data[key])
            );
        });
    } catch (error) {
        try {
            keys.forEach(key => {
                if (previous[key] === null) {
                    localStorage.removeItem(key);
                } else {
                    localStorage.setItem(key, previous[key]);
                }
            });
        } catch {
            throw new Error("Restore failed. Use your saved backup.");
        }

        throw new Error("Restore failed. Previous data restored.");
    }

    return keys.length;
}
