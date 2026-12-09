# STATE

Verified: 2026-12-08 (read `git log --oneline -25` on `origin/main` at `6d842ec`, `gh pr list -R
galaxy-co-ai/hive-web --state all`, `package.json` and the source under `src/`. Nothing was run:
no build, no dev server, no request to the deployed site.)

## Next action

Not known from the repo. There is no plan, spec or task file here, and `HANDOFF.md` is
gitignored, so any handoff lives only on the owner's machine. Ask the owner before starting
feature work.

## In flight

| Item | State | Evidence |
| ---- | ----- | -------- |
| Open pull requests | None. The repo has never had a pull request | `gh pr list --state all` returns nothing |
| Feature work | Idle since 2026-02-09 (`18cd5f2`, docs page and graph view fix) | `git log` |
| Housekeeping | MIT license and a real README added 2026-12-01 | `2dc2fe0`, `6d842ec` |

## What exists on `main`

- Viewer (`/viewer`, `/viewer/[hexId]`, `/viewer/graph`), builder (`/builder`,
  `/builder/[hexId]`), a docs page (`/docs`), and document ingest (`/api/ingest`,
  `/api/ingest/stream`).
- No tests, no typecheck script, no formatter. `pnpm lint` and `pnpm build` are the only checks.
- The GitHub repo's homepage field points at a `vercel.app` deployment. Whether it still serves
  was not checked.

## Known gaps (verified in code, not scheduled)

- Seed hexes and query logic are hand copies of `hive-mcp`; nothing checks they still match.
- `README.md` says `npm` and `app/page.tsx`; the repo uses pnpm and `src/app/page.tsx`.

## Do not touch

- The Redis database behind the env vars. It is the only one; do not seed, clear or bulk-write it
  unless asked.
