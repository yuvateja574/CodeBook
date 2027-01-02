import assert from 'node:assert/strict';
import {TREE_LIMIT,createTree,makeTree,parseTreeValue,traceTreeOperation,treeTraversal,treeLayout} from '../src/data/dsaTrees.js';
const sample=makeTree([50,30,70,20,40,60,80]);
const expected={inorder:[20,30,40,50,60,70,80],preorder:[50,30,20,40,70,60,80],postorder:[20,40,30,60,80,70,50],levelorder:[50,30,70,20,40,60,80]};
for(const [type,order] of Object.entries(expected))assert.deepEqual(treeTraversal(sample,type).at(-1).output,order);
for(const [values,remove,remaining] of [[[5],5,[]],[[5,3],5,[3]],[[5,7],5,[7]],[[5,3,7,6,8],5,[3,6,7,8]],[[5,3,2,4,7],3,[2,4,5,7]]]){
 assert.deepEqual(treeTraversal(traceTreeOperation(makeTree(values),'delete',remove).tree,'inorder').at(-1).output,remaining);
}
let seed=7654,count=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
function verify(t,ref){
 const keys=new Set(),ids=new Set();
 function walk(n,lo,hi){if(!n)return;assert.ok(n.value>lo&&n.value<hi);assert.ok(!ids.has(n.id));ids.add(n.id);keys.add(n.value);walk(n.left,lo,n.value);walk(n.right,n.value,hi)}
 walk(t.root,-Infinity,Infinity);
 assert.equal(t.size,ref.size);assert.equal(keys.size,ref.size);
 assert.deepEqual(treeTraversal(t,'inorder').at(-1).output,[...ref].sort((a,b)=>a-b));
 for(const type of ['preorder','postorder','levelorder'])assert.deepEqual(treeTraversal(t,type).at(-1).output.sort((a,b)=>a-b),[...ref].sort((a,b)=>a-b));
 const layout=treeLayout(t);assert.equal(layout.positions.length,t.size);assert.equal(layout.edges.length,Math.max(0,t.size-1));
 for(const p of layout.positions){assert.ok(p.x>=23&&p.x+23<=layout.width);assert.ok(p.y>=23&&p.y+23<=layout.height)}
}
for(let trial=0;trial<20;trial++){
 let t=createTree(),ref=new Set();
 for(let i=0;i<150;i++){
  const v=Math.floor(rand()*41)-20,old=structuredClone(t),op=['insert','insert','delete','search'][Math.floor(rand()*4)];
  const r=traceTreeOperation(t,op,v);assert.deepEqual(t,old);
  if(op==='insert'&&ref.size<TREE_LIMIT)ref.add(v);
  if(op==='delete')ref.delete(v);
  if(op==='search')assert.equal(r.found,ref.has(v));
  t=r.tree;verify(t,ref);count++;
 }
}
assert.equal(parseTreeValue('-999'),-999);
for(const x of ['','2.5','1000','x'])assert.throws(()=>parseTreeValue(x));
console.log('PASS: Four traversal orders and BST deletion cases.');
console.log(`PASS: ${count} randomized BST operations, invariants, diagram layout and validation.`);
