export const GRAPH_ALGORITHMS={
 bfs:{name:'Breadth-First Search',description:'Explore reachable vertices level by level using a FIFO queue. Edge weights are ignored.',time:'O(V + E)',space:'O(V)',code:'mark source discovered\nqueue = [source]\nwhile queue not empty:\n  u = dequeue()\n  visit(u)\n  for each neighbor v of u:\n    if v not discovered:\n      mark v discovered\n      enqueue(v)'},
 dfs:{name:'Depth-First Search',description:'Follow one branch as far as possible, then backtrack. Edge weights are ignored.',time:'O(V + E)',space:'O(V)',code:'dfs(u):\n  mark u visited\n  visit(u)\n  for each neighbor v of u:\n    if v not visited:\n      dfs(v)'},
 dijkstra:{name:"Dijkstra's Algorithm",description:'Repeatedly settle the reachable vertex with the smallest tentative distance and relax its outgoing edges. Requires nonnegative weights.',time:'O(V² + E)',space:'O(V)',code:'dist[source] = 0; all other = ∞\nwhile an unsettled reachable vertex exists:\n  u = unsettled vertex with minimum dist\n  mark u settled\n  for each edge (u, v, w):\n    if v unsettled and dist[u] + w < dist[v]:\n      dist[v] = dist[u] + w\n      parent[v] = u'}
};
export const DEFAULT_GRAPH={nodes:['A','B','C','D','E','F'],edges:[{from:'A',to:'B',weight:4},{from:'A',to:'C',weight:2},{from:'B',to:'C',weight:1},{from:'B',to:'D',weight:5},{from:'C',to:'E',weight:8},{from:'C',to:'D',weight:7},{from:'D',to:'E',weight:2},{from:'D',to:'F',weight:6},{from:'E',to:'F',weight:3}]};
const edgeKey=(a,b)=>[a,b].sort().join(':');
export function validateGraph(graph){
 if(!graph||!Array.isArray(graph.nodes)||graph.nodes.length<2||graph.nodes.length>10||graph.nodes.some(n=>typeof n!=='string'||! /^[A-Z]$/.test(n))||new Set(graph.nodes).size!==graph.nodes.length)throw new Error('Enter 2–10 distinct single-letter vertices (A–Z).');
 if(!Array.isArray(graph.edges)||graph.edges.length>20)throw new Error('Use at most 20 edges.');
 const seen=new Set();
 for(const e of graph.edges){
  if(!e||!graph.nodes.includes(e.from)||!graph.nodes.includes(e.to))throw new Error('Every edge endpoint must be a listed vertex.');
  if(e.from===e.to)throw new Error('Self-loops are not supported.');
  if(!Number.isInteger(e.weight)||e.weight<0||e.weight>99)throw new Error('Weights must be integers between 0 and 99.');
  const key=edgeKey(e.from,e.to);if(seen.has(key))throw new Error('Duplicate undirected edge: '+key+'.');seen.add(key);
 }
 return {nodes:[...graph.nodes],edges:graph.edges.map(e=>({...e}))};
}
export function parseGraph(nodesText,edgesText){
 const nodes=String(nodesText).trim().toUpperCase().split(/[\s,]+/);
 const edges=String(edgesText).trim().split(/[;\n]+/).filter(x=>x.trim()).map((raw,i)=>{
  const parts=raw.trim().toUpperCase().split(/[\s,]+/);
  if(parts.length!==3||!/^\d+$/.test(parts[2]))throw new Error(`Edge ${i+1}: use format A B 4 (two vertices and a weight).`);
  return {from:parts[0],to:parts[1],weight:Number(parts[2])};
 });
 return validateGraph({nodes,edges});
}
function adjacency(graph){
 const adj=Object.fromEntries(graph.nodes.map(n=>[n,[]]));
 for(const {from,to,weight} of graph.edges){adj[from].push({to,weight});adj[to].push({to:from,weight})}
 for(const n of graph.nodes)adj[n].sort((a,b)=>graph.nodes.indexOf(a.to)-graph.nodes.indexOf(b.to));
 return adj;
}
export function graphSteps(algorithm,input,source,target){
 if(!Object.hasOwn(GRAPH_ALGORITHMS,algorithm))throw new Error('Unknown graph algorithm.');
 const g=validateGraph(input);
 if(!g.nodes.includes(source)||!g.nodes.includes(target))throw new Error('Choose existing source and target vertices.');
 const adj=adjacency(g),steps=[],visited=new Set(),order=[],frontier=[],parents={},distances=Object.fromEntries(g.nodes.map(n=>[n,Infinity]));
 const record=(type,message,active=null,edge=null,path=[])=>steps.push({type,message,active,edge,visited:[...visited],order:[...order],frontier:[...frontier],parents:{...parents},distances:{...distances},path:[...path]});
 record('start',`Start at vertex ${source}.`);
 if(algorithm==='bfs'){
  const discovered=new Set([source]);frontier.push(source);
  record('focus',`Enqueue ${source}.`,source);
  while(frontier.length){
   const u=frontier.shift();visited.add(u);order.push(u);
   record('visit',`Dequeue and visit ${u}.`,u);
   for(const {to:v} of adj[u]){
    record('edge',`Check edge ${u}–${v}.`,u,edgeKey(u,v));
    if(!discovered.has(v)){discovered.add(v);parents[v]=u;frontier.push(v);record('focus',`Discover ${v}; enqueue it.`,v,edgeKey(u,v))}
   }
  }
 }else if(algorithm==='dfs'){
  function walk(u){
   frontier.push(u);visited.add(u);order.push(u);
   record('visit',`Visit ${u}; enter its recursive call.`,u);
   for(const {to:v} of adj[u]){
    record('edge',`Check edge ${u}–${v}.`,u,edgeKey(u,v));
    if(!visited.has(v)){parents[v]=u;walk(v)}
   }
   frontier.pop();record('focus',`Backtrack from ${u}.`,u);
  }
  walk(source);
 }else{
  distances[source]=0;
  record('focus',`Set distance(${source}) = 0; all others = ∞.`,source);
  while(true){
   let u=null;
   for(const v of g.nodes)if(!visited.has(v)&&Number.isFinite(distances[v])&&(u===null||distances[v]<distances[u]))u=v;
   if(u===null)break;
   visited.add(u);order.push(u);
   record('visit',`Settle ${u} at distance ${distances[u]}.`,u);
   for(const {to:v,weight} of adj[u]){
    if(visited.has(v))continue;
    const candidate=distances[u]+weight;
    record('edge',`Try ${u}–${v}: ${distances[u]} + ${weight} = ${candidate}.`,u,edgeKey(u,v));
    if(candidate<distances[v]){distances[v]=candidate;parents[v]=u;record('relax',`Update distance(${v}) = ${candidate}; parent = ${u}.`,v,edgeKey(u,v))}
   }
  }
 }
 let path=[];
 if(algorithm==='dijkstra'&&Number.isFinite(distances[target])){
  for(let v=target;v!==undefined;v=parents[v]){path.unshift(v);if(v===source)break}
  if(path[0]!==source)throw new Error('Invalid predecessor chain.');
 }
 const remaining=g.nodes.length-visited.size;
 record('done',algorithm==='dijkstra'?(path.length?`Shortest path to ${target}: ${path.join(' → ')}. Total cost = ${distances[target]}.`:`No path from ${source} to ${target}.`):`Traversal complete. Visited ${visited.size} vertices.${remaining?' '+remaining+' unreachable from '+source+'.':''}`,null,null,path);
 return steps;
}
export {edgeKey};
