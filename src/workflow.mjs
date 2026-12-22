// Pure MVP workflow rules; persistence and identity are not implemented here.
export function transition(task, action, actor) {
  if (!actor?.id) throw new Error('Actor required');
  if (action.type === 'submit') {
    if (actor.id !== task.assignee || !['todo','in_progress','changes_requested'].includes(task.status)) throw new Error('Cannot submit');
    if (!action.evidence?.trim()) throw new Error('Evidence required');
    return {...task, status:'in_review', evidence:action.evidence.trim()};
  }
  if (['approve','request_changes'].includes(action.type)) {
    if (actor.role !== 'head' || task.status !== 'in_review') throw new Error('Cannot review');
    if (action.type === 'request_changes' && !action.reason?.trim()) throw new Error('Reason required');
    return {...task, status:action.type === 'approve' ? 'approved' : 'changes_requested', review:{by:actor.id, reason:action.reason || ''}};
  }
  throw new Error('Unknown action');
}
