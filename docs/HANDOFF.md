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

## Incremental logging rule
After each meaningful work step, update the relevant Markdown record on chat/bala with what was actually done, evidence, results, blockers and next steps. Do not wait until the end of the session. Use docs/AUDIT.md for audit findings and docs/HANDOFF.md for current progress; keep both current before ending a session. This applies to every developer and AI agent. Do not report a write as successful until GitHub confirms it.

## Incremental progress
- Added src/workflow.mjs at b74ad6f: initial pure submission/review transition rules. No persistence or authentication; actor role is a supplied value, not a security boundary. Tests and UI still pending. Next: add tests and run locally, then build usable flow.

## Workflow test execution
- Recreated the committed workflow module and test file in a local temporary directory and ran `node --test` on Node v22.16.0: 3 passed, 0 failed. This was not a full repository checkout or CI run. Next: build the goal/task UI and persistence; audit full repository and remaining requirements.

## Planning batch
- Added src/planning.mjs at b68deaa: goal creation, task assignment and progress transitions. In-memory model only; tests pending. Next: test planning rules and connect a usable interface.

## Planning model verification
- Added planning tests at 0bc2fa3. Recreated planning module and tests locally from fetched GitHub content; Node v22.16.0: 3 passed, 0 failed. Not a full checkout or CI run. Date validation checks format and ordering only, not calendar validity. No UI or persistence yet. Next: improve validation and build interface.

## Calendar validation follow-up
- Fixed goal date validation to reject nonexistent calendar dates (68e806d); added tests (3ad34a3). Local reconstructed planning tests: 4 passed, 0 failed. Not CI. UI, persistence, integration and full audit remain pending.

## Local persistence batch
- Added src/store.mjs (320383c): serialized single-process JSON file writes with atomic rename. Prototype only, not shared DB or multi-process safe. Next: tests and interface.

## Dashboard and persistence prototype
- Added src/store.mjs (320383c), test/store.test.mjs (637c1cc), src/server.mjs (4ff8bd1), src/dashboard.html (b45da7c). Local dashboard supports goal/task creation, progress, submission and review; JSON file persistence serialized within one process. Identity and head role are self-declared; not suitable for public or team deployment. No shared database or GitHub integration.
- Reconstructed store and test locally; Node v22.16.0 store test passed (1/1). Server and browser flow not yet executed or verified. No full checkout, CI, deployment or merge. Next: integration test, setup documentation, review validation and full inventory.

## Audit continuation — 2026-12-22
- Re-read PRODUCT, README and all five src files on chat/bala. Goal/task creation, progress and review are implemented; server and browser execution remain unverified. The dashboard uses user-supplied identity and head role; not a team-ready authorization boundary. JSON store serializes writes in one process only. PR tracking required by PRODUCT is absent from the inspected model and UI. No shared database or GitHub integration verified.
- Root directory listing attempt failed through the connector; complete inventory and branch comparison remain unverified. Plane source workflow trace remains pending. No tests or deployment performed in this batch.
- Next: verify server/browser flow, inventory branches and files, assess real shared persistence and head-controlled workflow against requirements. No merge performed.

## Branch inventory and test review — 2026-12-22
- GitHub branch search returned chat/bala, dev and main (pagination cursor returned; further pages not checked). Compare chat/bala against dev and main: both ahead 32, behind 0 at time of check; 13 changed paths listed (3 docs, README, .gitignore, 5 src, 3 tests). This is a diff inventory, not a complete tree inventory. No merge performed.
- Read all three test files. They cover planning, pure workflow transitions and single-process JSON store; no HTTP or browser integration test in these files. Previous 8 passing tests were reconstructed locally, not rerun this batch.
- UI task priority is a required free-text input despite model default; users must enter exactly low, medium or high. Goal/task creation has no head-only check in the inspected HTTP handler. Product brief requires head-created goals and manual PR references; current implementation does not enforce the former or store the latter. These are gaps, not verified production features.
- Next: finish branch pagination and full tree inventory; verify HTTP/browser flow and add integration coverage; reconcile real team product requirements before selecting shared persistence and identity approach. Plane source workflow audit remains partial.

## Foundation decision — 2026-12-22
- User approved adopting the full Plane Community Edition as the TeamPlan foundation, not merely auditing it. PRODUCT.md updated at e975b0ae. No source import or adaptation yet.
- Next: pin upstream commit, inventory and verify file-level licenses, import eligible full community source preserving notices and existing TeamPlan work, adapt to requirements, test and document. Work only on chat/bala; head merges.

## Upstream baseline — 2026-12-22
- Resolved Plane preview to commit 995d3e6ff89cfe9cf32e186e315a72d81544f040 via GitHub. Read LICENSE.txt and COPYRIGHT.txt at that commit; copyright identifies AGPL-3.0-only. File-level exceptions still need review.
- Import remains pending: connector exposes individual file retrieval and Git tree creation but no complete upstream tree listing was available in the discovered tools. Need a full checkout/archive or complete tree inventory before claiming full import. No source import, tests or merge performed in this batch.
