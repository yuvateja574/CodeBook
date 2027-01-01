import { makeLearningEvent, tryRecordLearningActivities } from "./learningActivityLedger.js";
const KEY = "codebook-playground-programs-v1";
export const programLanguages = ["HTML", "CSS", "JavaScript", "Python", "C", "C++", "Java", "SQL"];
export const runnableProgramLanguages = ["Python", "C", "C++", "Java", "SQL"];
const FILE_EXTENSIONS = {HTML:"html", CSS:"css", JavaScript:"js", Python:"py", C:"c", "C++":"cpp", Java:"java", SQL:"sql"};
const MAX_RECORDS = 60;
const MAX_TOTAL_CODE = 600000;

function validateFields(value) {
    if (!value || typeof value !== "object") throw new Error("Invalid program.");
    const {title, language, code, input = ""} = value;
    if (typeof title !== "string" || !title.trim() || title.length > 80) throw new Error("Enter a title from 1 to 80 characters.");
    if (!programLanguages.includes(language)) throw new Error("Select a supported language.");
    if (typeof code !== "string" || !code.trim() || code.length > 20000) throw new Error("Enter 1 to 20,000 characters of code.");
    if (typeof input !== "string" || input.length > 4000) throw new Error("Program input exceeds 4,000 characters.");
    return {title:title.trim(), language, code, input:language === "Python" ? input : ""};
}

export function getSavedPrograms(storage) {
    const records = storage.getJSON(KEY, []);
    if (!Array.isArray(records) || records.length > MAX_RECORDS) throw new Error("Saved program records could not be read. Existing data was not changed.");
    const ids = new Set();
    for (const record of records) {
        validateFields(record);
        if (!record.id || typeof record.id !== "string" || ids.has(record.id)
            || !Number.isInteger(record.version) || record.version < 1
            || !Number.isFinite(record.createdAt) || !Number.isFinite(record.updatedAt)) {
            throw new Error("Invalid saved program record. Existing data was not changed.");
        }
        ids.add(record.id);
    }
    return [...records].sort((a,b) => b.updatedAt - a.updatedAt);
}

function write(storage, records) {
    if (records.length > MAX_RECORDS) throw new Error("You can save up to 60 programs. Remove an unused program first.");
    if (records.reduce((n, r) => n + r.code.length + (r.input || "").length, 0) > MAX_TOTAL_CODE) throw new Error("Local program storage limit reached. Export and remove unused programs.");
    storage.setJSON(KEY, records);
}

export function saveProgram(storage, fields, existing = null) {
    const next = validateFields(fields);
    const records = getSavedPrograms(storage);
    const now = Date.now();
    let saved;
    if (existing) {
        const current = records.find(record => record.id === existing.id);
        if (!current || current.version !== existing.version) throw new Error("This program changed or was deleted. Reopen it or save a new copy.");
        saved = {...current, ...next, version:current.version+1, updatedAt:now};
        write(storage, records.map(record => record.id === saved.id ? saved : record));
    } else {
        const id = globalThis.crypto?.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16)).join("-");
        saved = {...next, id, version:1, createdAt:now, updatedAt:now};
        write(storage, [...records, saved]);
        tryRecordLearningActivities(storage,()=>[makeLearningEvent("program",saved.id,saved.createdAt)]);
    }
    return saved;
}

export function deleteSavedProgram(storage, record) {
    const records = getSavedPrograms(storage);
    const current = records.find(item => item.id === record.id);
    if (!current || current.version !== record.version) throw new Error("This program changed or was deleted. Refresh the list first.");
    write(storage, records.filter(item => item.id !== record.id));
}

export function savedProgramStorageKey(storage) {
    return typeof storage.getKey === "function" ? storage.getKey(KEY) : null;
}

