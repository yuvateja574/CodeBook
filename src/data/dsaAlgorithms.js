export const DEFAULT_VALUES = [42, 18, 73, 32, 91, 12, 56, 27];

export const ALGORITHMS = {
  bubble: { name: 'Bubble Sort', description: 'Compare neighboring values and exchange them if they are out of order. Each pass moves the largest remaining value to the end.', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes', code: 'for end from n-1 down to 1:\n  swapped = false\n  for j from 0 to end-1:\n    if A[j] > A[j+1]:\n      swap A[j], A[j+1]\n      swapped = true\n  if not swapped: break' },
  selection: { name: 'Selection Sort', description: 'Find the smallest value in the remaining unsorted portion and place it at the next sorted position.', best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'No', code: 'for i from 0 to n-2:\n  min = i\n  for j from i+1 to n-1:\n    if A[j] < A[min]: min = j\n  swap A[i], A[min] if different' },
  insertion: { name: 'Insertion Sort', description: 'Take each new value and insert it into the correct position in the already sorted prefix by shifting larger values right.', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes', code: 'for i from 1 to n-1:\n  key = A[i]\n  j = i-1\n  while j >= 0 and A[j] > key:\n    A[j+1] = A[j]\n    j = j-1\n  A[j+1] = key' },
  merge: { name: 'Merge Sort', description: 'Divide the array into halves, sort them recursively, then merge both sorted halves using temporary arrays.', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Yes', code: 'mergeSort(lo, hi):\n  if lo >= hi: return\n  mid = floor((lo+hi)/2)\n  mergeSort(lo, mid)\n  mergeSort(mid+1, hi)\n  merge the two halves in order' },
  quick: { name: 'Quick Sort', description: 'Choose the final value as a pivot. Partition smaller or equal values to its left, then recursively sort both sides.', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n) average; O(n) worst', stable: 'No', code: 'quickSort(lo, hi):\n  if lo >= hi: return\n  pivot = A[hi]; i = lo\n  for j from lo to hi-1:\n    if A[j] <= pivot: swap A[i++], A[j]\n  swap A[i], A[hi]\n  quickSort(lo, i-1)\n  quickSort(i+1, hi)' },
  heap: { name: 'Heap Sort', description: 'Build a max heap. Repeatedly move the maximum value to its final position and restore the heap in the remaining prefix.', best: 'O(n) for all-equal values', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: 'No', code: 'build max heap bottom-up\nfor end from n-1 down to 1:\n  swap A[0], A[end]\n  siftDown(0, end)\n\nsiftDown(root, size):\n  while a larger child exists:\n    swap root with largest child\n    continue from that child' },
};

export function parseValues(input) {
  const pieces = String(input).trim().split(/[\s,]+/);
  if (pieces.length < 2 || pieces.length > 24 || pieces.some(p => !/^-?\d+$/.test(p))) {
    throw new Error('Enter 2–24 integers separated by commas or spaces.');
  }
  const values = pieces.map(Number);
  if (values.some(v => !Number.isSafeInteger(v) || v < -999 || v > 999)) {
    throw new Error('Use integers between -999 and 999.');
  }
  return values;
}

export function buildSortingSteps(algorithm, input) {
  if (!Object.hasOwn(ALGORITHMS, algorithm)) throw new Error('Unknown sorting algorithm.');
  if (!Array.isArray(input) || input.length < 2 || input.length > 24 ||
      input.some(v => !Number.isSafeInteger(v) || v < -999 || v > 999)) {
    throw new Error('Expected 2–24 integers between -999 and 999.');
  }
  const a = [...input], n = a.length;
  const steps = [], sorted = new Set();
  let comparisons = 0, writes = 0, swaps = 0;
  const record = (type, active, message, range = null) => {
    steps.push({ values: [...a], type, active: [...active], sorted: [...sorted], message, range, comparisons, writes, swaps });
  };
  const compare = (i, j, message = `Compare ${a[i]} and ${a[j]}.`) => {
    comparisons++;
    record('compare', [i, j], message);
  };
  const swap = (i, j) => {
    if (i === j) return;
    const left = a[i], right = a[j];
    [a[i], a[j]] = [right, left];
    swaps++; writes += 2;
    record('write', [i, j], `Swap ${left} and ${right}.`);
  };
  const write = (i, value, message) => {
    a[i] = value; writes++;
    record('write', [i], message);
  };
  const mark = (i) => { sorted.add(i); record('settled', [i], `Index ${i} is in its final position.`); };
  record('start', [], `Starting ${ALGORITHMS[algorithm].name}.`);
  if (algorithm === 'bubble') {
    for (let end = n - 1; end > 0; end--) {
      let changed = false;
      for (let j = 0; j < end; j++) {
        compare(j, j + 1);
        if (a[j] > a[j + 1]) { swap(j, j + 1); changed = true; }
      }
      mark(end);
      if (!changed) { record('focus', [], 'No swaps in this pass. The remaining values are already sorted.'); break; }
    }
  } else if (algorithm === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      for (let j = i + 1; j < n; j++) {
        compare(min, j);
        if (a[j] < a[min]) {
          min = j;
          record('focus', [min], `New minimum: ${a[min]}.`);
        }
      }
      swap(i, min); mark(i);
    }
  } else if (algorithm === 'insertion') {
    for (let i = 1; i < n; i++) {
      const key = a[i];
      record('focus', [i], `Hold key ${key}; insert it into the sorted prefix.`, [0, i]);
      let j = i - 1;
      while (j >= 0) {
        comparisons++;
        record('compare', [j], `Compare ${a[j]} with held key ${key}.`, [0, i]);
        if (a[j] <= key) break;
        const value = a[j];
        write(j + 1, value, `Shift ${value} right; key ${key} is still held.`);
        j--;
      }
      write(j + 1, key, `Insert key ${key} at index ${j + 1}.`);
      record('focus', [], `Prefix 0–${i} is now sorted (not necessarily final positions).`, [0, i]);
    }
  } else if (algorithm === 'merge') {
    function mergeSort(lo, hi) {
      if (lo >= hi) return;
      const mid = Math.floor((lo + hi) / 2);
      record('focus', [], `Split range ${lo}–${hi} at index ${mid}.`, [lo, hi]);
      mergeSort(lo, mid); mergeSort(mid + 1, hi);
      const left = a.slice(lo, mid + 1), right = a.slice(mid + 1, hi + 1);
      let i = 0, j = 0, k = lo;
      record('focus', [], `Merge temporary arrays [${left}] and [${right}].`, [lo, hi]);
      while (i < left.length && j < right.length) {
        comparisons++;
        record('compare', [], `Compare temporary values ${left[i]} and ${right[j]}.`, [lo, hi]);
        const value = left[i] <= right[j] ? left[i++] : right[j++];
        write(k, value, `Copy ${value} to index ${k}.`); k++;
      }
      while (i < left.length) { const value = left[i++]; write(k, value, `Copy remaining ${value} to index ${k}.`); k++; }
      while (j < right.length) { const value = right[j++]; write(k, value, `Copy remaining ${value} to index ${k}.`); k++; }
      record('focus', [], `Range ${lo}–${hi} is merged and sorted.`, [lo, hi]);
    }
    mergeSort(0, n - 1);
  } else if (algorithm === 'quick') {
    function quickSort(lo, hi) {
      if (lo > hi) return;
      if (lo === hi) { mark(lo); return; }
      const pivot = a[hi];
      record('focus', [hi], `Choose pivot ${pivot} at index ${hi}.`, [lo, hi]);
      let i = lo;
      for (let j = lo; j < hi; j++) {
        compare(j, hi, `Compare ${a[j]} with pivot ${pivot}.`);
        if (a[j] <= pivot) { swap(i, j); i++; }
      }
      swap(i, hi); mark(i);
      quickSort(lo, i - 1); quickSort(i + 1, hi);
    }
    quickSort(0, n - 1);
  } else if (algorithm === 'heap') {
    function siftDown(root, size) {
      while (2 * root + 1 < size) {
        let largest = root, left = 2 * root + 1, right = left + 1;
        compare(largest, left);
        if (a[left] > a[largest]) largest = left;
        if (right < size) {
          compare(largest, right);
          if (a[right] > a[largest]) largest = right;
        }
        if (largest === root) return;
        swap(root, largest); root = largest;
      }
    }
    record('focus', [], 'Build a max heap (largest value at the root).');
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);
    for (let end = n - 1; end > 0; end--) {
      swap(0, end); mark(end);
      siftDown(0, end);
    }
  }
  for (let i = 0; i < n; i++) sorted.add(i);
  record('done', [], 'Sorting complete! Every value is in ascending order.');
  return steps;
}
