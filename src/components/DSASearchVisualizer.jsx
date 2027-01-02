import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_VALUES, parseValues } from '../data/dsaAlgorithms.js';
import { SEARCH_ALGORITHMS, parseSearchTarget, buildSearchSteps } from '../data/dsaSearchAlgorithms.js';
import '../styles/dsa-search-visualizer.css';

export default function DSASearchVisualizer() {
  const [algorithm,setAlgorithm] = useState('linear');
  const [values,setValues] = useState(DEFAULT_VALUES);
  const [target,setTarget] = useState(32);
  const [draft,setDraft] = useState(DEFAULT_VALUES.join(', '));
  const [targetDraft,setTargetDraft] = useState('32');
  const [error,setError] = useState('');
  const [position,setPosition] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [speed,setSpeed] = useState(5);
  const run=useMemo(()=>buildSearchSteps(algorithm,values,target),[algorithm,values,target]);
  const last=run.steps.length-1, complete=position>=last;
  const step=run.steps[Math.min(last,position)], meta=SEARCH_ALGORITHMS[algorithm];
  useEffect(()=>{
    if(!playing||complete)return;
    const timer=window.setTimeout(()=>setPosition(p=>Math.min(last,p+1)),1250-speed*110);
    return ()=>window.clearTimeout(timer);
  },[playing,complete,position,speed,last]);
  useEffect(()=>{if(complete)setPlaying(false)},[complete]);
  function seek(value){setPlaying(false);setPosition(Math.max(0,Math.min(last,value)))}
  function apply(event){
    event.preventDefault();
    try {
      const next=parseValues(draft), nextTarget=parseSearchTarget(targetDraft);
      setValues(next);setTarget(nextTarget);setDraft(next.join(', '));setTargetDraft(String(nextTarget));setError('');seek(0);
    }catch(err){setError(err.message)}
  }
  function randomize(){
    const next=Array.from({length:values.length},()=>Math.floor(Math.random()*95)+5);
    const nextTarget=next[Math.floor(Math.random()*next.length)];
    setValues(next);setTarget(nextTarget);setDraft(next.join(', '));setTargetDraft(String(nextTarget));setError('');seek(0);
  }
  function toggle(){if(playing){setPlaying(false);return}if(complete)setPosition(0);setPlaying(true)}
  const status=step.type==='found'?'Found':step.type==='missing'?'Not found':playing?'Playing':'Paused';
  return (
    <section>
      <div className="cb-dsa-tabs" aria-label="Search algorithm">
        {Object.entries(SEARCH_ALGORITHMS).map(([id,item])=><button key={id} type="button" aria-pressed={algorithm===id} className={algorithm===id?'selected':''} onClick={()=>{setAlgorithm(id);seek(0)}}>{item.name}</button>)}
      </div>
      <div className="cb-dsa-card">
        <form className="cb-dsa-input" onSubmit={apply}>
          <label htmlFor="cb-search-array">Array values</label>
          <div className="cb-dsa-input-row">
            <input id="cb-search-array" value={draft} maxLength={160} onChange={e=>{setDraft(e.target.value);setError('')}} spellCheck={false}/>
            <button type="button" onClick={randomize}>Randomize</button>
          </div>
          <label htmlFor="cb-search-target" className="cb-search-label">Target value</label>
          <div className="cb-dsa-input-row">
            <input id="cb-search-target" value={targetDraft} maxLength={5} onChange={e=>{setTargetDraft(e.target.value);setError('')}} inputMode="text"/>
            <button className="primary" type="submit">Apply search</button>
          </div>
          <p className="cb-dsa-hint">Enter 2–24 integers from −999 to 999. {algorithm==='binary'?'Binary Search uses a sorted copy; reported indices refer to that sorted array.':'Linear Search keeps the original order.'}</p>
          {error&&<p className="cb-dsa-error" role="alert">{error}</p>}
        </form>
        <div className="cb-dsa-chart-header"><h2>{meta.name}</h2><span>{status}</span></div>
        <div className="cb-search-summary"><strong>Target: {target}</strong>{algorithm==='binary'&&<span>Low: {step.low} · High: {step.high}{step.index!==null?' · Mid: '+step.index:''}</span>}</div>
        <div className="cb-search-cells" role="img" aria-label={`Array: ${run.values.join(', ')}. ${step.message}`}>
          {run.values.map((v,i)=>{
            const color=step.type==='found'&&step.foundIndex===i?'found':step.index===i?'checking':i<step.low||i>step.high?'discarded':'candidate';
            return <div key={i} className={`cb-search-cell ${color}`}><strong>{v}</strong><small>Index {i}</small></div>
          })}
        </div>
        <div className="cb-dsa-legend cb-search-legend">{[['candidate','Candidate'],['checking','Checking'],['discarded','Eliminated'],['found','Found']].map(([id,label])=><span key={id}><i className={id}/>{label}</span>)}</div>
        <p className="cb-dsa-message" aria-live={playing?'off':'polite'}>{step.message}</p>
        <div className="cb-dsa-metrics">
          {[[step.comparisons,'Comparisons'],[target,'Target'],[complete?(step.type==='found'?step.foundIndex:-1):'—','Result index'],[`${position} / ${last}`,'Step']].map(([v,label])=><div key={label}><small>{label}</small><strong>{v}</strong></div>)}
        </div>
        <label className="cb-dsa-range">Timeline<input type="range" min="0" max={last} value={position} onChange={e=>seek(Number(e.target.value))}/></label>
        <div className="cb-dsa-controls">
          <button type="button" className="primary" onClick={toggle}>{playing?'Pause':complete?'Replay':'Play'}</button>
          <button type="button" disabled={position===0} onClick={()=>seek(position-1)}>Previous</button>
          <button type="button" disabled={complete} onClick={()=>seek(position+1)}>Next</button>
          <button type="button" onClick={()=>seek(0)}>Reset</button>
          <label className="cb-dsa-speed">Speed: {speed}/10<input type="range" min="1" max="10" value={speed} onChange={e=>setSpeed(Number(e.target.value))}/></label>
        </div>
      </div>
      <div className="cb-dsa-details">
        <article className="cb-dsa-card"><h2>How it works</h2><p>{meta.description}</p><dl>{[[meta.best,'Best case'],[meta.average,'Average case'],[meta.worst,'Worst case'],[meta.space,'Auxiliary space']].map(([v,label])=><div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl><p className="cb-dsa-hint">Complexities exclude visualization memory and any initial sorting required for Binary Search. Duplicate targets may return any matching index in Binary Search.</p></article>
        <article className="cb-dsa-card"><h2>Pseudocode</h2><pre>{meta.code}</pre></article>
      </div>
    </section>
  );
}
