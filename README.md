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

## License

MIT. See [LICENSE](LICENSE).
