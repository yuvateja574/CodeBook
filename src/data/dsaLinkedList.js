export const LIST_TYPES={singly:'Singly Linked List',doubly:'Doubly Linked List'};
export const MAX_NODES=12;
export function createList(kind='singly'){
 if(!Object.hasOwn(LIST_TYPES,kind))throw new Error('Unknown linked list type.');
 return {kind,head:null,tail:null,size:0,nextId:1,nodes:{}};
}
export function listNodes(state,reverse=false){
 if(reverse&&state.kind!=='doubly')throw new Error('Backward traversal requires a doubly linked list.');
 const result=[],seen=new Set();
 let id=reverse?state.tail:state.head;
 while(id!==null){
  if(seen.has(id)||!state.nodes[id])throw new Error('Invalid list pointer.');
  seen.add(id);const n=state.nodes[id];result.push(n);id=reverse?n.prev:n.next;
 }
 if(result.length!==state.size)throw new Error('Invalid list size.');
 return result;
}
export function parseListValue(raw){
 const text=String(raw).trim(),v=Number(text);
 if(!/^-?\d+$/.test(text)||!Number.isSafeInteger(v)||v < -999||v>999)throw new Error('Enter an integer from -999 to 999.');
 return v;
}
export function parseListIndex(raw){
 const text=String(raw).trim(),v=Number(text);
 if(!/^\d+$/.test(text)||!Number.isSafeInteger(v))throw new Error('Enter a non-negative index.');
 return v;
}
const frame=(state,message,active=null,kind='info',result=null)=>({state,message,active,kind,result});
const at=(s,i)=>i===0?s.head:i===s.size-1?s.tail:listNodes(s)[i]?.id;
export function insertNode(state,index,value){
 if(!Number.isSafeInteger(value)||value < -999||value>999)throw new Error('Invalid node value.');
 if(!Number.isInteger(index)||index<0||index>state.size)throw new Error(`Insertion index must be 0–${state.size}.`);
 if(state.size>=MAX_NODES)throw new Error(`The visualizer supports up to ${MAX_NODES} nodes.`);
 const prev=index===0?null:at(state,index-1),next=index===state.size?null:at(state,index),id=state.nextId;
 const nodes={...state.nodes,[id]:{id,value,next,...(state.kind==='doubly'?{prev}: {})}};
 if(prev!==null)nodes[prev]={...nodes[prev],next:id};
 if(next!==null&&state.kind==='doubly')nodes[next]={...nodes[next],prev:id};
 const updated={...state,nodes,head:prev===null?id:state.head,tail:next===null?id:state.tail,size:state.size+1,nextId:id+1};
 return frame(updated,`Insert ${value} at index ${index}. ${prev===null?'Head now points to the new node.':'Predecessor now points to the new node.'} ${next===null?'The new node is the tail.':'The new node points to its successor.'}${state.kind==='doubly'?' Reverse pointers are updated too.':''}`,id,'success');
}
export function removeNode(state,index){
 if(state.size===0)throw new Error('The linked list is empty.');
 if(!Number.isInteger(index)||index<0||index>=state.size)throw new Error(`Deletion index must be 0–${state.size-1}.`);
 const id=at(state,index),removed=state.nodes[id],prev=index===0?null:state.kind==='doubly'?removed.prev:at(state,index-1),next=removed.next;
 const nodes={...state.nodes};
 delete nodes[id];
 if(prev!==null)nodes[prev]={...nodes[prev],next};
 if(next!==null&&state.kind==='doubly')nodes[next]={...nodes[next],prev};
 const updated={...state,nodes,head:prev===null?next:state.head,tail:next===null?prev:state.tail,size:state.size-1};
 return frame(updated,`Remove ${removed.value} at index ${index}. ${prev===null?'Head advances to the successor.':'Predecessor bypasses the removed node.'}${state.kind==='doubly'?' Reverse pointers are updated too.':''} ${updated.size===0?'The list is now empty.':''}`,next??prev,'success',removed.value);
}
export function traceList(state,{reverse=false,target=null}={}){
 if(target!==null&&(!Number.isSafeInteger(target)||target < -999||target>999))throw new Error('Invalid target.');
 const nodes=listNodes(state,reverse),steps=[];
 for(let i=0;i<nodes.length;i++){
  const n=nodes[i],pos=reverse?state.size-1-i:i;
  steps.push(frame(state,target===null?`Visit index ${pos}: ${n.value}. Follow the ${reverse?'prev':'next'} pointer.`:`Compare ${n.value} at index ${pos} with target ${target}.`,n.id,'info'));
  if(target!==null&&n.value===target){steps.push(frame(state,`Found ${target} at index ${pos}.`,n.id,'success',pos));return steps;}
 }
 steps.push(frame(state,target===null?'Traversal complete. Reached NULL.':`Target ${target} not found. Reached NULL.`,null,target===null?'success':'error',target===null?null:-1));
 return steps;
}
