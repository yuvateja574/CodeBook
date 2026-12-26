
const STORAGE_KEYS = [

    "codebook-personal-notes-v1",

    "codebook-bookmarks-v1",

    "codebook-progress",

    "codebook-quiz-history-v1",

    "codebook-profile-v1",
    "codebook-ai-history-v1",
    "codebook-tutor-sessions-v1",
    "codebook-challenges-v1",
    "codebook-roadmaps-v1",
    "codebook-ai-reviews-v1",
    "codebook-search-history-v1",
    "codebook-preferences-v1"
];

const MAX_BACKUP_SIZE = 5 * 1024 * 1024;


// ==========================================
// VALIDATION HELPERS
// ==========================================

function isRecord(value) {

    return value !== null &&
        typeof value === "object" &&
        !Array.isArray(value);
}

function isString(value) {

    return typeof value === "string";
}

function validateItem(key, item) {

    if (key === "codebook-progress") {

        return isString(item);
    }

    if (!isRecord(item)) return false;

    switch (key) {

        case "codebook-personal-notes-v1":

            return isString(item.id) &&
                isString(item.title) &&
                isString(item.content) &&
                isString(item.code);

        case "codebook-bookmarks-v1":

            return isString(item.id) &&
                isString(item.subjectId) &&
                isString(item.lessonId);

        case "codebook-quiz-history-v1":

            return isString(item.id) &&
                Number.isInteger(item.totalQuestions) &&
                item.totalQuestions > 0 &&
                Number.isInteger(item.correctAnswers) &&
                item.correctAnswers >= 0 &&
                item.correctAnswers <= item.totalQuestions &&
                Number.isFinite(item.percentage) &&
                item.percentage === Math.round(
                    item.correctAnswers /
                    item.totalQuestions * 100
                );

        case "codebook-ai-history-v1":

            return isString(item.id) &&
                isString(item.title) &&
                Array.isArray(item.messages) &&
                item.messages.every(message =>
                    isRecord(message) &&
                    isString(message.content) &&
                    ["user", "assistant"].includes(message.role)
                );

        case "codebook-tutor-sessions-v1":

            return isString(item.id) &&
                item.id.length > 0 &&
                isString(item.title) &&
                isRecord(item.configuration) &&
                isString(item.configuration.subject) &&
                isString(item.configuration.topic) &&
                Array.isArray(item.messages) &&
                item.messages.every(message =>
                    isRecord(message) &&
                    isString(message.content) &&
                    ["user", "assistant"].includes(message.role)
                );

        case "codebook-challenges-v1":

            return isString(item.id) &&
                item.id.length > 0 &&
                isString(item.title) &&
                isString(item.userCode) &&
                Array.isArray(item.testCases) &&
                item.testCases.every(isRecord);

        case "codebook-roadmaps-v1":

            return isString(item.id) &&
                item.id.length > 0 &&
                isString(item.title) &&
                Array.isArray(item.phases) &&
                item.phases.every(phase =>
                    isRecord(phase) &&
                    Array.isArray(phase.topics) &&
                    phase.topics.every(isRecord)
                );

        case "codebook-ai-reviews-v1":

            return isString(item.id) &&
                item.id.length > 0 &&
                isString(item.code) &&
                isString(item.response);

        default:

            return false;
    }
}


// ==========================================
// VALIDATE DATA CATEGORY
// ==========================================

function validateCategory(key, value) {

    if (key === "codebook-preferences-v1") {

        return isRecord(value) &&
            ["vs-dark", "vs", "hc-black"]
                .includes(value.editorTheme) &&
            Number.isInteger(value.editorFontSize) &&
            value.editorFontSize >= 12 &&
            value.editorFontSize <= 28 &&
            typeof value.minimap === "boolean" &&
            typeof value.wordWrap === "boolean";
    }

    if (key === "codebook-search-history-v1") {

        return Array.isArray(value) &&
            value.length <= 20 &&
            value.every(item =>
                isString(item) &&
                item.length <= 200
            );
    }

    const limits = {
        "codebook-tutor-sessions-v1": 30,
        "codebook-challenges-v1": 100,
        "codebook-roadmaps-v1": 30,
        "codebook-ai-reviews-v1": 30
    };

    if (Object.hasOwn(limits, key)) {

        if (!Array.isArray(value) ||
            value.length > limits[key]) {

            return false;
        }
    }


    if (key === "codebook-profile-v1") {

        return isRecord(value) &&
            isString(value.name) &&
            isString(value.bio) &&
            isString(value.learningGoal) &&
            ["Beginner", "Intermediate", "Advanced"]
                .includes(value.skillLevel) &&
            [15, 30, 45, 60, 90, 120]
                .includes(value.dailyTarget) &&
            Array.isArray(value.preferredLanguages) &&
            value.preferredLanguages.every(isString) &&
            isString(value.avatarColor);
    }

    return Array.isArray(value) &&
        value.every(item => validateItem(key, item));
}


// ==========================================
// VALIDATE BACKUP
// ==========================================

