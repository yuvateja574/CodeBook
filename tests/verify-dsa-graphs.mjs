import assert from 'node:assert/strict';
import {DEFAULT_GRAPH,parseGraph,graphSteps,edgeKey} from '../src/data/dsaGraphs.js';
const sample=graphSteps('dijkstra',DEFAULT_GRAPH,'A','F').at(-1);
assert.equal(sample.distances.F,13);
assert.deepEqual(sample.path,['A','C','E','F']);
assert.deepEqual(graphSteps('bfs',DEFAULT_GRAPH,'A','F').at(-1).order,['A','B','C','D','E','F']);
assert.deepEqual(parseGraph('a,b','A B 0'),{nodes:['A','B'],edges:[{from:'A',to:'B',weight:0}]});
for(const [n,e] of [['A,A',''],['A B','A A 1'],['A B','A C 1'],['A B','A B -1'],['A B','A B 1\nB A 2'],['A B','A B 100']])assert.throws(()=>parseGraph(n,e));
let seed=63429,count=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let trial=0;trial<260;trial++){
 const n=2+Math.floor(rand()*9),nodes=Array.from({length:n},(_,i)=>String.fromCharCode(65+i)),edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(edges.length<20&&rand()<.38)edges.push({from:nodes[i],to:nodes[j],weight:Math.floor(rand()*20)});
 const graph={nodes,edges},original=structuredClone(graph),adj=Object.fromEntries(nodes.map(n=>[n,[]]));
 for(const e of edges){adj[e.from].push(e.to);adj[e.to].push(e.from)}
 for(const k of nodes)adj[k].sort();
 const from=nodes[Math.floor(rand()*n)],target=nodes[Math.floor(rand()*n)];
 const bfs=[from],seen=new Set([from]);for(let i=0;i<bfs.length;i++)for(const v of adj[bfs[i]])if(!seen.has(v)){seen.add(v);bfs.push(v)}
 const dfs=[],visited=new Set();function walk(u){visited.add(u);dfs.push(u);for(const v of adj[u])if(!visited.has(v))walk(v)}walk(from);
 assert.deepEqual(graphSteps('bfs',graph,from,target).at(-1).order,bfs);count++;
 assert.deepEqual(graphSteps('dfs',graph,from,target).at(-1).order,dfs);count++;
 const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const e of edges){const i=nodes.indexOf(e.from),j=nodes.indexOf(e.to);d[i][j]=d[j][i]=e.weight}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
 const out=graphSteps('dijkstra',graph,from,target).at(-1);
 for(let i=0;i<n;i++)assert.equal(out.distances[nodes[i]],d[nodes.indexOf(from)][i]);
 const cost=out.distances[target];
 if(Number.isFinite(cost)){
  assert.equal(out.path[0],from);assert.equal(out.path.at(-1),target);assert.equal(new Set(out.path).size,out.path.length);
  let sum=0;for(let i=1;i<out.path.length;i++)sum+=edges.find(e=>edgeKey(e.from,e.to)===edgeKey(out.path[i-1],out.path[i])).weight;
  assert.equal(cost,sum);
 }else assert.deepEqual(out.path,[]);
 assert.deepEqual(graph,original);count++;
}
console.log('PASS: BFS, DFS and Dijkstra sample and validation.');
console.log(`PASS: ${count} randomized algorithm runs, including disconnected graphs and zero-weight edges.`);
