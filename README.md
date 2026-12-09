# Hive Web

The web app for browsing and building [Hive](https://github.com/galaxy-co-ai/hive-mcp) navigation graphs.

Hive is agent-native navigation infrastructure: a semantic graph AI
agents pathfind through, where hexes hold knowledge and edges encode
when-this-do-that logic. Hive Web is the human side of that system: see
the graph, inspect hexes and edges, and build the topology your agents
will traverse.

## Related

- [hive-mcp](https://github.com/galaxy-co-ai/hive-mcp): the Hive MCP
  server and graph engine (`npm install @thunderbird-dev/hive`). Agents
  consume the graph there; this app is where people look at it.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). This is a Next.js
app; start from `app/page.tsx`.

## Write protection

Every route that changes data, fetches a URL or spends API credit needs a
secret:

| Route | Methods |
| --- | --- |
| `/api/hexes` | POST |
| `/api/hexes/[id]` | PUT, DELETE |
| `/api/seed` | POST (with `?clear=true` it deletes every hex first) |
| `/api/ingest`, `/api/ingest/stream` | POST |

Set `HIVE_WRITE_SECRET` in the server's environment (`.env.local` on your
machine, the project's environment variables on a host) to a long random
value, for example the output of `openssl rand -hex 32`. Send the same
value in the `x-hive-write-secret` header:

```bash
curl -X POST http://localhost:3000/api/seed \
  -H "x-hive-write-secret: $HIVE_WRITE_SECRET"
```

- With `HIVE_WRITE_SECRET` unset or empty, these routes answer 503 and do
  nothing. A fresh deploy is closed until someone sets it.
- With a missing or wrong header they answer 401.
- Reading (`GET` routes, `/api/query`, the viewer pages) needs no secret.
- The builder and the ingest panel in the browser call these routes
  without the header, so saving from the browser is refused for now. Never
  put the secret in a `NEXT_PUBLIC_` variable: that ships it to every
  visitor.

## License

MIT. See [LICENSE](LICENSE).