export function downloadSavedProgram(record) {
    const {title, language, code} = validateFields(record);
    // Java's public Main class requires Main.java. Otherwise use a safe filename.
    const name = language === "Java" ? "Main" :
        title.replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60) || "program";
    const url = URL.createObjectURL(new Blob([code], {type:"text/plain;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = name + "." + FILE_EXTENSIONS[language];
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Portable backups contain only program fields, never account identifiers,
// local storage keys, passwords or authentication metadata from CodeBook.
const BACKUP_FORMAT = "CodeBook.MyPrograms";
const BACKUP_VERSION = 1;
export const MAX_PROGRAM_BACKUP_BYTES = 6 * 1024 * 1024;
export const MAX_PROGRAM_SOURCE_BYTES = 100000;
const SOURCE_EXTENSIONS = {
    html:"HTML", htm:"HTML", css:"CSS", js:"JavaScript",
    py:"Python", c:"C", cpp:"C++", cc:"C++", cxx:"C++", java:"Java", sql:"SQL"
};

function normalizeImportPrograms(incoming) {
    if (!Array.isArray(incoming) || incoming.length > MAX_RECORDS) {
        throw new Error("A backup may contain at most 60 programs.");
    }
    const normalized = incoming.map((record, index) => {
        try {
            const fields = validateFields(record);
            if (fields.code.includes("\0") || fields.input.includes("\0")) {
                throw new Error("Program contains invalid binary characters.");
            }
            return fields;
        } catch (error) {
            throw new Error("Program " + (index + 1) + ": " + error.message);
        }
    });
    if (normalized.reduce((total, record) => total + record.code.length + record.input.length, 0) > MAX_TOTAL_CODE) {
        throw new Error("Backup exceeds the 600,000 character storage limit.");
    }
    return normalized;
}

export function createProgramBackup(storage) {
    const programs = normalizeImportPrograms(getSavedPrograms(storage));
    const backup = {
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        programs
    };
    const text = JSON.stringify(backup, null, 2);
    if (new TextEncoder().encode(text).length > MAX_PROGRAM_BACKUP_BYTES) {
        throw new Error("Backup exceeds the permitted file size.");
    }
    return text;
}

export function downloadProgramBackup(storage) {
    const text = createProgramBackup(storage);
    const url = URL.createObjectURL(new Blob([text], {type:"application/json;charset=utf-8"}));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "CodeBook-Programs-" + new Date().toISOString().slice(0,10) + ".json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function readProgramBackup(text) {
    if (typeof text !== "string" || text.length > MAX_PROGRAM_BACKUP_BYTES
        || new TextEncoder().encode(text).length > MAX_PROGRAM_BACKUP_BYTES) {
        throw new Error("Choose a CodeBook backup smaller than 6 MB.");
    }
    let backup;
    try { backup = JSON.parse(text); }
    catch { throw new Error("This file is not valid JSON."); }
    if (!backup || backup.format !== BACKUP_FORMAT || backup.version !== BACKUP_VERSION) {
        throw new Error("Unsupported backup format. Choose a CodeBook My Programs backup.");
    }
    return normalizeImportPrograms(backup.programs);
}

export function readProgramSource(filename, text) {
    if (typeof filename !== "string" || typeof text !== "string") {
        throw new Error("Choose a supported text source file.");
    }
    const extension = filename.split(".").pop()?.toLowerCase();
    if (!Object.hasOwn(SOURCE_EXTENSIONS, extension)) {
        throw new Error("Unsupported source extension. Choose HTML, CSS, JS, Python, C, C++, Java or SQL.");
    }
    if (new TextEncoder().encode(text).length > MAX_PROGRAM_SOURCE_BYTES) {
        throw new Error("Source files must be smaller than 100 KB.");
    }
    const title = filename.slice(0, filename.lastIndexOf(".")).trim().slice(0,80) || "Imported program";
    return normalizeImportPrograms([{title, language:SOURCE_EXTENSIONS[extension], code:text, input:""}]);
}

function identity(record) {
    // Title and full source must both match. Differing revisions are kept.
    return JSON.stringify([
        record.language, record.title.trim(), record.code, record.input || ""
    ]);
}

export function previewProgramImport(storage, incoming) {
    const normalized = normalizeImportPrograms(incoming);
    const existing = getSavedPrograms(storage);
    const seen = new Set(existing.map(identity));
    const titles = new Set(existing.map(record=>JSON.stringify([record.language,record.title.trim()])));
    const additions = [];
    let duplicates = 0;
    let sameTitle = 0;
    for (const record of normalized) {
        const key = identity(record);
        if (seen.has(key)) {
            duplicates++;
            continue;
        }
        seen.add(key);
        const titleKey = JSON.stringify([record.language,record.title]);
        if (titles.has(titleKey)) sameTitle++;
        titles.add(titleKey);
        additions.push(record);
    }
    const total = existing.length + additions.length;
    const totalCode = [...existing,...additions].reduce(
        (sum, record) => sum + record.code.length + (record.input || "").length, 0);
    const limit = total > MAX_RECORDS ? "Import would exceed the 60-program limit."
        : totalCode > MAX_TOTAL_CODE ? "Import would exceed the 600,000-character limit." : "";
    return {
        incoming:normalized, additions, duplicates, sameTitle, current:existing.length,
        total, limit, snapshot:JSON.stringify(existing)
    };
}

export function commitProgramImport(storage, incoming, expectedSnapshot) {
    const plan = previewProgramImport(storage, incoming);
    if (plan.snapshot !== expectedSnapshot) {
        throw new Error("Saved programs changed since the preview. Review the updated import preview.");
    }
    if (plan.limit) throw new Error(plan.limit);
    if (!plan.additions.length) return {added:0, skipped:plan.duplicates};
    const current = getSavedPrograms(storage);
    if (JSON.stringify(current) !== expectedSnapshot) {
        throw new Error("Saved programs changed since the preview. Review again.");
    }
    const now = Date.now();
    const ids = new Set(current.map(record=>record.id));
    const imported = plan.additions.map(fields=>{
        let id;
        do { id = globalThis.crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join("-"); }
        while (ids.has(id));
        ids.add(id);
        return {...fields,id,version:1,createdAt:now,updatedAt:now};
    });
    // All records are validated before this one storage write.
    write(storage, [...current,...imported]);
    tryRecordLearningActivities(storage,()=>imported.map(record=>makeLearningEvent("program",record.id,record.createdAt)));
    return {added:imported.length, skipped:plan.duplicates};
}
