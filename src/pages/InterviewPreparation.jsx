import {memo,useCallback,useEffect,useMemo,useRef,useState} from "react";
import {useAccountStorage} from "../context/StorageContext.jsx";
import {interviewSubjects,interviewDifficulties} from "../data/interviewQuestions.js";
import {interviewTasks} from "../data/interviewTasks.js";
import {
    INTERVIEW_KEY,interviewCounts,interviewMinutes,filterInterviewQuestions,createInterview,
    questionById,secondsRemaining,finishInterview,saveInterviewResult,deleteInterviewResult,
    readInterviewHistory,interviewReview
} from "../services/interviewService.js";
import "../styles/interview-preparation.css";

const letters=["A","B","C","D"];
const formatTime=seconds=>Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");
const viewLabels=[["bank","Question Bank"],["coding","Practical Exercises"],["mock","Mock Interview"],["history","History"]];

function SubjectSelect({value,onChange,label="Subject"}){
    return <label>{label}<select value={value} onChange={e=>onChange(e.target.value)}>
        <option>All subjects</option>{interviewSubjects.map(s=><option key={s}>{s}</option>)}
    </select></label>;
}
function DifficultySelect({value,onChange}){
    return <label>Difficulty<select value={value} onChange={e=>onChange(e.target.value)}>
        <option>Mixed</option>{interviewDifficulties.map(d=><option key={d}>{d}</option>)}
    </select></label>;
}
function Options({question,choice,onSelect,revealed=false,name}){
    return <div className="cb-ip-options">
        {question.options.map((option,i)=>{
            const status=revealed&&i===question.correctIndex?"correct":revealed&&choice===i?"incorrect":choice===i?"selected":"";
            return <label key={i} className={"cb-ip-option "+status}>
                <input type="radio" name={name} checked={choice===i} disabled={revealed} onChange={()=>onSelect(i)}/>
                <span className="cb-ip-letter">{letters[i]}</span><span>{option}</span>
                {revealed&&i===question.correctIndex&&<small>Correct answer</small>}
                {revealed&&choice===i&&i!==question.correctIndex&&<small>Your answer</small>}
            </label>;
        })}
    </div>;
}
function PracticeQuestion({question}){
    const [choice,setChoice]=useState(null);
    const [revealed,setRevealed]=useState(false);
    return <article className="cb-ip-panel cb-ip-bank-card">
        <div className="cb-ip-meta"><span>{question.subject}</span><span>{question.difficulty}</span></div>
        <h3>{question.prompt}</h3>
        <Options question={question} choice={choice} onSelect={setChoice} revealed={revealed} name={"practice-"+question.id}/>
        {revealed?<><p className={"cb-ip-explanation "+(choice===null?"":choice===question.correctIndex?"cb-ip-success":"cb-ip-warning")}>
            <strong>{choice===null?"Explanation":choice===question.correctIndex?"Correct":"Not quite"}</strong>
            {question.explanation}
        </p><button onClick={()=>{setChoice(null);setRevealed(false);}}>Try Again</button></>:
        <button className="cb-ip-primary" onClick={()=>setRevealed(true)}>{choice===null?"Show Answer":"Check Answer"}</button>}
    </article>;
}
function QuestionBank(){
    const [subject,setSubject]=useState("All subjects");
    const [difficulty,setDifficulty]=useState("Mixed");
    const [query,setQuery]=useState("");
    const questions=useMemo(()=>{
        const q=query.trim().toLowerCase();
        return filterInterviewQuestions(subject,difficulty).filter(item=>!q||[item.subject,item.prompt].some(v=>v.toLowerCase().includes(q)));
    },[subject,difficulty,query]);
    return <>
        <div className="cb-ip-filters">
            <SubjectSelect value={subject} onChange={setSubject}/>
            <DifficultySelect value={difficulty} onChange={setDifficulty}/>
            <label>Search questions<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. array"/></label>
        </div>
        <p className="cb-ip-muted">{questions.length} questions</p>
        <div className="cb-ip-bank">
            {questions.map(question=><PracticeQuestion key={question.id} question={question}/>)}
            {!questions.length&&<p className="cb-ip-panel">No questions match this selection.</p>}
        </div>
    </>;
}

