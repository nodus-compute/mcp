# Examples

## Prompts

- *"Start a Nodus sandbox, write a Python script that prints the first 20 primes, run it, and kill the sandbox."*
- *"In a sandbox, clone https://github.com/pallets/flask, install it with pip, run its test suite, and summarize failures. Kill the sandbox at the end."*
- *"Start a sandbox, run `python3 -m http.server 8000` in the background, give me the preview URL for port 8000, and set the sandbox to end in 30 minutes."*
- *"Snapshot this sandbox so I can start new ones from it later."*
- *"What are the cheapest H100 offers right now? Don't launch anything."*
- *"What's my Nodus balance and what did I spend today?"*
- *"Show me the market index for H100 SXM and any resale listings for 8 GPUs for 4 weeks in US East under $2.50/hour."*

Agents follow the server's instructions: create a sandbox, use its `sandbox_id` for commands and files, and kill it when done. A sandbox also ends by itself at its timeout (5 minutes unless set).

## Raw JSON-RPC

```sh
MCP=https://api.nodus-compute.ai/mcp
H=(-H "Authorization: Bearer $NODUS_API_KEY" -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream')

curl -s "$MCP" "${H[@]}" -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'
curl -s "$MCP" "${H[@]}" -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | jq '.result.tools[].name'
curl -s "$MCP" "${H[@]}" -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"sandbox_create","arguments":{"timeout_seconds":120}}}'
curl -s "$MCP" "${H[@]}" -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"sandbox_run_command","arguments":{"sandbox_id":"<id>","command":"uname -a"}}}'
curl -s "$MCP" "${H[@]}" -d '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"sandbox_kill","arguments":{"sandbox_id":"<id>"}}}'
```

A tool result is the operation's JSON as text:

```json
{"jsonrpc":"2.0","id":4,"result":{"content":[{"type":"text","text":"{\n  \"exit_code\": 0,\n  \"stdout\": \"Linux ...\\n\",\n  \"stderr\": \"\"\n}"}]}}
```

A failed operation is a tool result with `isError: true` and the API's error JSON, so the agent can read the reason:

```json
{"jsonrpc":"2.0","id":6,"result":{"content":[{"type":"text","text":"{\n  \"error\": {\n    \"code\": \"sandbox_not_found\",\n    \"message\": \"sandbox_not_found\",\n    \"retryable\": false\n  }\n}"}],"isError":true}}
```

A live transcript of the stdio bridge running this flow against production is in [bridge-transcript.txt](bridge-transcript.txt).
