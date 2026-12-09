# Hive Web

Web app for browsing (viewer) and building (builder) Hive navigation graphs. The graph engine and
MCP server live in the sibling repo `galaxy-co-ai/hive-mcp`. Keep this file at 60 lines or fewer:
traps, invariants and conventions that differ from defaults. No directory trees, no dependency
lists, no history.

- **Start every session with `docs/STATE.md`.**
- **Reference** (API route table, env vars, first-time setup): `docs/architecture.md`.
- **Shared permissions** are in `.claude/settings.json`. Personal ones go in
  `.claude/settings.local.json`, which is not committed.

## Traps

- **Storage is Upstash Redis, called directly.** Vercel KV was deprecated. `src/lib/kv.ts` reads
  `KV_REST_API_URL` / `KV_REST_API_TOKEN` first and falls back to `UPSTASH_REDIS_REST_URL` /
  `UPSTASH_REDIS_REST_TOKEN`, so a leftover `KV_*` var wins silently.
- **There is one Redis database and no local stand-in.** `pnpm dev` and `pnpm start` talk to
  whatever the env vars point at. Any write route changes real data.
- **Write routes and both ingest routes need `HIVE_WRITE_SECRET`** in the `x-hive-write-secret`
  header (`src/lib/write-auth.ts`). Unset means 503. Call the check first in any new route that
  writes, fetches a URL or spends API credit. The builder and ingest UI send no header yet, so
  saving from the browser is refused. Do not call these routes against a shared database
  without being asked.
- **`GET /api/seed` only reports status.** Importing needs `POST /api/seed`.
- **Ingest needs `ANTHROPIC_API_KEY`.** `src/lib/ai-processor.ts` builds the SDK client with no
  arguments, so the key comes from the environment and nothing checks it at startup.
- **Seed data is a hand copy.** The 19 constitution hexes in `src/app/api/seed/route.ts` were
  pasted from `hive-mcp/hexes/*.json`. A change there does not arrive here by itself.
- **Query logic is a hand port.** `src/lib/hive-query.ts` (including `CONCEPT_MAP`) and
  `src/lib/schemas.ts` mirror `hive-mcp/src/core/`. Change both repos or note the drift in
  `docs/STATE.md`.
- **Viewer and builder pages read Redis in server components** through `src/lib/kv.ts`, not through
  the app's own API routes. Keep it that way: a server-side fetch to the app's own base URL
  differs between local and Vercel.
- **SearchBar debounces** its URL updates so typing does not fire a query per key. Keep the
  debounce when touching `src/components/viewer/search-bar.tsx`.
- **Hex ids** must match `^[a-z0-9-]+$` (`createHexSchema`); edges point at ids, so renaming a hex
  breaks every edge that targets it.
- **README says `npm` and `app/page.tsx`.** The repo uses pnpm and the source root is `src/app/`.
