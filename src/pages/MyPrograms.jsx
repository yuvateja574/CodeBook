import {useCallback, useEffect, useMemo, useState} from "react";
import {useAccountStorage} from "../context/StorageContext.jsx";
import {
    getSavedPrograms, saveProgram, deleteSavedProgram, downloadSavedProgram,
    programLanguages, runnableProgramLanguages, savedProgramStorageKey
} from "../services/savedProgramsService";
import ProgramBackupPanel from "./ProgramBackupPanel";
import "../styles/my-programs.css";

const newDraft = () => ({title:"", language:"Python", code:"", input:""});

export default function MyPrograms({active, onOpen}) {
    const storage = useAccountStorage();
    const [records, setRecords] = useState([]);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("All languages");
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState(newDraft);
    const [showForm, setShowForm] = useState(false);
    const [dirty, setDirty] = useState(false);
    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");
    const [showBackup, setShowBackup] = useState(false);

    const refresh = useCallback(() => {
        try {
            setRecords(getSavedPrograms(storage));
            setError("");
        } catch (e) { setError(e.message || "Unable to read programs."); }
    }, [storage]);

    useEffect(() => { if(active) refresh(); }, [active, refresh]);

    useEffect(() => {
        const key = savedProgramStorageKey(storage);
        function sync(event) { if(event.key === key || event.key === null) refresh(); }
        window.addEventListener("storage", sync);
        return () => window.removeEventListener("storage", sync);
    }, [storage, refresh]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return records.filter(record =>
            (filter === "All languages" || record.language === filter) &&
            (!q || (record.title+" "+record.language+" "+record.code).toLowerCase().includes(q))
        );
    }, [records, query, filter]);

    function allowChange() {
        return !dirty || window.confirm("Discard unsaved changes to the program form?");
    }

    function startNew() {
        if (!allowChange()) return;
        setEditing(null);
        setDraft(newDraft());
        setShowForm(true);
        setDirty(false);
        setNotice("");
    }

    function edit(record) {
        if (!allowChange()) return;
        setEditing(record);
        setDraft({title:record.title,language:record.language,code:record.code,input:record.input});
        setShowForm(true);
        setDirty(false);
        setNotice("");
    }

    function change(key, value) {
        setDraft(previous => ({...previous, [key]:value}));
        setDirty(true);
    }

    function submit(event, copy = false) {
        event.preventDefault();
        setNotice("");
        try {
            const record = saveProgram(storage, draft, copy ? null : editing);
            setShowForm(false);
            setDirty(false);
            setEditing(null);
            setNotice("Saved: " + record.title);
            refresh();
        } catch (e) { setNotice(e.message); }
    }

    function remove(record) {
        if (!window.confirm('Delete "' + record.title + '"? This removes the local saved copy.')) return;
        try {
            deleteSavedProgram(storage, record);
            if (editing?.id === record.id && !dirty) {
                setShowForm(false);
                setEditing(null);
            }
            setNotice("Program deleted.");
            refresh();
        } catch (e) { setNotice(e.message); refresh(); }
    }

    function download(record) {
        try {
            downloadSavedProgram(record);
            setNotice("Source download requested.");
        } catch (e) {setNotice(e.message);}
    }

    return <section className="cb-my-programs">
        <header className="cb-programs-header">
            <div><h1>My Programs</h1><p>Save and organize your programming practice on this device.</p></div>
            <div className="cb-program-header-actions">
                <button onClick={()=>setShowBackup(previous=>!previous)} aria-expanded={showBackup}>Backup &amp; Import</button>
                <button className="cb-program-primary" onClick={startNew}>+ New Program</button>
            </div>
        </header>
        {showBackup && <ProgramBackupPanel storage={storage} onImported={refresh} onClose={()=>setShowBackup(false)}/>}
        <div className="cb-programs-toolbar">
            <input aria-label="Search saved programs" placeholder="Search saved programs..." value={query} onChange={e=>setQuery(e.target.value)} />
            <select aria-label="Filter programs by language" value={filter} onChange={e=>setFilter(e.target.value)}>
                <option>All languages</option>
                {programLanguages.map(language=><option key={language}>{language}</option>)}
            </select>
            <button onClick={refresh}>Refresh</button>
            <span>{filtered.length} of {records.length} programs</span>
        </div>
        {error && <p className="cb-program-error" role="alert">{error}</p>}
        {notice && <p className="cb-program-notice" role="status">{notice}</p>}
        {showForm && <form className="cb-program-form" onSubmit={submit}>
            <h2>{editing ? "Edit Program" : "New Program"}</h2>
            <div className="cb-program-form-fields">
                <label>Program title<input required maxLength={80} value={draft.title} onChange={e=>change("title",e.target.value)} placeholder="e.g. Python factorial"/></label>
                <label>Language<select value={draft.language} onChange={e=>change("language",e.target.value)}>{programLanguages.map(language=><option key={language}>{language}</option>)}</select></label>
            </div>
            <label>Source code<textarea required maxLength={20000} value={draft.code} onChange={e=>change("code",e.target.value)} spellCheck={false} placeholder="Enter your code here" rows={8}/></label>
            {draft.language === "Python" && <label>Optional program input<textarea maxLength={4000} value={draft.input} onChange={e=>change("input",e.target.value)} rows={2} spellCheck={false}/></label>}
            <div className="cb-program-actions">
                <button type="submit" className="cb-program-primary">Save Program</button>
                {editing && <button type="button" onClick={e=>submit(e,true)}>Save New Copy</button>}
                <button type="button" onClick={()=>{if(allowChange()){setShowForm(false);setDirty(false);}}}>Cancel</button>
            </div>
        </form>}
        {filtered.length ? <div className="cb-program-list">
            {filtered.map(record=><article className="cb-program-card" key={record.id}>
                <div className="cb-program-card-heading">
                    <div><h3>{record.title}</h3><small>Updated {new Date(record.updatedAt).toLocaleString()}</small></div>
                    <span className="cb-program-language">{record.language}</span>
                </div>
                <pre>{record.code.slice(0, 400)}{record.code.length > 400 ? "\n..." : ""}</pre>
                <div className="cb-program-actions">
                    {runnableProgramLanguages.includes(record.language) && <button className="cb-program-primary" onClick={()=>onOpen(record)}>Open in Playground</button>}
                    <button onClick={()=>edit(record)}>Edit</button>
                    <button onClick={()=>download(record)}>Download</button>
                    <button className="cb-program-delete" onClick={()=>remove(record)}>Delete</button>
                </div>
            </article>)}
        </div> : !error && <div className="cb-program-empty">{records.length ? "No matching programs." : "No saved programs yet. Create a program or save one from a supported Playground editor."}</div>}
        <p className="cb-program-footnote">Saved programs belong to your current local account workspace. They are not uploaded or synchronized. HTML, CSS and JavaScript snippets can be edited here and downloaded or copied into their existing editors.</p>
    </section>;
}