function PracticalExercises(){
    const [subject,setSubject]=useState("Python");
    const [drafts,setDrafts]=useState({});
    const [shown,setShown]=useState({});
    const [checked,setChecked]=useState({});
    const task=interviewTasks.find(t=>t.subject===subject);
    return <>
        <div className="cb-ip-filters">
            <label>Subject<select value={subject} onChange={e=>setSubject(e.target.value)}>{interviewSubjects.map(s=><option key={s}>{s}</option>)}</select></label>
        </div>
        <article className="cb-ip-panel cb-ip-task">
            <div className="cb-ip-meta"><span>{task.subject}</span><span>Practical exercise</span></div>
            <h2>{task.title}</h2><p>{task.prompt}</p>
            <div className="cb-ip-example"><strong>Example</strong><pre>{task.example}</pre></div>
            <label>Write your solution<textarea spellCheck={false} rows={10} maxLength={20000} value={drafts[task.id]||""}
                onChange={e=>{const value=e.target.value;setDrafts(d=>({...d,[task.id]:value}));setChecked(c=>({...c,[task.id]:false}));}}
                placeholder="Work through the problem here. Your draft is kept only while this page is open."/></label>
            <div className="cb-ip-actions">
                <button className="cb-ip-primary" onClick={()=>setShown(s=>({...s,[task.id]:!s[task.id]}))}>{shown[task.id]?"Hide Solution":"Show Model Solution"}</button>
                <button onClick={()=>{if(window.confirm("Clear this exercise draft?")){setDrafts(d=>({...d,[task.id]:""}));setChecked(c=>({...c,[task.id]:false}));}}}>Clear Draft</button>
            </div>
            {shown[task.id]&&<div className="cb-ip-solution">
                <h3>Model solution</h3><pre>{task.solution}</pre><p>{task.explanation}</p>
                <label className="cb-ip-checkbox"><input type="checkbox" checked={Boolean(checked[task.id])} onChange={e=>{const value=e.target.checked;setChecked(c=>({...c,[task.id]:value}));}}/> I compared my solution with the model answer.</label>
            </div>}
            <p className="cb-ip-muted">Self-review only: no code or commands are executed here. Use the existing Playground or Test Lab for supported languages.</p>
        </article>
    </>;
}

const MemoQuestionBank=memo(QuestionBank);
const MemoPracticalExercises=memo(PracticalExercises);

function ResultView({result,onBack,backLabel}){
    const rows=useMemo(()=>interviewReview(result),[result]);
    const [filter,setFilter]=useState("All");
    const elapsed=Math.floor((result.endedAt-result.startedAt)/1000);
    return <div className="cb-ip-result">
        <div className="cb-ip-panel cb-ip-result-head">
            <div><div className="cb-ip-meta"><span>{result.subject}</span><span>{result.difficulty}</span></div>
                <h2>{result.reason==="timeout"?"Time is up":"Interview complete"}</h2>
                <p>{result.correct} of {result.count} correct · {formatTime(elapsed)} elapsed</p></div>
            <div className="cb-ip-score"><strong>{result.percentage}%</strong><span>Score</span></div>
        </div>
        <div className="cb-ip-stats">
            {[[result.correct,"Correct"],[result.incorrect,"Incorrect"],[result.unanswered,"Unanswered"]].map(([v,label])=><div key={label}><span>{label}</span><strong>{v}</strong></div>)}
        </div>
        <div className="cb-ip-filters">
            <label>Review answers<select value={filter} onChange={e=>setFilter(e.target.value)}>{["All","Correct","Incorrect","Unanswered"].map(s=><option key={s}>{s}</option>)}</select></label>
            <button onClick={onBack}>{backLabel}</button>
        </div>
        <div className="cb-ip-review">
            {rows.filter(row=>filter==="All"||row.status===filter).map(({question,choice,status})=><article className="cb-ip-panel" key={question.id}>
                <div className="cb-ip-meta"><span>{question.subject} · {question.difficulty}</span><span className={status==="Correct"?"cb-ip-success":status==="Incorrect"?"cb-ip-warning":""}>{status}</span></div>
                <h3>{question.prompt}</h3>
                <p><strong>Your answer: </strong>{choice===null?"Not answered":question.options[choice]}</p>
                <p><strong>Correct answer: </strong>{question.options[question.correctIndex]}</p>
                <p className="cb-ip-explanation">{question.explanation}</p>
            </article>)}
            {!rows.some(row=>filter==="All"||row.status===filter)&&<p className="cb-ip-muted">No answers in this category.</p>}
        </div>
    </div>;
}

