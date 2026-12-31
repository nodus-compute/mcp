# Client setup

Every client needs the same two things: the endpoint `https://api.nodus-compute.ai/mcp` and the header `Authorization: Bearer <your Nodus API key>`. Create a key on [API Keys](https://console.nodus-compute.ai/keys). Consider a [scoped key](security.md#scoped-and-read-only-keys) for agents.

Clients that connect to remote servers with custom headers use the endpoint directly. Clients that only start local programs use the stdio [bridge](../bridge/README.md) (`npx -y @nodus-compute/mcp`), which forwards to the same endpoint.

## Claude Code

```sh
export NODUS_API_KEY=<your Nodus API key>
claude mcp add --transport http nodus https://api.nodus-compute.ai/mcp \
  --header "Authorization: Bearer $NODUS_API_KEY"
```

Add `--scope user` to make it available in every project, or `--scope project` to share it through `.mcp.json` (then reference the key from the environment instead of committing it):

```json
{
  "mcpServers": {
    "nodus": {
      "type": "http",
      "url": "https://api.nodus-compute.ai/mcp",
      "headers": { "Authorization": "Bearer ${NODUS_API_KEY}" }
    }
  }
}
```

Check it with `claude mcp list` or `/mcp` inside a session.

## Claude Desktop

Claude Desktop's custom connectors expect OAuth, so use the stdio bridge with your key. Open **Settings → Developer → Edit Config** (`claude_desktop_config.json`) and add:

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

Restart Claude Desktop. Node.js 18 or newer must be installed. Until the package is on npm, use `"command": "node", "args": ["/path/to/mcp/bridge/bin/nodus-mcp.mjs"]` from a clone of this repository.

## Cursor

`~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "nodus": {
      "url": "https://api.nodus-compute.ai/mcp",
      "headers": { "Authorization": "Bearer ${env:NODUS_API_KEY}" }
    }
  }
}
```

`${env:NODUS_API_KEY}` reads the key from your environment; you can also paste the key in place of it.

## VS Code (GitHub Copilot agent mode)

`.vscode/mcp.json` in your workspace, or **MCP: Open User Configuration** for every workspace. VS Code prompts for the key once and stores it securely:

```json
{
  "inputs": [
    { "type": "promptString", "id": "nodus-api-key", "description": "Nodus API key", "password": true }
  ],
  "servers": {
    "nodus": {
      "type": "http",
      "url": "https://api.nodus-compute.ai/mcp",
      "headers": { "Authorization": "Bearer ${input:nodus-api-key}" }
    }
  }
}
```

## Windsurf

`~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "nodus": {
      "serverUrl": "https://api.nodus-compute.ai/mcp",
      "headers": { "Authorization": "Bearer ${env:NODUS_API_KEY}" }
    }
  }
}
```

Then refresh the MCP servers in Cascade's settings.

## Any other client: Streamable HTTP

The server implements the MCP Streamable HTTP transport, stateless:

- Send each JSON-RPC message (or a batch) as `POST https://api.nodus-compute.ai/mcp` with `Content-Type: application/json`, `Accept: application/json, text/event-stream` and your key.
- Requests get `200` with a JSON body. Notifications and responses get `202` with no body.
- No session ID and no SSE stream are used; `GET` answers `405`.
- The server's capabilities are `tools` only.

If your client supports remote servers but not custom headers, use the stdio bridge.

## Any other client: stdio

```sh
NODUS_API_KEY=<your key> npx -y @nodus-compute/mcp
```

Configure your client to start that command with `NODUS_API_KEY` in its environment.

## Check that it works

Ask the agent: *"List my Nodus sandboxes."* It should call `sandbox_list` and get an empty list or your running sandboxes. If not, see [Troubleshooting](troubleshooting.md).
