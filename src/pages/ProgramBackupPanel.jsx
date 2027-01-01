import {useEffect, useRef, useState} from "react";
import {
    downloadProgramBackup, readProgramBackup, readProgramSource,
    previewProgramImport, commitProgramImport,
    MAX_PROGRAM_BACKUP_BYTES, MAX_PROGRAM_SOURCE_BYTES
} from "../services/savedProgramsService";

export default function ProgramBackupPanel({storage, onImported, onClose}) {
    const [preview, setPreview] = useState(null);
    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const generation = useRef(0);

    useEffect(() => () => {generation.current++;}, [storage]);

    function exportAll() {
        setError("");
        setNotice("");
        try {
            downloadProgramBackup(storage);
            setNotice("Backup download requested. Keep the JSON file in a safe place.");
        } catch (err) { setError(err.message || "Unable to export programs."); }
    }

    async function read(event, kind) {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        const token = ++generation.current;
        setBusy(true);
        setPreview(null);
        setError("");
        setNotice("");
        try {
            const maxBytes = kind === "backup" ? MAX_PROGRAM_BACKUP_BYTES : MAX_PROGRAM_SOURCE_BYTES;
            if (!file.size || file.size > maxBytes) throw new Error(kind === "backup" ? "Choose a non-empty JSON file smaller than 6 MB." : "Choose a non-empty source file smaller than 100 KB.");
            const bytes = await file.arrayBuffer();
            if (generation.current !== token) return;
            let text;
            try { text = new TextDecoder("utf-8",{fatal:true}).decode(bytes); }
            catch { throw new Error("This file is not valid UTF-8 text."); }
            const incoming = kind === "backup" ? readProgramBackup(text) : readProgramSource(file.name,text);
            const plan = previewProgramImport(storage,incoming);
            setPreview({filename:file.name, ...plan});
        } catch (err) {
            if (generation.current === token) setError(err.message || "Unable to read file.");
        } finally {
            if (generation.current === token) setBusy(false);
        }
    }

    function cancelPreview() {
        generation.current++;
        setPreview(null);
        setBusy(false);
        setError("");
        setNotice("");
    }

    function confirmImport() {
        if (!preview || busy || preview.limit || !preview.additions.length) return;
        setError("");
        setNotice("");
        try {
            const result = commitProgramImport(storage,preview.incoming,preview.snapshot);
            setPreview(null);
            setNotice("Import complete: " + result.added + " added, " + result.skipped + " duplicates skipped.");
            onImported();
        } catch (err) {
            setError(err.message || "Import failed.");
            // If a different tab changed records, show a fresh preview without writing.
            try { setPreview({filename:preview.filename,...previewProgramImport(storage,preview.incoming)}); }
            catch { setPreview(null); }
        }
    }

    return <section className="cb-program-backup" aria-label="Backup and import">
        <div className="cb-backup-heading">
            <div><h2>Backup &amp; Import</h2><p>Transfer your saved programs between devices.</p></div>
            <button type="button" onClick={onClose}>Close</button>
        </div>
        <div className="cb-backup-options">
            <div className="cb-backup-option">
                <h3>Export all programs</h3>
                <p>Download a JSON backup of the current account's saved source code.</p>
                <button type="button" className="cb-program-primary" onClick={exportAll}>Export Backup</button>
            </div>
            <div className="cb-backup-option">
                <h3>Restore from backup</h3>
                <p>Choose a CodeBook JSON backup to preview and merge.</p>
                <label className="cb-backup-input-label">Choose backup file
                    <input type="file" accept=".json,application/json" aria-label="Choose backup file" onChange={e=>read(e,"backup")} disabled={busy}/>
                </label>
            </div>
            <div className="cb-backup-option">
                <h3>Import source code</h3>
                <p>Add one HTML, CSS, JS, Python, C, C++, Java or SQL source file.</p>
                <label className="cb-backup-input-label">Choose source file
                    <input type="file" accept=".html,.htm,.css,.js,.py,.c,.cpp,.cc,.cxx,.java,.sql" aria-label="Choose source file" onChange={e=>read(e,"source")} disabled={busy}/>
                </label>
            </div>
        </div>
        <p className="cb-backup-note">Backup files are readable text, not encrypted. Do not include passwords, API keys or private data in your saved programs. Imported code is never run automatically.</p>
        {busy && <p className="cb-program-notice" role="status">Reading file...</p>}
        {error && <p className="cb-program-error" role="alert">{error}</p>}
        {notice && <p className="cb-program-notice" role="status">{notice}</p>}
        {preview && <div className="cb-backup-preview">
            <h3>Import preview</h3>
            <p className="cb-backup-filename">{preview.filename}</p>
            <div className="cb-backup-stats">
                <div><strong>{preview.additions.length}</strong><span>New programs</span></div>
                <div><strong>{preview.duplicates}</strong><span>Duplicates skipped</span></div>
                <div><strong>{preview.total}</strong><span>Total after import</span></div>
            </div>
            {preview.sameTitle > 0 && <p>{preview.sameTitle} program(s) share a title with another version. Both copies will be kept.</p>}
            {preview.limit && <p className="cb-program-error" role="alert">{preview.limit} No programs will be changed.</p>}
            {preview.additions.length ? <ul className="cb-backup-preview-list">
                {preview.additions.map((record,index)=><li key={index}><span>{record.title}</span><span className="cb-program-language">{record.language}</span></li>)}
            </ul> : <p>No new programs to import.</p>}
            <div className="cb-program-actions">
                <button type="button" className="cb-program-primary" disabled={busy || Boolean(preview.limit) || !preview.additions.length} onClick={confirmImport}>Confirm Import</button>
                <button type="button" onClick={cancelPreview}>Cancel Import</button>
            </div>
        </div>}
    </section>;
}
