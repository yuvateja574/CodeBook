import {useEffect,useMemo,useState} from 'react';
import {RECURSION_ALGORITHMS,parseRecursionInput,recursionSteps} from '../data/dsaRecursion.js';
import '../styles/dsa-recursion.css';

function CallStack({step}){
 return <div className="cb-rec-stack" aria-label="Recursive call stack">
  <h2>Call stack <small>top frame first</small></h2>
  {step.stack.length?[...step.stack].reverse().map((frame,i)=><div key={frame.id} className={'cb-rec-frame'+(i===0?' current':'')}><span>{frame.label}</span><small>{i===0?'Active':'Waiting'}</small></div>):<div className="cb-rec-empty">Call stack is empty.</div>}
 </div>;
}
function Hanoi({step,n}){
 return <div className="cb-hanoi" role="img" aria-label={Object.entries(step.pegs).map(([p,disks])=>`Peg ${p}: ${disks.join(', ')||'empty'}`).join('; ')}>
  {Object.entries(step.pegs).map(([peg,disks])=><div key={peg} className={'cb-hanoi-peg'+(step.move?.to===peg?' destination':'')}>
    <div className="cb-hanoi-tower">
      <div className="cb-hanoi-rod"/>
      <div className="cb-hanoi-disks">{disks.map(disk=><div key={disk} className={'cb-hanoi-disk'+(step.move?.disk===disk&&step.move?.to===peg?' moved':'')} style={{width:`${28+disk/n*62}%`,backgroundColor:`hsl(${225+disk*23} 64% 48%)`}}>{disk}</div>)}</div>
      <div className="cb-hanoi-base"/>
    </div>
    <strong>{peg}</strong><small>{peg==='A'?'Source':peg==='B'?'Spare':'Destination'}</small>
  </div>)}
 </div>;
}
export default function DSARecursion(){
 const [algorithm,setAlgorithm]=useState('factorial'),[n,setN]=useState(5),[draft,setDraft]=useState('5'),[position,setPosition]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(6),[error,setError]=useState('');
 const steps=useMemo(()=>recursionSteps(algorithm,n),[algorithm,n]),last=steps.length-1,complete=position>=last,step=steps[Math.min(position,last)],meta=RECURSION_ALGORITHMS[algorithm];
 useEffect(()=>{if(!playing||complete)return;const timer=window.setTimeout(()=>setPosition(p=>Math.min(last,p+1)),1180-speed*105);return()=>window.clearTimeout(timer)},[playing,complete,position,last,speed]);
 useEffect(()=>{if(complete)setPlaying(false)},[complete]);
 function reset(){setPlaying(false);setPosition(0);setError('')}
 function select(id){const next=RECURSION_ALGORITHMS[id].initial;setAlgorithm(id);setN(next);setDraft(String(next));reset()}
 function apply(e){e.preventDefault();try{const next=parseRecursionInput(algorithm,draft);setN(next);setDraft(String(next));reset()}catch(err){setError(err.message)}}
 function seek(p){setPlaying(false);setPosition(Math.max(0,Math.min(last,p)))}
 return <section>
  <div className="cb-dsa-tabs" aria-label="Recursion algorithm">{Object.entries(RECURSION_ALGORITHMS).map(([id,item])=><button type="button" key={id} className={algorithm===id?'selected':''} aria-pressed={algorithm===id} onClick={()=>select(id)}>{item.name}</button>)}</div>
  <div className="cb-dsa-card">
   <div className="cb-dsa-chart-header"><h2>{meta.name}</h2><span>{complete?'Complete':playing?'Playing':'Paused'}</span></div>
   <form className="cb-rec-input" onSubmit={apply}><label>{algorithm==='hanoi'?'Number of disks':'Input n'}<input value={draft} inputMode="numeric" maxLength={2} onChange={e=>{setDraft(e.target.value);setError('')}}/></label><button type="submit" className="primary">Apply input</button></form>
   <p className="cb-dsa-hint">Input range: {meta.minimum}–{meta.maximum}. Limits keep step animations responsive.</p>
   {error&&<p className="cb-dsa-error" role="alert">{error}</p>}
   {algorithm==='hanoi'&&<Hanoi step={step} n={n}/>}
   <div className="cb-rec-panels"><CallStack step={step}/><div className="cb-rec-returns">
    <h2>Recent returns</h2>{step.returned.length?[...step.returned].reverse().map(f=><div key={f.id} className="cb-rec-return"><span>{f.label}</span><strong>{f.result===null?'Returned':f.result}</strong></div>):<div className="cb-rec-empty">No calls have returned yet.</div>}
   </div></div>
   <p className="cb-dsa-message" aria-live={playing?'off':'polite'}>{step.message}</p>
   <div className="cb-dsa-metrics">
    {[[step.calls,'Function calls'],[step.maxDepth,'Maximum depth'],[algorithm==='hanoi'?step.moves:complete?step.result:'—',algorithm==='hanoi'?'Disk moves':'Final result'],[`${position} / ${last}`,'Step']].map(([v,label])=><div key={label}><small>{label}</small><strong>{v}</strong></div>)}
   </div>
   {algorithm==='hanoi'&&<p className="cb-dsa-hint">Minimum required disk moves: 2<sup>{n}</sup> − 1 = {2**n-1}. The animation shows the optimal recursive solution.</p>}
   <label className="cb-dsa-range">Timeline<input type="range" min="0" max={last} value={position} onChange={e=>seek(Number(e.target.value))}/></label>
   <div className="cb-dsa-controls">
    <button type="button" className="primary" onClick={()=>{if(playing){setPlaying(false);return}if(complete)setPosition(0);setPlaying(true)}}>{playing?'Pause':complete?'Replay':'Play'}</button>
    <button type="button" disabled={position===0} onClick={()=>seek(position-1)}>Previous</button><button type="button" disabled={complete} onClick={()=>seek(position+1)}>Next</button><button type="button" onClick={reset}>Reset</button>
    <label className="cb-dsa-speed">Speed: {speed}/10<input type="range" min="1" max="10" value={speed} onChange={e=>setSpeed(Number(e.target.value))}/></label>
   </div>
  </div>
  <div className="cb-dsa-details">
   <article className="cb-dsa-card"><h2>How it works</h2><p>{meta.description}</p><dl><div><dt>Base case</dt><dd>{meta.base}</dd></div><div><dt>Time complexity</dt><dd>{meta.time}</dd></div><div><dt>Auxiliary space</dt><dd>{meta.space}</dd></div></dl><p className="cb-dsa-hint">Algorithm complexity excludes additional visualization snapshots. Fibonacci uses the naive recursive implementation without memoization.</p></article>
   <article className="cb-dsa-card"><h2>Pseudocode</h2><pre>{meta.code}</pre></article>
  </div>
 </section>;
}
