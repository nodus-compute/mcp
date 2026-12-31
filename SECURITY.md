# Security

## Reporting a vulnerability

Please report vulnerabilities privately through GitHub: on this repository's **Security** tab, choose **Report a vulnerability**. Do not open a public issue for a security problem.

Include what you found, how to reproduce it and what an attacker could do with it. We will acknowledge your report, keep you updated while we work on it, and credit you in the fix if you want.

This covers the hosted MCP server (`api.nodus-compute.ai/mcp`), the stdio bridge in this repository and the Nodus API behind them. Testing against the API must use your own account and stay within your own workspace: do not access other people's data, degrade the service, or run sandboxes or GPU instances for anything other than the test.

## Keeping your key safe

- The bridge reads `NODUS_API_KEY` from the environment and sends it only to `NODUS_MCP_URL` (default `https://api.nodus-compute.ai/mcp`) over HTTPS.
- Never commit a key or paste it into an issue. If a key leaks, revoke it on [API Keys](https://console.nodus-compute.ai/keys) and create a new one.
- Prefer scoped keys (`sandbox:write`, `*:read`, ...) for agents and CI. See [docs/security.md](docs/security.md).
