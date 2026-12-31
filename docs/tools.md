<!-- Generated from the Nodus catalog sha256:056843b4b47a85a0b50e6d382e14296eaa691d992d3e6224a5df73825f299c93. DO NOT EDIT. -->
# Tool reference

The Nodus Remote MCP server exposes one tool per operation of the Nodus API (67 tools), plus 8 older sandbox tool names kept as aliases. Catalog version `2026-12-30`. The same list, with full JSON input schemas, is in [tools.json](tools.json) and in the server's live `tools/list` answer.

Annotations: **read-only** tools set `readOnlyHint: true`; every other tool sets `destructiveHint: true`, so clients that ask before side effects will ask. **Billed** tools can cost money. **Scope** is the API key grant the tool needs.

| Tool | What it does | Scope | Read-only | Billed | Status |
|---|---|---|---|---|---|
| [`sandbox_create`](#sandbox_create) | Create a sandbox | `sandbox:write` | no | yes | live |
| [`sandbox_list`](#sandbox_list) | List this workspace's running and paused sandboxes | `sandbox:read` | yes | no | live |
| [`sandbox_get`](#sandbox_get) | Get one sandbox | `sandbox:read` | yes | no | live |
| [`sandbox_kill`](#sandbox_kill) | End a sandbox now; its files are gone afterwards | `sandbox:write` | no | no | live |
| [`sandbox_pause`](#sandbox_pause) | Pause a sandbox (billing stops until it resumes) | `sandbox:write` | no | no | live |
| [`sandbox_resume`](#sandbox_resume) | Resume a paused sandbox | `sandbox:write` | no | yes | live |
| [`sandbox_set_timeout`](#sandbox_set_timeout) | Make a sandbox end this many seconds from now | `sandbox:write` | no | yes | live |
| [`sandbox_run_command`](#sandbox_run_command) | Run a shell command (bash -l -c) and return its exit code, stdout and stderr | `sandbox:write` | no | no | live |
| [`sandbox_write_file`](#sandbox_write_file) | Write a UTF-8 text file (up to 1 MiB), creating parent directories | `sandbox:write` | no | no | live |
| [`sandbox_read_file`](#sandbox_read_file) | Read a file (up to 1 MiB); text as is, other bytes as base64 | `sandbox:read` | yes | no | live |
| [`sandbox_get_preview_url`](#sandbox_get_preview_url) | The public HTTPS address of a port inside a sandbox | `sandbox:read` | yes | no | live |
| [`sandbox_snapshot_create`](#sandbox_snapshot_create) | Snapshot a sandbox's filesystem and memory | `sandbox:write` | no | no | live |
| [`sandbox_snapshot_list`](#sandbox_snapshot_list) | List this workspace's snapshots | `sandbox:read` | yes | no | live |
| [`sandbox_snapshot_delete`](#sandbox_snapshot_delete) | Delete a snapshot | `sandbox:write` | no | no | live |
| [`gpu_offers_list`](#gpu_offers_list) | GPU offers with live prices | `gpu:read` | yes | no | live |
| [`gpu_workspace_get`](#gpu_workspace_get) | The workspace: balance, SSH key revision and launch features | `gpu:read` | yes | no | live |
| [`gpu_instances_list`](#gpu_instances_list) | This workspace's GPU instances | `gpu:read` | yes | no | live |
| [`gpu_launch`](#gpu_launch) | Rent a GPU instance on local disk | `gpu:write` | no | yes | live |
| [`gpu_instance_action`](#gpu_instance_action) | Start, stop or terminate a GPU instance | `gpu:write` | no | yes | live |
| [`gpu_jobs_list`](#gpu_jobs_list) | This workspace's managed GPU jobs and capacity watches | `gpu:read` | yes | no | live |
| [`gpu_job_action`](#gpu_job_action) | Cancel or move a managed GPU job, or remove a capacity watch | `gpu:write` | no | yes | live |
| [`billing_get`](#billing_get) | Balance, holds and recent charges across every product | `billing:read` | yes | no | live |
| [`keys_list`](#keys_list) | This workspace's API keys and their scopes | `keys:read` | yes | no | live |
| [`keys_create`](#keys_create) | Create an API key; the secret is shown once | `keys:write` | no | no | live |
| [`keys_revoke`](#keys_revoke) | Revoke an API key | `keys:write` | no | no | live |
| [`byoc_get`](#byoc_get) | This workspace's BYOCloud state: connections, destinations, routing estimates, deployments and jobs | `byoc:read` | yes | no | live |
| [`byoc_inventory`](#byoc_inventory) | Resources in one connected cloud account (at most 1,000) | `byoc:read` | yes | no | live |
| [`byoc_jobs_list`](#byoc_jobs_list) | Scheduled BYOCloud jobs, queued first | `byoc:read` | yes | no | live |
| [`byoc_jobs_plan`](#byoc_jobs_plan) | Plan a job across connected clouds; the plan is a draft for 10 minutes and launches nothing | `byoc:write` | no | no | live |
| [`byoc_jobs_queue`](#byoc_jobs_queue) | Queue a planned job: 'rehearse' checks placement only; 'deploy' launches in your cloud at your provider's charges | `byoc:write` | no | no | live |
| [`byoc_jobs_cancel`](#byoc_jobs_cancel) | Cancel a queued or draft job | `byoc:write` | no | no | live |
| [`byoc_jobs_history`](#byoc_jobs_history) | A job's events, spec and destinations | `byoc:read` | yes | no | live |
| [`byoc_models_list`](#byoc_models_list) | Models enabled for workspace requests, with their cloud deployments | `byoc:read` | yes | no | live |
| [`byoc_models_enable`](#byoc_models_enable) | Enable a model deployed in your cloud for workspace requests | `byoc:write` | no | no | live |
| [`byoc_models_disable`](#byoc_models_disable) | Stop routing workspace requests to an enabled model | `byoc:write` | no | no | live |
| [`byoc_offer_save`](#byoc_offer_save) | Save a routing alias and per-run estimate for a destination | `byoc:write` | no | no | live |
| [`byoc_offer_clear`](#byoc_offer_clear) | Remove a destination's routing estimate | `byoc:write` | no | no | live |
| [`byoc_inference_models`](#byoc_inference_models) | Models you can chat with through BYOCloud (OpenAI list format) | `byoc:read` | yes | no | live |
| [`byoc_inference_chat`](#byoc_inference_chat) | Chat completion on a model in your own cloud (OpenAI-compatible, no streaming) | `byoc:write` | no | no | live |
| [`market_listings_browse`](#market_listings_browse) | Browse anonymous public listings for whole dedicated GPUs | `market:read` | yes | no | live |
| [`market_resale_search`](#market_resale_search) | Match a buyer or seller brief against live anonymous listings | `market:read` | yes | no | live |
| [`market_message_match`](#market_message_match) | Find resale matches for a forwarded deal message (no posting, no contact exchange) | `market:read` | yes | no | live |
| [`market_shortlists_read`](#market_shortlists_read) | This desk's saved searches and their current matches | `market:read` | yes | no | live |
| [`market_searches_save`](#market_searches_save) | Save confirmed GPU terms as a private search the Market keeps checking | `market:write` | no | no | live |
| [`market_deals_read`](#market_deals_read) | This desk's private deals, match stages and approved introductions | `market:read` | yes | no | live |
| [`market_deals_capture`](#market_deals_capture) | Save a private GPU deal, or update one by its deal reference | `market:write` | no | no | live |
| [`market_deal_manage`](#market_deal_manage) | Publish or close an owned deal, or accept or decline a proposed introduction | `market:write` | no | no | live |
| [`market_sources_list`](#market_sources_list) | This desk's connected-account snapshots | `market:read` | yes | no | live |
| [`market_sources_read`](#market_sources_read) | A connected account's private compute briefs | `market:read` | yes | no | live |
| [`market_sources_sync`](#market_sources_sync) | Replace one private source snapshot with compute briefs (revision 0 creates it) | `market:write` | no | no | live |
| [`market_mandates_create`](#market_mandates_create) | Draft a standing agent mandate with hard price, quantity and term limits | `market:write` | no | no | live |
| [`market_mandates_list`](#market_mandates_list) | This owner's mandates, limits, autonomy and spend | `market:read` | yes | no | live |
| [`market_mandates_revoke`](#market_mandates_revoke) | Revoke a mandate and withdraw its open negotiations | `market:write` | no | no | live |
| [`market_counterparties_discover`](#market_counterparties_discover) | Anonymous standing mandates from other desks, with fit scores | `market:read` | yes | no | live |
| [`market_negotiations_open`](#market_negotiations_open) | Open a negotiation between your mandate and a counterparty mandate | `market:write` | no | no | live |
| [`market_negotiations_respond`](#market_negotiations_respond) | Accept, counter or reject when it is your turn | `market:write` | no | no | live |
| [`market_negotiations_read`](#market_negotiations_read) | This owner's negotiations, turns, history and agreed terms | `market:read` | yes | no | live |
| [`market_negotiations_confirm`](#market_negotiations_confirm) | Confirm agreed terms (commit autonomy and accepted Deal Terms only) | `market:write` | no | no | live |
| [`market_receipts_report`](#market_receipts_report) | Seller: report what the introduced buyer paid in one month of a confirmed deal | `market:write` | no | no | live |
| [`market_index_read`](#market_index_read) | The public market index per GPU model: best openings, live GPUs and 30-day deal average | `market:read` | yes | no | live |
| [`market_leads_discover`](#market_leads_discover) | Public posts scouts found that fit this owner's live mandates | `market:read` | yes | no | live |
| [`market_exchange_get`](#market_exchange_get) | The continuous GPU exchange: order book, recent fills and your entitlements | `market:read` | yes | no | live |
| [`market_exchange_entitlement_get`](#market_exchange_entitlement_get) | One exchange entitlement | `market:read` | yes | no | live |
| [`market_exchange_order`](#market_exchange_order) | Place a bid or ask on the continuous GPU exchange | `market:write` | no | yes | planned |
| [`inference_chat`](#inference_chat) | Chat completion on a Nodus-hosted model | `inference:write` | no | yes | planned |
| [`training_create`](#training_create) | Start a training job | `training:write` | no | yes | planned |
| [`rl_create`](#rl_create) | Start a reinforcement-learning run | `rl:write` | no | yes | planned |

## Aliases

These names were the first sandbox tools. They still work with the arguments they always took (`sandbox_id`, `command`, ...), so existing agent prompts keep working. New integrations should use the tools above, which carry the full input schemas and scopes.

| Alias | Same as |
|---|---|
| `create_sandbox` | `sandbox_create` |
| `list_sandboxes` | `sandbox_list` |
| `run_command` | `sandbox_run_command` |
| `write_file` | `sandbox_write_file` |
| `read_file` | `sandbox_read_file` |
| `get_preview_url` | `sandbox_get_preview_url` |
| `set_sandbox_timeout` | `sandbox_set_timeout` |
| `kill_sandbox` | `sandbox_kill` |

## Sandboxes

### sandbox_create

Create a sandbox. REST equivalent: `POST /v1/sandboxes`. Scope `sandbox:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `template` | `string` | no | 'base' (default), or a snapshot ID this workspace made. | max length 69; pattern `^(base\\|snap-[a-f0-9]{16,64})$` |
| `timeout_seconds` | `integer` | no | Seconds it may run before it ends by itself. Default 300. | ≥ 1; ≤ 86400 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "template": {
      "type": "string",
      "pattern": "^(base|snap-[a-f0-9]{16,64})$",
      "maxLength": 69,
      "description": "'base' (default), or a snapshot ID this workspace made."
    },
    "timeout_seconds": {
      "type": "integer",
      "minimum": 1,
      "maximum": 86400,
      "description": "Seconds it may run before it ends by itself. Default 300."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### sandbox_list

List this workspace's running and paused sandboxes. REST equivalent: `GET /v1/sandboxes`. Scope `sandbox:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### sandbox_get

Get one sandbox. REST equivalent: `GET /v1/sandboxes/{sandbox_id}`. Scope `sandbox:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    }
  },
  "required": [
    "sandbox_id"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_kill

End a sandbox now; its files are gone afterwards. REST equivalent: `DELETE /v1/sandboxes/{sandbox_id}`. Scope `sandbox:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    }
  },
  "required": [
    "sandbox_id"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_pause

Pause a sandbox (billing stops until it resumes). REST equivalent: `POST /v1/sandboxes/{sandbox_id}/pause`. Scope `sandbox:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `memory` | `boolean` | no | Keep memory (default true). false keeps only the filesystem. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "memory": {
      "type": "boolean",
      "description": "Keep memory (default true). false keeps only the filesystem."
    }
  },
  "required": [
    "sandbox_id"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_resume

Resume a paused sandbox. REST equivalent: `POST /v1/sandboxes/{sandbox_id}/resume`. Scope `sandbox:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `timeout_seconds` | `integer` | no | Seconds the sandbox may run from now (at most 24 hours from its start). | ≥ 1; ≤ 86400 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "timeout_seconds": {
      "type": "integer",
      "minimum": 1,
      "maximum": 86400,
      "description": "Seconds the sandbox may run from now (at most 24 hours from its start)."
    }
  },
  "required": [
    "sandbox_id"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_set_timeout

Make a sandbox end this many seconds from now. REST equivalent: `POST /v1/sandboxes/{sandbox_id}/timeout`. Scope `sandbox:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `timeout_seconds` | `integer` | yes | Seconds the sandbox may run from now (at most 24 hours from its start). | ≥ 1; ≤ 86400 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "timeout_seconds": {
      "type": "integer",
      "minimum": 1,
      "maximum": 86400,
      "description": "Seconds the sandbox may run from now (at most 24 hours from its start)."
    }
  },
  "required": [
    "sandbox_id",
    "timeout_seconds"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_run_command

Run a shell command (bash -l -c) and return its exit code, stdout and stderr. REST equivalent: `POST /v1/sandboxes/{sandbox_id}/commands`. Scope `sandbox:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `command` | `string` | yes | The shell command. | max length 100000; pattern `\S` |
| `cwd` | `string` | no | Working directory. Default: the user's home. | max length 4096; pattern `\S` |
| `timeout_seconds` | `integer` | no | Stop waiting after this long. Default 60. | ≥ 1; ≤ 600 |
| `user` | `string` | no | Linux user, e.g. 'root'. Default: the sandbox's default user. | max length 32; pattern `^[a-z_][a-z0-9_-]{0,31}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "command": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 100000,
      "description": "The shell command."
    },
    "cwd": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 4096,
      "description": "Working directory. Default: the user's home."
    },
    "timeout_seconds": {
      "type": "integer",
      "minimum": 1,
      "maximum": 600,
      "description": "Stop waiting after this long. Default 60."
    },
    "user": {
      "type": "string",
      "pattern": "^[a-z_][a-z0-9_-]{0,31}$",
      "maxLength": 32,
      "description": "Linux user, e.g. 'root'. Default: the sandbox's default user."
    }
  },
  "required": [
    "sandbox_id",
    "command"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_write_file

Write a UTF-8 text file (up to 1 MiB), creating parent directories. REST equivalent: `PUT /v1/sandboxes/{sandbox_id}/files`. Scope `sandbox:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `path` | `string` | yes | File path, absolute or relative to the home directory. | max length 4096; pattern `\S` |
| `content` | `string` | yes | File content (at most 1 MiB as UTF-8). | max length 1048576 |
| `user` | `string` | no | Linux user, e.g. 'root'. Default: the sandbox's default user. | max length 32; pattern `^[a-z_][a-z0-9_-]{0,31}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "path": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 4096,
      "description": "File path, absolute or relative to the home directory."
    },
    "content": {
      "type": "string",
      "maxLength": 1048576,
      "description": "File content (at most 1 MiB as UTF-8)."
    },
    "user": {
      "type": "string",
      "pattern": "^[a-z_][a-z0-9_-]{0,31}$",
      "maxLength": 32,
      "description": "Linux user, e.g. 'root'. Default: the sandbox's default user."
    }
  },
  "required": [
    "sandbox_id",
    "path",
    "content"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_read_file

Read a file (up to 1 MiB); text as is, other bytes as base64. REST equivalent: `GET /v1/sandboxes/{sandbox_id}/files`. Scope `sandbox:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `path` | `string` | yes | File path, absolute or relative to the home directory. | max length 4096; pattern `\S` |
| `user` | `string` | no | Linux user, e.g. 'root'. Default: the sandbox's default user. | max length 32; pattern `^[a-z_][a-z0-9_-]{0,31}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "path": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 4096,
      "description": "File path, absolute or relative to the home directory."
    },
    "user": {
      "type": "string",
      "pattern": "^[a-z_][a-z0-9_-]{0,31}$",
      "maxLength": 32,
      "description": "Linux user, e.g. 'root'. Default: the sandbox's default user."
    }
  },
  "required": [
    "sandbox_id",
    "path"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_get_preview_url

The public HTTPS address of a port inside a sandbox. REST equivalent: `GET /v1/sandboxes/{sandbox_id}/preview-url`. Scope `sandbox:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `port` | `integer` | yes | Port a server listens on inside the sandbox. | ≥ 1; ≤ 65535 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "port": {
      "type": "integer",
      "minimum": 1,
      "maximum": 65535,
      "description": "Port a server listens on inside the sandbox."
    }
  },
  "required": [
    "sandbox_id",
    "port"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_snapshot_create

Snapshot a sandbox's filesystem and memory. REST equivalent: `POST /v1/sandboxes/{sandbox_id}/snapshots`. Scope `sandbox:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `name` | `string` | no | Optional name. | max length 200 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Sandbox ID, as sandbox.create or sandbox.list returns it."
    },
    "name": {
      "type": "string",
      "maxLength": 200,
      "description": "Optional name."
    }
  },
  "required": [
    "sandbox_id"
  ],
  "additionalProperties": false
}
```

</details>

### sandbox_snapshot_list

List this workspace's snapshots. REST equivalent: `GET /v1/snapshots`. Scope `sandbox:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` | `string` | no | Only snapshots of this sandbox. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `name` | `string` | no | Only snapshots with this name. | max length 200 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "sandbox_id": {
      "type": "string",
      "pattern": "^[a-z0-9][a-z0-9-]{0,63}$",
      "maxLength": 64,
      "description": "Only snapshots of this sandbox."
    },
    "name": {
      "type": "string",
      "maxLength": 200,
      "description": "Only snapshots with this name."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### sandbox_snapshot_delete

Delete a snapshot. REST equivalent: `DELETE /v1/snapshots/{snapshot_id}`. Scope `sandbox:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `snapshot_id` (path) | `string` | yes | Snapshot ID (snap-...). | max length 69; pattern `^snap-[a-f0-9]{16,64}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "snapshot_id": {
      "type": "string",
      "pattern": "^snap-[a-f0-9]{16,64}$",
      "maxLength": 69,
      "description": "Snapshot ID (snap-...)."
    }
  },
  "required": [
    "snapshot_id"
  ],
  "additionalProperties": false
}
```

</details>

## GPU workspaces

### gpu_offers_list

GPU offers with live prices. REST equivalent: `GET /v1/gpu/offers`. Scope `gpu:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | no | GPU model, e.g. H100. | max length 80 |
| `count` | `integer` | no | GPUs per machine. Default 1. | ≥ 1; ≤ 16 |
| `disk` | `integer` | no | Disk in GB. Default 20. | ≥ 1; ≤ 16384 |
| `location` | `string` | no | Only this location (with refresh and model). | max length 160 |
| `refresh` | `boolean` | no | Ask suppliers now instead of the cached market. |  |
| `locations` | `boolean` | no | One offer per location. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string",
      "maxLength": 80,
      "description": "GPU model, e.g. H100."
    },
    "count": {
      "type": "integer",
      "minimum": 1,
      "maximum": 16,
      "description": "GPUs per machine. Default 1."
    },
    "disk": {
      "type": "integer",
      "minimum": 1,
      "maximum": 16384,
      "description": "Disk in GB. Default 20."
    },
    "location": {
      "type": "string",
      "maxLength": 160,
      "description": "Only this location (with refresh and model)."
    },
    "refresh": {
      "type": "boolean",
      "description": "Ask suppliers now instead of the cached market."
    },
    "locations": {
      "type": "boolean",
      "description": "One offer per location."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### gpu_workspace_get

The workspace: balance, SSH key revision and launch features. REST equivalent: `GET /v1/gpu/workspace`. Scope `gpu:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### gpu_instances_list

This workspace's GPU instances. REST equivalent: `GET /v1/gpu/instances`. Scope `gpu:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### gpu_launch

Rent a GPU instance on local disk. REST equivalent: `POST /v1/gpu/instances`. Scope `gpu:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `request_id` | `string` | yes | A new UUID; repeating it returns the same launch. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |
| `gpu` | `string` | yes | GPU model, as gpu.offers.list names it. | max length 80 |
| `count` | `integer` | no |  | ≥ 1; ≤ 16 |
| `vram` | `number` | no |  | ≥ 0; ≤ 4096 |
| `location` | `string` | no |  | max length 160 |
| `disk` | `integer` | no |  | ≥ 1; ≤ 16384 |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `included_disk` | `integer` | yes |  | ≥ 0; ≤ 16384 |
| `max_total` | `number` | yes | Most you will pay per hour, in dollars. | ≥ 0; ≤ 100000 |
| `hours` | `number` | yes |  | ≥ 0.01; ≤ 168 |
| `image` | `string` | no | Container image (containers only). | max length 255; pattern `^[a-zA-Z0-9][a-zA-Z0-9./_:@-]{0,254}$` |
| `ssh_revision` | `string` | yes | The SSH key revision gpu.workspace.get shows; confirms the key to install. | max length 64 |
| `wait_seconds` | `integer` | no | Wait this long for capacity. Default 0. | ≥ 0; ≤ 90 |
| `allow_other_locations` | `boolean` | no |  |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "request_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID; repeating it returns the same launch."
    },
    "name": {
      "type": "string",
      "pattern": "^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$",
      "maxLength": 48
    },
    "gpu": {
      "type": "string",
      "maxLength": 80,
      "description": "GPU model, as gpu.offers.list names it."
    },
    "count": {
      "type": "integer",
      "minimum": 1,
      "maximum": 16
    },
    "vram": {
      "type": "number",
      "minimum": 0,
      "maximum": 4096
    },
    "location": {
      "type": "string",
      "maxLength": 160
    },
    "disk": {
      "type": "integer",
      "minimum": 1,
      "maximum": 16384
    },
    "kind": {
      "type": "string",
      "enum": [
        "container",
        "vm"
      ]
    },
    "included_disk": {
      "type": "integer",
      "minimum": 0,
      "maximum": 16384
    },
    "max_total": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000,
      "description": "Most you will pay per hour, in dollars."
    },
    "hours": {
      "type": "number",
      "minimum": 0.01,
      "maximum": 168
    },
    "image": {
      "type": "string",
      "pattern": "^[a-zA-Z0-9][a-zA-Z0-9./_:@-]{0,254}$",
      "maxLength": 255,
      "description": "Container image (containers only)."
    },
    "ssh_revision": {
      "type": "string",
      "maxLength": 64,
      "description": "The SSH key revision gpu.workspace.get shows; confirms the key to install."
    },
    "wait_seconds": {
      "type": "integer",
      "minimum": 0,
      "maximum": 90,
      "description": "Wait this long for capacity. Default 0."
    },
    "allow_other_locations": {
      "type": "boolean"
    }
  },
  "required": [
    "request_id",
    "name",
    "gpu",
    "kind",
    "included_disk",
    "max_total",
    "hours",
    "ssh_revision"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_instance_action

Start, stop or terminate a GPU instance. REST equivalent: `POST /v1/gpu/instances/{instance_id}/actions`. Scope `gpu:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `instance_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `action` | `string` | yes |  | one of `start`, `stop`, `terminate` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "instance_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "action": {
      "type": "string",
      "enum": [
        "start",
        "stop",
        "terminate"
      ]
    }
  },
  "required": [
    "instance_id",
    "action"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_jobs_list

This workspace's managed GPU jobs and capacity watches. REST equivalent: `GET /v1/gpu/jobs`. Scope `gpu:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### gpu_job_action

Cancel or move a managed GPU job, or remove a capacity watch. REST equivalent: `POST /v1/gpu/jobs/{job_id}/actions`. Scope `gpu:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes | Job ID (or, for unwatch, the watch ID). | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `action` | `string` | yes |  | one of `cancel`, `move`, `unwatch` |
| `mode` | `string` | no | move: how state moves ('files'). | one of `files` |
| `confirm_move` | `boolean` | no |  |  |
| `move_revision` | `string` | no | move: the moveRevision gpu.jobs.list shows. | max length 128 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "job_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "Job ID (or, for unwatch, the watch ID)."
    },
    "action": {
      "type": "string",
      "enum": [
        "cancel",
        "move",
        "unwatch"
      ]
    },
    "mode": {
      "type": "string",
      "enum": [
        "files"
      ],
      "description": "move: how state moves ('files')."
    },
    "confirm_move": {
      "type": "boolean"
    },
    "move_revision": {
      "type": "string",
      "maxLength": 128,
      "description": "move: the moveRevision gpu.jobs.list shows."
    }
  },
  "required": [
    "job_id",
    "action"
  ],
  "additionalProperties": false
}
```

</details>

## Billing

### billing_get

Balance, holds and recent charges across every product. REST equivalent: `GET /v1/billing`. Scope `billing:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

## API keys

### keys_list

This workspace's API keys and their scopes. REST equivalent: `GET /v1/keys`. Scope `keys:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### keys_create

Create an API key; the secret is shown once. REST equivalent: `POST /v1/keys`. Scope `keys:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `label` | `string` | yes |  | max length 60; pattern `\S` |
| `scopes` | `string` | no | Comma-separated grants: 'area:read', 'area:write', '*:read' or '*'. Omit for every scope. | max length 512; pattern `^(\*\\|\*:read\\|[a-z]+:(read\\|write))(,(\*\\|\*:read\\|[a-z]+:(read\\|write)))*$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "label": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 60
    },
    "scopes": {
      "type": "string",
      "pattern": "^(\\*|\\*:read|[a-z]+:(read|write))(,(\\*|\\*:read|[a-z]+:(read|write)))*$",
      "maxLength": 512,
      "description": "Comma-separated grants: 'area:read', 'area:write', '*:read' or '*'. Omit for every scope."
    }
  },
  "required": [
    "label"
  ],
  "additionalProperties": false
}
```

</details>

### keys_revoke

Revoke an API key. REST equivalent: `DELETE /v1/keys/{key_id}`. Scope `keys:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `key_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "key_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "key_id"
  ],
  "additionalProperties": false
}
```

</details>

## BYOCloud (your own cloud accounts)

### byoc_get

This workspace's BYOCloud state: connections, destinations, routing estimates, deployments and jobs. REST equivalent: `GET /v1/byoc`. Scope `byoc:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### byoc_inventory

Resources in one connected cloud account (at most 1,000). REST equivalent: `GET /v1/byoc/inventory`. Scope `byoc:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source` | `string` | yes | azure: an Azure subscription grant; gcp: a validated Google Cloud connection; reporting: a reporting-only project. | one of `azure`, `gcp`, `reporting` |
| `connection_id` | `string` | yes | The connection, grant or reporting ID, as byoc.get lists it. | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "source": {
      "type": "string",
      "enum": [
        "azure",
        "gcp",
        "reporting"
      ],
      "description": "azure: an Azure subscription grant; gcp: a validated Google Cloud connection; reporting: a reporting-only project."
    },
    "connection_id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9_-]{1,80}$",
      "maxLength": 80,
      "description": "The connection, grant or reporting ID, as byoc.get lists it."
    }
  },
  "required": [
    "source",
    "connection_id"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_jobs_list

Scheduled BYOCloud jobs, queued first. REST equivalent: `GET /v1/byoc/jobs`. Scope `byoc:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `limit` | `integer` | no | Page size. Default 100. | ≥ 1; ≤ 100 |
| `cursor` | `string` | no | next_cursor from the previous page. | max length 56; pattern `^[0-2]:[0-9]{1,16}:[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100,
      "description": "Page size. Default 100."
    },
    "cursor": {
      "type": "string",
      "pattern": "^[0-2]:[0-9]{1,16}:[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 56,
      "description": "next_cursor from the previous page."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### byoc_jobs_plan

Plan a job across connected clouds; the plan is a draft for 10 minutes and launches nothing. REST equivalent: `POST /v1/byoc/jobs/plans`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 60; pattern `\S` |
| `purpose` | `string` | yes |  | one of `inference`, `training`, `development`, `agent`, `container`, `custom` |
| `targets` | `array<string>` | no | One to six destination IDs (or give group). | max 6 items |
| `group` | `string` | no | A routing alias from byoc.offer.save instead of targets. | max length 60; pattern `\S` |
| `policy` | `string` | no |  | one of `cost`, `load` |
| `location` | `string` | no |  | max length 64; pattern `^[a-z0-9-]{0,64}$` |
| `ceiling` | `integer` | no | Most one run may be estimated at, in USD micros. | ≥ 0; ≤ 10000000000000 |
| `verified` | `boolean` | no |  |  |
| `start` | `integer` | no | Start time, ms since the epoch, within 30 days. | ≥ 0; ≤ 9007199254740991 |
| `after` | `string` | no | A prerequisite job ID. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `condition` | `string` | no |  | one of `running`, `completed`, `rehearsed` |
| `cpu` | `integer` | no |  | ≥ 0; ≤ 100000 |
| `memory` | `integer` | no |  | ≥ 0; ≤ 100000000 |
| `gpus` | `integer` | no |  | ≥ 0; ≤ 1024 |
| `accelerator` | `string` | no |  | max length 80; pattern `^[a-z0-9-]{0,80}$` |
| `lifetime` | `integer` | no | Minutes before timed cleanup (5 to 10080). | ≥ 0; ≤ 10080 |
| `image` | `string` | no | Container image pinned by digest (name@sha256:...). | max length 500 |
| `runner` | `object{id:string!,name:string!}` | no |  |  |
| `failover` | `string` | no |  | one of `never`, `on-failure` |
| `primary` | `string` | no |  | one of ``, `azure`, `gcp` |
| `retry_safe` | `boolean` | no | The workload is idempotent (required for recovery). |  |
| `checkpoint` | `boolean` | no |  |  |
| `script` | `string` | no | custom jobs: an LF-only shell script. | max length 4096 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 60
    },
    "purpose": {
      "type": "string",
      "enum": [
        "inference",
        "training",
        "development",
        "agent",
        "container",
        "custom"
      ]
    },
    "targets": {
      "type": "array",
      "maxItems": 6,
      "items": {
        "type": "string",
        "pattern": "^[A-Za-z0-9_-]{1,80}$",
        "maxLength": 80
      },
      "description": "One to six destination IDs (or give group)."
    },
    "group": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 60,
      "description": "A routing alias from byoc.offer.save instead of targets."
    },
    "policy": {
      "type": "string",
      "enum": [
        "cost",
        "load"
      ]
    },
    "location": {
      "type": "string",
      "pattern": "^[a-z0-9-]{0,64}$",
      "maxLength": 64
    },
    "ceiling": {
      "type": "integer",
      "minimum": 0,
      "maximum": 10000000000000,
      "description": "Most one run may be estimated at, in USD micros."
    },
    "verified": {
      "type": "boolean"
    },
    "start": {
      "type": "integer",
      "minimum": 0,
      "maximum": 9007199254740991,
      "description": "Start time, ms since the epoch, within 30 days."
    },
    "after": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A prerequisite job ID."
    },
    "condition": {
      "type": "string",
      "enum": [
        "running",
        "completed",
        "rehearsed"
      ]
    },
    "cpu": {
      "type": "integer",
      "minimum": 0,
      "maximum": 100000
    },
    "memory": {
      "type": "integer",
      "minimum": 0,
      "maximum": 100000000
    },
    "gpus": {
      "type": "integer",
      "minimum": 0,
      "maximum": 1024
    },
    "accelerator": {
      "type": "string",
      "pattern": "^[a-z0-9-]{0,80}$",
      "maxLength": 80
    },
    "lifetime": {
      "type": "integer",
      "minimum": 0,
      "maximum": 10080,
      "description": "Minutes before timed cleanup (5 to 10080)."
    },
    "image": {
      "type": "string",
      "maxLength": 500,
      "description": "Container image pinned by digest (name@sha256:...)."
    },
    "runner": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[1-9][0-9]{0,19}$",
          "maxLength": 20
        },
        "name": {
          "type": "string",
          "pattern": "^[a-z][a-z0-9-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "id",
        "name"
      ],
      "additionalProperties": false
    },
    "failover": {
      "type": "string",
      "enum": [
        "never",
        "on-failure"
      ]
    },
    "primary": {
      "type": "string",
      "enum": [
        "",
        "azure",
        "gcp"
      ]
    },
    "retry_safe": {
      "type": "boolean",
      "description": "The workload is idempotent (required for recovery)."
    },
    "checkpoint": {
      "type": "boolean"
    },
    "script": {
      "type": "string",
      "maxLength": 4096,
      "description": "custom jobs: an LF-only shell script."
    }
  },
  "required": [
    "name",
    "purpose"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_jobs_queue

Queue a planned job: 'rehearse' checks placement only; 'deploy' launches in your cloud at your provider's charges. REST equivalent: `POST /v1/byoc/jobs/{job_id}/queue`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `mode` | `string` | yes |  | one of `rehearse`, `deploy` |
| `approved` | `boolean` | no | deploy: approve provider charges. |  |
| `approve_script` | `string` | no | deploy with a script: its scriptDigest from the plan. | max length 128 |
| `approve_failover` | `boolean` | no |  |  |
| `approve_delete` | `boolean` | no | deploy with a lifetime: approve timed deletion. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "job_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "mode": {
      "type": "string",
      "enum": [
        "rehearse",
        "deploy"
      ]
    },
    "approved": {
      "type": "boolean",
      "description": "deploy: approve provider charges."
    },
    "approve_script": {
      "type": "string",
      "maxLength": 128,
      "description": "deploy with a script: its scriptDigest from the plan."
    },
    "approve_failover": {
      "type": "boolean"
    },
    "approve_delete": {
      "type": "boolean",
      "description": "deploy with a lifetime: approve timed deletion."
    }
  },
  "required": [
    "job_id",
    "mode"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_jobs_cancel

Cancel a queued or draft job. REST equivalent: `POST /v1/byoc/jobs/{job_id}/cancel`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "job_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "job_id"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_jobs_history

A job's events, spec and destinations. REST equivalent: `GET /v1/byoc/jobs/{job_id}/history`. Scope `byoc:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "job_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "job_id"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_models_list

Models enabled for workspace requests, with their cloud deployments. REST equivalent: `GET /v1/byoc/connected-models`. Scope `byoc:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### byoc_models_enable

Enable a model deployed in your cloud for workspace requests. REST equivalent: `POST /v1/byoc/connected-models`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `connection_id` | `string` | yes | Azure grant (az-...) or Google Cloud connection ID. | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |
| `model` | `string` | yes |  | max length 128 |
| `host` | `string` | no | Azure: the resource host, as model discovery lists it. | max length 128 |
| `deployment` | `string` | no |  | max length 128 |
| `version` | `string` | no |  | max length 64 |
| `approved` | `boolean` | yes | Must be true: approve this model for workspace requests. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "connection_id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9_-]{1,80}$",
      "maxLength": 80,
      "description": "Azure grant (az-...) or Google Cloud connection ID."
    },
    "model": {
      "type": "string",
      "maxLength": 128
    },
    "host": {
      "type": "string",
      "maxLength": 128,
      "description": "Azure: the resource host, as model discovery lists it."
    },
    "deployment": {
      "type": "string",
      "maxLength": 128
    },
    "version": {
      "type": "string",
      "maxLength": 64
    },
    "approved": {
      "type": "boolean",
      "description": "Must be true: approve this model for workspace requests."
    }
  },
  "required": [
    "connection_id",
    "model",
    "approved"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_models_disable

Stop routing workspace requests to an enabled model. REST equivalent: `DELETE /v1/byoc/connected-models/{model_id}`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model_id` (path) | `string` | yes | The id byoc.models.list shows. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "The id byoc.models.list shows."
    }
  },
  "required": [
    "model_id"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_offer_save

Save a routing alias and per-run estimate for a destination. REST equivalent: `PUT /v1/byoc/offers/{connection_id}`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `connection_id` (path) | `string` | yes |  | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |
| `alias` | `string` | yes |  | max length 60; pattern `\S` |
| `gross` | `string` | yes | USD per run, or '' for no estimate. | max length 14; pattern `^(\\|[0-9]{1,7}(\.[0-9]{1,6})?)$` |
| `credit` | `string` | no | Credit applicable to one run, in USD. | max length 14; pattern `^[0-9]{1,7}(\.[0-9]{1,6})?$` |
| `expires` | `string` | no | When the estimate expires (ISO 8601, within 31 days). Needed with gross. | max length 40 |
| `approved` | `boolean` | yes | Must be true: the destinations run equivalent workloads. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "connection_id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9_-]{1,80}$",
      "maxLength": 80
    },
    "alias": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 60
    },
    "gross": {
      "type": "string",
      "pattern": "^(|[0-9]{1,7}(\\.[0-9]{1,6})?)$",
      "maxLength": 14,
      "description": "USD per run, or '' for no estimate."
    },
    "credit": {
      "type": "string",
      "pattern": "^[0-9]{1,7}(\\.[0-9]{1,6})?$",
      "maxLength": 14,
      "description": "Credit applicable to one run, in USD."
    },
    "expires": {
      "type": "string",
      "maxLength": 40,
      "description": "When the estimate expires (ISO 8601, within 31 days). Needed with gross."
    },
    "approved": {
      "type": "boolean",
      "description": "Must be true: the destinations run equivalent workloads."
    }
  },
  "required": [
    "connection_id",
    "alias",
    "gross",
    "approved"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_offer_clear

Remove a destination's routing estimate. REST equivalent: `DELETE /v1/byoc/offers/{connection_id}`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `connection_id` (path) | `string` | yes |  | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "connection_id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9_-]{1,80}$",
      "maxLength": 80
    }
  },
  "required": [
    "connection_id"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_inference_models

Models you can chat with through BYOCloud (OpenAI list format). REST equivalent: `GET /v1/byoc/models`. Scope `byoc:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### byoc_inference_chat

Chat completion on a model in your own cloud (OpenAI-compatible, no streaming). REST equivalent: `POST /v1/byoc/chat/completions`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes | A model byoc.inference.models lists. | max length 200 |
| `messages` | `array<object{role:string!,content:string!,name:string?}>` | yes |  | max 1000 items |
| `temperature` | `number` | no |  | ≥ 0; ≤ 2 |
| `top_p` | `number` | no |  | ≥ 0; ≤ 1 |
| `max_tokens` | `integer` | no |  | ≥ 1; ≤ 1000000 |
| `max_completion_tokens` | `integer` | no |  | ≥ 1; ≤ 1000000 |
| `seed` | `integer` | no |  | ≥ -9007199254740991; ≤ 9007199254740991 |
| `stop` | `array<string>` | no |  | max 4 items |
| `user` | `string` | no |  | max length 256 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string",
      "maxLength": 200,
      "description": "A model byoc.inference.models lists."
    },
    "messages": {
      "type": "array",
      "maxItems": 1000,
      "items": {
        "type": "object",
        "properties": {
          "role": {
            "type": "string",
            "enum": [
              "system",
              "developer",
              "user",
              "assistant"
            ]
          },
          "content": {
            "type": "string",
            "maxLength": 1000000
          },
          "name": {
            "type": "string",
            "maxLength": 64
          }
        },
        "required": [
          "role",
          "content"
        ],
        "additionalProperties": false
      }
    },
    "temperature": {
      "type": "number",
      "minimum": 0,
      "maximum": 2
    },
    "top_p": {
      "type": "number",
      "minimum": 0,
      "maximum": 1
    },
    "max_tokens": {
      "type": "integer",
      "minimum": 1,
      "maximum": 1000000
    },
    "max_completion_tokens": {
      "type": "integer",
      "minimum": 1,
      "maximum": 1000000
    },
    "seed": {
      "type": "integer",
      "minimum": -9007199254740991,
      "maximum": 9007199254740991
    },
    "stop": {
      "type": "array",
      "maxItems": 4,
      "items": {
        "type": "string",
        "maxLength": 200
      }
    },
    "user": {
      "type": "string",
      "maxLength": 256
    }
  },
  "required": [
    "model",
    "messages"
  ],
  "additionalProperties": false
}
```

</details>

## Market

### market_listings_browse

Browse anonymous public listings for whole dedicated GPUs. REST equivalent: `GET /v1/market/listings`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | no | Only this side. | one of `buyer`, `seller` |
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `offset` | `integer` | no |  | ≥ 0; ≤ 100000 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "Only this side."
    },
    "model": {
      "type": "string",
      "maxLength": 40,
      "description": "GPU model as the Market names it, e.g. 'H100 SXM'."
    },
    "region": {
      "type": "string",
      "maxLength": 40,
      "description": "'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers)."
    },
    "offset": {
      "type": "integer",
      "minimum": 0,
      "maximum": 100000
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_resale_search

Match a buyer or seller brief against live anonymous listings. REST equivalent: `GET /v1/market/resale`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `model` | `string` | yes | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `quantity` | `integer` | yes |  | ≥ 1; ≤ 100000 |
| `weeks` | `integer` | yes |  | ≥ 1; ≤ 260 |
| `region` | `string` | yes | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `rate` | `number` | yes | USD per GPU-hour: buyer ceiling or seller minimum. | ≥ 0.0001; ≤ 100000 |
| `city` | `string` | no |  | max length 100 |
| `site` | `string` | no |  | max length 100 |
| `deployment` | `string` | no |  | one of `Bare metal`, `Virtual machine`, `Managed Kubernetes`, `Managed cluster` |
| `start_date` | `string` | no | UTC start date, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "model": {
      "type": "string",
      "maxLength": 40,
      "description": "GPU model as the Market names it, e.g. 'H100 SXM'."
    },
    "quantity": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100000
    },
    "weeks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 260
    },
    "region": {
      "type": "string",
      "maxLength": 40,
      "description": "'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers)."
    },
    "rate": {
      "type": "number",
      "minimum": 0.0001,
      "maximum": 100000,
      "description": "USD per GPU-hour: buyer ceiling or seller minimum."
    },
    "city": {
      "type": "string",
      "maxLength": 100
    },
    "site": {
      "type": "string",
      "maxLength": 100
    },
    "deployment": {
      "type": "string",
      "enum": [
        "Bare metal",
        "Virtual machine",
        "Managed Kubernetes",
        "Managed cluster"
      ]
    },
    "start_date": {
      "type": "string",
      "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
      "maxLength": 10,
      "description": "UTC start date, YYYY-MM-DD."
    }
  },
  "required": [
    "side",
    "model",
    "quantity",
    "weeks",
    "region",
    "rate"
  ],
  "additionalProperties": false
}
```

</details>

### market_message_match

Find resale matches for a forwarded deal message (no posting, no contact exchange). REST equivalent: `POST /v1/market/messages/match`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message` | `string` | yes |  | max length 1500; pattern `\S` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "message": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 1500
    }
  },
  "required": [
    "side",
    "message"
  ],
  "additionalProperties": false
}
```

</details>

### market_shortlists_read

This desk's saved searches and their current matches. REST equivalent: `GET /v1/market/shortlists`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    }
  },
  "required": [
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_searches_save

Save confirmed GPU terms as a private search the Market keeps checking. REST equivalent: `POST /v1/market/searches`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `model` | `string` | yes | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `quantity` | `integer` | yes |  | ≥ 1; ≤ 100000 |
| `weeks` | `integer` | yes |  | ≥ 1; ≤ 260 |
| `region` | `string` | yes | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `rate` | `number` | yes | USD per GPU-hour: buyer ceiling or seller minimum. | ≥ 0.0001; ≤ 100000 |
| `city` | `string` | no |  | max length 100 |
| `site` | `string` | no |  | max length 100 |
| `deployment` | `string` | no |  | one of `Bare metal`, `Virtual machine`, `Managed Kubernetes`, `Managed cluster` |
| `start_date` | `string` | no | UTC start date, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |
| `source_url` | `string` | no | Optional private HTTPS link to the original message. | max length 2048; pattern `^https://` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "model": {
      "type": "string",
      "maxLength": 40,
      "description": "GPU model as the Market names it, e.g. 'H100 SXM'."
    },
    "quantity": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100000
    },
    "weeks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 260
    },
    "region": {
      "type": "string",
      "maxLength": 40,
      "description": "'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers)."
    },
    "rate": {
      "type": "number",
      "minimum": 0.0001,
      "maximum": 100000,
      "description": "USD per GPU-hour: buyer ceiling or seller minimum."
    },
    "city": {
      "type": "string",
      "maxLength": 100
    },
    "site": {
      "type": "string",
      "maxLength": 100
    },
    "deployment": {
      "type": "string",
      "enum": [
        "Bare metal",
        "Virtual machine",
        "Managed Kubernetes",
        "Managed cluster"
      ]
    },
    "start_date": {
      "type": "string",
      "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
      "maxLength": 10,
      "description": "UTC start date, YYYY-MM-DD."
    },
    "source_url": {
      "type": "string",
      "pattern": "^https://",
      "maxLength": 2048,
      "description": "Optional private HTTPS link to the original message."
    }
  },
  "required": [
    "side",
    "model",
    "quantity",
    "weeks",
    "region",
    "rate"
  ],
  "additionalProperties": false
}
```

</details>

### market_deals_read

This desk's private deals, match stages and approved introductions. REST equivalent: `GET /v1/market/deals`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    }
  },
  "required": [
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_deals_capture

Save a private GPU deal, or update one by its deal reference. REST equivalent: `POST /v1/market/deals`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `request_id` | `string` | yes | A new UUID; reuse it when retrying. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `brief` | `string` | yes |  | max length 1450; pattern `\S` |
| `deal_ref` | `string` | no |  | max length 12; pattern `^D-[A-F0-9]{10}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "request_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID; reuse it when retrying."
    },
    "brief": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 1450
    },
    "deal_ref": {
      "type": "string",
      "pattern": "^D-[A-F0-9]{10}$",
      "maxLength": 12
    }
  },
  "required": [
    "side",
    "request_id",
    "brief"
  ],
  "additionalProperties": false
}
```

</details>

### market_deal_manage

Publish or close an owned deal, or accept or decline a proposed introduction. REST equivalent: `POST /v1/market/deals/{ref}/actions`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes | D-... for publish and close; M-... for introductions. | max length 12; pattern `^[DM]-[A-F0-9]{10}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `action` | `string` | yes |  | one of `publish`, `close`, `accept_intro`, `decline_intro` |
| `request_id` | `string` | yes | A new UUID; reuse it when retrying. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "^[DM]-[A-F0-9]{10}$",
      "maxLength": 12,
      "description": "D-... for publish and close; M-... for introductions."
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "action": {
      "type": "string",
      "enum": [
        "publish",
        "close",
        "accept_intro",
        "decline_intro"
      ]
    },
    "request_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID; reuse it when retrying."
    }
  },
  "required": [
    "ref",
    "side",
    "action",
    "request_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_sources_list

This desk's connected-account snapshots. REST equivalent: `GET /v1/market/sources`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    }
  },
  "required": [
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_sources_read

A connected account's private compute briefs. REST equivalent: `GET /v1/market/sources/{source_id}`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "source_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    }
  },
  "required": [
    "source_id",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_sources_sync

Replace one private source snapshot with compute briefs (revision 0 creates it). REST equivalent: `PUT /v1/market/sources/{source_id}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 1000000000 |
| `label` | `string` | yes |  | max length 80; pattern `\S` |
| `market_side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `briefs` | `array<string>` | yes |  | max 50 items |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "source_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "revision": {
      "type": "integer",
      "minimum": 0,
      "maximum": 1000000000
    },
    "label": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 80
    },
    "market_side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "briefs": {
      "type": "array",
      "maxItems": 50,
      "items": {
        "type": "string",
        "pattern": "\\S",
        "maxLength": 1200
      }
    }
  },
  "required": [
    "source_id",
    "side",
    "revision",
    "label",
    "market_side",
    "briefs"
  ],
  "additionalProperties": false
}
```

</details>

### market_mandates_create

Draft a standing agent mandate with hard price, quantity and term limits. REST equivalent: `POST /v1/market/mandates`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `label` | `string` | yes |  | max length 60; pattern `\S` |
| `model` | `string` | yes | GPU model, e.g. H100 SXM. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `min_quantity` | `integer` | no |  | ≥ 1; ≤ 100000 |
| `max_quantity` | `integer` | yes |  | ≥ 1; ≤ 100000 |
| `min_weeks` | `integer` | no |  | ≥ 1; ≤ 260 |
| `max_weeks` | `integer` | yes |  | ≥ 1; ≤ 260 |
| `opening_rate` | `number` | yes | USD per GPU-hour the agent opens at. | ≥ 0; ≤ 100000 |
| `limit_rate` | `number` | yes | USD per GPU-hour the agent may never cross. | ≥ 0; ≤ 100000 |
| `max_rounds` | `integer` | no |  | ≥ 1; ≤ 12 |
| `autonomy` | `string` | no |  | one of `propose`, `negotiate` |
| `driver` | `string` | no |  | one of `nodus`, `external` |
| `budget_usd` | `number` | no |  | ≥ 0; ≤ 1000000000 |
| `expires_days` | `integer` | no |  | ≥ 1; ≤ 30 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "label": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 60
    },
    "model": {
      "type": "string",
      "maxLength": 40,
      "description": "GPU model, e.g. H100 SXM."
    },
    "region": {
      "type": "string",
      "maxLength": 40,
      "description": "'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers)."
    },
    "min_quantity": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100000
    },
    "max_quantity": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100000
    },
    "min_weeks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 260
    },
    "max_weeks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 260
    },
    "opening_rate": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000,
      "description": "USD per GPU-hour the agent opens at."
    },
    "limit_rate": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000,
      "description": "USD per GPU-hour the agent may never cross."
    },
    "max_rounds": {
      "type": "integer",
      "minimum": 1,
      "maximum": 12
    },
    "autonomy": {
      "type": "string",
      "enum": [
        "propose",
        "negotiate"
      ]
    },
    "driver": {
      "type": "string",
      "enum": [
        "nodus",
        "external"
      ]
    },
    "budget_usd": {
      "type": "number",
      "minimum": 0,
      "maximum": 1000000000
    },
    "expires_days": {
      "type": "integer",
      "minimum": 1,
      "maximum": 30
    }
  },
  "required": [
    "side",
    "label",
    "model",
    "max_quantity",
    "max_weeks",
    "opening_rate",
    "limit_rate"
  ],
  "additionalProperties": false
}
```

</details>

### market_mandates_list

This owner's mandates, limits, autonomy and spend. REST equivalent: `GET /v1/market/mandates`. Scope `market:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_mandates_revoke

Revoke a mandate and withdraw its open negotiations. REST equivalent: `DELETE /v1/market/mandates/{mandate_id}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "mandate_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "mandate_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_counterparties_discover

Anonymous standing mandates from other desks, with fit scores. REST equivalent: `GET /v1/market/counterparties`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | no | Only this side. | one of `buyer`, `seller` |
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "Only this side."
    },
    "model": {
      "type": "string",
      "maxLength": 40,
      "description": "GPU model as the Market names it, e.g. 'H100 SXM'."
    },
    "region": {
      "type": "string",
      "maxLength": 40,
      "description": "'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers)."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_negotiations_open

Open a negotiation between your mandate and a counterparty mandate. REST equivalent: `POST /v1/market/negotiations`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `counterparty_mandate_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `rate` | `number` | no |  | ≥ 0; ≤ 100000 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "mandate_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "counterparty_mandate_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "rate": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000
    }
  },
  "required": [
    "mandate_id",
    "counterparty_mandate_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_negotiations_respond

Accept, counter or reject when it is your turn. REST equivalent: `POST /v1/market/negotiations/{thread_id}/responses`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `action` | `string` | yes |  | one of `accept`, `counter`, `reject` |
| `rate` | `number` | no |  | ≥ 0; ≤ 100000 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "thread_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "action": {
      "type": "string",
      "enum": [
        "accept",
        "counter",
        "reject"
      ]
    },
    "rate": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000
    }
  },
  "required": [
    "thread_id",
    "action"
  ],
  "additionalProperties": false
}
```

</details>

### market_negotiations_read

This owner's negotiations, turns, history and agreed terms. REST equivalent: `GET /v1/market/negotiations`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "thread_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_negotiations_confirm

Confirm agreed terms (commit autonomy and accepted Deal Terms only). REST equivalent: `POST /v1/market/negotiations/{thread_id}/confirm`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "thread_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "thread_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_receipts_report

Seller: report what the introduced buyer paid in one month of a confirmed deal. REST equivalent: `POST /v1/market/negotiations/{thread_id}/receipts`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `month` | `string` | yes |  | max length 7; pattern `^20[0-9][0-9]-(0[1-9]\\|1[0-2])$` |
| `usd` | `number` | yes |  | ≥ 0; ≤ 1000000000 |
| `final` | `boolean` | no |  |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "thread_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "month": {
      "type": "string",
      "pattern": "^20[0-9][0-9]-(0[1-9]|1[0-2])$",
      "maxLength": 7
    },
    "usd": {
      "type": "number",
      "minimum": 0,
      "maximum": 1000000000
    },
    "final": {
      "type": "boolean"
    }
  },
  "required": [
    "thread_id",
    "month",
    "usd"
  ],
  "additionalProperties": false
}
```

</details>

### market_index_read

The public market index per GPU model: best openings, live GPUs and 30-day deal average. REST equivalent: `GET /v1/market/index`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string",
      "maxLength": 40,
      "description": "GPU model as the Market names it, e.g. 'H100 SXM'."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_leads_discover

Public posts scouts found that fit this owner's live mandates. REST equivalent: `GET /v1/market/leads`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "mandate_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_exchange_get

The continuous GPU exchange: order book, recent fills and your entitlements. REST equivalent: `GET /v1/market/exchange`. Scope `market:read`.

_No input fields._

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {},
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_exchange_entitlement_get

One exchange entitlement. REST equivalent: `GET /v1/market/exchange/entitlements/{entitlement_id}`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `entitlement_id` (path) | `string` | yes |  | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "entitlement_id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9_-]{1,80}$",
      "maxLength": 80
    }
  },
  "required": [
    "entitlement_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_exchange_order

Place a bid or ask on the continuous GPU exchange. Planned: answers `not_implemented` for now. REST equivalent: `POST /v1/market/exchange/orders`. Scope `market:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes |  | one of `bid`, `ask` |
| `order_type` | `string` | no |  | one of `limit`, `market` |
| `sku` | `string` | yes |  | max length 80 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `quantity` | `integer` | yes |  | ≥ 1; ≤ 512 |
| `hours` | `integer` | no |  | ≥ 1; ≤ 2160 |
| `rate_usd` | `number` | no |  | ≥ 0; ≤ 100000 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "side": {
      "type": "string",
      "enum": [
        "bid",
        "ask"
      ]
    },
    "order_type": {
      "type": "string",
      "enum": [
        "limit",
        "market"
      ]
    },
    "sku": {
      "type": "string",
      "maxLength": 80
    },
    "region": {
      "type": "string",
      "maxLength": 40,
      "description": "'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers)."
    },
    "quantity": {
      "type": "integer",
      "minimum": 1,
      "maximum": 512
    },
    "hours": {
      "type": "integer",
      "minimum": 1,
      "maximum": 2160
    },
    "rate_usd": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000
    }
  },
  "required": [
    "side",
    "sku",
    "quantity"
  ],
  "additionalProperties": false
}
```

</details>

## Inference (planned)

### inference_chat

Chat completion on a Nodus-hosted model. Planned: answers `not_implemented` for now. REST equivalent: `POST /v1/inference/chat`. Scope `inference:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes |  | max length 200 |
| `messages` | `array<object{role:string!,content:string!}>` | yes |  | max 1000 items |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string",
      "maxLength": 200
    },
    "messages": {
      "type": "array",
      "maxItems": 1000,
      "items": {
        "type": "object",
        "properties": {
          "role": {
            "type": "string",
            "enum": [
              "system",
              "user",
              "assistant"
            ]
          },
          "content": {
            "type": "string",
            "maxLength": 1000000
          }
        },
        "required": [
          "role",
          "content"
        ],
        "additionalProperties": false
      }
    }
  },
  "required": [
    "model",
    "messages"
  ],
  "additionalProperties": false
}
```

</details>

## Training (planned)

### training_create

Start a training job. Planned: answers `not_implemented` for now. REST equivalent: `POST /v1/training/jobs`. Scope `training:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes |  | max length 200 |
| `dataset` | `string` | yes |  | max length 2048 |
| `gpu` | `string` | no |  | max length 80 |
| `hours` | `number` | no |  | ≥ 0.01; ≤ 720 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string",
      "maxLength": 200
    },
    "dataset": {
      "type": "string",
      "maxLength": 2048
    },
    "gpu": {
      "type": "string",
      "maxLength": 80
    },
    "hours": {
      "type": "number",
      "minimum": 0.01,
      "maximum": 720
    }
  },
  "required": [
    "model",
    "dataset"
  ],
  "additionalProperties": false
}
```

</details>

## Reinforcement learning (planned)

### rl_create

Start a reinforcement-learning run. Planned: answers `not_implemented` for now. REST equivalent: `POST /v1/rl/jobs`. Scope `rl:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes |  | max length 200 |
| `environment` | `string` | yes |  | max length 2048 |
| `gpu` | `string` | no |  | max length 80 |
| `hours` | `number` | no |  | ≥ 0.01; ≤ 720 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string",
      "maxLength": 200
    },
    "environment": {
      "type": "string",
      "maxLength": 2048
    },
    "gpu": {
      "type": "string",
      "maxLength": 80
    },
    "hours": {
      "type": "number",
      "minimum": 0.01,
      "maximum": 720
    }
  },
  "required": [
    "model",
    "environment"
  ],
  "additionalProperties": false
}
```

</details>
