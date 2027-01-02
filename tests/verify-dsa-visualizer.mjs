import assert from 'node:assert/strict';
import { ALGORITHMS, DEFAULT_VALUES, buildSortingSteps, parseValues } from '../src/data/dsaAlgorithms.js';
const inputs = [DEFAULT_VALUES, [2, 1], [0,0], [-3, 0, -7, 4, 4], [1,2,3,4,5], [5,4,3,2,1], Array(24).fill(6), [-999, 999]];
let state = 12345;
const rand = () => ((state = (Math.imul(1664525,state) + 1013904223) >>> 0) / 2**32);
for (let i = 0; i < 100; i++) inputs.push(Array.from({ length: 2 + Math.floor(rand() * 23) }, () => Math.floor(rand()*1999)-999));
let cases = 0;
for (const algorithm of Object.keys(ALGORITHMS)) {
  for (const input of inputs) {
    const copy = [...input];
    const steps = buildSortingSteps(algorithm, input);
    assert.deepEqual(input, copy);
    assert.deepEqual(steps[0].values, copy);
    assert.deepEqual(steps.at(-1).values, [...copy].sort((a,b)=>a-b));
    assert.equal(steps.at(-1).type, 'done');
    assert.equal(steps.at(-1).sorted.length, copy.length);
    for (let i=1;i<steps.length;i++) {
      assert.equal(steps[i].values.length, copy.length);
      for (const counter of ['comparisons','writes','swaps']) assert.ok(steps[i][counter]>=steps[i-1][counter]);
      for (const j of [...steps[i].active,...steps[i].sorted]) assert.ok(j>=0&&j<copy.length);
      for (const j of steps[i].sorted) assert.equal(steps[i].values[j],steps.at(-1).values[j]);
    }
    cases++;
  }
  console.log('PASS:', ALGORITHMS[algorithm].name);
}
assert.deepEqual(parseValues('9, -3 0, 9'),[9,-3,0,9]);
for(const bad of ['', '1', '1 x', '2.4,5', '1000,0', Array(25).fill('1').join(',')]) assert.throws(()=>parseValues(bad));
assert.throws(()=>buildSortingSteps('unknown',[1,2]));
console.log(`PASS: ${cases} sorting cases and input validation.`);
