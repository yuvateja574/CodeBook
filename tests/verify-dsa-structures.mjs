import assert from 'node:assert/strict';
import {createStructure,structureOperation,logicalValues,parseStructureValue} from '../src/data/dsaLinearStructures.js';
let seed=2468,count=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(const kind of ['stack','queue']){
 for(let capacity=3;capacity<=12;capacity++){
  let s=createStructure(kind,capacity),ref=[];
  for(let i=0;i<200;i++){
   const op=['add','add','remove','peek','clear'][Math.floor(rand()*5)],v=Math.floor(rand()*1999)-999;
   const old=structuredClone(s);
   const result=structureOperation(s,op,v);
   assert.deepEqual(s,old);
   if(op==='add'){if(ref.length===capacity)assert.equal(result.kind,'error');else{ref.push(v);assert.equal(result.kind,'success')}}
   if(op==='remove'){if(!ref.length)assert.equal(result.kind,'error');else assert.equal(result.returned,kind==='stack'?ref.pop():ref.shift())}
   if(op==='peek'){if(!ref.length)assert.equal(result.kind,'error');else assert.equal(result.returned,kind==='stack'?ref.at(-1):ref[0])}
   if(op==='clear')ref=[];
   s=result.state;
   assert.deepEqual(logicalValues(s),ref);
   assert.equal(s.size,ref.length);
   assert.equal(s.slots.filter(v=>v!==null).length,ref.length);
   count++;
  }
 }
 console.log('PASS:',kind);
}
let q=createStructure('queue',3);
for(const x of [1,2,3])q=structureOperation(q,'add',x).state;
assert.equal(structureOperation(q,'add',4).kind,'error');
q=structureOperation(q,'remove').state;
q=structureOperation(q,'add',4).state;
assert.deepEqual(q.slots,[4,2,3]);
assert.deepEqual(logicalValues(q),[2,3,4]);
assert.equal(parseStructureValue(' -999 '),-999);
for(const x of ['','1.5','1000','abc'])assert.throws(()=>parseStructureValue(x));
console.log(`PASS: ${count} randomized operations, circular wraparound, overflow, underflow and input validation.`);
