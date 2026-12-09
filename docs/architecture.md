# Hive Web reference

Moved out of `CLAUDE.md` on 2026-12-08 so it is not loaded into every session. Corrections made
during the move are marked "Corrected".

## Environment variables

Storage, one pair required (`src/lib/kv.ts` checks the `KV_*` pair first):

- `UPSTASH_REDIS_REST_URL` - Redis URL from Upstash
- `UPSTASH_REDIS_REST_TOKEN` - Redis token from Upstash
- `KV_REST_API_URL`, `KV_REST_API_TOKEN` - the names the Vercel integration injects

Write protection (`src/lib/write-auth.ts`, see the README):

- `HIVE_WRITE_SECRET` - required by every write route and both ingest routes, sent in the
  `x-hive-write-secret` header. Unset means those routes answer 503.

Corrected: the old list left out `ANTHROPIC_API_KEY`, which document ingest needs
(`src/lib/ai-processor.ts`).

## API Routes

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/hexes` | GET | List all hexes |
| `/api/hexes` | POST | Create hex |
| `/api/hexes/[id]` | GET | Get hex |
| `/api/hexes/[id]` | PUT | Update hex |
| `/api/hexes/[id]` | DELETE | Delete hex |
| `/api/query` | POST | Semantic search |
| `/api/seed` | GET | Seed status (counts and ids), imports nothing |
| `/api/seed` | POST | Import constitution hexes |
| `/api/seed?clear=true` | POST | Clear and reimport |
| `/api/ingest` | POST | Turn a file (pdf, txt, md; 10MB limit) or URL into hexes with Claude |
| `/api/ingest/stream` | POST | Same, with streamed progress |

Corrected: the `GET /api/seed` row and the two ingest rows were missing.

## First-Time Setup

1. Create Upstash Redis database
2. Create `.env.local` with the variables above. Corrected: the old text said to copy
   `.env.example`, but the repo has no such file.
3. Run `pnpm dev`
4. Send `POST http://localhost:3000/api/seed` to import hexes. Corrected: the old text said to
   visit the URL, which is a GET and only reports status.
5. Browse at `http://localhost:3000/viewer`

## Constitution Integration

The seed data contains all 19 engineering constitution hexes from the hive package. Query with
intents like "button styling" or "database schema" to test semantic matching.
