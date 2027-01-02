export const STRUCTURES = {
  stack: {name:'Stack', rule:'LIFO — Last In, First Out', description:'Insert and remove from the same end, called the top.', add:'Push', remove:'Pop', peek:'Peek', code:'push(x):\n  if size == capacity: overflow\n  slots[size] = x\n  size++\npop():\n  if size == 0: underflow\n  size--\n  return slots[size]\npeek():\n  return slots[size - 1]'},
  queue: {name:'Queue', rule:'FIFO — First In, First Out', description:'Insert at the rear and remove from the front. A circular array reuses freed slots.', add:'Enqueue', remove:'Dequeue', peek:'Front', code:'enqueue(x):\n  if size == capacity: overflow\n  rear = (front + size) % capacity\n  slots[rear] = x\n  size++\ndequeue():\n  if size == 0: underflow\n  x = slots[front]\n  front = (front + 1) % capacity\n  size--\n  return x'}
};
export function createStructure(kind,capacity=8){
  if(!Object.hasOwn(STRUCTURES,kind)||!Number.isInteger(capacity)||capacity<3||capacity>12)throw new Error('Choose Stack or Queue with capacity 3–12.');
  return {kind,capacity,slots:Array(capacity).fill(null),size:0,front:0};
}
export function parseStructureValue(raw){
  const text=String(raw).trim(),value=Number(text);
  if(!/^-?\d+$/.test(text)||!Number.isSafeInteger(value)||value < -999||value>999)throw new Error('Enter an integer from -999 to 999.');
  return value;
}
export function logicalValues(state){
  return Array.from({length:state.size},(_,i)=>state.slots[state.kind==='stack'?i:(state.front+i)%state.capacity]);
}
export function structureOperation(state,operation,value){
  const meta=STRUCTURES[state.kind];
  if(!meta)throw new Error('Unknown structure.');
  const result=(next,message,kind='success',index=null,returned=null)=>({state:next,message,kind,index,returned,operation});
  if(operation==='clear')return result(createStructure(state.kind,state.capacity),'Cleared all elements.','success');
  if(!['add','remove','peek'].includes(operation))throw new Error('Unknown operation.');
  if(operation==='add'){
    if(!Number.isSafeInteger(value)||value < -999||value > 999)throw new Error('Invalid integer.');
    if(state.size===state.capacity)return result(state,'Overflow: the structure is full. No element was added.','error');
    const index=state.kind==='stack'?state.size:(state.front+state.size)%state.capacity;
    const slots=[...state.slots];slots[index]=value;
    return result({...state,slots,size:state.size+1},`${meta.add} ${value} at index ${index}.`,'success',index);
  }
  if(state.size===0)return result(state,`Underflow: cannot ${operation==='peek'?meta.peek.toLowerCase():meta.remove.toLowerCase()} an empty ${meta.name.toLowerCase()}.`,'error');
  const index=state.kind==='stack'?state.size-1:state.front;
  const returned=state.slots[index];
  if(operation==='peek')return result(state,`${meta.peek}: ${returned}. The structure is unchanged.`,'info',index,returned);
  const slots=[...state.slots];slots[index]=null;
  const front=state.kind==='queue'?(state.front+1)%state.capacity:state.front;
  return result({...state,slots,size:state.size-1,front},`${meta.remove} returned ${returned} from index ${index}.`,'success',index,returned);
}
