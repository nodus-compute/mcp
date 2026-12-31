# @nodus-compute/mcp

A tiny stdio bridge to the [Nodus Remote MCP server](https://github.com/nodus-compute/mcp). Use it with MCP clients that can only start local (stdio) servers. Clients that speak Streamable HTTP should connect to `https://api.nodus-compute.ai/mcp` directly instead.

It has no dependencies: one Node 18+ script that forwards each JSON-RPC message from stdin to the remote endpoint with your key and writes the answers to stdout.

```sh
NODUS_API_KEY=<your key> npx -y @nodus-compute/mcp
```

Before the npm release, run it from a checkout: `node /path/to/mcp/bridge/bin/nodus-mcp.mjs`.

```json
{
  "mcpServers": {
    "nodus": {
      "command": "npx",
      "args": ["-y", "@nodus-compute/mcp"],
      "env": { "NODUS_API_KEY": "<your Nodus API key>" }
    }
  }
}
```

| Variable | Meaning |
|---|---|
| `NODUS_API_KEY` | Your Nodus API key (required). |
| `NODUS_MCP_URL` | Remote endpoint; default `https://api.nodus-compute.ai/mcp`. Must be `https://`. |
| `NODUS_MCP_DEBUG=1` | Log each request's method and HTTP status to stderr. |

The key is sent only to `NODUS_MCP_URL`, in the `Authorization` header, and is never logged. HTTP-level failures (a missing or revoked key, for example) come back to your client as JSON-RPC errors carrying the API's `code` and `message`.

MIT licensed.