export default function InterviewPreparation({active=true}){
    const storage=useAccountStorage();
    return <InterviewWorkspace key={storage.scope} storage={storage} active={active}/>;
}

function InterviewWorkspace({storage,active}){
    const [view,setView]=useState("bank");
    // Keep each study view mounted after its first visit, preserving exercise drafts.
    const [opened,setOpened]=useState(["bank"]);
    const [history,setHistory]=useState([]);
    const [historyError,setHistoryError]=useState("");
    const [notice,setNotice]=useState("");
    const [subject,setSubject]=useState("All subjects");
    const [difficulty,setDifficulty]=useState("Mixed");
    const [count,setCount]=useState(5);
    const [minutes,setMinutes]=useState(5);
    const [session,setSession]=useState(null);
    const [answers,setAnswers]=useState({});
    const [pos,setPos]=useState(0);
    const [now,setNow]=useState(Date.now);
    const [result,setResult]=useState(null);
    const [unsaved,setUnsaved]=useState(false);
    const [historyResult,setHistoryResult]=useState(null);
    const finalizing=useRef(null);
    const liveAnswers=useRef({});
    const available=useMemo(()=>filterInterviewQuestions(subject,difficulty).length,[subject,difficulty]);
    const effectiveCount=interviewCounts.includes(count)&&count<=available?count:[...interviewCounts].reverse().find(c=>c<=available);
    const refresh=useCallback(()=>{
        try{setHistory(readInterviewHistory(storage));setHistoryError("");}
        catch(e){setHistory([]);setHistoryError(e.message||"Cannot load history.");}
    },[storage]);
    useEffect(()=>{
        if(!active)return;
        refresh();
        const key=storage.getKey(INTERVIEW_KEY);
        const handle=e=>{if(e.key===key||e.key===null)refresh();};
        window.addEventListener("storage",handle);
        return()=>window.removeEventListener("storage",handle);
    },[active,storage,refresh]);

    const save=useCallback(value=>{
        try{setHistory(saveInterviewResult(storage,value));setUnsaved(false);setHistoryError("");setNotice("Interview saved in History.");}
        catch(e){setUnsaved(true);setHistoryError(e.message||"Unable to save this interview.");setNotice("");}
    },[storage]);

    const complete=useCallback((current,finishedAt)=>{
        if(!current||finalizing.current===current.id)return;
        finalizing.current=current.id;
        try{
            const completed=finishInterview(current,liveAnswers.current,finishedAt);
            setSession(null);setResult(completed);setNotice("");save(completed);
        }catch(e){setNotice(e.message);setSession(null);}
    },[save]);
    useEffect(()=>{
        if(!session)return;
        function tick(){const time=Date.now();setNow(previous=>secondsRemaining(session,previous)===secondsRemaining(session,time)?previous:time);if(time>=session.deadline)complete(session,time);}
        tick();
        const timer=setInterval(tick,250);
        window.addEventListener("focus",tick);
        return()=>{clearInterval(timer);window.removeEventListener("focus",tick);};
    },[session,complete]);
    function selectView(next){
        if(next===view)return;
        if(session){
            setNotice("Finish or abandon the current mock interview before switching views.");
            return;
        }
        setView(next);setOpened(o=>o.includes(next)?o:[...o,next]);setNotice("");
        if(next==="history"){setHistoryResult(null);refresh();}
    }
    function start(){
        try{
            const time=Date.now(),next=createInterview({subject,difficulty,count:effectiveCount,minutes},time);
            finalizing.current=null;liveAnswers.current={};
            setAnswers({});setPos(0);setNow(time);setNotice("");setResult(null);setUnsaved(false);setSession(next);
        }catch(e){setNotice(e.message);}
    }
    function choose(value){
        if(!session)return;
        if(Date.now()>=session.deadline){complete(session,Date.now());return;}
        const id=session.questionIds[pos], updated={...liveAnswers.current};
        if(value===null)delete updated[id];else updated[id]=value;
        liveAnswers.current=updated;setAnswers(updated);
    }
    function goTo(next){
        if(!session)return;
        if(Date.now()>=session.deadline){complete(session,Date.now());return;}
        setPos(Math.max(0,Math.min(session.count-1,next)));
    }
    function submit(){
        if(!session)return;
        const missing=session.count-Object.keys(liveAnswers.current).length;
        if(!window.confirm(missing?("Submit with "+missing+" unanswered question(s)?"):"Submit this interview?"))return;
        complete(session,Date.now());
    }
    function abandon(){
        if(!session||!window.confirm("Abandon this interview? This unfinished session will not be saved."))return;
        if(Date.now()>=session.deadline){complete(session,Date.now());return;}
        finalizing.current=session.id;setSession(null);setNotice("Interview abandoned.");
    }
    function newMock(){
        if(unsaved&&!window.confirm("This result could not be saved. Discard it and start another interview?"))return;
        setResult(null);setUnsaved(false);setNotice("");
    }
    function remove(item){
        if(!window.confirm("Delete this saved interview result?"))return;
        try{setHistory(deleteInterviewResult(storage,item.id));setHistoryError("");setNotice("Interview result deleted.");}
        catch(e){setHistoryError(e.message);}
    }

    const q=session?questionById(session.questionIds[pos]):null;
    const answered=Object.keys(answers).length;
    const left=session?secondsRemaining(session,now):0;
    return <section className="cb-interview">
        <header className="cb-ip-header"><h1>Interview Preparation</h1><p>Practice programming concepts, solve practical tasks and take timed mock interviews.</p></header>
        <nav className="cb-ip-nav" aria-label="Interview preparation views">
            {viewLabels.map(([id,label])=><button key={id} aria-pressed={view===id} onClick={()=>selectView(id)} disabled={session&&view!==id}>{label}</button>)}
        </nav>
        {notice&&<p role="status" className="cb-ip-notice">{notice}</p>}
        {historyError&&<div role="alert" className="cb-ip-error"><p>{historyError}</p><button onClick={refresh}>Reload History</button></div>}
        {unsaved&&result&&<div role="alert" className="cb-ip-error"><p>This completed interview is not saved. Retry before closing the page.</p><button onClick={()=>save(result)}>Retry Save</button></div>}
        {opened.includes("bank")&&<div hidden={view!=="bank"}><MemoQuestionBank/></div>}
        {opened.includes("coding")&&<div hidden={view!=="coding"}><MemoPracticalExercises/></div>}
        {view==="mock"&&<>
            {session&&q?<div className="cb-ip-mock">
                <div className="cb-ip-session-head">
                    <div><strong>{session.subject} · {session.difficulty}</strong><p>{answered} of {session.count} answered</p></div>
                    <div className={"cb-ip-timer "+(left<=60?"cb-ip-warning":"")} aria-label="Time remaining">{formatTime(left)}</div>
                    <button onClick={abandon}>Abandon</button>
                </div>
                <progress max={session.count} value={answered} aria-label="Questions answered"/>
                <div className="cb-ip-number-nav" aria-label="Question navigation">
                    {session.questionIds.map((id,i)=><button key={id} aria-current={pos===i?"step":undefined}
                        aria-label={"Question "+(i+1)+(Object.hasOwn(answers,id)?", answered":", unanswered")}
                        className={(Object.hasOwn(answers,id)?"answered ":"")+(pos===i?"current":"")} onClick={()=>goTo(i)}>{i+1}</button>)}
                </div>
                <article className="cb-ip-panel cb-ip-mock-question">
                    <div className="cb-ip-meta"><span>Question {pos+1} of {session.count}</span><span>{q.subject} · {q.difficulty}</span></div>
                    <h2>{q.prompt}</h2>
                    <Options question={q} choice={answers[q.id]??null} onSelect={choose} name={"mock-"+q.id}/>
                    <button onClick={()=>choose(null)} disabled={!Object.hasOwn(answers,q.id)}>Clear answer</button>
                </article>
                <div className="cb-ip-actions cb-ip-mock-controls">
                    <button disabled={pos===0} onClick={()=>goTo(pos-1)}>Previous</button>
                    <button disabled={pos===session.count-1} onClick={()=>goTo(pos+1)}>Next</button>
                    <button className="cb-ip-primary" onClick={submit}>Submit Interview</button>
                </div>
            </div>:result?<ResultView key={result.id} result={result} onBack={newMock} backLabel="New Interview"/>:
            <div className="cb-ip-panel cb-ip-config">
                <h2>Configure Mock Interview</h2>
                <div className="cb-ip-filters">
                    <SubjectSelect value={subject} onChange={setSubject}/>
                    <DifficultySelect value={difficulty} onChange={setDifficulty}/>
                    <label>Questions<select value={effectiveCount??""} onChange={e=>setCount(Number(e.target.value))}>
                        {interviewCounts.filter(c=>c<=available).map(c=><option key={c} value={c}>{c}</option>)}
                    </select></label>
                    <label>Time limit<select value={minutes} onChange={e=>setMinutes(Number(e.target.value))}>{interviewMinutes.map(m=><option key={m} value={m}>{m} minutes</option>)}</select></label>
                </div>
                <p>{available} matching questions · {effectiveCount??0} selected · {minutes} minutes</p>
                <p className="cb-ip-muted">Questions are randomly selected. Scores appear after submission, and the timer continues while you switch Playground tabs. Reloading or leaving the Playground discards an unfinished interview.</p>
                <button className="cb-ip-primary" onClick={start} disabled={!effectiveCount}>Start Interview</button>
            </div>}
        </>}
        {view==="history"&&<>
            {historyResult?<ResultView key={historyResult.id} result={historyResult} onBack={()=>setHistoryResult(null)} backLabel="Back to History"/>:
            <div className="cb-ip-history">
                <div className="cb-ip-history-header"><h2>Completed Interviews</h2><button onClick={refresh}>Refresh</button></div>
                <p className="cb-ip-muted">The most recent 50 completed interviews are stored in this local workspace.</p>
                {history.map(item=><article key={item.id} className="cb-ip-panel cb-ip-history-item">
                    <div><h3>{item.subject} · {item.difficulty}</h3><p>{new Date(item.endedAt).toLocaleString()} · {item.correct}/{item.count} correct{item.reason==="timeout"?" · Time expired":""}</p></div>
                    <strong className="cb-ip-history-score">{item.percentage}%</strong>
                    <div className="cb-ip-actions"><button onClick={()=>setHistoryResult(item)}>Review</button><button className="cb-ip-delete" onClick={()=>remove(item)}>Delete</button></div>
                </article>)}
                {!history.length&&!historyError&&<div className="cb-ip-panel">No completed interviews yet. Start a mock interview to build your history.</div>}
            </div>}
        </>}
        <p className="cb-ip-footnote">Practice material and scores are educational, not professional hiring assessments. History stays in your local CodeBook workspace; no AI service or cloud synchronization is used.</p>
    </section>;
}
