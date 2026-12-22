# TeamPlan handoff

## Mandatory rules for every developer and AI session
- Before work, read this file, docs/PRODUCT.md, docs/AUDIT.md and inspect the current branch and relevant changes. Preserve existing work.
- Work only on chat/bala. dev is integration; main is release. Head reviews and merges; never push directly to dev or main or merge without head approval.
- Audit the full project at the end of each work session: compare requirements with implementation, inspect changes and relevant code, run available tests and checks, and record evidence. If any area cannot be audited, explicitly mark it unverified with the reason and next steps. Never claim a complete audit when coverage is partial.
- Update this handoff and docs/AUDIT.md in GitHub on chat/bala before ending each session. Record work done, files changed, commit references, tests and results, blockers, decisions, remaining work and next steps. Keep the record useful to the head and other developers.
- Proceed through reasonable development batches without asking for approval for every small step; stop for material scope changes, destructive actions, missing access or decisions requiring head approval.
- Never claim a feature, test, merge or deployment succeeded without evidence. No automatic merge.

## Current state
Repository initialized with product brief and initial Plane research. No application code or runtime verification yet. Initial review covered README.md, docs/PRODUCT.md, docs/AUDIT.md and this file on chat/bala; the full Plane audit remains incomplete.

## Next
Trace Plane work item, cycle and assignment models through API and UI; verify review and GitHub integration behavior. Design and implement a minimal usable goal/task/review flow, add tests and document setup and evidence. Update this handoff after each batch.
