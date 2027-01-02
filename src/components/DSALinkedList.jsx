import {useEffect,useState} from 'react';
import {LIST_TYPES,MAX_NODES,createList,listNodes,parseListValue,parseListIndex,insertNode,removeNode,traceList} from '../data/dsaLinkedList.js';
import '../styles/dsa-linked-list.css';

function initial(kind){return {state:createList(kind),message:'The list is empty. Insert a node to begin.',active:null,kind:'info',result:null}}
function Diagram({entry}){
 const s=entry.state,nodes=listNodes(s);
 return <div className="cb-list-overflow">
  <div className="cb-list-diagram" aria-label={nodes.length?'Linked list: '+nodes.map(n=>n.value).join(', '):'Empty linked list'}>
    <div className="cb-list-boundary">{s.kind==='doubly'?'NULL ←':'Head →'}</div>
    {!nodes.length?<div className="cb-list-empty">Head = NULL<br/>Tail = NULL</div>:nodes.map((node,index)=><div className="cb-list-pair" key={node.id}>
      <div className={'cb-list-node'+(entry.active===node.id?' active':'')}>
        <small>{index===0?'Head':index===nodes.length-1?'Tail':'Node'}{nodes.length===1?' · Tail':''}</small>
        <strong>{node.value}</strong>
        <small>Index {index} · ID {node.id}</small>
        <div className="cb-list-links">{s.kind==='doubly'&&<span>Prev: {node.prev??'NULL'}</span>}<span>Next: {node.next??'NULL'}</span></div>
      </div>
      <span className="cb-list-arrow" aria-hidden="true">{s.kind==='doubly'&&index<nodes.length-1?'⇄':'→'}</span>
    </div>)}
    {nodes.length>0&&<div className="cb-list-boundary">NULL</div>}
  </div>
 </div>;
}
export default function DSALinkedList(){
 const [kind,setKind]=useState('singly'),[history,setHistory]=useState([initial('singly')]),[position,setPosition]=useState(0);
 const [value,setValue]=useState('10'),[index,setIndex]=useState('0'),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(5),[error,setError]=useState('');
 const last=history.length-1,entry=history[Math.min(last,position)],state=entry.state;
 useEffect(()=>{if(!playing||position>=last)return;const timer=window.setTimeout(()=>setPosition(p=>Math.min(p+1,last)),1250-speed*110);return()=>window.clearTimeout(timer)},[playing,position,last,speed]);
 useEffect(()=>{if(position>=last)setPlaying(false)},[position,last]);
 function reset(next=kind){setKind(next);setHistory([initial(next)]);setPosition(0);setPlaying(false);setError('')}
 function seek(p){setPlaying(false);setPosition(Math.max(0,Math.min(last,p)));setError('')}
 function addFrames(frames,animate=false){
  const all=[...history.slice(0,position+1),...frames].slice(-161);
  setHistory(all);setPosition(animate?Math.max(0,all.length-frames.length):all.length-1);setPlaying(animate&&frames.length>1);setError('');
 }
 function perform(op){
  setPlaying(false);
  try{
   if(op==='search'){addFrames(traceList(state,{target:parseListValue(value)}),true);return}
   if(op==='forward'||op==='backward'){addFrames(traceList(state,{reverse:op==='backward'}),true);return}
   const insertion=op.startsWith('insert');
   const pos=op.endsWith('head')?0:op.endsWith('tail')?(insertion?state.size:state.size-1):parseListIndex(index);
   addFrames([insertion?insertNode(state,pos,parseListValue(value)):removeNode(state,pos)]);
  }catch(e){setError(e.message)}
 }
 return <section>
  <div className="cb-dsa-tabs" aria-label="Linked list type">{Object.entries(LIST_TYPES).map(([id,label])=><button type="button" key={id} className={kind===id?'selected':''} aria-pressed={kind===id} onClick={()=>{if(kind!==id)reset(id)}}>{label}</button>)}</div>
  <div className="cb-dsa-card">
   <div className="cb-dsa-chart-header"><h2>{LIST_TYPES[kind]}</h2><span>{state.size} / {MAX_NODES} nodes</span></div>
   <p>{kind==='singly'?'Each node points to the next node.':'Each node points to its next and previous neighbors.'}</p>
   <Diagram entry={entry}/>
   <p className="cb-dsa-message" aria-live={playing?'off':'polite'}>{entry.message}</p>
   <div className="cb-list-fields">
    <label>Node value / search target<input value={value} maxLength={5} onChange={e=>{setValue(e.target.value);setError('')}}/></label>
    <label>Index (zero-based)<input value={index} inputMode="numeric" maxLength={2} onChange={e=>{setIndex(e.target.value);setError('')}}/></label>
   </div>
   <div className="cb-dsa-controls cb-list-actions">
    <button type="button" className="primary" onClick={()=>perform('insert-head')}>Insert head</button>
    <button type="button" onClick={()=>perform('insert-tail')}>Insert tail</button>
    <button type="button" onClick={()=>perform('insert-index')}>Insert at index</button>
    <button type="button" onClick={()=>perform('delete-head')}>Delete head</button>
    <button type="button" onClick={()=>perform('delete-tail')}>Delete tail</button>
    <button type="button" onClick={()=>perform('delete-index')}>Delete at index</button>
   </div>
   <div className="cb-dsa-controls cb-list-actions">
    <button type="button" className="primary" onClick={()=>perform('forward')}>Traverse forward</button>
    {kind==='doubly'&&<button type="button" onClick={()=>perform('backward')}>Traverse backward</button>}
    <button type="button" onClick={()=>perform('search')}>Search value</button>
   </div>
   {error&&<p className="cb-dsa-error" role="alert">{error}</p>}
   <label className="cb-dsa-range">Step {position+1} / {history.length}<input type="range" min="0" max={last} value={position} onChange={e=>seek(Number(e.target.value))}/></label>
   <div className="cb-dsa-controls">
    <button type="button" disabled={last===0} className="primary" onClick={()=>{if(playing){setPlaying(false);return}if(position>=last)setPosition(0);setPlaying(true)}}>{playing?'Pause':position>=last?'Replay':'Play'}</button>
    <button type="button" disabled={position===0} onClick={()=>seek(position-1)}>Previous</button>
    <button type="button" disabled={position>=last} onClick={()=>seek(position+1)}>Next</button>
    <button type="button" onClick={()=>reset()}>Reset list</button>
    <label className="cb-dsa-speed">Speed: {speed}/10<input type="range" min="1" max="10" value={speed} onChange={e=>setSpeed(Number(e.target.value))}/></label>
   </div>
   <p className="cb-dsa-hint">Retains the latest 161 states in memory. Inserting or deleting from a previous step branches the history; changing list type resets it. IDs indicate pointer targets, not memory addresses.</p>
  </div>
  <div className="cb-dsa-details">
   <article className="cb-dsa-card"><h2>Complexity</h2><dl>{[['Access / Search','O(n)'],['Insert head / tail','O(1)'],['Delete head','O(1)'],['Delete tail',kind==='singly'?'O(n)':'O(1)'],['Insert / Delete by index','O(n)'],['Space','O(n)']].map(([label,v])=><div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl><p className="cb-dsa-hint">For linked list algorithms with head and tail pointers. Finding a position requires traversal; rewiring known neighbors is constant time. Visualization snapshots add overhead.</p></article>
   <article className="cb-dsa-card"><h2>Traversal pseudocode</h2><pre>{kind==='singly'?'node = head\nwhile node != NULL:\n  visit(node.value)\n  node = node.next':'node = tail\nwhile node != NULL:\n  visit(node.value)\n  node = node.prev'}</pre><h2>Insert after a known node</h2><pre>{kind==='singly'?'new.next = node.next\nnode.next = new\nif new.next == NULL: tail = new':'new.prev = node\nnew.next = node.next\nif new.next != NULL:\n  new.next.prev = new\nelse: tail = new\nnode.next = new'}</pre></article>
  </div>
 </section>;
}
