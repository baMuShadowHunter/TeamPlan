import test from 'node:test';
import assert from 'node:assert/strict';
import {transition} from '../src/workflow.mjs';
const task={assignee:'a',status:'todo'};
test('assignee submits evidence and head approves',()=>{
 const submitted=transition(task,{type:'submit',evidence:' PR link '},{id:'a'});
 assert.equal(submitted.evidence,'PR link');
 assert.equal(submitted.status,'in_review');
 assert.equal(transition(submitted,{type:'approve'},{id:'h',role:'head'}).status,'approved');
 assert.equal(task.status,'todo');
});
test('reject missing evidence and wrong assignee',()=>{
 assert.throws(()=>transition(task,{type:'submit',evidence:' '},{id:'a'}));
 assert.throws(()=>transition(task,{type:'submit',evidence:'x'},{id:'b'}));
});
test('review requires head and changes require reason',()=>{
 const t={...task,status:'in_review'};
 assert.throws(()=>transition(t,{type:'approve'},{id:'a'}));
 assert.throws(()=>transition(t,{type:'request_changes'},{id:'h',role:'head'}));
 assert.equal(transition(t,{type:'request_changes',reason:'Fix'},{id:'h',role:'head'}).status,'changes_requested');
});
