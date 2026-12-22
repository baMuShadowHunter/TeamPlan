import test from 'node:test';
import assert from 'node:assert/strict';
import {createGoal,addTask,updateProgress} from '../src/planning.mjs';
const fields={id:'g',title:'Week',start:'2026-12-21',end:'2026-12-27',criteria:'Ship demo'};
test('create goal and assign task',()=>{
 const g=createGoal(fields);
 const next=addTask(g,{id:'t',title:'Build',assignee:'a'});
 assert.equal(g.tasks.length,0);
 assert.equal(next.tasks[0].status,'todo');
 assert.throws(()=>addTask(next,{id:'t',title:'Again',assignee:'a'}));
});
test('reject invalid dates and missing fields',()=>{
 assert.throws(()=>createGoal({...fields,end:'2026-12-20'}));
 assert.throws(()=>createGoal({...fields,criteria:''}));
});
test('assignee updates progress',()=>{
 const t=addTask(createGoal(fields),{id:'t',title:'Build',assignee:'a'}).tasks[0];
 assert.equal(updateProgress(t,{status:'in_progress',blocker:'Waiting'},{id:'a'}).blocker,'Waiting');
 assert.throws(()=>updateProgress(t,{status:'in_progress'},{id:'b'}));
});

test('reject nonexistent calendar dates',()=>{
 assert.throws(()=>createGoal({...fields,start:'2026-02-30'}));
 assert.throws(()=>createGoal({...fields,end:'2026-13-01'}));
});
