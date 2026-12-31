# Limits and pricing

The MCP tools call the same API as the SDKs, so the same limits, pricing and isolation apply.

## Sandboxes

| | |
|---|---|
| Size | 4 vCPU, 8 GiB by default; `base-2cpu-4gb` and `base-8cpu-16gb` as `template` |
| Concurrent sandboxes per workspace | 20 (running and paused both count) |
| Default / longest lifetime | 5 minutes / 24 hours from each start (`sandbox_set_timeout` extends) |
| Start time | about 2 s when capacity is running; 20 s to a minute or two after a quiet period |
| `sandbox_run_command` wait | up to 600 s (`timeout_seconds`, default 60) |
| `sandbox_write_file` / `sandbox_read_file` | 1 MiB per call |
| Price | $0.2188 per running hour at the default size ($0.1094 and $0.4376 for the other two), billed by the second; paused sandboxes and snapshots are free |

A new account can run up to $5 of sandboxes without a card. Past what an account can owe, billed tools return a `payment_required` error that links to [Billing](https://console.nodus-compute.ai/billing).

## The MCP endpoint

| | |
|---|---|
| Request body | 4 MiB (`413 too_large` above) |
| Methods | `POST` only |
| Batches | Accepted; answered in order |

## Errors the agent sees

| Situation | What comes back |
|---|---|
| At the concurrency limit | tool error `sandbox_limit` (kill a sandbox to free a slot) |
| No capacity right now | tool error `no_capacity`, `retryable: true` |
| Out of credit | tool error `payment_required` |
| Key lacks the tool's scope | tool error `missing_scope`; the tool is also hidden from `tools/list` |
| Planned tool | tool error `not_implemented` |

GPU, BYOCloud and Market tools have their own prices and rules: GPU offers carry live prices (`gpu_offers_list`), BYOCloud runs at your cloud provider's charges, and Market tools do not charge your Nodus balance (confirming a negotiated deal commits you to its terms, so keep `market:write` for agents you trust with that).
