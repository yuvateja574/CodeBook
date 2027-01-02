import assert from 'node:assert/strict';
import { buildSearchSteps,parseSearchTarget,SEARCH_ALGORITHMS } from '../src/data/dsaSearchAlgorithms.js';
let seed=987654;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const cases=[[[9,2,4,8],4],[[9,2,4,8],3],[[1,1,1],1],[[-5,0,999],-5],[[0,0],1],[[2,1],1],[[2,1],2],[[2,1],0]];
for(let i=0;i<250;i++){
 const a=Array.from({length:2+Math.floor(rand()*23)},()=>Math.floor(rand()*61)-30);
 cases.push([a, i%2===0?a[Math.floor(rand()*a.length)]:Math.floor(rand()*81)-40]);
}
let count=0;
for(const algo of Object.keys(SEARCH_ALGORITHMS)) {
 for(const [a,target] of cases) {
  const copy=[...a];
  const {values,steps}=buildSearchSteps(algo,a,target);
  assert.deepEqual(a,copy);
  assert.deepEqual(values,algo==='binary'?[...a].sort((x,y)=>x-y):a);
  const final=steps.at(-1);
  const has=a.includes(target);
  assert.equal(final.type,has?'found':'missing');
  if(has){assert.equal(values[final.foundIndex],target);if(algo==='linear')assert.equal(final.foundIndex,a.indexOf(target));}
  else assert.equal(final.foundIndex,null);
  assert.ok(final.comparisons<=(algo==='binary'?Math.floor(Math.log2(a.length))+1:a.length));
  for(let i=1;i<steps.length;i++){assert.ok(steps[i].comparisons>=steps[i-1].comparisons);assert.ok(steps[i].low>=steps[i-1].low);assert.ok(steps[i].high<=steps[i-1].high);}
  count++;
 }
 console.log('PASS:',SEARCH_ALGORITHMS[algo].name);
}
assert.equal(parseSearchTarget(' -99 '),-99);
for(const x of ['','2.2','1000','abc','1e2'])assert.throws(()=>parseSearchTarget(x));
console.log(`PASS: ${count} search cases and target validation.`);
