import {useCallback, useEffect, useMemo, useState} from "react";
import {useAccountStorage} from "../context/StorageContext.jsx";
import {flashcardSubjects} from "../data/programmingFlashcards.js";
import {
    FLASHCARD_KEY, readFlashcards, getCards, cardStatus, flashcardStats, makeReviewQueue,
    ratingChoices, intervalLabel, recordReview, saveCustomFlashcard, deleteCustomFlashcard
} from "../services/flashcardService.js";
import "../styles/programming-flashcards.css";

const emptyDraft = subject => ({subject:subject === "All subjects" ? "Python" : subject,question:"",answer:"",example:""});
const ratingDescriptions = {
    Again:"Couldn't recall", Hard:"Recalled with difficulty", Good:"Recalled correctly", Easy:"Recalled confidently"
};

export default function ProgrammingFlashcards({active = true}) {
    const storage = useAccountStorage();
    return <FlashcardWorkspace key={storage.scope} storage={storage} active={active}/>;
}

function FlashcardWorkspace({storage,active}) {
    const [data,setData] = useState(null);
    const [error,setError] = useState("");
    const [notice,setNotice] = useState("");
    const [now,setNow] = useState(Date.now);
    const [subject,setSubject] = useState("All subjects");
    const [customOnly,setCustomOnly] = useState(false);
    const [screen,setScreen] = useState("review");
    const [query,setQuery] = useState("");
    const [queue,setQueue] = useState([]);
    const [index,setIndex] = useState(0);
    const [counts,setCounts] = useState({rated:0,Again:0,Hard:0,Good:0,Easy:0});
    const [session,setSession] = useState(false);
    const [revealed,setRevealed] = useState(false);
    const [form,setForm] = useState(null);
    const [editing,setEditing] = useState(null);

    const refresh = useCallback(()=>{
        try {setData(readFlashcards(storage));setError("");}
        catch(e){setData(null);setError(e.message || "Unable to read flashcards.");}
        setNow(Date.now());
    },[storage]);

    useEffect(()=>{
        if(!active) return;
        refresh();
        const timer = setInterval(()=>setNow(Date.now()),15000);
        const key = storage.getKey(FLASHCARD_KEY);
        const changed = e => {if(e.key === key || e.key === null) refresh();};
        window.addEventListener("storage",changed);
        return ()=>{clearInterval(timer);window.removeEventListener("storage",changed);};
    },[active,storage,refresh]);

    const cards = useMemo(()=>data ? getCards(data,subject,customOnly) : [],[data,subject,customOnly]);
    const stats = useMemo(()=>data ? flashcardStats(cards,data.progress,now) : null,[data,cards,now]);
    const filtered = useMemo(()=>{
        const q = query.trim().toLowerCase();
        return cards.filter(card=>!q || [card.question,card.answer,card.subject,card.example].some(text=>text.toLowerCase().includes(q)));
    },[cards,query]);
    const current = data && session ? getCards(data).find(card=>card.id===queue[index]) : null;
    const previous = current ? data.progress[current.id] : null;

    function resetSession() {
        setSession(false);setRevealed(false);setQueue([]);setIndex(0);
        setCounts({rated:0,Again:0,Hard:0,Good:0,Easy:0});
    }
    function stopSession(){
        if(session && index < queue.length && !window.confirm("End this review session? Ratings already saved will be kept."))return false;
        resetSession();return true;
    }
    function changeDeck(change){
        if (!stopSession()) return;
        change();setNotice("");
    }
    function start(mode){
        try {
            const next=readFlashcards(storage);
            const ids=makeReviewQueue(getCards(next,subject,customOnly),next.progress,mode);
            setData(next);setError("");setNow(Date.now());setNotice("");
            setQueue(ids);setIndex(0);setRevealed(false);
            setCounts({rated:0,Again:0,Hard:0,Good:0,Easy:0});
            setSession(ids.length>0);
            if(!ids.length)setNotice("No cards available for this review. Try another subject or Practice All.");
        }catch(e){setError(e.message);}
    }
    function advance(){
        setRevealed(false);setIndex(i=>i+1);
    }
    function rate(rating){
        if(!current || !revealed)return;
        try{
            const next=recordReview(storage,current,previous,rating);
            setData(next);setError("");setNow(Date.now());
            setCounts(c=>({...c,rated:c.rated+1,[rating]:c[rating]+1}));
            advance();
        }catch(e){setError(e.message);resetSession();refreshAfterConflict();}
    }
    function refreshAfterConflict(){
        try{setData(readFlashcards(storage));setNow(Date.now());}
        catch{setData(null);}
    }
    function switchScreen(value){
        if (value===screen) return;
        if(form && !window.confirm("Discard the unsaved flashcard form?"))return;
        if(screen==="review" && !stopSession())return;
        setForm(null);setEditing(null);setScreen(value);setNotice("");
    }
    function newCard(){
        if (screen==="review" && !stopSession())return;
        if(form && !window.confirm("Discard the unsaved flashcard form?"))return;
        setScreen("library");setEditing(null);setForm(emptyDraft(subject));setNotice("");
    }
    function editCard(card){
        if(form && !window.confirm("Discard the unsaved flashcard form?"))return;
        setEditing(card);setForm({subject:card.subject,question:card.question,answer:card.answer,example:card.example});setNotice("");
    }
    function updateForm(key,value){setForm(f=>({...f,[key]:value}));}
    function saveCard(event){
        event.preventDefault();
        try{
            const next=saveCustomFlashcard(storage,form,editing);
            setData(next);setForm(null);setEditing(null);setError("");setNotice(editing ? "Flashcard updated." : "Custom flashcard saved.");
            setSubject(form.subject);setCustomOnly(true);setQuery("");
        }catch(e){setError(e.message);}
    }
    function removeCard(card){
        if(!window.confirm("Delete this custom flashcard and its review progress?"))return;
        try{
            const next=deleteCustomFlashcard(storage,card);
            setData(next);setError("");setNotice("Flashcard deleted.");
            if(editing?.id===card.id){setForm(null);setEditing(null);}
        }catch(e){setError(e.message);}
    }

    return <section className="cb-flashcards">
        <header className="cb-fc-header">
            <div><h1>Programming Flashcards</h1><p>Recall a concept, check your answer and review it again when it is due.</p></div>
            <button type="button" className="cb-fc-primary" onClick={newCard} disabled={!data}>+ Create Card</button>
        </header>
        <div className="cb-fc-switch" aria-label="Flashcard views">
            <button aria-pressed={screen==="review"} onClick={()=>switchScreen("review")}>Study Session</button>
            <button aria-pressed={screen==="library"} onClick={()=>switchScreen("library")}>Card Library</button>
        </div>
        {error && <div role="alert" className="cb-fc-error"><p>{error}</p><button onClick={()=>{resetSession();refresh();}}>Reload Cards</button></div>}
        {notice && <p role="status" className="cb-fc-notice">{notice}</p>}
        {!data && !error && <p>Loading flashcards...</p>}
        {data && <>
            <div className="cb-fc-filters">
                <label>Subject<select value={subject} onChange={e=>{const value=e.target.value;changeDeck(()=>setSubject(value));}}>
                    <option>All subjects</option>{flashcardSubjects.map(s=><option key={s}>{s}</option>)}
                </select></label>
                <label className="cb-fc-check"><input type="checkbox" checked={customOnly} onChange={e=>{const value=e.target.checked;changeDeck(()=>setCustomOnly(value));}}/> Custom cards only</label>
            </div>
            <div className="cb-fc-stats">
                {[["Cards",stats.total],["New",stats.new],["Due now",stats.due],["Scheduled",stats.scheduled]].map(([label,value])=>
                    <div key={label}><span>{label}</span><strong>{value}</strong></div>
                )}
            </div>
            {screen==="review" && <>
                {!session ? <div className="cb-fc-panel cb-fc-start">
                    <h2>{subject === "All subjects" ? "All subjects" : subject}</h2>
                    <p>{stats.new + stats.due} cards ready to study. New and due cards are reviewed first.</p>
                    <div className="cb-fc-actions">
                        <button className="cb-fc-primary" onClick={()=>start("due")} disabled={stats.new+stats.due===0}>Start Due Review</button>
                        <button onClick={()=>start("all")} disabled={!stats.total}>Practice All</button>
                    </div>
                    <p className="cb-fc-hint">Both review modes save your ratings and update the next review date.</p>
                </div> : index>=queue.length ? <div className="cb-fc-panel cb-fc-complete">
                    <h2>Session complete</h2>
                    <p>Reviewed {counts.rated} of {queue.length} cards. Your ratings have been saved.</p>
                    <div className="cb-fc-stats cb-fc-rating-summary">
                        {ratingChoices.map(r=><div key={r}><span>{r}</span><strong>{counts[r]}</strong></div>)}
                    </div>
                    <button className="cb-fc-primary" onClick={resetSession}>Back to Study</button>
                </div> : current ? <div className="cb-fc-review">
                    <div className="cb-fc-progress-header"><span>Card {index+1} of {queue.length}</span><button onClick={stopSession}>End session</button></div>
                    <progress max={queue.length} value={index} aria-label="Session progress"/>
                    <article className="cb-fc-card">
                        <div className="cb-fc-card-meta"><span>{current.subject}</span><small>{cardStatus(previous,now)}</small></div>
                        <p className="cb-fc-card-label">Question</p>
                        <h2>{current.question}</h2>
                        {!revealed ? <div className="cb-fc-reveal"><p>Try to remember the answer before revealing it.</p><button className="cb-fc-primary" onClick={()=>setRevealed(true)}>Show Answer</button></div> : <>
                            <div className="cb-fc-answer"><p className="cb-fc-card-label">Answer</p><p>{current.answer}</p>
                                {current.example && <pre>{current.example}</pre>}
                            </div>
                            <p className="cb-fc-rate-label">How well did you remember?</p>
                            <div className="cb-fc-rating">
                                {ratingChoices.map(r=><button key={r} className={"cb-fc-"+r.toLowerCase()} onClick={()=>rate(r)}>
                                    <strong>{r}</strong><span>{intervalLabel(previous,r)}</span><small>{ratingDescriptions[r]}</small>
                                </button>)}
                            </div>
                        </>}
                    </article>
                    <button className="cb-fc-skip" onClick={advance}>Skip without rating</button>
                </div> : <div className="cb-fc-panel"><p>This card was removed. Continue to the next card.</p><button onClick={advance}>Continue</button></div>}
            </>}
            {screen==="library" && <>
                {form && <form className="cb-fc-panel cb-fc-form" onSubmit={saveCard}>
                    <h2>{editing ? "Edit custom card" : "Create a flashcard"}</h2>
                    <label>Subject<select value={form.subject} onChange={e=>updateForm("subject",e.target.value)}>{flashcardSubjects.map(s=><option key={s}>{s}</option>)}</select></label>
                    <label>Question<textarea required maxLength={300} rows={2} value={form.question} onChange={e=>updateForm("question",e.target.value)}/></label>
                    <label>Answer<textarea required maxLength={1000} rows={4} value={form.answer} onChange={e=>updateForm("answer",e.target.value)}/></label>
                    <label>Example (optional)<textarea maxLength={1500} rows={3} spellCheck={false} value={form.example} onChange={e=>updateForm("example",e.target.value)}/></label>
                    {editing && <p className="cb-fc-hint">Editing study content resets this card's review schedule.</p>}
                    <div className="cb-fc-actions"><button className="cb-fc-primary" type="submit">Save Card</button><button type="button" onClick={()=>{if(window.confirm("Discard the unsaved flashcard form?")){setForm(null);setEditing(null);}}}>Cancel</button></div>
                </form>}
                <div className="cb-fc-search"><input aria-label="Search cards" placeholder="Search questions, answers and examples" value={query} onChange={e=>setQuery(e.target.value)}/><span>{filtered.length} cards</span></div>
                <div className="cb-fc-library">
                    {filtered.map(card=>{
                        const p=data.progress[card.id];
                        const status=cardStatus(p,now);
                        return <article key={card.id} className="cb-fc-library-card">
                            <div className="cb-fc-card-meta"><span>{card.subject}{card.custom ? " · Custom" : ""}</span><small>{status}</small></div>
                            <h3>{card.question}</h3>
                            <details><summary>View answer</summary><p>{card.answer}</p>{card.example && <pre>{card.example}</pre>}</details>
                            {p && <small>Next review: {new Date(p.dueAt).toLocaleString()} · {p.reviews} ratings</small>}
                            {card.custom && <div className="cb-fc-actions"><button onClick={()=>editCard(card)}>Edit</button><button className="cb-fc-delete" onClick={()=>removeCard(card)}>Delete</button></div>}
                        </article>;
                    })}
                </div>
                {!filtered.length && <p className="cb-fc-panel">No cards match this selection.</p>}
            </>}
        </>}
        <p className="cb-fc-footnote">Uses a simple interval-based spaced repetition schedule. Cards and review history are stored locally in your current CodeBook workspace, not cloud-synchronized.</p>
    </section>;
}
