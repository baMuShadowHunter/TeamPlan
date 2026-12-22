import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {createStore} from './store.mjs';
import {createGoal,addTask,updateProgress} from './planning.mjs';
import {transition} from './workflow.mjs';
const store=createStore(process.env.TEAMPLAN_DATA || './data/goals.json');
const page=await readFile(new URL('./dashboard.html',import.meta.url));
const server=createServer(async(req,res)=>{
 const send=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
 try {
  if(req.method==='GET' && req.url==='/') {res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(page);}
  if(req.method==='GET' && req.url==='/api/goals') return send(200,await store.read());
  if(req.method!=='POST' || req.url!=='/api/action') return send(404,{error:'Not found'});
  if(req.headers['content-type']!=='application/json') return send(415,{error:'JSON required'});
  let body='';for await(const chunk of req){body+=chunk;if(body.length>16384) return send(413,{error:'Too large'});}
  const a=JSON.parse(body);
  const goals=await store.change(gs=>{
   if(a.type==='goal') return [...gs,createGoal({...a,id:randomUUID()})];
   const g=gs.find(g=>g.id===a.goalId);if(!g) throw Error('Goal not found');
   if(a.type==='task') return gs.map(x=>x===g?addTask(g,{...a,id:randomUUID()}):x);
   const t=g.tasks.find(t=>t.id===a.taskId);if(!t) throw Error('Task not found');
   // Local demo only: actor is user supplied, not authenticated.
   const actor={id:a.actor,role:a.role};
   const next=a.type==='progress'?updateProgress(t,a,actor):transition(t,a,actor);
   return gs.map(x=>x===g?{...g,tasks:g.tasks.map(y=>y===t?next:y)}:x);
  });
  return send(200,goals);
 }catch(e){return send(400,{error:e.message});}
});
server.listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('TeamPlan local dashboard listening',server.address()));
