# TeamPlan

Team planning and delivery workspace. Development happens on `chat/bala`; changes are reviewed by the head before merging into `main`.

## Local prototype

Requires Node.js 22. From the repository root:

```sh
node src/server.mjs
```

Open http://127.0.0.1:3000. Goals are saved in data/goals.json; set TEAMPLAN_DATA to use a different file and PORT to change the port. The server binds to loopback only. This is a single-process prototype with self-declared identities, not an authenticated multi-user application. Do not expose it publicly or use it for sensitive team data. Back up the data file before changing it.

Run tests with `node --test test/*.test.mjs` (or `node --test` on Windows).

The head's review is separate from a GitHub merge. No GitHub integration or deployment is configured.
