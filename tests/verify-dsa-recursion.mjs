import assert from 'node:assert/strict';
import {recursionSteps,parseRecursionInput} from '../src/data/dsaRecursion.js';
let count=0,frames=0;
function check(steps){
 assert.equal(steps[0].type,'start');assert.equal(steps.at(-1).type,'done');assert.equal(steps.at(-1).stack.length,0);
 for(let i=1;i<steps.length;i++){assert.ok(steps[i].calls>=steps[i-1].calls);assert.ok(steps[i].maxDepth>=steps[i].stack.length);assert.ok(steps[i].moves>=steps[i-1].moves);assert.equal(new Set(steps[i].stack.map(f=>f.id)).size,steps[i].stack.length);}
 frames+=steps.length;count++;
}
let factorial=1;
for(let n=0;n<=12;n++){
 factorial*=Math.max(1,n);
 const steps=recursionSteps('factorial',n);check(steps);assert.equal(steps.at(-1).result,factorial);
}
let a=0,b=1;
for(let n=0;n<=12;n++){
 const steps=recursionSteps('fibonacci',n);check(steps);assert.equal(steps.at(-1).result,a);[a,b]=[b,a+b];
}
for(let n=1;n<=7;n++){
 const steps=recursionSteps('hanoi',n);check(steps);
 assert.equal(steps.at(-1).result,2**n-1);assert.deepEqual(steps.at(-1).pegs,{A:[],B:[],C:Array.from({length:n},(_,i)=>n-i)});
 const moves=steps.filter(s=>s.type==='move');assert.equal(moves.length,2**n-1);
 for(let i=0;i<steps.length;i++){
  const s=steps[i];const all=Object.values(s.pegs).flat();assert.deepEqual([...all].sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i+1));
  for(const peg of Object.values(s.pegs))for(let j=1;j<peg.length;j++)assert.ok(peg[j-1]>peg[j]);
  if(s.type==='move'){const prev=steps[i-1];assert.equal(prev.pegs[s.move.from].at(-1),s.move.disk);assert.equal(s.pegs[s.move.to].at(-1),s.move.disk);}
 }
}
for(const [algo,v] of [['factorial','-1'],['factorial','13'],['fibonacci','13'],['hanoi','0'],['hanoi','8'],['hanoi','2.5']])assert.throws(()=>parseRecursionInput(algo,v));
console.log('PASS: Factorial, Fibonacci, Tower of Hanoi and input limits.');
console.log(`PASS: ${count} complete recursion runs; ${frames} snapshots checked.`);
