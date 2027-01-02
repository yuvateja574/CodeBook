import {useEffect,useState} from 'react';
import {TREE_LIMIT,TRAVERSALS,createTree,parseTreeValue,traceTreeOperation,treeTraversal,makeTree,treeLayout} from '../data/dsaTrees.js';
import '../styles/dsa-trees.css';

const sample=()=>makeTree([50,30,70,20,40,60,80]);
const initial=tree=>({tree,message:tree.root?'Example BST: smaller keys go left, larger keys go right.':'Empty tree. Insert a key to begin.',active:null,visited:[],output:[],kind:'info'});
function TreeDiagram({entry}){
 const {positions,edges,width,height}=treeLayout(entry.tree),byId=new Map(positions.map(n=>[n.id,n]));
 if(!positions.length)return <div className="cb-tree-empty">Empty tree · Root = NULL</div>;
 return <div className="cb-tree-scroll"><svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={'BST nodes: '+positions.map(n=>n.value).join(', ')+'. '+entry.message}>
   {edges.map(e=>{
    const a=byId.get(e.from),b=byId.get(e.to);
    return <g key={e.to}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="cb-tree-edge"/><text x={(a.x+b.x)/2+(e.side==='L'?-10:10)} y={(a.y+b.y)/2-4} className="cb-tree-edge-label">{e.side}</text></g>
   })}
   {positions.map(n=><g key={n.id}><circle cx={n.x} cy={n.y} r="23" className={'cb-tree-node'+(entry.active===n.id?' active':entry.visited.includes(n.id)?' visited':'')}/><text x={n.x} y={n.y} className="cb-tree-label">{n.value}</text>{n.parent===null&&<text x={n.x} y={n.y-30} className="cb-tree-root">Root</text>}</g>)}
 </svg></div>;
}
export default function DSATrees(){
 const [history,setHistory]=useState(()=>[initial(sample())]),[position,setPosition]=useState(0),[playing,setPlaying]=useState(false);
 const [speed,setSpeed]=useState(5),[value,setValue]=useState('55'),[method,setMethod]=useState('inorder'),[error,setError]=useState('');
 const last=history.length-1,entry=history[Math.min(position,last)],tree=entry.tree,meta=TRAVERSALS[method];
 useEffect(()=>{if(!playing||position>=last)return;const timer=window.setTimeout(()=>setPosition(p=>Math.min(p+1,last)),1250-speed*110);return()=>window.clearTimeout(timer)},[playing,position,last,speed]);
 useEffect(()=>{if(position>=last)setPlaying(false)},[position,last]);
 function reset(t){setHistory([initial(t)]);setPosition(0);setPlaying(false);setError('')}
 function seek(p){setPlaying(false);setPosition(Math.max(0,Math.min(last,p)));setError('')}
 function playFrames(frames){
  const next=[...history.slice(0,position+1),...frames].slice(-181);
  setHistory(next);setPosition(Math.max(0,next.length-frames.length));setPlaying(frames.length>1);setError('');
 }
 function run(op){
  try{const v=parseTreeValue(value);playFrames(traceTreeOperation(tree,op,v).frames)}catch(err){setPlaying(false);setError(err.message)}
 }
 return <section>
  <div className="cb-dsa-card">
   <div className="cb-dsa-chart-header"><h2>Binary Search Tree</h2><span>{tree.size} / {TREE_LIMIT} nodes</span></div>
   <p>Every smaller key belongs in the left subtree; every larger key belongs in the right subtree. Duplicate keys are rejected.</p>
   <TreeDiagram entry={entry}/>
   <div className="cb-dsa-legend cb-tree-legend"><span><i/> Unvisited</span><span><i className="active"/> Current</span><span><i className="visited"/> Visited</span></div>
   <p className={'cb-dsa-message'+(entry.kind==='error'?' cb-tree-error':'')} aria-live={playing?'off':'polite'}>{entry.message}</p>
   <form className="cb-tree-operations" onSubmit={e=>{e.preventDefault();run('insert')}}>
    <label>Key<input value={value} maxLength={5} onChange={e=>{setValue(e.target.value);setError('')}}/></label>
    <button type="submit" className="primary" disabled={playing}>Insert</button>
    <button type="button" disabled={playing} onClick={()=>run('delete')}>Delete</button>
    <button type="button" disabled={playing} onClick={()=>run('search')}>Search</button>
    <button type="button" onClick={()=>reset(sample())}>Load example</button>
    <button type="button" onClick={()=>reset(createTree())}>Clear tree</button>
   </form>
   {error&&<p className="cb-dsa-error" role="alert">{error}</p>}
   <h2>Tree traversal</h2>
   <div className="cb-dsa-tabs" aria-label="Tree traversal">
     {Object.entries(TRAVERSALS).map(([id,item])=><button key={id} type="button" disabled={playing} aria-pressed={method===id} className={method===id?'selected':''} onClick={()=>setMethod(id)}>{item.name}</button>)}
   </div>
   <p className="cb-dsa-hint">{meta.rule}</p>
   <button type="button" className="primary" disabled={playing} onClick={()=>playFrames(treeTraversal(tree,method))}>Run {meta.name}</button>
   <div className="cb-tree-output" aria-live={playing?'off':'polite'}><strong>Output</strong><p>{entry.output.length?entry.output.join(' → '):'—'}</p></div>
   <label className="cb-dsa-range">Step {position+1} / {history.length}<input type="range" min="0" max={last} value={position} onChange={e=>seek(Number(e.target.value))}/></label>
   <div className="cb-dsa-controls">
    <button type="button" className="primary" disabled={last===0} onClick={()=>{if(playing){setPlaying(false);return}if(position>=last)setPosition(0);setPlaying(true)}}>{playing?'Pause':position>=last?'Replay':'Play'}</button>
    <button type="button" disabled={position===0} onClick={()=>seek(position-1)}>Previous</button><button type="button" disabled={position>=last} onClick={()=>seek(position+1)}>Next</button>
    <label className="cb-dsa-speed">Speed: {speed}/10<input type="range" min="1" max="10" value={speed} onChange={e=>setSpeed(Number(e.target.value))}/></label>
   </div>
   <p className="cb-dsa-hint">Keeps the latest 181 snapshots. Pause and scrub to review earlier operations. New operations from an earlier state replace later history.</p>
  </div>
  <div className="cb-dsa-details">
   <article className="cb-dsa-card"><h2>Complexity</h2><dl>{[['BST Search / Insert / Delete (height h)','O(h)'],['Height-balanced BST','O(log n)'],['Skewed BST (worst case)','O(n)'],['Any traversal','O(n)'],['DFS auxiliary space','O(h)'],['Level order auxiliary space','O(w)']].map(([label,v])=><div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl><p className="cb-dsa-hint">h is tree height; w is maximum level width. This is a standard BST, not a self-balancing tree. Complexity excludes the visualization snapshots.</p></article>
   <article className="cb-dsa-card"><h2>{meta.name} pseudocode</h2><pre>{meta.code}</pre><h2>BST search</h2><pre>{'while node != NULL:\n  if target == node.key: return node\n  if target < node.key: node = node.left\n  else: node = node.right\nreturn NULL'}</pre></article>
  </div>
 </section>;
}
