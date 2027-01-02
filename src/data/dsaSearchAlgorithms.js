export const SEARCH_ALGORITHMS = {
  linear: {
    name: 'Linear Search',
    description: 'Check each element from left to right until the target is found or the array ends. The array does not need to be sorted.',
    best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)',
    code: 'for i from 0 to n-1:\n  if A[i] == target:\n    return i\nreturn -1'
  },
  binary: {
    name: 'Binary Search',
    description: 'On an ascending array, check the middle value. If it is too small, discard the left half; if it is too large, discard the right half. Repeat until found or the range is empty.',
    best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)',
    code: 'low = 0; high = n-1\nwhile low <= high:\n  mid = floor((low+high)/2)\n  if A[mid] == target: return mid\n  if A[mid] < target: low = mid+1\n  else: high = mid-1\nreturn -1'
  }
};
export function parseSearchTarget(text) {
  const raw = String(text).trim();
  const value = Number(raw);
  if (!/^-?\d+$/.test(raw) || !Number.isSafeInteger(value) || value < -999 || value > 999) throw new Error('Enter a target integer between -999 and 999.');
  return value;
}
export function buildSearchSteps(algorithm, input, target) {
  if (!Object.hasOwn(SEARCH_ALGORITHMS,algorithm)) throw new Error('Unknown search algorithm.');
  if (!Array.isArray(input) || input.length < 2 || input.length > 24 || input.some(v=>!Number.isSafeInteger(v)||v < -999||v > 999)) throw new Error('Expected 2–24 integers between -999 and 999.');
  if (!Number.isSafeInteger(target)||target < -999||target > 999) throw new Error('Invalid target.');
  const values = algorithm === 'binary' ? [...input].sort((a,b)=>a-b) : [...input];
  const n = values.length, steps = [];
  let comparisons = 0, low = 0, high = n-1;
  function record(type, index, message) {
    steps.push({type,index,low,high,comparisons,message,foundIndex:type==='found'?index:null});
  }
  record('start',null,algorithm==='binary'?'Binary Search starts with an ascending copy of the input.':'Linear Search starts at index 0.');
  if (algorithm === 'linear') {
    for (let i=0;i<n;i++) {
      comparisons++;
      record('compare',i,`Compare index ${i}: ${values[i]} with target ${target}.`);
      if (values[i]===target) {
        record('found',i,`Found ${target} at index ${i}.`);
        return {values,steps};
      }
      low=i+1;
      record('discard',null,`Index ${i} does not match. Move to the next element.`);
    }
  } else {
    while (low<=high) {
      const mid=Math.floor((low+high)/2);
      comparisons++;
      record('compare',mid,`low = ${low}, high = ${high}, mid = ${mid}. Compare ${values[mid]} with ${target}.`);
      if (values[mid]===target) {
        record('found',mid,`Found ${target} at sorted index ${mid}.`);
        return {values,steps};
      }
      if (values[mid]<target) {
        low=mid+1; record('discard',null,`${values[mid]} is smaller than ${target}. Set low = ${low}; discard the left portion.`);
      } else {
        high=mid-1; record('discard',null,`${values[mid]} is larger than ${target}. Set high = ${high}; discard the right portion.`);
      }
    }
  }
  record('missing',null,`Target ${target} is not in the array. Return -1.`);
  return {values,steps};
}
