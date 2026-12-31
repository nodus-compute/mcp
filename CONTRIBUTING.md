# Contributing

Thanks for helping improve Nodus MCP.

## The tool list is generated

The server's tools, and `docs/tools.md` and `docs/tools.json` here, are generated from the Nodus API catalog, the same description that generates the REST API's validation, the OpenAPI spec and the [SDKs](https://github.com/nodus-compute/sdk). A hand edit to the generated files would be overwritten by the next sync, so we don't merge pull requests against them.

Please **open an issue** instead, with:

- your MCP client and its version;
- the tool and arguments (or the prompt) and what happened;
- the error `code` and message, if any (never paste your API key).

Pull requests are welcome for the hand-written parts: the bridge in `bridge/`, the guides in `docs/` (except `tools.md` and `tools.json`), `server.json`, and CI. Keep the bridge dependency-free and runnable on Node 18.

## Checking the bridge locally

```sh
node --check bridge/bin/nodus-mcp.mjs
NODUS_API_KEY=<key> NODUS_MCP_DEBUG=1 node bridge/bin/nodus-mcp.mjs
# then paste: {"jsonrpc":"2.0","id":1,"method":"tools/list"}
```
