import {useEffect,useRef,useState} from "react";
import {useAccountStorage} from "../context/StorageContext.jsx";
import {getSavedPrograms} from "../services/savedProgramsService";
import {testLanguages,testingChallenges} from "../data/codeTestingChallenges";
import {executeTestCase,MAX_TEST_CASES,MAX_TEST_SOURCE,MAX_TEST_INPUT,MAX_EXPECTED_OUTPUT} from "../services/codeTestRunner";
import "../styles/code-testing-lab.css";

const freshCases = challenge => challenge.cases.map((item,index)=>({...item,id:"case-"+index}));

export default function CodeTestingLab({active}) {
    const desktop=Boolean(window.codebookDesktop?.isDesktop);
    const storage=useAccountStorage();
    const [language,setLanguage]=useState("Python");
    const [challengeIndex,setChallengeIndex]=useState(0);
    const [code,setCode]=useState(testingChallenges.Python[0].code);
    const [cases,setCases]=useState(()=>freshCases(testingChallenges.Python[0]));
    const [results,setResults]=useState([]);
    const [running,setRunning]=useState(false);
    const [status,setStatus]=useState("Ready");
    const [saved,setSaved]=useState([]);
    const [selectedSaved,setSelectedSaved]=useState("");
    const [savedNotice,setSavedNotice]=useState("");
    const session=useRef(null);
    const nextId=useRef(10);

    const challenge=testingChallenges[language][challengeIndex];

    useEffect(()=>{
        if (!active) return;
        try {setSaved(getSavedPrograms(storage));setSavedNotice("");}
        catch(error){setSavedNotice(error.message);}
    },[active,storage]);

    function stop() {
        const task=session.current;
        if (!task) return;
        task.cancelled=true;
        session.current=null;
        task.current?.stop();
        setRunning(false);
        setStatus("Stopped");
    }

    useEffect(()=>{
        if (!active) stop();
    },[active]);

    useEffect(()=>()=> {
        const task=session.current;
        if(task){task.cancelled=true;session.current=null;task.current?.stop();}
    },[]);

    function loadExample(nextLanguage,index) {
        if (running) return;
        const example=testingChallenges[nextLanguage][index];
        setLanguage(nextLanguage);
        setChallengeIndex(index);
        setCode(example.code);
        setCases(freshCases(example));
        setSelectedSaved("");
        setResults([]);
        setStatus("Ready");
    }

    function loadSaved() {
        const record=saved.find(item=>item.id===selectedSaved && item.language===language);
        if(!record || running) return;
        if(record.code.length>MAX_TEST_SOURCE) {
            setSavedNotice("The selected program exceeds the Test Lab source limit; source was not changed.");
            return;
        }
        if (!window.confirm("Replace the Test Lab source with this saved program? Existing test cases will be kept.")) return;
        setCode(record.code);
        setSavedNotice("Loaded: "+record.title);
        setResults([]);
        setStatus("Ready");
    }

    function editCase(id,key,value) {
        setCases(previous=>previous.map(item=>item.id===id?{...item,[key]:value}:item));
        setResults([]);
        setStatus("Ready");
    }

    function addCase() {
        if(cases.length>=MAX_TEST_CASES) return;
        setCases(previous=>[...previous,{id:"user-"+nextId.current++,name:"Custom case",input:"",expected:""}]);
        setResults([]);
        setStatus("Ready");
    }

    function removeCase(id) {
        if(cases.length<=1) return;
        setCases(previous=>previous.filter(item=>item.id!==id));
        setResults([]);
        setStatus("Ready");
    }

    async function runAll() {
        if(desktop || session.current || !code.trim() || !cases.length) return;
        const task={cancelled:false,current:null};
        session.current=task;
        setResults([]);
        setRunning(true);
        setStatus("Running test 1 of "+cases.length);
        const snapshot=cases.map(item=>({...item}));
        try {
            for(let index=0;index<snapshot.length;index++){
                if(task.cancelled || session.current!==task) return;
                const item=snapshot[index];
                setStatus("Running test "+(index+1)+" of "+snapshot.length);
                const result=await new Promise(resolve=>{
                    try {
                        task.current=executeTestCase({
                            language,code,input:item.input,expected:item.expected,
                            onComplete:resolve
                        });
                    } catch(error) {
                        resolve({status:"Error",actual:"",expected:item.expected,detail:error.message,elapsed:0});
                    }
                });
                task.current=null;
                if(task.cancelled || session.current!==task) return;
                setResults(previous=>[...previous,{...result,id:item.id,name:item.name||"Unnamed test",input:item.input}]);
            }
            if(session.current===task) {
                setStatus("Testing complete");
                setRunning(false);
                session.current=null;
            }
        } catch (error) {
            if(session.current===task) {
                task.current?.stop();
                setStatus(error.message||"Testing failed");
                setRunning(false);
                session.current=null;
            }
        }
    }

    const passed=results.filter(result=>result.status==="Passed").length;
    const failed=results.filter(result=>result.status==="Failed").length;
    const errors=results.filter(result=>result.status==="Error").length;

    return <section className="cb-test-lab">
        <header className="cb-test-header">
            <div><h1>Code Testing Lab</h1><p>Test a program against expected results.</p></div>
            <div className="cb-test-buttons">
                <button className="cb-test-primary" disabled={desktop||running||!code.trim()} onClick={runAll}>Run All Tests</button>
                <button disabled={!running} onClick={stop}>Stop</button>
            </div>
        </header>
        {desktop && <p className="cb-test-alert">Test execution is available in the CodeBook web edition.</p>}
        <div className="cb-test-toolbar">
            <label>Language<select value={language} disabled={running} onChange={e=>loadExample(e.target.value,0)}>{testLanguages.map(item=><option key={item}>{item}</option>)}</select></label>
            <label>Practice exercise<select value={challengeIndex} disabled={running} onChange={e=>loadExample(language,Number(e.target.value))}>{testingChallenges[language].map((item,index)=><option key={item.title} value={index}>{item.title}</option>)}</select></label>
            <label>Saved program<select value={selectedSaved} disabled={running} onChange={e=>setSelectedSaved(e.target.value)}>
                <option value="">Select saved program</option>
                {saved.filter(item=>item.language===language).map(item=><option key={item.id} value={item.id}>{item.title}</option>)}
            </select></label>
            <button disabled={running||!selectedSaved} onClick={loadSaved}>Load Code</button>
        </div>
        {savedNotice && <p className="cb-test-note" role="status">{savedNotice}</p>}
        <p className="cb-test-instruction">{challenge.instruction}</p>
        <div className="cb-test-workspace">
            <div className="cb-test-panel">
                <div className="cb-test-panel-title"><strong>Source Code</strong><button disabled={running} onClick={()=>loadExample(language,challengeIndex)}>Reset example</button></div>
                <textarea aria-label="Test source code" className="cb-test-source" spellCheck={false} disabled={running} maxLength={MAX_TEST_SOURCE} value={code} onChange={e=>{setCode(e.target.value);setResults([]);setStatus("Ready");}}/>
                <p className="cb-test-pad cb-test-note">{language==="JavaScript"?"Use ES5 JavaScript. Input lines are available in the array input. Use console.log for output.":language==="Python"?"Use input() to read one line and print() for output. Input text is not echoed during tests.":"Every test starts with a new students table. Optional setup SQL runs before the main query, without displaying its output."}</p>
            </div>
            <div className="cb-test-panel">
                <div className="cb-test-panel-title"><strong>Test Cases ({cases.length}/{MAX_TEST_CASES})</strong><button disabled={running||cases.length>=MAX_TEST_CASES} onClick={addCase}>+ Add Case</button></div>
                <div className="cb-test-case-list">
                    {cases.map((item,index)=><div key={item.id} className="cb-test-case">
                        <div className="cb-test-case-head"><strong>Case {index+1}</strong><button aria-label={"Remove case "+(index+1)} disabled={running||cases.length===1} onClick={()=>removeCase(item.id)}>Remove</button></div>
                        <input aria-label={"Case "+(index+1)+" name"} value={item.name} maxLength={60} disabled={running} onChange={e=>editCase(item.id,"name",e.target.value)}/>
                        <label>{language==="SQL"?"Optional setup SQL":"Input (one value per line)"}
                            <textarea aria-label={"Case "+(index+1)+" input"} rows={2} maxLength={MAX_TEST_INPUT} spellCheck={false} disabled={running} value={item.input} onChange={e=>editCase(item.id,"input",e.target.value)}/>
                        </label>
                        <label>Expected output
                            <textarea aria-label={"Case "+(index+1)+" expected output"} rows={3} maxLength={MAX_EXPECTED_OUTPUT} spellCheck={false} disabled={running} value={item.expected} onChange={e=>editCase(item.id,"expected",e.target.value)}/>
                        </label>
                    </div>)}
                </div>
            </div>
        </div>
        <section className="cb-test-results">
            <h2>Test Results</h2>
            <p role="status" className="cb-test-status">{status}</p>
            <div className="cb-test-summary">
                <div><strong>{results.length}/{cases.length}</strong><span>Completed</span></div>
                <div><strong className="passed">{passed}</strong><span>Passed</span></div>
                <div><strong className="failed">{failed}</strong><span>Failed</span></div>
                <div><strong className="errored">{errors}</strong><span>Errors</span></div>
            </div>
            {results.map((result,index)=><article className="cb-test-result" key={result.id}>
                <div className="cb-test-result-title"><strong>{index+1}. {result.name}</strong><span className={result.status==="Passed"?"passed":result.status==="Failed"?"failed":"errored"}>{result.status}</span><small>{result.elapsed} ms</small></div>
                {result.detail && <p className="cb-test-alert">{result.detail}</p>}
                <div className="cb-test-output-grid"><div><label>Expected output</label><pre>{result.expected||"(empty)"}</pre></div><div><label>Actual output</label><pre>{result.actual||"(empty)"}</pre></div></div>
            </article>)}
            <p className="cb-test-note">Results compare text output, ignoring line-ending differences and trailing spaces/newlines. These visible cases are practice checks, not a guarantee of overall correctness. Each test has execution and output limits; no code is sent to a server.</p>
        </section>
    </section>;
}
