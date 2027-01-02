import {useState} from 'react';
import {STRUCTURES,createStructure,parseStructureValue,logicalValues,structureOperation} from '../data/dsaLinearStructures.js';
import '../styles/dsa-linear-structures.css';

function start(kind,capacity=8){
  return {state:createStructure(kind,capacity),message:`Empty ${STRUCTURES[kind].name.toLowerCase()}. Choose an operation.`,kind:'info',index:null,returned:null,operation:'start'};
}
function StructureDiagram({entry}){
  const {state,index}=entry;
  const {slots,kind,size,capacity,front}=state;
  const rear=size?(front+size-1)%capacity:null;
  const indices=kind==='stack'?Array.from({length:capacity},(_,i)=>capacity-1-i):Array.from({length:capacity},(_,i)=>i);
  return (
    <div className={'cb-structure-diagram '+kind} aria-label={`${kind}: ${logicalValues(state).join(', ') || 'empty'}`}>
      {indices.map(i=>{
        const filled=slots[i]!==null;
        const marker=kind==='stack'?(size>0&&i===size-1?'Top':''):(size&&i===front&&i===rear?'Front · Rear':size&&i===front?'Front':size&&i===rear?'Rear':'');
        return <div key={i} className={'cb-structure-slot '+(filled?'filled':'empty')+(index===i?' highlighted':'')}><small>Index {i}</small><strong>{filled?slots[i]:'—'}</strong><span>{marker||'\u00a0'}</span></div>
      })}
    </div>
  );
}
export default function DSAStackQueue(){
  const [kind,setKind]=useState('stack');
  const [history,setHistory]=useState([start('stack')]);
  const [position,setPosition]=useState(0);
  const [value,setValue]=useState('42');
  const [error,setError]=useState('');
  const entry=history[Math.min(position,history.length-1)],state=entry.state,meta=STRUCTURES[kind];
  function reset(nextKind=kind,capacity=state.capacity){
    setKind(nextKind);setHistory([start(nextKind,capacity)]);setPosition(0);setError('');
  }
  function operate(op){
    try {
      const next=structureOperation(state,op,op==='add'?parseStructureValue(value):undefined);
      const entries=[...history.slice(0,position+1),next].slice(-121);
      setHistory(entries);setPosition(entries.length-1);setError('');
    }catch(err){setError(err.message)}
  }
  return <section>
    <div className="cb-dsa-tabs" aria-label="Data structure">
      {Object.entries(STRUCTURES).map(([id,item])=><button type="button" key={id} className={kind===id?'selected':''} aria-pressed={kind===id} onClick={()=>{if(kind!==id)reset(id)}}>{item.name}</button>)}
    </div>
    <div className="cb-dsa-card">
      <div className="cb-dsa-chart-header"><h2>{meta.name}</h2><span>{meta.rule}</span></div>
      <p>{meta.description}</p>
      <div className="cb-structure-setup">
        <label>Capacity<select value={state.capacity} onChange={e=>{if(state.size===0)reset(kind,Number(e.target.value));else if(window.confirm('Changing capacity starts an empty structure. Continue?'))reset(kind,Number(e.target.value))}}>{Array.from({length:10},(_,i)=>i+3).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
        <span className="cb-structure-count">{state.size} / {state.capacity} occupied</span>
      </div>
      <StructureDiagram entry={entry}/>
      <div className="cb-structure-order"><strong>{kind==='stack'?'Order (bottom → top)':'Order (front → rear)'}</strong><p>{logicalValues(state).join(' → ')||'Empty'}</p></div>
      <p className={'cb-dsa-message cb-structure-message '+entry.kind} aria-live="polite">{entry.message}</p>
      <form className="cb-structure-operations" onSubmit={e=>{e.preventDefault();operate('add')}}>
        <label>Value<input value={value} maxLength={5} inputMode="text" onChange={e=>{setValue(e.target.value);setError('')}}/></label>
        <button type="submit" className="primary">{meta.add}</button>
        <button type="button" onClick={()=>operate('remove')}>{meta.remove}</button>
        <button type="button" onClick={()=>operate('peek')}>{meta.peek}</button>
        <button type="button" onClick={()=>operate('clear')}>Clear</button>
      </form>
      {error&&<p className="cb-dsa-error" role="alert">{error}</p>}
      <div className="cb-dsa-controls cb-structure-history">
        <button type="button" disabled={position===0} onClick={()=>{setPosition(p=>p-1);setError('')}}>Previous</button>
        <button type="button" disabled={position>=history.length-1} onClick={()=>{setPosition(p=>p+1);setError('')}}>Next</button>
        <button type="button" onClick={()=>reset()}>Reset history</button>
        <span>Step {position+1} of {history.length}</span>
      </div>
      <label className="cb-dsa-range">Timeline<input type="range" min="0" max={Math.max(0,history.length-1)} value={position} onChange={e=>{setPosition(Number(e.target.value));setError('')}}/></label>
      <p className="cb-dsa-hint">The latest 121 states are kept in memory. A new operation from an earlier step replaces subsequent history. Switching structures starts a fresh demonstration.</p>
    </div>
    <div className="cb-dsa-details">
      <article className="cb-dsa-card"><h2>Complexity</h2><dl>{[[meta.add,'O(1)'],[meta.remove,'O(1)'],[meta.peek,'O(1)'],['Space','O(capacity)']].map(([label,v])=><div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl><p className="cb-dsa-hint">Complexities describe the abstract fixed-capacity array implementation. The visualizer copies slots to preserve step history, which adds time and memory.</p></article>
      <article className="cb-dsa-card"><h2>Pseudocode</h2><pre>{meta.code}</pre></article>
    </div>
  </section>;
}