export function validateAccountBackup(backup) {

    if (
        !isRecord(backup) ||
        backup.application !== "CodeBook" ||
        ![2, 3].includes(backup.version) ||
        !isRecord(backup.data)
    ) {

        throw new Error(
            "Invalid or unsupported CodeBook account backup."
        );
    }

    const entries = Object.entries(backup.data);

    if (!entries.length) {

        throw new Error(
            "Backup contains no learning data."
        );
    }

    for (const [key, value] of entries) {

        if (!STORAGE_KEYS.includes(key)) {

            throw new Error(
                `Unsupported backup category: ${key}`
            );
        }

        if (!validateCategory(key, value)) {

            throw new Error(
                `Invalid backup records in ${key}`
            );
        }
    }

    return backup;
}


// ==========================================
// ACCOUNT BACKUP SERVICE
// ==========================================

export function createBackupService(storage) {

    if (
        !storage ||
        typeof storage.getItem !== "function" ||
        typeof storage.setItem !== "function" ||
        typeof storage.setJSON !== "function" ||
        typeof storage.removeItem !== "function"
    ) {

        throw new Error(
            "Account storage is required."
        );
    }


    // ======================================
    // STORAGE STATISTICS
    // ======================================

    function getStorageStats() {

        let bytes = 0;

        let records = 0;

        const details = STORAGE_KEYS.map(key => {

            const raw = storage.getItem(key);

            const size = new Blob(
                [raw || ""]
            ).size;

            let count = 0;

            let valid = true;

            if (raw !== null) {

                try {

                    const data = JSON.parse(raw);

                    valid = validateCategory(key, data);

                    if (valid) {

                        count = Array.isArray(data)
                            ? data.length
                            : 1;
                    }

                } catch {

                    valid = false;
                }
            }

            bytes += size;

            records += count;

            return {

                key,

                size,

                count,

                valid
            };
        });

        return {

            bytes,

            records,

            kilobytes: (bytes / 1024).toFixed(2),

            details
        };
    }


    // ======================================
    // CREATE ACCOUNT BACKUP
    // ======================================

    function createBackup() {

        const data = {};

        for (const key of STORAGE_KEYS) {

            const raw = storage.getItem(key);

            if (raw !== null) {

                data[key] = JSON.parse(raw);
            }
        }

        const backup = {

            application: "CodeBook",

            version: 3,

            type: "account-learning-data",

            exportedAt: new Date().toISOString(),

            data
        };

        validateAccountBackup(backup);

        return backup;
    }


    // ======================================
    // DOWNLOAD BACKUP
    // ======================================

    function downloadBackup() {

        const backup = createBackup();

        const blob = new Blob(

            [JSON.stringify(backup, null, 2)],

            {
                type: "application/json"
            }
        );

        if (blob.size > MAX_BACKUP_SIZE) {

            throw new Error(
                "Backup exceeds the 5 MB limit."
            );
        }

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download =

            `CodeBook_Account_Backup_${
                new Date().toISOString().slice(0, 10)
            }.json`;

        document.body.appendChild(link);

        try {

            link.click();

        } finally {

            link.remove();

            setTimeout(
                () => URL.revokeObjectURL(url),
                1000
            );
        }

        return backup;
    }


    // ======================================
    // READ BACKUP FILE
    // ======================================

    async function readBackupFile(file) {

        if (!file) {

            throw new Error(
                "Select a backup file."
            );
        }

        if (file.size > MAX_BACKUP_SIZE) {

            throw new Error(
                "Backup exceeds the 5 MB limit."
            );
        }

        const text = await file.text();

        let backup;

        try {

            backup = JSON.parse(text);

        } catch {

            throw new Error(
                "Backup file contains invalid JSON."
            );
        }

        return validateAccountBackup(backup);
    }


    // ======================================
    // BACKUP PREVIEW
    // ======================================

    function getBackupPreview(backup) {

        validateAccountBackup(backup);

        return Object.entries(backup.data)

            .map(([key, value]) => ({

                key,

                count: Array.isArray(value)
                    ? value.length
                    : 1
            }));
    }


    // ======================================
    // RESTORE CURRENT WORKSPACE
    // ======================================

    function restoreBackup(backup) {

        validateAccountBackup(backup);

        const entries = Object.entries(backup.data);

        const previous = new Map();

        for (const [key] of entries) {

            previous.set(
                key,
                storage.getItem(key)
            );
        }

        const attempted = [];

        try {

            for (const [key, value] of entries) {

                attempted.push(key);

                storage.setJSON(key, value);
            }

        } catch {

            try {

                for (const key of attempted.reverse()) {

                    const oldValue = previous.get(key);

                    if (oldValue === null) {

                        storage.removeItem(key);

                    } else {

                        storage.setItem(
                            key,
                            oldValue
                        );
                    }
                }

            } catch {

                throw new Error(
                    "Restore and rollback failed. " +
                    "Check your data before continuing."
                );
            }

            throw new Error(
                "Restore failed. Previous data restored."
            );
        }

        return entries.length;
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getStorageStats,

        createBackup,

        downloadBackup,

        readBackupFile,

        getBackupPreview,

        restoreBackup,

        validateBackup: validateAccountBackup
    });
}

