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
