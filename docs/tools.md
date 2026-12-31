<!-- Generated from the Nodus catalog sha256:6d81edc377d5f90696436e29b3d1183df9db48eac1a569a695d8913d1baf66f7. DO NOT EDIT. -->
# Tool reference

The Nodus Remote MCP server exposes one tool per operation of the Nodus API (140 tools), plus 8 older sandbox tool names kept as aliases. Catalog version `2026-12-30`. The same list, with full JSON input schemas, is in [tools.json](tools.json) and in the server's live `tools/list` answer.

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
| [`sandbox_access`](#sandbox_access) | The address and token that reach a sandbox directly, for terminals and file transfer | `sandbox:write` | no | no | live |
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
| [`gpu_jobs_launch`](#gpu_jobs_launch) | Launch a managed GPU job on a project volume (checkpointed, restartable, moves between suppliers) | `gpu:write` | no | yes | live |
| [`gpu_watches_create`](#gpu_watches_create) | Watch for capacity: be told when an offer with this hardware fits the rate (at most 10 watches) | `gpu:write` | no | no | live |
| [`gpu_volumes_list`](#gpu_volumes_list) | This workspace's project volumes (checkpoint storage) and their latest checkpoint | `gpu:read` | yes | no | live |
| [`gpu_volumes_grant`](#gpu_volumes_grant) | Create a project volume, or renew its 24-hour checkpoint grant; the grant secret is shown once | `gpu:write` | no | no | live |
| [`gpu_volumes_revoke`](#gpu_volumes_revoke) | Revoke a project volume's checkpoint grant (not while a job uses it) | `gpu:write` | no | no | live |
| [`gpu_setups_list`](#gpu_setups_list) | Saved launch setups | `gpu:read` | yes | no | live |
| [`gpu_setups_get`](#gpu_setups_get) | One saved launch setup | `gpu:read` | yes | no | live |
| [`gpu_setups_save`](#gpu_setups_save) | Save a launch setup, or replace one by its ID (at most 50) | `gpu:write` | no | no | live |
| [`gpu_setups_delete`](#gpu_setups_delete) | Delete a saved launch setup | `gpu:write` | no | no | live |
| [`gpu_ssh_key_set`](#gpu_ssh_key_set) | Set the SSH public key installed on future launches (one OpenSSH Ed25519 key) | `gpu:write` | no | no | live |
| [`gpu_ssh_key_remove`](#gpu_ssh_key_remove) | Remove the SSH key | `gpu:write` | no | no | live |
| [`billing_get`](#billing_get) | Balance, holds and recent charges across every product | `billing:read` | yes | no | live |
| [`billing_checkout`](#billing_checkout) | Start a credit top-up: returns a Stripe Checkout URL to pay at | `billing:write` | no | no | live |
| [`billing_card_setup`](#billing_card_setup) | Save a card for usage and automatic top-ups: returns a Stripe Checkout URL | `billing:write` | no | no | live |
| [`billing_card_remove`](#billing_card_remove) | Remove the saved card (only when nothing is owed); turns automatic top-ups off | `billing:write` | no | no | live |
| [`billing_auto_topup_set`](#billing_auto_topup_set) | Turn automatic top-ups on (charge the saved card when the balance falls below a threshold) or off | `billing:write` | no | no | live |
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
| [`byoc_services_list`](#byoc_services_list) | Worker services, their machines and request counts | `byoc:read` | yes | no | live |
| [`byoc_services_create`](#byoc_services_create) | Create a worker service; its worker secrets are shown once | `byoc:write` | no | no | live |
| [`byoc_services_remove`](#byoc_services_remove) | Remove a worker service with its machines and requests | `byoc:write` | no | no | live |
| [`byoc_requests_submit`](#byoc_requests_submit) | Submit a request (JSON up to 8 KiB) to a worker service and wait up to 28 s for its result | `byoc:write` | no | no | live |
| [`byoc_requests_get`](#byoc_requests_get) | A request's state and result, waiting up to 28 s while it runs | `byoc:read` | yes | no | live |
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
| [`market_board_get`](#market_board_get) | The public market board: live anonymous requests and offers | `market:read` | yes | no | live |
| [`market_desk_get`](#market_desk_get) | This desk's listings, matches, saved searches, deals and introductions (keys work) | `market:read` | yes | no | live |
| [`market_searches_stop`](#market_searches_stop) | Stop a saved search | `market:write` | no | no | live |
| [`market_listings_publish`](#market_listings_publish) | Publish a listing: a dedicated-GPU request (buyer) or offer (seller) | `market:write` | no | no | live |
| [`market_listings_withdraw`](#market_listings_withdraw) | Withdraw one of your listings | `market:write` | no | no | live |
| [`market_intros_request`](#market_intros_request) | Ask for a private introduction between a buyer request and a seller offer (one of them yours) | `market:write` | no | no | live |
| [`market_intros_decide`](#market_intros_decide) | Accept or decline an introduction someone asked you for | `market:write` | no | no | live |
| [`market_channel_listings_respond`](#market_channel_listings_respond) | Respond to a listing posted in a chat channel (asks its author for an introduction) | `market:write` | no | no | live |
| [`market_channel_listings_decide`](#market_channel_listings_decide) | Accept or decline a response to your channel listing | `market:write` | no | no | live |
| [`market_desk_message`](#market_desk_message) | Send the desk agent a deal message: capture, search or a deal action, as typed on the desk | `market:write` | no | no | live |
| [`market_brokerage_get`](#market_brokerage_get) | Agent brokerage desk: your mandates, negotiations, Deal Terms status, fees and statement (keys work) | `market:read` | yes | no | live |
| [`market_terms_accept`](#market_terms_accept) | Accept the current agent brokerage Deal Terms | `market:write` | no | no | live |
| [`market_mandates_pause`](#market_mandates_pause) | Pause a mandate (keys work) | `market:write` | no | no | live |
| [`market_mandates_resume`](#market_mandates_resume) | Resume a paused mandate (keys work) | `market:write` | no | no | live |
| [`market_invoices_pay`](#market_invoices_pay) | Pay an open brokerage fee invoice: returns a Stripe Checkout URL | `market:write` | no | no | live |
| [`market_profile_get`](#market_profile_get) | Your contact profile (organization, phone, Telegram), shown to accepted introductions | `market:read` | yes | no | live |
| [`market_profile_update`](#market_profile_update) | Update your contact profile | `market:write` | no | no | live |
| [`market_profile_reputation`](#market_profile_reputation) | Your ratings from introductions | `market:read` | yes | no | live |
| [`market_profile_sharing_get`](#market_profile_sharing_get) | The public link to your anonymous profile, if shared | `market:read` | yes | no | live |
| [`market_profile_sharing_set`](#market_profile_sharing_set) | Share or unshare your anonymous public profile | `market:write` | no | no | live |
| [`market_contacts_get`](#market_contacts_get) | An accepted introduction's contact card | `market:read` | yes | no | live |
| [`market_deal_sources_list`](#market_deal_sources_list) | This desk's connected deal sources (spreadsheets, CRMs, channels, tenders; keys work) | `market:read` | yes | no | live |
| [`market_deal_sources_search`](#market_deal_sources_search) | Search this desk's deal sources and public posts for a brief (keys work) | `market:write` | no | no | live |
| [`market_deal_sources_add`](#market_deal_sources_add) | Connect a deal source (keys work) | `market:write` | no | no | live |
| [`market_deal_sources_refresh`](#market_deal_sources_refresh) | Pull a deal source again (keys work) | `market:write` | no | no | live |
| [`market_deal_sources_remove`](#market_deal_sources_remove) | Disconnect a deal source (keys work) | `market:write` | no | no | live |
| [`market_team_get`](#market_team_get) | Your Market teams, invitations, members, shared deals and captured chats | `market:read` | yes | no | live |
| [`market_team_manage`](#market_team_manage) | Manage Market teams: create, invite, accept, decline, remove, leave, share and capture settings | `market:write` | no | no | live |
| [`market_outcomes_list`](#market_outcomes_list) | Your introductions with their outcomes, ratings and notes | `market:read` | yes | no | live |
| [`market_outcomes_record`](#market_outcomes_record) | Record how an introduction went | `market:write` | no | no | live |
| [`market_intro_messages_list`](#market_intro_messages_list) | Messages with the other party of an accepted introduction | `market:read` | yes | no | live |
| [`market_intro_messages_send`](#market_intro_messages_send) | Send a message to the other party of an accepted introduction | `market:write` | no | no | live |
| [`market_intros_slack`](#market_intros_slack) | Open a shared Slack channel with an accepted introduction (both desks paired to Slack) | `market:write` | no | no | live |
| [`market_infrastructure_get`](#market_infrastructure_get) | The infrastructure market (hardware, colocation, other): board, your listings and introductions | `market:read` | yes | no | live |
| [`market_infrastructure_manage`](#market_infrastructure_manage) | Draft, publish or withdraw an infrastructure listing; request, accept, decline or cancel an introduction | `market:write` | no | no | live |
| [`market_weeks_list`](#market_weeks_list) | Weekly node reservations: open windows and your reservations | `market:read` | yes | no | live |
| [`market_weeks_calendar`](#market_weeks_calendar) | A weekly window's free nodes per week | `market:read` | yes | no | live |
| [`market_weeks_manage`](#market_weeks_manage) | Weekly reservations: sellers publish, close, accept or decline; buyers request, withdraw or release | `market:write` | no | no | live |
| [`market_channels_get`](#market_channels_get) | This desk's chat channels (Slack, Telegram, WhatsApp, X, email), delivery and schedule (keys work) | `market:read` | yes | no | live |
| [`market_channels_manage`](#market_channels_manage) | Chat channels: get a pairing code, unlink, disconnect, mute, unmute, set the delivery channel or the schedule | `market:write` | no | no | live |
| [`market_agent_grants_list`](#market_agent_grants_list) | Agent connections (nds_ tokens for the Market's own MCP server) | `market:read` | yes | no | live |
| [`market_agent_grants_create`](#market_agent_grants_create) | Create an agent connection token for the Market MCP server; shown once, 30 days | `market:write` | no | no | live |
| [`market_agent_grants_update`](#market_agent_grants_update) | Change an agent connection's access | `market:write` | no | no | live |
| [`market_agent_grants_revoke`](#market_agent_grants_revoke) | Revoke an agent connection | `market:write` | no | no | live |
| [`market_account_get`](#market_account_get) | Your Market account: devices and linked X account; or one page of a data export | `market:read` | yes | no | live |
| [`market_account_manage`](#market_account_manage) | Unlink X, sign out every device and agent, or close the Market account (confirm 'CLOSE') | `market:write` | no | no | live |
| [`market_screening_status`](#market_screening_status) | Counterparty screening list status (US Consolidated Screening List; keys work) | `market:read` | yes | no | live |
| [`market_screening_check`](#market_screening_check) | Screen a counterparty name against the Consolidated Screening List (keys work) | `market:write` | no | no | live |
| [`market_chat_briefs_open`](#market_chat_briefs_open) | Review or save a brief captured from a chat link (keys work) | `market:write` | no | no | live |
| [`market_broker_ask`](#market_broker_ask) | One turn with the Market sourcing agent: it searches listings and sources for your brief (keys work) | `market:write` | no | no | live |
| [`market_exchange_order`](#market_exchange_order) | Place a bid or ask on the continuous GPU exchange | `market:write` | no | yes | planned |
| [`helix_verify`](#helix_verify) | Check a Helix kernel's contracts with Z3 and report each clause (VERIFIED, CHECKED or UNSUPPORTED) | `sandbox:write` | no | yes | live |
| [`helix_run`](#helix_run) | Verify a Helix kernel, then run it and return its stdout, stderr and exit code; refused before any run if a call may break a contract | `sandbox:write` | no | yes | live |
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
| `template` | `string` | no | 'base' (default: 4 vCPU, 8 GiB), 'base-2cpu-4gb', 'base-8cpu-16gb', 'helix' (base with the Helix toolchain: helix, Z3), or a snapshot ID this workspace made, which starts at the size it was saved from. | max length 69; pattern `^(base\\|base-2cpu-4gb\\|base-4cpu-8gb\\|base-8cpu-16gb\\|helix\\|snap-[a-f0-9]{16,64})$` |
| `timeout_seconds` | `integer` | no | Seconds it may run before it ends by itself. Default 300. | ≥ 1; ≤ 86400 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "template": {
      "type": "string",
      "pattern": "^(base|base-2cpu-4gb|base-4cpu-8gb|base-8cpu-16gb|helix|snap-[a-f0-9]{16,64})$",
      "maxLength": 69,
      "description": "'base' (default: 4 vCPU, 8 GiB), 'base-2cpu-4gb', 'base-8cpu-16gb', 'helix' (base with the Helix toolchain: helix, Z3), or a snapshot ID this workspace made, which starts at the size it was saved from."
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

### sandbox_access

The address and token that reach a sandbox directly, for terminals and file transfer. REST equivalent: `POST /v1/sandboxes/{sandbox_id}/access`. Scope `sandbox:write`.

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
| `action` | `string` | yes | force: end a managed workspace without saving (needs confirm_loss). cancel: cancel a launch that is still waiting for capacity. | one of `start`, `stop`, `terminate`, `force`, `cancel` |
| `confirm_loss` | `boolean` | no | force: confirm that unsaved work is lost. |  |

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
        "terminate",
        "force",
        "cancel"
      ],
      "description": "force: end a managed workspace without saving (needs confirm_loss). cancel: cancel a launch that is still waiting for capacity."
    },
    "confirm_loss": {
      "type": "boolean",
      "description": "force: confirm that unsaved work is lost."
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

### gpu_jobs_launch

Launch a managed GPU job on a project volume (checkpointed, restartable, moves between suppliers). REST equivalent: `POST /v1/gpu/jobs`. Scope `gpu:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `request_id` | `string` | yes | A new UUID; repeating it returns the same job. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |
| `volume` | `string` | yes | Project volume ID, as gpu.volumes.list shows it. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `gpu` | `string` | yes | GPU model, as gpu.offers.list names it. | max length 64; pattern `^[A-Za-z0-9 ._+()/-]{1,64}$` |
| `count` | `integer` | yes | GPUs: 1, 2, 4 or 8. | ≥ 1; ≤ 8 |
| `vram` | `number` | yes | GB per GPU, as the offer shows. | ≥ 0.001; ≤ 4096 |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `disk` | `integer` | yes | GB: 20, 50, 100, 200 or 500. | ≥ 20; ≤ 500 |
| `included_disk` | `integer` | yes | The offer's included disk (at least disk). | ≥ 20; ≤ 16384 |
| `location` | `string` | yes |  | max length 150; pattern `\S` |
| `max_total` | `number` | yes | Most you will pay per hour, in dollars. | ≥ 0.000001; ≤ 100000 |
| `hours` | `number` | yes | Time limit in hours. | ≥ 0.01; ≤ 168 |
| `idle` | `integer` | yes | Minutes idle before it stops: 0, 15, 30, 60 or 120. | ≥ 0; ≤ 120 |
| `model` | `string` | no | Model the health check calls (with probe_kind chat or embedding). | max length 120; pattern `^[A-Za-z0-9._/-]{0,120}$` |
| `startup` | `string` | no | A .py or .sh script relative to the project directory, run at start. | max length 240 |
| `probe_kind` | `string` | no |  | one of `completion`, `chat`, `embedding` |
| `managed_image` | `string` | no | An approved runtime image from gpu.workspace.get managedImages. | max length 255 |
| `end_on_exit` | `boolean` | no | End the job when the startup script exits. |  |
| `recover` | `boolean` | no | Restart from the last checkpoint after a supplier failure. |  |
| `recover_stalled` | `boolean` | no | With recover: also restart when checkpoint progress stalls. |  |
| `train` | `boolean` | no | Run the managed training entry point. |  |
| `roam` | `boolean` | no | Allow any location with the same hardware. |  |
| `ssh_revision` | `string` | yes | The SSH key revision gpu.workspace.get shows. | max length 64 |
| `minimum_cents` | `integer` | yes | The managed minimum charge gpu.workspace.get shows (managedMinimumCents); confirms it. | ≥ 0; ≤ 100000 |
| `approved` | `boolean` | yes | Must be true: approve the hold for max_total x hours. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "request_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID; repeating it returns the same job."
    },
    "name": {
      "type": "string",
      "pattern": "^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$",
      "maxLength": 48
    },
    "volume": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "Project volume ID, as gpu.volumes.list shows it."
    },
    "gpu": {
      "type": "string",
      "pattern": "^[A-Za-z0-9 ._+()/-]{1,64}$",
      "maxLength": 64,
      "description": "GPU model, as gpu.offers.list names it."
    },
    "count": {
      "type": "integer",
      "minimum": 1,
      "maximum": 8,
      "description": "GPUs: 1, 2, 4 or 8."
    },
    "vram": {
      "type": "number",
      "minimum": 0.001,
      "maximum": 4096,
      "description": "GB per GPU, as the offer shows."
    },
    "kind": {
      "type": "string",
      "enum": [
        "container",
        "vm"
      ]
    },
    "disk": {
      "type": "integer",
      "minimum": 20,
      "maximum": 500,
      "description": "GB: 20, 50, 100, 200 or 500."
    },
    "included_disk": {
      "type": "integer",
      "minimum": 20,
      "maximum": 16384,
      "description": "The offer's included disk (at least disk)."
    },
    "location": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 150
    },
    "max_total": {
      "type": "number",
      "minimum": 0.000001,
      "maximum": 100000,
      "description": "Most you will pay per hour, in dollars."
    },
    "hours": {
      "type": "number",
      "minimum": 0.01,
      "maximum": 168,
      "description": "Time limit in hours."
    },
    "idle": {
      "type": "integer",
      "minimum": 0,
      "maximum": 120,
      "description": "Minutes idle before it stops: 0, 15, 30, 60 or 120."
    },
    "model": {
      "type": "string",
      "pattern": "^[A-Za-z0-9._/-]{0,120}$",
      "maxLength": 120,
      "description": "Model the health check calls (with probe_kind chat or embedding)."
    },
    "startup": {
      "type": "string",
      "maxLength": 240,
      "description": "A .py or .sh script relative to the project directory, run at start."
    },
    "probe_kind": {
      "type": "string",
      "enum": [
        "completion",
        "chat",
        "embedding"
      ]
    },
    "managed_image": {
      "type": "string",
      "maxLength": 255,
      "description": "An approved runtime image from gpu.workspace.get managedImages."
    },
    "end_on_exit": {
      "type": "boolean",
      "description": "End the job when the startup script exits."
    },
    "recover": {
      "type": "boolean",
      "description": "Restart from the last checkpoint after a supplier failure."
    },
    "recover_stalled": {
      "type": "boolean",
      "description": "With recover: also restart when checkpoint progress stalls."
    },
    "train": {
      "type": "boolean",
      "description": "Run the managed training entry point."
    },
    "roam": {
      "type": "boolean",
      "description": "Allow any location with the same hardware."
    },
    "ssh_revision": {
      "type": "string",
      "maxLength": 64,
      "description": "The SSH key revision gpu.workspace.get shows."
    },
    "minimum_cents": {
      "type": "integer",
      "minimum": 0,
      "maximum": 100000,
      "description": "The managed minimum charge gpu.workspace.get shows (managedMinimumCents); confirms it."
    },
    "approved": {
      "type": "boolean",
      "description": "Must be true: approve the hold for max_total x hours."
    }
  },
  "required": [
    "request_id",
    "name",
    "volume",
    "gpu",
    "count",
    "vram",
    "kind",
    "disk",
    "included_disk",
    "location",
    "max_total",
    "hours",
    "idle",
    "ssh_revision",
    "minimum_cents",
    "approved"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_watches_create

Watch for capacity: be told when an offer with this hardware fits the rate (at most 10 watches). REST equivalent: `POST /v1/gpu/watches`. Scope `gpu:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `gpu` | `string` | yes | GPU model, as gpu.offers.list names it. | max length 64; pattern `^[A-Za-z0-9 ._+()/-]{1,64}$` |
| `count` | `integer` | yes | GPUs: 1, 2, 4 or 8. | ≥ 1; ≤ 8 |
| `vram` | `number` | yes | GB per GPU, as the offer shows. | ≥ 0.001; ≤ 4096 |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `disk` | `integer` | yes | GB: 20, 50, 100, 200 or 500. | ≥ 20; ≤ 500 |
| `included_disk` | `integer` | yes | The offer's included disk (at least disk). | ≥ 20; ≤ 16384 |
| `location` | `string` | yes |  | max length 150; pattern `\S` |
| `max_total` | `number` | yes | Most you will pay per hour, in dollars. | ≥ 0.000001; ≤ 100000 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "gpu": {
      "type": "string",
      "pattern": "^[A-Za-z0-9 ._+()/-]{1,64}$",
      "maxLength": 64,
      "description": "GPU model, as gpu.offers.list names it."
    },
    "count": {
      "type": "integer",
      "minimum": 1,
      "maximum": 8,
      "description": "GPUs: 1, 2, 4 or 8."
    },
    "vram": {
      "type": "number",
      "minimum": 0.001,
      "maximum": 4096,
      "description": "GB per GPU, as the offer shows."
    },
    "kind": {
      "type": "string",
      "enum": [
        "container",
        "vm"
      ]
    },
    "disk": {
      "type": "integer",
      "minimum": 20,
      "maximum": 500,
      "description": "GB: 20, 50, 100, 200 or 500."
    },
    "included_disk": {
      "type": "integer",
      "minimum": 20,
      "maximum": 16384,
      "description": "The offer's included disk (at least disk)."
    },
    "location": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 150
    },
    "max_total": {
      "type": "number",
      "minimum": 0.000001,
      "maximum": 100000,
      "description": "Most you will pay per hour, in dollars."
    }
  },
  "required": [
    "gpu",
    "count",
    "vram",
    "kind",
    "disk",
    "included_disk",
    "location",
    "max_total"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_volumes_list

This workspace's project volumes (checkpoint storage) and their latest checkpoint. REST equivalent: `GET /v1/gpu/volumes`. Scope `gpu:read`.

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

### gpu_volumes_grant

Create a project volume, or renew its 24-hour checkpoint grant; the grant secret is shown once. REST equivalent: `POST /v1/gpu/volumes`. Scope `gpu:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "pattern": "^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$",
      "maxLength": 48
    }
  },
  "required": [
    "name"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_volumes_revoke

Revoke a project volume's checkpoint grant (not while a job uses it). REST equivalent: `POST /v1/gpu/volumes/{volume_id}/revoke`. Scope `gpu:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `volume_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "volume_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "volume_id"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_setups_list

Saved launch setups. REST equivalent: `GET /v1/gpu/setups`. Scope `gpu:read`.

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

### gpu_setups_get

One saved launch setup. REST equivalent: `GET /v1/gpu/setups/{setup_id}`. Scope `gpu:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `setup_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "setup_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "setup_id"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_setups_save

Save a launch setup, or replace one by its ID (at most 50). REST equivalent: `POST /v1/gpu/setups`. Scope `gpu:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `setup_id` | `string` | no | Replace this setup. Omit to add one. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |
| `gpu` | `string` | yes |  | max length 100; pattern `\S` |
| `count` | `integer` | yes | 1, 2, 4 or 8. | ≥ 1; ≤ 8 |
| `vram` | `number` | yes |  | ≥ 0.001; ≤ 4096 |
| `location` | `string` | yes |  | max length 150; pattern `\S` |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `disk` | `integer` | yes | GB: 20, 50, 100, 200 or 500. | ≥ 20; ≤ 500 |
| `hours` | `number` | yes |  | ≥ 0.01; ≤ 168 |
| `image` | `string` | no | Container image (containers only). | max length 255 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "setup_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "Replace this setup. Omit to add one."
    },
    "name": {
      "type": "string",
      "pattern": "^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$",
      "maxLength": 48
    },
    "gpu": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 100
    },
    "count": {
      "type": "integer",
      "minimum": 1,
      "maximum": 8,
      "description": "1, 2, 4 or 8."
    },
    "vram": {
      "type": "number",
      "minimum": 0.001,
      "maximum": 4096
    },
    "location": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 150
    },
    "kind": {
      "type": "string",
      "enum": [
        "container",
        "vm"
      ]
    },
    "disk": {
      "type": "integer",
      "minimum": 20,
      "maximum": 500,
      "description": "GB: 20, 50, 100, 200 or 500."
    },
    "hours": {
      "type": "number",
      "minimum": 0.01,
      "maximum": 168
    },
    "image": {
      "type": "string",
      "maxLength": 255,
      "description": "Container image (containers only)."
    }
  },
  "required": [
    "name",
    "gpu",
    "count",
    "vram",
    "location",
    "kind",
    "disk",
    "hours"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_setups_delete

Delete a saved launch setup. REST equivalent: `DELETE /v1/gpu/setups/{setup_id}`. Scope `gpu:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `setup_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "setup_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "setup_id"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_ssh_key_set

Set the SSH public key installed on future launches (one OpenSSH Ed25519 key). REST equivalent: `PUT /v1/gpu/ssh-key`. Scope `gpu:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `public_key` | `string` | yes | The line from your .pub file, e.g. 'ssh-ed25519 AAAA... me@host'. | max length 400; pattern `^ssh-ed25519 ` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "public_key": {
      "type": "string",
      "pattern": "^ssh-ed25519 ",
      "maxLength": 400,
      "description": "The line from your .pub file, e.g. 'ssh-ed25519 AAAA... me@host'."
    }
  },
  "required": [
    "public_key"
  ],
  "additionalProperties": false
}
```

</details>

### gpu_ssh_key_remove

Remove the SSH key. REST equivalent: `DELETE /v1/gpu/ssh-key`. Scope `gpu:write`.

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

### billing_checkout

Start a credit top-up: returns a Stripe Checkout URL to pay at. REST equivalent: `POST /v1/billing/checkout`. Scope `billing:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `cents` | `integer` | yes | Amount in US cents, within the limits gpu.workspace.get shows (payments). | ≥ 50; ≤ 100000000 |
| `save` | `boolean` | no | Save the card for automatic top-ups. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "cents": {
      "type": "integer",
      "minimum": 50,
      "maximum": 100000000,
      "description": "Amount in US cents, within the limits gpu.workspace.get shows (payments)."
    },
    "save": {
      "type": "boolean",
      "description": "Save the card for automatic top-ups."
    }
  },
  "required": [
    "cents"
  ],
  "additionalProperties": false
}
```

</details>

### billing_card_setup

Save a card for usage and automatic top-ups: returns a Stripe Checkout URL. REST equivalent: `POST /v1/billing/card`. Scope `billing:write`.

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

### billing_card_remove

Remove the saved card (only when nothing is owed); turns automatic top-ups off. REST equivalent: `DELETE /v1/billing/card`. Scope `billing:write`.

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

### billing_auto_topup_set

Turn automatic top-ups on (charge the saved card when the balance falls below a threshold) or off. REST equivalent: `PUT /v1/billing/auto-topup`. Scope `billing:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `enabled` | `boolean` | yes |  |  |
| `threshold` | `integer` | no | enabled: top up when the balance falls below this many cents. | ≥ 100; ≤ 100000000 |
| `amount` | `integer` | no | enabled: cents to add each time. | ≥ 50; ≤ 100000000 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "enabled": {
      "type": "boolean"
    },
    "threshold": {
      "type": "integer",
      "minimum": 100,
      "maximum": 100000000,
      "description": "enabled: top up when the balance falls below this many cents."
    },
    "amount": {
      "type": "integer",
      "minimum": 50,
      "maximum": 100000000,
      "description": "enabled: cents to add each time."
    }
  },
  "required": [
    "enabled"
  ],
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

### byoc_services_list

Worker services, their machines and request counts. REST equivalent: `GET /v1/byoc/services`. Scope `byoc:read`.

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

### byoc_services_create

Create a worker service; its worker secrets are shown once. REST equivalent: `POST /v1/byoc/services`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 60; pattern `\S` |
| `native` | `boolean` | no | One native worker with no standby. |  |
| `approved` | `boolean` | yes | Must be true: approve worker access. |  |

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
    "native": {
      "type": "boolean",
      "description": "One native worker with no standby."
    },
    "approved": {
      "type": "boolean",
      "description": "Must be true: approve worker access."
    }
  },
  "required": [
    "name",
    "approved"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_services_remove

Remove a worker service with its machines and requests. REST equivalent: `DELETE /v1/byoc/services/{service_id}`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `service_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `approved` | `boolean` | yes | Must be true. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "service_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "approved": {
      "type": "boolean",
      "description": "Must be true."
    }
  },
  "required": [
    "service_id",
    "approved"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_requests_submit

Submit a request (JSON up to 8 KiB) to a worker service and wait up to 28 s for its result. REST equivalent: `POST /v1/byoc/services/{service_id}/requests`. Scope `byoc:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `service_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `request_id` | `string` | yes | A new UUID; resubmitting it returns the same request. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `input` | `map` | yes | The request your worker receives. |  |
| `retry_safe` | `boolean` | yes | Must be true: the work is safe to repeat. |  |
| `wait_seconds` | `integer` | no |  | ≥ 0; ≤ 28 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "service_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "request_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID; resubmitting it returns the same request."
    },
    "input": {
      "type": "object",
      "description": "The request your worker receives."
    },
    "retry_safe": {
      "type": "boolean",
      "description": "Must be true: the work is safe to repeat."
    },
    "wait_seconds": {
      "type": "integer",
      "minimum": 0,
      "maximum": 28
    }
  },
  "required": [
    "service_id",
    "request_id",
    "input",
    "retry_safe"
  ],
  "additionalProperties": false
}
```

</details>

### byoc_requests_get

A request's state and result, waiting up to 28 s while it runs. REST equivalent: `GET /v1/byoc/services/{service_id}/requests/{request_id}`. Scope `byoc:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `service_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `request_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `wait_seconds` | `integer` | no |  | ≥ 0; ≤ 28 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "service_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "request_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "wait_seconds": {
      "type": "integer",
      "minimum": 0,
      "maximum": 28
    }
  },
  "required": [
    "service_id",
    "request_id"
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

### market_board_get

The public market board: live anonymous requests and offers. REST equivalent: `GET /v1/market/board`. Scope `market:read`.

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

### market_desk_get

This desk's listings, matches, saved searches, deals and introductions (keys work). REST equivalent: `GET /v1/market/desk`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `partial_searches` | `boolean` | no | Include saved searches with only some terms. |  |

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
    "partial_searches": {
      "type": "boolean",
      "description": "Include saved searches with only some terms."
    }
  },
  "required": [
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_searches_stop

Stop a saved search. REST equivalent: `POST /v1/market/searches/{search_id}/stop`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `search_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "search_id": {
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
    "search_id",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_listings_publish

Publish a listing: a dedicated-GPU request (buyer) or offer (seller). REST equivalent: `POST /v1/market/listings`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `listing_id` | `string` | yes | A new UUID for the listing; reuse it when retrying. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `specs` | `map` | yes | Terms as the desk's form sends them: kind 'gpu', model, quantity (or minQuantity/maxQuantity), weeks, region, rate (or quoteOnRequest), optional startDate, city, site, deployment; sellers may add priceOptions [{weeks, prepay, rate}]. |  |
| `board` | `boolean` | no | Also show it on the public board. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "listing_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID for the listing; reuse it when retrying."
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "specs": {
      "type": "object",
      "description": "Terms as the desk's form sends them: kind 'gpu', model, quantity (or minQuantity/maxQuantity), weeks, region, rate (or quoteOnRequest), optional startDate, city, site, deployment; sellers may add priceOptions [{weeks, prepay, rate}]."
    },
    "board": {
      "type": "boolean",
      "description": "Also show it on the public board."
    }
  },
  "required": [
    "listing_id",
    "side",
    "specs"
  ],
  "additionalProperties": false
}
```

</details>

### market_listings_withdraw

Withdraw one of your listings. REST equivalent: `POST /v1/market/listings/{listing_id}/withdraw`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `listing_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "listing_id": {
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
    "listing_id",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_intros_request

Ask for a private introduction between a buyer request and a seller offer (one of them yours). REST equivalent: `POST /v1/market/intros`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `request_listing_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `offer_listing_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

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
    "request_listing_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "offer_listing_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "side",
    "request_listing_id",
    "offer_listing_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_intros_decide

Accept or decline an introduction someone asked you for. REST equivalent: `POST /v1/market/intros/decision`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `state` | `string` | yes |  | one of `accepted`, `declined` |
| `request_listing_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `offer_listing_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `legacy_id` | `string` | no | Older introductions (sellers): their ID instead of the two listings. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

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
    "state": {
      "type": "string",
      "enum": [
        "accepted",
        "declined"
      ]
    },
    "request_listing_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "offer_listing_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "legacy_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "Older introductions (sellers): their ID instead of the two listings."
    }
  },
  "required": [
    "side",
    "state"
  ],
  "additionalProperties": false
}
```

</details>

### market_channel_listings_respond

Respond to a listing posted in a chat channel (asks its author for an introduction). REST equivalent: `POST /v1/market/channel-listings/{listing_ref}/respond`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `listing_ref` (path) | `string` | yes | L-... as the desk shows it. | max length 18; pattern `^L-[0-9A-F]{16}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "listing_ref": {
      "type": "string",
      "pattern": "^L-[0-9A-F]{16}$",
      "maxLength": 18,
      "description": "L-... as the desk shows it."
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
    "listing_ref",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_channel_listings_decide

Accept or decline a response to your channel listing. REST equivalent: `POST /v1/market/channel-listings/responses/{ref}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 32; pattern `^[a-f0-9]{32}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `state` | `string` | yes |  | one of `accepted`, `declined` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "^[a-f0-9]{32}$",
      "maxLength": 32
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "state": {
      "type": "string",
      "enum": [
        "accepted",
        "declined"
      ]
    }
  },
  "required": [
    "ref",
    "side",
    "state"
  ],
  "additionalProperties": false
}
```

</details>

### market_desk_message

Send the desk agent a deal message: capture, search or a deal action, as typed on the desk. REST equivalent: `POST /v1/market/desk/messages`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message_id` | `string` | yes | A new UUID; resending it is a no-op. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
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
    "message_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID; resending it is a no-op."
    },
    "message": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 1500
    }
  },
  "required": [
    "side",
    "message_id",
    "message"
  ],
  "additionalProperties": false
}
```

</details>

### market_brokerage_get

Agent brokerage desk: your mandates, negotiations, Deal Terms status, fees and statement (keys work). REST equivalent: `GET /v1/market/brokerage`. Scope `market:read`.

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

### market_terms_accept

Accept the current agent brokerage Deal Terms. REST equivalent: `POST /v1/market/terms`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `version` | `string` | yes | The Deal Terms version market.brokerage.get shows. | max length 40 |
| `agree` | `boolean` | yes | Must be true. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "version": {
      "type": "string",
      "maxLength": 40,
      "description": "The Deal Terms version market.brokerage.get shows."
    },
    "agree": {
      "type": "boolean",
      "description": "Must be true."
    }
  },
  "required": [
    "version",
    "agree"
  ],
  "additionalProperties": false
}
```

</details>

### market_mandates_pause

Pause a mandate (keys work). REST equivalent: `POST /v1/market/mandates/{mandate_id}/pause`. Scope `market:write`.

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

### market_mandates_resume

Resume a paused mandate (keys work). REST equivalent: `POST /v1/market/mandates/{mandate_id}/resume`. Scope `market:write`.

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

### market_invoices_pay

Pay an open brokerage fee invoice: returns a Stripe Checkout URL. REST equivalent: `POST /v1/market/invoices/pay`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `seq` | `integer` | yes |  | ≥ 0; ≤ 1000000 |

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
    "seq": {
      "type": "integer",
      "minimum": 0,
      "maximum": 1000000
    }
  },
  "required": [
    "thread_id",
    "seq"
  ],
  "additionalProperties": false
}
```

</details>

### market_profile_get

Your contact profile (organization, phone, Telegram), shown to accepted introductions. REST equivalent: `GET /v1/market/profile`. Scope `market:read`.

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

### market_profile_update

Update your contact profile. REST equivalent: `PUT /v1/market/profile`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `revision` | `integer` | yes | The revision market.profile.get shows. | ≥ 0; ≤ 9007199254740991 |
| `organization` | `string` | yes |  | max length 120 |
| `phone` | `string` | yes | '' or a phone number. | max length 48 |
| `telegram` | `string` | yes | '' or a Telegram username. | max length 33 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "revision": {
      "type": "integer",
      "minimum": 0,
      "maximum": 9007199254740991,
      "description": "The revision market.profile.get shows."
    },
    "organization": {
      "type": "string",
      "maxLength": 120
    },
    "phone": {
      "type": "string",
      "maxLength": 48,
      "description": "'' or a phone number."
    },
    "telegram": {
      "type": "string",
      "maxLength": 33,
      "description": "'' or a Telegram username."
    }
  },
  "required": [
    "revision",
    "organization",
    "phone",
    "telegram"
  ],
  "additionalProperties": false
}
```

</details>

### market_profile_reputation

Your ratings from introductions. REST equivalent: `GET /v1/market/profile/reputation`. Scope `market:read`.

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

### market_profile_sharing_get

The public link to your anonymous profile, if shared. REST equivalent: `GET /v1/market/profile/sharing`. Scope `market:read`.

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

### market_profile_sharing_set

Share or unshare your anonymous public profile. REST equivalent: `PUT /v1/market/profile/sharing`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `visible` | `boolean` | yes |  |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "visible": {
      "type": "boolean"
    }
  },
  "required": [
    "visible"
  ],
  "additionalProperties": false
}
```

</details>

### market_contacts_get

An accepted introduction's contact card. REST equivalent: `GET /v1/market/contacts/{ref}`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes | The introduction reference the desk shows. | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 160,
      "description": "The introduction reference the desk shows."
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
    "ref",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_deal_sources_list

This desk's connected deal sources (spreadsheets, CRMs, channels, tenders; keys work). REST equivalent: `GET /v1/market/deal-sources`. Scope `market:read`.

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

### market_deal_sources_search

Search this desk's deal sources and public posts for a brief (keys work). REST equivalent: `POST /v1/market/deal-sources/search`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `brief` | `map` | no | Optional terms: model, quantity, weeks, region, rate. |  |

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
    "brief": {
      "type": "object",
      "description": "Optional terms: model, quantity, weeks, region, rate."
    }
  },
  "required": [
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_deal_sources_add

Connect a deal source (keys work). REST equivalent: `POST /v1/market/deal-sources`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` | `string` | yes | A new UUID. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `kind` | `string` | yes |  | one of `sheets`, `airtable`, `csv`, `inbox`, `slackChannel`, `discordChannel`, `hubspot`, `salesforce`, `portfolio`, `ted`, `sam`, `xPost`, `linkedin`, `discord` |
| `label` | `string` | yes |  | max length 80; pattern `\S` |
| `value` | `string` | no | The source URL or ID, as the kind needs. | max length 2048 |
| `market_side` | `string` | no | Which side the source lists. | one of `buyer`, `seller` |
| `token` | `string` | no | Access token, where the kind needs one (stored encrypted). | max length 4096 |
| `content` | `string` | no | Pasted post text (linkedin, discord, xPost). | max length 1200 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "source_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID."
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "kind": {
      "type": "string",
      "enum": [
        "sheets",
        "airtable",
        "csv",
        "inbox",
        "slackChannel",
        "discordChannel",
        "hubspot",
        "salesforce",
        "portfolio",
        "ted",
        "sam",
        "xPost",
        "linkedin",
        "discord"
      ]
    },
    "label": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 80
    },
    "value": {
      "type": "string",
      "maxLength": 2048,
      "description": "The source URL or ID, as the kind needs."
    },
    "market_side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "Which side the source lists."
    },
    "token": {
      "type": "string",
      "maxLength": 4096,
      "description": "Access token, where the kind needs one (stored encrypted)."
    },
    "content": {
      "type": "string",
      "maxLength": 1200,
      "description": "Pasted post text (linkedin, discord, xPost)."
    }
  },
  "required": [
    "source_id",
    "side",
    "kind",
    "label"
  ],
  "additionalProperties": false
}
```

</details>

### market_deal_sources_refresh

Pull a deal source again (keys work). REST equivalent: `POST /v1/market/deal-sources/{source_id}/refresh`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 1000000000 |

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
    }
  },
  "required": [
    "source_id",
    "side",
    "revision"
  ],
  "additionalProperties": false
}
```

</details>

### market_deal_sources_remove

Disconnect a deal source (keys work). REST equivalent: `DELETE /v1/market/deal-sources/{source_id}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 1000000000 |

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
    }
  },
  "required": [
    "source_id",
    "side",
    "revision"
  ],
  "additionalProperties": false
}
```

</details>

### market_team_get

Your Market teams, invitations, members, shared deals and captured chats. REST equivalent: `GET /v1/market/team`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `team` | `string` | no | Show this team in detail. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "team": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "Show this team in detail."
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_team_manage

Manage Market teams: create, invite, accept, decline, remove, leave, share and capture settings. REST equivalent: `POST /v1/market/team/actions`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` | `string` | yes |  | one of `create`, `accept`, `decline`, `invite`, `remove`, `leave`, `share`, `unshare`, `automatic`, `whatsapp`, `capture-inbox`, `update-capture`, `import-history` |
| `team` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `id` | `string` | no | accept, decline, remove: the membership; unshare: the share; update-capture: the capture. | max length 80 |
| `name` | `string` | no |  | max length 80 |
| `email` | `string` | no | invite: the teammate. | max length 254 |
| `enabled` | `boolean` | no |  |  |
| `side` | `string` | no | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `phone` | `string` | no | whatsapp: your number in E.164. | max length 16; pattern `^\+[1-9][0-9]{6,14}$` |
| `kind` | `string` | no |  | one of `deal`, `listing` |
| `ref` | `string` | no |  | max length 80 |
| `terms` | `map` | no | share: the terms as market.team.get shows them. |  |
| `follow_changes` | `boolean` | no |  |  |
| `stage` | `string` | no |  | one of `New`, `Qualifying`, `Negotiating`, `Won`, `Lost` |
| `cost_rate` | `number` | no |  | ≥ 0; ≤ 100000 |
| `sell_rate` | `number` | no |  | ≥ 0; ≤ 100000 |
| `revision` | `integer` | no |  | ≥ 0; ≤ 9007199254740991 |
| `rows` | `array<map>` | no | import-history: captured chat rows. | max 25 items |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "action": {
      "type": "string",
      "enum": [
        "create",
        "accept",
        "decline",
        "invite",
        "remove",
        "leave",
        "share",
        "unshare",
        "automatic",
        "whatsapp",
        "capture-inbox",
        "update-capture",
        "import-history"
      ]
    },
    "team": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "id": {
      "type": "string",
      "maxLength": 80,
      "description": "accept, decline, remove: the membership; unshare: the share; update-capture: the capture."
    },
    "name": {
      "type": "string",
      "maxLength": 80
    },
    "email": {
      "type": "string",
      "maxLength": 254,
      "description": "invite: the teammate."
    },
    "enabled": {
      "type": "boolean"
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "phone": {
      "type": "string",
      "pattern": "^\\+[1-9][0-9]{6,14}$",
      "maxLength": 16,
      "description": "whatsapp: your number in E.164."
    },
    "kind": {
      "type": "string",
      "enum": [
        "deal",
        "listing"
      ]
    },
    "ref": {
      "type": "string",
      "maxLength": 80
    },
    "terms": {
      "type": "object",
      "description": "share: the terms as market.team.get shows them."
    },
    "follow_changes": {
      "type": "boolean"
    },
    "stage": {
      "type": "string",
      "enum": [
        "New",
        "Qualifying",
        "Negotiating",
        "Won",
        "Lost"
      ]
    },
    "cost_rate": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000
    },
    "sell_rate": {
      "type": "number",
      "minimum": 0,
      "maximum": 100000
    },
    "revision": {
      "type": "integer",
      "minimum": 0,
      "maximum": 9007199254740991
    },
    "rows": {
      "type": "array",
      "maxItems": 25,
      "items": {
        "type": "object"
      },
      "description": "import-history: captured chat rows."
    }
  },
  "required": [
    "action"
  ],
  "additionalProperties": false
}
```

</details>

### market_outcomes_list

Your introductions with their outcomes, ratings and notes. REST equivalent: `GET /v1/market/outcomes`. Scope `market:read`.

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

### market_outcomes_record

Record how an introduction went. REST equivalent: `PUT /v1/market/outcomes/{ref}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 9007199254740991 |
| `outcome` | `string` | yes |  | one of `discussing`, `agreed`, `completed`, `passed` |
| `rating` | `integer` | no |  | ≥ 1; ≤ 5 |
| `note` | `string` | no |  | max length 1000 |
| `shared` | `boolean` | no | Share the rating (needs a rating). |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 160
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
      "maximum": 9007199254740991
    },
    "outcome": {
      "type": "string",
      "enum": [
        "discussing",
        "agreed",
        "completed",
        "passed"
      ]
    },
    "rating": {
      "type": "integer",
      "minimum": 1,
      "maximum": 5
    },
    "note": {
      "type": "string",
      "maxLength": 1000
    },
    "shared": {
      "type": "boolean",
      "description": "Share the rating (needs a rating)."
    }
  },
  "required": [
    "ref",
    "side",
    "revision",
    "outcome"
  ],
  "additionalProperties": false
}
```

</details>

### market_intro_messages_list

Messages with the other party of an accepted introduction. REST equivalent: `GET /v1/market/outcomes/{ref}/messages`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `before` | `integer` | no |  | ≥ 1; ≤ 9007199254740991 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 160
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "before": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    }
  },
  "required": [
    "ref",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_intro_messages_send

Send a message to the other party of an accepted introduction. REST equivalent: `POST /v1/market/outcomes/{ref}/messages`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message_id` | `string` | yes | A new UUID. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `body` | `string` | yes |  | max length 1500; pattern `\S` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 160
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "message_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "A new UUID."
    },
    "body": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 1500
    }
  },
  "required": [
    "ref",
    "side",
    "message_id",
    "body"
  ],
  "additionalProperties": false
}
```

</details>

### market_intros_slack

Open a shared Slack channel with an accepted introduction (both desks paired to Slack). REST equivalent: `POST /v1/market/outcomes/{ref}/slack`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "ref": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 160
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
    "ref",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_infrastructure_get

The infrastructure market (hardware, colocation, other): board, your listings and introductions. REST equivalent: `GET /v1/market/infrastructure`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `category` | `string` | yes |  | one of `hardware`, `colocation`, `other` |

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
    "category": {
      "type": "string",
      "enum": [
        "hardware",
        "colocation",
        "other"
      ]
    }
  },
  "required": [
    "side",
    "category"
  ],
  "additionalProperties": false
}
```

</details>

### market_infrastructure_manage

Draft, publish or withdraw an infrastructure listing; request, accept, decline or cancel an introduction. REST equivalent: `POST /v1/market/infrastructure/{action}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` (path) | `string` | yes |  | one of `draft`, `publish`, `withdraw`, `connect`, `accept`, `decline`, `cancel` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `category` | `string` | yes |  | one of `hardware`, `colocation`, `other` |
| `id` | `string` | no | draft/publish/withdraw: the listing (a new UUID to add one); connect: a new introduction UUID; accept/decline/cancel: the introduction. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `revision` | `integer` | no | draft/publish/withdraw: 0 for a new listing, else its revision. | ≥ 0; ≤ 9007199254740991 |
| `specs` | `map` | no | draft/publish: resource, quantity, months, region, priceCents, basis, details and the category fields. |  |
| `ceiling_cents` | `integer` | no |  | ≥ 1; ≤ 100000000000 |
| `ceiling_basis` | `string` | no |  | max length 40 |
| `ceiling_team` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `listing_id` | `string` | no | connect: the listing. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "action": {
      "type": "string",
      "enum": [
        "draft",
        "publish",
        "withdraw",
        "connect",
        "accept",
        "decline",
        "cancel"
      ]
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "category": {
      "type": "string",
      "enum": [
        "hardware",
        "colocation",
        "other"
      ]
    },
    "id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "draft/publish/withdraw: the listing (a new UUID to add one); connect: a new introduction UUID; accept/decline/cancel: the introduction."
    },
    "revision": {
      "type": "integer",
      "minimum": 0,
      "maximum": 9007199254740991,
      "description": "draft/publish/withdraw: 0 for a new listing, else its revision."
    },
    "specs": {
      "type": "object",
      "description": "draft/publish: resource, quantity, months, region, priceCents, basis, details and the category fields."
    },
    "ceiling_cents": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100000000000
    },
    "ceiling_basis": {
      "type": "string",
      "maxLength": 40
    },
    "ceiling_team": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "listing_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "connect: the listing."
    }
  },
  "required": [
    "action",
    "side",
    "category"
  ],
  "additionalProperties": false
}
```

</details>

### market_weeks_list

Weekly node reservations: open windows and your reservations. REST equivalent: `GET /v1/market/weeks`. Scope `market:read`.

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

### market_weeks_calendar

A weekly window's free nodes per week. REST equivalent: `GET /v1/market/weeks/{window_id}/calendar`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `window_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "window_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "window_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_weeks_manage

Weekly reservations: sellers publish, close, accept or decline; buyers request, withdraw or release. REST equivalent: `POST /v1/market/weeks/{action}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` (path) | `string` | yes |  | one of `publish`, `request`, `close`, `accept`, `decline`, `withdraw`, `release` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `id` | `string` | yes | publish/request: a new UUID; otherwise the window or reservation. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `window_id` | `string` | no | request: the window. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `pool` | `string` | no |  | max length 64 |
| `delivery` | `string` | no |  | max length 400 |
| `gpus_per_node` | `integer` | no |  | ≥ 1; ≤ 128 |
| `nodes` | `integer` | no |  | ≥ 1; ≤ 10000 |
| `cents_per_node_week` | `integer` | no |  | ≥ 1; ≤ 100000000 |
| `first_week` | `string` | no | A Monday, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |
| `last_week` | `string` | no | A Monday, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "action": {
      "type": "string",
      "enum": [
        "publish",
        "request",
        "close",
        "accept",
        "decline",
        "withdraw",
        "release"
      ]
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "publish/request: a new UUID; otherwise the window or reservation."
    },
    "window_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36,
      "description": "request: the window."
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
    "pool": {
      "type": "string",
      "maxLength": 64
    },
    "delivery": {
      "type": "string",
      "maxLength": 400
    },
    "gpus_per_node": {
      "type": "integer",
      "minimum": 1,
      "maximum": 128
    },
    "nodes": {
      "type": "integer",
      "minimum": 1,
      "maximum": 10000
    },
    "cents_per_node_week": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100000000
    },
    "first_week": {
      "type": "string",
      "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
      "maxLength": 10,
      "description": "A Monday, YYYY-MM-DD."
    },
    "last_week": {
      "type": "string",
      "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
      "maxLength": 10,
      "description": "A Monday, YYYY-MM-DD."
    }
  },
  "required": [
    "action",
    "side",
    "id"
  ],
  "additionalProperties": false
}
```

</details>

### market_channels_get

This desk's chat channels (Slack, Telegram, WhatsApp, X, email), delivery and schedule (keys work). REST equivalent: `GET /v1/market/channels`. Scope `market:read`.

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

### market_channels_manage

Chat channels: get a pairing code, unlink, disconnect, mute, unmute, set the delivery channel or the schedule. REST equivalent: `POST /v1/market/channels/{action}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` (path) | `string` | yes |  | one of `code`, `unlink`, `disconnect`, `mute`, `unmute`, `destination`, `schedule` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `provider` | `string` | no |  | one of `slack`, `telegram`, `whatsapp`, `x`, `email` |
| `digest` | `boolean` | no |  |  |
| `expiry` | `boolean` | no |  |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "action": {
      "type": "string",
      "enum": [
        "code",
        "unlink",
        "disconnect",
        "mute",
        "unmute",
        "destination",
        "schedule"
      ]
    },
    "side": {
      "type": "string",
      "enum": [
        "buyer",
        "seller"
      ],
      "description": "The desk: 'buyer' or 'seller'."
    },
    "provider": {
      "type": "string",
      "enum": [
        "slack",
        "telegram",
        "whatsapp",
        "x",
        "email"
      ]
    },
    "digest": {
      "type": "boolean"
    },
    "expiry": {
      "type": "boolean"
    }
  },
  "required": [
    "action",
    "side"
  ],
  "additionalProperties": false
}
```

</details>

### market_agent_grants_list

Agent connections (nds_ tokens for the Market's own MCP server). REST equivalent: `GET /v1/market/agent-grants`. Scope `market:read`.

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

### market_agent_grants_create

Create an agent connection token for the Market MCP server; shown once, 30 days. REST equivalent: `POST /v1/market/agent-grants`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `label` | `string` | yes |  | max length 60; pattern `\S` |
| `access` | `string` | yes |  | one of `read`, `write` |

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
    "access": {
      "type": "string",
      "enum": [
        "read",
        "write"
      ]
    }
  },
  "required": [
    "label",
    "access"
  ],
  "additionalProperties": false
}
```

</details>

### market_agent_grants_update

Change an agent connection's access. REST equivalent: `PUT /v1/market/agent-grants/{grant_id}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `grant_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `access` | `string` | yes |  | one of `read`, `write` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "grant_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    },
    "access": {
      "type": "string",
      "enum": [
        "read",
        "write"
      ]
    }
  },
  "required": [
    "grant_id",
    "access"
  ],
  "additionalProperties": false
}
```

</details>

### market_agent_grants_revoke

Revoke an agent connection. REST equivalent: `DELETE /v1/market/agent-grants/{grant_id}`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `grant_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "grant_id": {
      "type": "string",
      "pattern": "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "maxLength": 36
    }
  },
  "required": [
    "grant_id"
  ],
  "additionalProperties": false
}
```

</details>

### market_account_get

Your Market account: devices and linked X account; or one page of a data export. REST equivalent: `GET /v1/market/account`. Scope `market:read`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `export` | `string` | no |  | one of `sections`, `profile`, `listings`, `channelListings`, `deals`, `searches`, `memory`, `outcomes`, `messages`, `mailbox`, `devices` |
| `cursor` | `integer` | no |  | ≥ 0; ≤ 9007199254740991 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "export": {
      "type": "string",
      "enum": [
        "sections",
        "profile",
        "listings",
        "channelListings",
        "deals",
        "searches",
        "memory",
        "outcomes",
        "messages",
        "mailbox",
        "devices"
      ]
    },
    "cursor": {
      "type": "integer",
      "minimum": 0,
      "maximum": 9007199254740991
    }
  },
  "required": [],
  "additionalProperties": false
}
```

</details>

### market_account_manage

Unlink X, sign out every device and agent, or close the Market account (confirm 'CLOSE'). REST equivalent: `POST /v1/market/account/actions`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` | `string` | yes |  | one of `unlink-x`, `logout-all`, `close` |
| `confirm` | `string` | no | close: exactly 'CLOSE'. | max length 5 |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "action": {
      "type": "string",
      "enum": [
        "unlink-x",
        "logout-all",
        "close"
      ]
    },
    "confirm": {
      "type": "string",
      "maxLength": 5,
      "description": "close: exactly 'CLOSE'."
    }
  },
  "required": [
    "action"
  ],
  "additionalProperties": false
}
```

</details>

### market_screening_status

Counterparty screening list status (US Consolidated Screening List; keys work). REST equivalent: `GET /v1/market/screening`. Scope `market:read`.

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

### market_screening_check

Screen a counterparty name against the Consolidated Screening List (keys work). REST equivalent: `POST /v1/market/screening`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 400; pattern `\S` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 400
    }
  },
  "required": [
    "name"
  ],
  "additionalProperties": false
}
```

</details>

### market_chat_briefs_open

Review or save a brief captured from a chat link (keys work). REST equivalent: `POST /v1/market/chat-briefs`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `token` | `string` | yes |  | max length 64; pattern `^[a-f0-9]{64}$` |
| `action` | `string` | yes |  | one of `review`, `save` |
| `sync` | `boolean` | no | save: also follow the chat as a source. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "token": {
      "type": "string",
      "pattern": "^[a-f0-9]{64}$",
      "maxLength": 64
    },
    "action": {
      "type": "string",
      "enum": [
        "review",
        "save"
      ]
    },
    "sync": {
      "type": "boolean",
      "description": "save: also follow the chat as a source."
    }
  },
  "required": [
    "token",
    "action"
  ],
  "additionalProperties": false
}
```

</details>

### market_broker_ask

One turn with the Market sourcing agent: it searches listings and sources for your brief (keys work). REST equivalent: `POST /v1/market/broker`. Scope `market:write`.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message` | `string` | yes |  | max length 1500; pattern `\S` |
| `history` | `array<array<string>>` | no | Earlier turns as ['user' \| 'agent', text]. | max 8 items |
| `brief` | `map` | no | Terms so far: model, quantity, weeks, region, rate, startDate. |  |
| `explicit_selection` | `boolean` | no |  |  |
| `selected` | `string` | no |  | max length 36 |
| `results` | `array<string>` | no |  | max 8 items |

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
    },
    "history": {
      "type": "array",
      "maxItems": 8,
      "items": {
        "type": "array",
        "maxItems": 2,
        "items": {
          "type": "string",
          "maxLength": 900
        }
      },
      "description": "Earlier turns as ['user' | 'agent', text]."
    },
    "brief": {
      "type": "object",
      "description": "Terms so far: model, quantity, weeks, region, rate, startDate."
    },
    "explicit_selection": {
      "type": "boolean"
    },
    "selected": {
      "type": "string",
      "maxLength": 36
    },
    "results": {
      "type": "array",
      "maxItems": 8,
      "items": {
        "type": "string",
        "maxLength": 36
      }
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

## Helix (verified kernels)

### helix_verify

Check a Helix kernel's contracts with Z3 and report each clause (VERIFIED, CHECKED or UNSUPPORTED). REST equivalent: `POST /v1/helix/verify`. Scope `sandbox:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source` | `string` | yes | The Helix program (.hx source). | max length 262144; pattern `\S` |
| `entry` | `string` | no | A function to call after the program: appends print(entry(args)). | max length 64; pattern `^[A-Za-z_][A-Za-z0-9_]{0,63}$` |
| `args` | `string` | no | Helix arguments for entry, one line, e.g. '[1.0, 2.0], [3.0, 4.0], 2'. | max length 65536; pattern `^[^\r\n]*$` |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "source": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 262144,
      "description": "The Helix program (.hx source)."
    },
    "entry": {
      "type": "string",
      "pattern": "^[A-Za-z_][A-Za-z0-9_]{0,63}$",
      "maxLength": 64,
      "description": "A function to call after the program: appends print(entry(args))."
    },
    "args": {
      "type": "string",
      "pattern": "^[^\\r\\n]*$",
      "maxLength": 65536,
      "description": "Helix arguments for entry, one line, e.g. '[1.0, 2.0], [3.0, 4.0], 2'."
    }
  },
  "required": [
    "source"
  ],
  "additionalProperties": false
}
```

</details>

### helix_run

Verify a Helix kernel, then run it and return its stdout, stderr and exit code; refused before any run if a call may break a contract. REST equivalent: `POST /v1/helix/run`. Scope `sandbox:write`, billed.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source` | `string` | yes | The Helix program (.hx source). | max length 262144; pattern `\S` |
| `entry` | `string` | no | A function to call after the program: appends print(entry(args)). | max length 64; pattern `^[A-Za-z_][A-Za-z0-9_]{0,63}$` |
| `args` | `string` | no | Helix arguments for entry, one line, e.g. '[1.0, 2.0], [3.0, 4.0], 2'. | max length 65536; pattern `^[^\r\n]*$` |
| `engine` | `string` | no | 'eval' (the evaluator, default) or 'vm' (the bytecode VM). | one of `eval`, `vm` |
| `max_steps` | `integer` | no | Step budget for the run (helix default 50000000). | ≥ 1; ≤ 10000000000 |
| `timeout_seconds` | `integer` | no | Stop the run after this long. Default 30. | ≥ 1; ≤ 50 |
| `allow_checked` | `boolean` | no | Run even when Z3 found a counterexample to a call's requires clause; the runtime check stays on. |  |

<details><summary>inputSchema</summary>

```json
{
  "type": "object",
  "properties": {
    "source": {
      "type": "string",
      "pattern": "\\S",
      "maxLength": 262144,
      "description": "The Helix program (.hx source)."
    },
    "entry": {
      "type": "string",
      "pattern": "^[A-Za-z_][A-Za-z0-9_]{0,63}$",
      "maxLength": 64,
      "description": "A function to call after the program: appends print(entry(args))."
    },
    "args": {
      "type": "string",
      "pattern": "^[^\\r\\n]*$",
      "maxLength": 65536,
      "description": "Helix arguments for entry, one line, e.g. '[1.0, 2.0], [3.0, 4.0], 2'."
    },
    "engine": {
      "type": "string",
      "enum": [
        "eval",
        "vm"
      ],
      "description": "'eval' (the evaluator, default) or 'vm' (the bytecode VM)."
    },
    "max_steps": {
      "type": "integer",
      "minimum": 1,
      "maximum": 10000000000,
      "description": "Step budget for the run (helix default 50000000)."
    },
    "timeout_seconds": {
      "type": "integer",
      "minimum": 1,
      "maximum": 50,
      "description": "Stop the run after this long. Default 30."
    },
    "allow_checked": {
      "type": "boolean",
      "description": "Run even when Z3 found a counterexample to a call's requires clause; the runtime check stays on."
    }
  },
  "required": [
    "source"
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
