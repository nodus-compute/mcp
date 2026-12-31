# Security

Connecting an agent to Nodus lets it act with your API key. This page explains what that key can reach and how to limit it.

## Workspace isolation

- A key belongs to one workspace. Every tool acts only on that workspace's sandboxes, snapshots, GPU instances, jobs, Market desk and billing.
- Another workspace's key gets `not_found` for your resources and never sees them in a list.
- Each sandbox is its own microVM. Commands run inside the sandbox, never on Nodus infrastructure or your machine.
- Sign-in cookies for nodus-compute.ai are never sent to sandboxes or their preview URLs.

## Scoped and read-only keys

Keys can be limited to scopes. The server enforces them on every call and also hides tools the key cannot use from `tools/list`, so the agent never sees them.

| Key scopes | The agent can |
|---|---|
| `*` (default) | use every tool |
| `sandbox:write` | create and use sandboxes, nothing else |
| `sandbox:write,billing:read` | use sandboxes and check spend |
| `*:read` | read everything (lists, gets, offers, balance), change nothing and spend nothing |
| `market:read` | browse and search the Market without saving, negotiating or confirming |

Read-only tools carry `readOnlyHint: true`; every other tool carries `destructiveHint: true`, so clients that ask before side effects will ask. Each tool's scope is in the [tool reference](tools.md).

Scoped keys are created by a workspace owner in the [Console](https://console.nodus-compute.ai/keys). Key management tools (`keys_list`, `keys_create`, `keys_revoke`) need a signed-in owner and refuse API keys, so an agent can never create or revoke keys, even with `*`.

## What costs money

Billed tools are marked in the [tool reference](tools.md): starting or extending sandboxes, launching and acting on GPU instances, managed GPU job actions. GPU launches require a price ceiling (`max_total`) and a `request_id`, so a retried launch never rents twice. For agents you don't supervise, use a key without `gpu:write`.

## Preview URLs are public

`sandbox_get_preview_url` returns a public HTTPS address for a port inside the sandbox. Anyone with the link can reach it. Don't let an agent serve secrets on a port.

## Prompt injection

Tool results contain whatever the sandbox produced: command output, file contents, web pages a command fetched. Treat them as untrusted input to your agent. Give agents that process untrusted content narrowly scoped keys, and review destructive actions.

## Handling the key

- Put the key in your client's secret storage or an environment variable (`${env:NODUS_API_KEY}`, VS Code `inputs`), not in a committed config file.
- The stdio bridge sends the key only to `NODUS_MCP_URL` (HTTPS) and never logs it.
- If a key leaks, revoke it on [API Keys](https://console.nodus-compute.ai/keys). Revocation takes effect on the next request.

## Reporting a vulnerability

See [SECURITY.md](../SECURITY.md).
