export const RECURSION_ALGORITHMS={
 factorial:{name:'Factorial',minimum:0,maximum:12,initial:5,description:'Multiply n by the factorial of n − 1 until reaching 0 or 1, then combine results as each call returns.',time:'O(n)',space:'O(n)',base:'factorial(0) = factorial(1) = 1',code:'factorial(n):\n  if n <= 1: return 1\n  return n * factorial(n - 1)'},
 fibonacci:{name:'Fibonacci',minimum:0,maximum:12,initial:6,description:'Calculate two smaller Fibonacci values recursively and add them. This naive version repeats many calls.',time:'O(2ⁿ) upper bound',space:'O(n)',base:'fib(0) = 0, fib(1) = 1',code:'fib(n):\n  if n <= 1: return n\n  return fib(n - 1) + fib(n - 2)'},
 hanoi:{name:'Tower of Hanoi',minimum:1,maximum:7,initial:3,description:'Move n − 1 disks to the spare peg, move the largest disk to the destination, then move the smaller disks onto it. Never place a larger disk on a smaller one.',time:'O(2ⁿ)',space:'O(n)',base:'hanoi(0) performs no moves',code:'hanoi(n, source, spare, target):\n  if n == 0: return\n  hanoi(n-1, source, target, spare)\n  move disk from source to target\n  hanoi(n-1, spare, source, target)'}
};
export function parseRecursionInput(algorithm,text){
 const meta=RECURSION_ALGORITHMS[algorithm];
 if(!Object.hasOwn(RECURSION_ALGORITHMS,algorithm)||!meta)throw new Error('Unknown recursion algorithm.');
 const raw=String(text).trim(),n=Number(raw);
 if(!/^\d+$/.test(raw)||!Number.isInteger(n)||n<meta.minimum||n>meta.maximum)throw new Error(`Enter an integer from ${meta.minimum} to ${meta.maximum}.`);
 return n;
}
export function recursionSteps(algorithm,n){
 parseRecursionInput(algorithm,n);
 if(!Number.isInteger(n))throw new Error('Input must be an integer.');
 const steps=[],stack=[],returned=[];
 let calls=0,moves=0,maxDepth=0;
 const pegs=algorithm==='hanoi'?{A:Array.from({length:n},(_,i)=>n-i),B:[],C:[]}:null;
 const record=(type,message,result=null,move=null)=>steps.push({type,message,result,move,calls,moves,maxDepth,stack:stack.map(x=>({...x})),returned:returned.slice(-8).map(x=>({...x})),pegs:pegs?Object.fromEntries(Object.entries(pegs).map(([key,disks])=>[key,[...disks]])):null});
 function enter(label){
  const frame={id:++calls,label};
  stack.push(frame);maxDepth=Math.max(maxDepth,stack.length);record('call',`Enter ${label}.`);return frame;
 }
 function exit(frame,result,message){
  returned.push({...frame,result});
  record('return',message,result);
  stack.pop();
 }
 record('start',`Start ${RECURSION_ALGORITHMS[algorithm].name} with n = ${n}.`);
 let result;
 if(algorithm==='factorial'){
  function fac(k){
   const frame=enter(`factorial(${k})`);
   if(k<=1){record('base',`Base case: factorial(${k}) = 1.`);exit(frame,1,`Return 1 from factorial(${k}).`);return 1}
   const sub=fac(k-1),value=k*sub;
   exit(frame,value,`Return ${k} × ${sub} = ${value} from factorial(${k}).`);return value;
  }
  result=fac(n);
 }else if(algorithm==='fibonacci'){
  function fib(k){
   const frame=enter(`fib(${k})`);
   if(k<=1){record('base',`Base case: fib(${k}) = ${k}.`);exit(frame,k,`Return ${k} from fib(${k}).`);return k}
   const a=fib(k-1);record('focus',`fib(${k-1}) returned ${a}; now compute fib(${k-2}).`);
   const b=fib(k-2),value=a+b;exit(frame,value,`Return ${a} + ${b} = ${value} from fib(${k}).`);return value;
  }
  result=fib(n);
 }else{
  function hanoi(k,from,spare,to){
   const label=`hanoi(${k}, ${from}, ${spare}, ${to})`,frame=enter(label);
   if(k===0){record('base','Zero disks: no move is needed.');exit(frame,null,`Return from ${label}.`);return}
   hanoi(k-1,from,to,spare);
   const disk=pegs[from].pop();
   if(disk!==k||pegs[to].length&&pegs[to].at(-1)<disk)throw new Error('Illegal Hanoi move.');
   pegs[to].push(disk);moves++;
   record('move',`Move disk ${disk} from ${from} to ${to}.`,null,{disk,from,to});
   hanoi(k-1,spare,from,to);
   exit(frame,null,`Return from ${label}; this subproblem is complete.`);
  }
  hanoi(n,'A','B','C');result=moves;
 }
 record('done',algorithm==='hanoi'?`Solved! All ${n} disks are on peg C in ${moves} moves.`:`Complete. Result = ${result}.`,result);
 return steps;
}
