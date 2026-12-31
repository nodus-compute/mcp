# Troubleshooting

| Symptom | Cause and fix |
|---|---|
| `missing_api_key` (401) | No key reached the server. Check the header is exactly `Authorization: Bearer <key>` and that environment interpolation (`${env:NODUS_API_KEY}`, `${NODUS_API_KEY}`) resolves in your client. For the bridge, set `NODUS_API_KEY` in the server's `env`. |
| `invalid_api_key` (401) | The key is unknown, revoked or expired, or has stray whitespace or quotes. Create a new one on [API Keys](https://console.nodus-compute.ai/keys). |
| No tools, or fewer than expected | The key is scoped; `tools/list` shows only tools its scopes allow. Use a key with the scopes you need. |
| `missing_scope` (403) | Same cause, when the agent calls a tool outside the key's scopes. |
| `forbidden: An owner session is required.` | Key management and most BYOCloud management tools need a signed-in owner; do those in the Console. |
| `method_not_allowed` (405) on connect | The client tried `GET` (an SSE stream). This server answers `POST` only; choose the Streamable HTTP transport, not legacy SSE. |
| Client says it can't connect, or asks for OAuth | The client doesn't support custom headers for remote servers. Use the [stdio bridge](../bridge/README.md). |
| `sandbox_limit` | 20 sandboxes are running or paused. Ask the agent to list and kill old ones (`sandbox_list`, `sandbox_kill`). |
| `no_capacity` (retryable) | All capacity is busy, or the first sandbox after a quiet period is waking capacity (20–30 s). Retry shortly. |
| `payment_required` | The account has reached what it can owe. Add a card on [Billing](https://console.nodus-compute.ai/billing). |
| `sandbox_not_found` | The sandbox ended: killed, or its timeout passed (5 minutes by default). Create a new one, and set `timeout_seconds` higher for long tasks. |
| `run_command` comes back with `timed_out: true` | The command took longer than `timeout_seconds` (default 60, max 600). Raise it, or start long jobs in the background (`nohup ... &`) and poll. |
| `not_implemented` | The tool is planned and not live yet. |
| Bridge: `npx` not found | Install Node.js 18 or newer, or point the client at `node /path/to/bridge/bin/nodus-mcp.mjs`. |
| Bridge: nothing happens | Run `NODUS_MCP_DEBUG=1 NODUS_API_KEY=<key> npx -y @nodus-compute/mcp` in a terminal and paste `{"jsonrpc":"2.0","id":1,"method":"tools/list"}`; the stderr log shows each request's HTTP status. |

Check the service at [status.nodus-compute.ai](https://status.nodus-compute.ai) and the API at `https://api.nodus-compute.ai/health`.

Still stuck? Open an [issue](https://github.com/nodus-compute/mcp/issues) with your client, its version, the error code and the time (never your key).
