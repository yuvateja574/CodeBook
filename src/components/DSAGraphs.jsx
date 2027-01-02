import {useEffect,useMemo,useState} from 'react';
import {GRAPH_ALGORITHMS,DEFAULT_GRAPH,parseGraph,graphSteps,edgeKey} from '../data/dsaGraphs.js';
import '../styles/dsa-graphs.css';
const edgeText=g=>g.edges.map(e=>`${e.from} ${e.to} ${e.weight}`).join('\n');

function GraphDiagram({graph,step,source,target,algorithm}){
 const width=620,height=400,centerX=width/2,centerY=height/2;
 const points=new Map(graph.nodes.map((n,i)=>{const angle=-Math.PI/2+2*Math.PI*i/graph.nodes.length;return [n,{x:centerX+235*Math.cos(angle),y:centerY+145*Math.sin(angle)}]}));
 const pathEdges=new Set(step.path.slice(1).map((v,i)=>edgeKey(step.path[i],v)));
 const frontier=new Set(step.frontier);
 return <div className="cb-graph-scroll"><svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={`Graph of ${graph.nodes.join(', ')}. ${step.message}`}>
   {graph.edges.map((e,i)=>{
    const a=points.get(e.from),b=points.get(e.to),key=edgeKey(e.from,e.to),mode=pathEdges.has(key)?' path':step.edge===key?' current':'';
    const fraction=.39+(i%3)*.11,x=a.x+(b.x-a.x)*fraction,y=a.y+(b.y-a.y)*fraction;
    return <g key={key}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={'cb-graph-edge'+mode}/>{algorithm==='dijkstra'&&<g><rect x={x-11} y={y-10} width="22" height="20" rx="5" className="cb-graph-weight-bg"/><text x={x} y={y} className="cb-graph-weight">{e.weight}</text></g>}</g>
   })}
   {graph.nodes.map(n=>{
    const p=points.get(n),mode=step.path.includes(n)?' path':step.active===n?' current':step.visited.includes(n)?' visited':frontier.has(n)?' frontier':'';
    return <g key={n}><circle cx={p.x} cy={p.y} r="23" className={'cb-graph-node'+mode}/><text x={p.x} y={p.y} className="cb-graph-label">{n}</text>
     <text x={p.x} y={p.y+36} className="cb-graph-note">{[n===source?'Source':'',algorithm==='dijkstra'&&n===target?'Target':''].filter(Boolean).join(' · ')}</text>
     {algorithm==='dijkstra'&&<text x={p.x} y={p.y-32} className="cb-graph-note">{Number.isFinite(step.distances[n])?step.distances[n]:'∞'}</text>}
    </g>
   })}
 </svg></div>;
}
export default function DSAGraphs(){
 const [algorithm,setAlgorithm]=useState('bfs'),[graph,setGraph]=useState(DEFAULT_GRAPH),[source,setSource]=useState('A'),[target,setTarget]=useState('F');
 const [nodeDraft,setNodeDraft]=useState(DEFAULT_GRAPH.nodes.join(', ')),[edgeDraft,setEdgeDraft]=useState(edgeText(DEFAULT_GRAPH)),[error,setError]=useState('');
 const [position,setPosition]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(5);
 const steps=useMemo(()=>graphSteps(algorithm,graph,source,target),[algorithm,graph,source,target]);
 const last=steps.length-1,step=steps[Math.min(position,last)],complete=position>=last,meta=GRAPH_ALGORITHMS[algorithm];
 useEffect(()=>{if(!playing||complete)return;const timer=window.setTimeout(()=>setPosition(p=>Math.min(last,p+1)),1250-speed*110);return()=>window.clearTimeout(timer)},[playing,complete,position,last,speed]);
 useEffect(()=>{if(complete)setPlaying(false)},[complete]);
 function reset(){setPlaying(false);setPosition(0);setError('')}
 function replaceGraph(next){
  setGraph(next);setSource(s=>next.nodes.includes(s)?s:next.nodes[0]);setTarget(t=>next.nodes.includes(t)?t:next.nodes.at(-1));setNodeDraft(next.nodes.join(', '));setEdgeDraft(edgeText(next));reset();
 }
 function apply(e){e.preventDefault();try{replaceGraph(parseGraph(nodeDraft,edgeDraft))}catch(err){setError(err.message)}}
 function seek(p){setPlaying(false);setPosition(Math.max(0,Math.min(last,p)))}
 return <section>
  <div className="cb-dsa-tabs" aria-label="Graph algorithm">{Object.entries(GRAPH_ALGORITHMS).map(([id,item])=><button key={id} type="button" aria-pressed={algorithm===id} className={algorithm===id?'selected':''} onClick={()=>{setAlgorithm(id);reset()}}>{item.name}</button>)}</div>
  <div className="cb-dsa-card">
   <div className="cb-dsa-chart-header"><h2>{meta.name}</h2><span>{graph.nodes.length} vertices · {graph.edges.length} edges</span></div>
   <form className="cb-graph-editor" onSubmit={apply}>
    <label>Vertices<input value={nodeDraft} maxLength={40} onChange={e=>{setNodeDraft(e.target.value);setError('')}}/></label>
    <label>Edges (one per line: A B 4)<textarea rows={5} value={edgeDraft} maxLength={400} onChange={e=>{setEdgeDraft(e.target.value);setError('')}}/></label>
    <div className="cb-dsa-controls"><button type="submit" className="primary">Apply graph</button><button type="button" onClick={()=>replaceGraph(DEFAULT_GRAPH)}>Load example</button></div>
    <p className="cb-dsa-hint">Undirected graph; 2–10 unique single-letter vertices, up to 20 edges, weights 0–99. Leave edges blank to explore disconnected graphs.</p>
    {error&&<p className="cb-dsa-error" role="alert">{error}</p>}
   </form>
   <div className="cb-graph-options"><label>Source<select value={source} onChange={e=>{setSource(e.target.value);reset()}}>{graph.nodes.map(n=><option key={n}>{n}</option>)}</select></label>
    {algorithm==='dijkstra'&&<label>Target<select value={target} onChange={e=>{setTarget(e.target.value);reset()}}>{graph.nodes.map(n=><option key={n}>{n}</option>)}</select></label>}
   </div>
   <GraphDiagram graph={graph} step={step} source={source} target={target} algorithm={algorithm}/>
   <div className="cb-dsa-legend cb-graph-legend">{[['idle','Unvisited'],['current','Current'],['visited','Visited'],...(algorithm==='dijkstra'?[['path','Shortest path']]:[['frontier','Frontier']])].map(([kind,label])=><span key={kind}><i className={kind}/>{label}</span>)}</div>
   <p className="cb-dsa-message" aria-live={playing?'off':'polite'}>{step.message}</p>
   <div className="cb-graph-result"><strong>Visit order</strong><p>{step.order.join(' → ')||'—'}</p>
    {algorithm!=='dijkstra'&&<><strong>{algorithm==='bfs'?'Queue (front → rear)':'Recursive call stack (bottom → top)'}</strong><p>{step.frontier.join(' → ')||'Empty'}</p></>}
    {algorithm==='dijkstra'&&<><strong>Shortest path</strong><p>{step.path.join(' → ')||'—'}</p><div className="cb-graph-distances">{graph.nodes.map(n=><div key={n}><small>{n}</small><strong>{Number.isFinite(step.distances[n])?step.distances[n]:'∞'}</strong><small>Parent: {step.parents[n]??'—'}</small></div>)}</div></>}
   </div>
   <label className="cb-dsa-range">Step {position} / {last}<input type="range" min="0" max={last} value={position} onChange={e=>seek(Number(e.target.value))}/></label>
   <div className="cb-dsa-controls">
    <button type="button" className="primary" onClick={()=>{if(playing){setPlaying(false);return}if(complete)setPosition(0);setPlaying(true)}}>{playing?'Pause':complete?'Replay':'Play'}</button>
    <button type="button" disabled={position===0} onClick={()=>seek(position-1)}>Previous</button><button type="button" disabled={complete} onClick={()=>seek(position+1)}>Next</button><button type="button" onClick={reset}>Reset</button>
    <label className="cb-dsa-speed">Speed: {speed}/10<input type="range" min="1" max="10" value={speed} onChange={e=>setSpeed(Number(e.target.value))}/></label>
   </div>
   <details className="cb-graph-edge-list"><summary>Edge weights</summary><p>{graph.edges.length?graph.edges.map(e=>`${e.from}–${e.to}: ${e.weight}`).join(' · '):'No edges'}</p></details>
  </div>
  <div className="cb-dsa-details">
   <article className="cb-dsa-card"><h2>How it works</h2><p>{meta.description}</p><dl><div><dt>Time</dt><dd>{meta.time}</dd></div><div><dt>Auxiliary space</dt><dd>{meta.space}</dd></div></dl><p className="cb-dsa-hint">V = vertices, E = edges. Dijkstra uses a linear scan to choose the smallest distance, not a heap. Complexities assume adjacency lists are ready; sorting neighbor order, graph storage and step snapshots are excluded.</p></article>
   <article className="cb-dsa-card"><h2>Pseudocode</h2><pre>{meta.code}</pre></article>
  </div>
 </section>;
}
