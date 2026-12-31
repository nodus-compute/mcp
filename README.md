# Nodus Remote MCP

The hosted [Model Context Protocol](https://modelcontextprotocol.io) server for [Nodus Compute](https://nodus-compute.ai). It gives any MCP-capable agent (Claude Code, Claude Desktop, Cursor, VS Code, Windsurf and others) the whole Nodus API as tools: create sandboxes and run code in them, read and write files, open preview URLs, take snapshots, find and rent GPUs, run jobs and models in your own cloud, work the GPU Market, and check billing.

Nothing to install or host. Point your client at the endpoint with your API key.

| | |
|---|---|
| Endpoint | `https://api.nodus-compute.ai/mcp` |
| Transport | Streamable HTTP (`POST`, JSON responses; no SSE stream or session needed) |
| Auth | `Authorization: Bearer <NODUS_API_KEY>` (or `X-API-Key`) |
| Protocol versions | `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05` |
| Tools | One per API operation, plus older sandbox aliases: see [docs/tools.md](docs/tools.md) |
| Registry name | `io.github.nodus-compute/nodus` ([server.json](server.json)) |

## Quick start

1. [Sign in](https://account.nodus-compute.ai/sign-in?next=https%3A%2F%2Fconsole.nodus-compute.ai%2Fkeys) and create a key on [API Keys](https://console.nodus-compute.ai/keys).
2. Add the server to your client.

**Claude Code**

```sh
export NODUS_API_KEY=<your Nodus API key>
claude mcp add --transport http nodus https://api.nodus-compute.ai/mcp \
  --header "Authorization: Bearer $NODUS_API_KEY"
```

**Cursor** (`~/.cursor/mcp.json`) and most other clients:

```json
{
  "mcpServers": {
    "nodus": {
      "url": "https://api.nodus-compute.ai/mcp",
      "headers": { "Authorization": "Bearer <your Nodus API key>" }
    }
  }
}
```

**Clients that only run local (stdio) servers** use the [bridge](bridge):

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

Setup for every client, including Claude Desktop, VS Code and Windsurf, is in [docs/clients.md](docs/clients.md).

3. Ask your agent something like: *"Start a Nodus sandbox, clone https://github.com/psf/requests, run its tests, and kill the sandbox."*

## What the agent can do

| Area | Tools (examples) |
|---|---|
| Sandboxes | `sandbox_create`, `sandbox_run_command`, `sandbox_write_file`, `sandbox_read_file`, `sandbox_get_preview_url`, `sandbox_snapshot_create`, `sandbox_kill` |
| GPU workspaces | `gpu_offers_list`, `gpu_workspace_get`, `gpu_launch`, `gpu_instances_list`, `gpu_instance_action` |
| BYOCloud | `byoc_get`, `byoc_jobs_plan`, `byoc_jobs_queue`, `byoc_inference_models`, `byoc_inference_chat` |
| Market | `market_index_read`, `market_resale_search`, `market_mandates_create`, `market_negotiations_open` |
| Billing and keys | `billing_get`, `keys_list` |
| Helix | `helix_verify`, `helix_run`: check a [Helix](https://github.com/nodus-compute/nodus-helix) kernel's contracts with Z3 and run it; the tool creates and ends its own sandbox ([guide](https://github.com/nodus-compute/sdk/blob/main/docs/helix.md)) |
| Planned | `inference_chat`, `training_create`, `rl_create`, `market_exchange_order` (answer `not_implemented` for now) |

The full list with every input schema: [docs/tools.md](docs/tools.md) and [docs/tools.json](docs/tools.json). The same operations are available as REST and in the [SDKs](https://github.com/nodus-compute/sdk); a tool's name is its operation ID with dots as underscores.

## Documentation

- [Client setup](docs/clients.md): Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, generic Streamable HTTP, and stdio
- [Tool reference](docs/tools.md) (generated)
- [Examples](docs/examples.md): prompts and raw JSON-RPC
- [Limits and pricing](docs/limits.md)
- [Security](docs/security.md): scopes, workspace isolation, read-only keys, what the agent can reach
- [Troubleshooting](docs/troubleshooting.md)
- [Bridge](bridge/README.md): the `@nodus-compute/mcp` stdio bridge

## Contributing, security and license

The tool list is generated from the Nodus API catalog, so please report problems and requests as [issues](https://github.com/nodus-compute/mcp/issues): see [CONTRIBUTING.md](CONTRIBUTING.md). Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). MIT licensed: see [LICENSE](LICENSE).
