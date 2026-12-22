// In-memory planning model. Caller supplies trusted actor identity.
function validDate(s) {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
 const d=new Date(s+'T00:00:00.000Z');
 return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10)===s;
}
export function createGoal({id,title,start,end,criteria}) {
 if (![id,title,start,end,criteria].every(v=>typeof v==='string' && v.trim())) throw new Error('All goal fields required');
 if (!validDate(start) || !validDate(end) || start>end) throw new Error('Invalid date range');
 return {id,title,start,end,criteria,tasks:[]};
}
export function addTask(goal,{id,title,assignee,priority='medium'}) {
 if (![id,title,assignee].every(v=>typeof v==='string' && v.trim())) throw new Error('Task fields required');
 if (!['low','medium','high'].includes(priority)) throw new Error('Invalid priority');
 if (goal.tasks.some(t=>t.id===id)) throw new Error('Duplicate task');
 return {...goal,tasks:[...goal.tasks,{id,title,assignee,priority,status:'todo',blocker:''}]};
}
export function updateProgress(task,{status,blocker=''},actor) {
 if (actor?.id!==task.assignee || !['todo','in_progress','changes_requested'].includes(task.status)) throw new Error('Cannot update');
 if (!['todo','in_progress'].includes(status)) throw new Error('Invalid status');
 return {...task,status,blocker};
}
