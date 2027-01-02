import assert from 'node:assert/strict';
import {MAX_NODES,createList,listNodes,parseListValue,parseListIndex,insertNode,removeNode,traceList} from '../src/data/dsaLinkedList.js';
let seed=7725,count=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
function inspect(s,ref){
 const nodes=listNodes(s);
 assert.deepEqual(nodes.map(n=>n.value),ref);
 assert.equal(Object.keys(s.nodes).length,ref.length);
 assert.equal(s.head,nodes[0]?.id??null);
 assert.equal(s.tail,nodes.at(-1)?.id??null);
 for(let i=0;i<nodes.length;i++){
  assert.equal(nodes[i].next,nodes[i+1]?.id??null);
  if(s.kind==='doubly')assert.equal(nodes[i].prev,nodes[i-1]?.id??null);
 }
 if(s.kind==='doubly')assert.deepEqual(listNodes(s,true).map(n=>n.value),[...ref].reverse());
}
for(const kind of ['singly','doubly']){
 for(let trial=0;trial<20;trial++){
  let s=createList(kind),ref=[];
  for(let i=0;i<100;i++){
   const old=structuredClone(s),v=Math.floor(rand()*41)-20;
   if(!ref.length||(ref.length<MAX_NODES&&rand()<.5)){
    const pos=Math.floor(rand()*(ref.length+1));
    const next=insertNode(s,pos,v);assert.deepEqual(s,old);s=next.state;ref.splice(pos,0,v);
   }else{
    const pos=Math.floor(rand()*ref.length);
    const next=removeNode(s,pos);assert.deepEqual(s,old);s=next.state;assert.equal(next.result,ref.splice(pos,1)[0]);
   }
   inspect(s,ref);
   const search=traceList(s,{target:v}).at(-1);
   assert.equal(search.result,ref.indexOf(v));
   const traversal=traceList(s).filter(x=>x.active!==null).map(x=>s.nodes[x.active].value);
   assert.deepEqual(traversal,ref);
   if(kind==='doubly')assert.deepEqual(traceList(s,{reverse:true}).filter(x=>x.active!==null).map(x=>s.nodes[x.active].value),[...ref].reverse());
   count++;
  }
 }
 assert.throws(()=>removeNode(createList(kind),0));
 assert.throws(()=>insertNode(createList(kind),1,5));
 let full=createList(kind);for(let i=0;i<MAX_NODES;i++)full=insertNode(full,i,i).state;
 assert.throws(()=>insertNode(full,0,99));
 console.log('PASS:',kind);
}
assert.equal(parseListValue('-999'),-999);assert.equal(parseListIndex('0'),0);
for(const bad of ['','1.5','x','1000'])assert.throws(()=>parseListValue(bad));
for(const bad of ['', '-1','1.5','x'])assert.throws(()=>parseListIndex(bad));
assert.throws(()=>traceList(createList('singly'),{reverse:true}));
console.log(`PASS: ${count} randomized pointer operations, traversal, search and input validation.`);
