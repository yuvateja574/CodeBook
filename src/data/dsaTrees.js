export const TREE_LIMIT=15;
export const TRAVERSALS={
 inorder:{name:'Inorder',rule:'Left → Root → Right',code:'inorder(node):\n  if node == NULL: return\n  inorder(node.left)\n  visit(node)\n  inorder(node.right)'},
 preorder:{name:'Preorder',rule:'Root → Left → Right',code:'preorder(node):\n  if node == NULL: return\n  visit(node)\n  preorder(node.left)\n  preorder(node.right)'},
 postorder:{name:'Postorder',rule:'Left → Right → Root',code:'postorder(node):\n  if node == NULL: return\n  postorder(node.left)\n  postorder(node.right)\n  visit(node)'},
 levelorder:{name:'Level order',rule:'Breadth-first, level by level',code:'queue = [root] if root exists\nwhile queue is not empty:\n  node = dequeue()\n  visit(node)\n  if node.left: enqueue(node.left)\n  if node.right: enqueue(node.right)'}
};
export const EMPTY_TREE={root:null,size:0,nextId:1};
export function createTree(){return {...EMPTY_TREE}}
export function parseTreeValue(raw){
 const text=String(raw).trim(),v=Number(text);
 if(!/^-?\d+$/.test(text)||!Number.isSafeInteger(v)||v < -999||v > 999)throw new Error('Enter an integer from -999 to 999.');
 return v;
}
function validateValue(v){if(!Number.isSafeInteger(v)||v < -999||v>999)throw new Error('Invalid tree value.')}
const snap=(tree,message,active=null,visited=[],output=[],kind='info')=>({tree,message,active,visited:[...visited],output:[...output],kind});
export function traceTreeOperation(tree,operation,value){
 if(!['insert','delete','search'].includes(operation))throw new Error('Unknown tree operation.');
 validateValue(value);
 const frames=[],visited=[];
 let node=tree.root;
 while(node){
  visited.push(node.id);
  frames.push(snap(tree,`Compare target ${value} with ${node.value}.`,node.id,visited));
  if(node.value===value)break;
  node=value<node.value?node.left:node.right;
 }
 if(operation==='search'){
  frames.push(snap(tree,node?`Found ${value}.`:`${value} is not in the tree.`,node?.id??null,visited,node?[value]:[],node?'success':'error'));
  return {tree,frames,found:Boolean(node)};
 }
 if(operation==='insert'){
  if(node){frames.push(snap(tree,`Duplicate ${value} is already present. This BST uses unique keys.`,node.id,visited,[],'error'));return {tree,frames,found:true}}
  if(tree.size>=TREE_LIMIT){frames.push(snap(tree,`Tree is full: maximum ${TREE_LIMIT} nodes for this visualization.`,null,visited,[],'error'));return {tree,frames}}
  const id=tree.nextId;
  const insert=n=>!n?{id,value,left:null,right:null}:value<n.value?{...n,left:insert(n.left)}:{...n,right:insert(n.right)};
  const updated={root:insert(tree.root),size:tree.size+1,nextId:id+1};
  frames.push(snap(updated,`Insert ${value} at its correct leaf position.`,id,visited,[],'success'));
  return {tree:updated,frames};
 }
 if(!node){frames.push(snap(tree,`${value} is not in the tree; nothing was deleted.`,null,visited,[],'error'));return {tree,frames,found:false}}
 let message,active=null;
 if(!node.left&&!node.right)message='Remove the leaf directly.';
 else if(!node.left||!node.right)message='Replace the node with its only child.';
 else{
  let successor=node.right;
  visited.push(successor.id);
  frames.push(snap(tree,`Find the inorder successor in the right subtree: inspect ${successor.value}.`,successor.id,visited));
  while(successor.left){successor=successor.left;visited.push(successor.id);frames.push(snap(tree,`Follow left to ${successor.value}.`,successor.id,visited))}
  message=`Replace key ${value} with inorder successor ${successor.value}, then remove the successor's original node.`;
  active=node.id;
 }
 function remove(n,v){
  if(v<n.value)return {...n,left:remove(n.left,v)};
  if(v>n.value)return {...n,right:remove(n.right,v)};
  if(!n.left)return n.right;
  if(!n.right)return n.left;
  let successor=n.right;while(successor.left)successor=successor.left;
  return {...n,value:successor.value,right:remove(n.right,successor.value)};
 }
 const updated={...tree,root:remove(tree.root,value),size:tree.size-1};
 frames.push(snap(updated,message,active,[],[],'success'));
 return {tree:updated,frames,found:true};
}
export function treeTraversal(tree,method){
 if(!Object.hasOwn(TRAVERSALS,method))throw new Error('Unknown traversal.');
 const frames=[],visited=[],out=[];
 const visit=n=>{visited.push(n.id);out.push(n.value);frames.push(snap(tree,`Visit ${n.value} (${TRAVERSALS[method].rule}).`,n.id,visited,out))};
 if(method==='levelorder'){
  const queue=tree.root?[tree.root]:[];
  for(let i=0;i<queue.length;i++){const n=queue[i];visit(n);if(n.left)queue.push(n.left);if(n.right)queue.push(n.right)}
 }else{
  function walk(n){
   if(!n)return;
   if(method==='preorder')visit(n);
   walk(n.left);
   if(method==='inorder')visit(n);
   walk(n.right);
   if(method==='postorder')visit(n);
  }
  walk(tree.root);
 }
 frames.push(snap(tree,tree.root?'Traversal complete.':'The tree is empty.',null,visited,out,'success'));
 return frames;
}
export function makeTree(values){
 let t=createTree();
 for(const value of values)t=traceTreeOperation(t,'insert',value).tree;
 return t;
}
export function treeLayout(tree){
 const positions=[],edges=[];
 let rank=0,maxDepth=0;
 function visit(n,depth,parent=null,side=null){
  if(!n)return;
  visit(n.left,depth+1,n.id,'L');
  positions.push({id:n.id,value:n.value,rank:rank++,depth,parent,side});maxDepth=Math.max(maxDepth,depth);
  visit(n.right,depth+1,n.id,'R');
 }
 visit(tree.root,0);
 const width=Math.max(380,positions.length*58+48),spacing=positions.length>1?(width-64)/(positions.length-1):0;
 for(const node of positions){
  node.x=positions.length===1?width/2:32+node.rank*spacing;node.y=38+node.depth*78;
  if(node.parent!==null)edges.push({from:node.parent,to:node.id,side:node.side});
 }
 return {positions,edges,width,height:Math.max(140,78+maxDepth*78)};
}
