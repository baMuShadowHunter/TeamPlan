# Plane research audit

Source: https://github.com/makeplane/plane, preview branch. Research is partial; branch can change.

## Evidence reviewed
- CONTRIBUTING.md: monorepo, Django API, PostgreSQL, Celery and local setup.
- AGENTS.md: frontend MobX stores, shared state package, tests and build commands.
- pnpm-workspace.yaml and turbo.json: workspace and task orchestration.
- apps/api/pyproject.toml: backend dependencies.

## Pending
Trace work item, cycle and assignment models through API and UI; verify review and GitHub integration behavior. Do not infer enforced approvals from documentation alone.

## TeamPlan decision
Start with a small weekly goal/task/review workflow rather than cloning Plane. Verify license before reusing any code. No Plane code copied.

## Session audit — 2026-12-22
- Read README, PRODUCT, AUDIT and HANDOFF on chat/bala. Confirmed initial documentation only; no application implementation or tests were reviewed because none were present in the reviewed files.
- Updated HANDOFF with mandatory end-of-session audit and reporting rules for all developers and AI sessions.
- No runtime tests executed; full repository inventory and full Plane source audit remain unverified. No deployment or merge performed.
- Next: inspect full repository tree, implement and test MVP, trace Plane workflows and update this record with evidence.

## Implementation audit — initial batch
- Added src/workflow.mjs (b74ad6f) and test/workflow.test.mjs (d4aa764). Tests cover submission, evidence, assignee and head review rules; execution not yet verified. No UI, persistence, identity enforcement or deployment. Full inventory and Plane workflow trace remain pending.

## Workflow test execution
- Recreated the committed workflow module and test file in a local temporary directory and ran `node --test` on Node v22.16.0: 3 passed, 0 failed. This was not a full repository checkout or CI run. Next: build the goal/task UI and persistence; audit full repository and remaining requirements.

## Planning model verification
- Added planning tests at 0bc2fa3. Recreated planning module and tests locally from fetched GitHub content; Node v22.16.0: 3 passed, 0 failed. Not a full checkout or CI run. Date validation checks format and ordering only, not calendar validity. No UI or persistence yet. Next: improve validation and build interface.

## Calendar validation follow-up
- Fixed goal date validation to reject nonexistent calendar dates (68e806d); added tests (3ad34a3). Local reconstructed planning tests: 4 passed, 0 failed. Not CI. UI, persistence, integration and full audit remain pending.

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
- User approved adopting the full Plane Community Edition as the TeamPlan foundation. Updated PRODUCT.md in e975b0ae. No source import or adaptation yet.
- Upstream preview contains LICENSE.txt and COPYRIGHT.txt; community is AGPL-3.0-only. Verify file-level terms before import: upstream issue #9595 reports a commercial header on apps/api/plane/utils/email.py. Preserve notices and resolve ambiguous terms; commercial-only code is out of scope.
- Full upstream inventory, pinned commit, import and tests remain pending.

## Upstream baseline — 2026-12-22
- Resolved Plane preview to commit 995d3e6ff89cfe9cf32e186e315a72d81544f040 via GitHub. Read LICENSE.txt and COPYRIGHT.txt at that commit; copyright identifies AGPL-3.0-only. File-level exceptions still need review.
- Import remains pending: connector exposes individual file retrieval and Git tree creation but no complete upstream tree listing was available in the discovered tools. Need a full checkout/archive or complete tree inventory before claiming full import. No source import, tests or merge performed in this batch.
