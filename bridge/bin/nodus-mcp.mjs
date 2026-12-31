#!/usr/bin/env node
// nodus-mcp: a stdio bridge to the Nodus Remote MCP server, for MCP clients that only start local stdio servers.
// It reads newline-delimited JSON-RPC from stdin, POSTs each message to the remote endpoint (Streamable HTTP) with
// your API key, and writes every JSON-RPC answer to stdout, one per line. Logs go to stderr only. No dependencies.
//
//   NODUS_API_KEY  your Nodus API key (required)
//   NODUS_MCP_URL  the remote endpoint (default https://api.nodus-compute.ai/mcp)
//   NODUS_MCP_DEBUG=1  log each request's method and HTTP status to stderr

import { createInterface } from 'node:readline';

const VERSION = '2.0.1';
const DEFAULT_URL = 'https://api.nodus-compute.ai/mcp';
const REQUEST_TIMEOUT_MS = 15 * 60 * 1000; // run_command may wait up to 10 minutes

const arg = process.argv[2];
if (arg === '--version' || arg === '-v') {
  process.stdout.write(`${VERSION}\n`);
  process.exit(0);
}
if (arg === '--help' || arg === '-h') {
  process.stdout.write(`nodus-mcp ${VERSION}: stdio bridge to the Nodus Remote MCP server

Usage: NODUS_API_KEY=<key> nodus-mcp

Environment:
  NODUS_API_KEY      your Nodus API key (required)
  NODUS_MCP_URL      remote endpoint (default ${DEFAULT_URL})
  NODUS_MCP_DEBUG=1  log each request's method and HTTP status to stderr

Docs: https://github.com/nodus-compute/mcp
`);
  process.exit(0);
}

const apiKey = (process.env.NODUS_API_KEY || '').trim();
const endpoint = process.env.NODUS_MCP_URL || DEFAULT_URL;
const debug = process.env.NODUS_MCP_DEBUG === '1';
const log = (...a) => process.stderr.write(`[nodus-mcp] ${a.join(' ')}\n`);

let url;
try {
  url = new URL(endpoint);
  if (url.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) throw new Error('not https');
} catch {
  log(`NODUS_MCP_URL must be an https:// URL (got ${JSON.stringify(endpoint)})`);
  process.exit(2);
}
if (!apiKey) log('NODUS_API_KEY is not set; every request will fail until it is. Create a key at https://console.nodus-compute.ai/keys');

// Session state the Streamable HTTP transport asks clients to echo back.
let sessionId = null;
let protocolVersion = null;

const write = msg => process.stdout.write(JSON.stringify(msg) + '\n');
const hasId = m => m && typeof m === 'object' && !Array.isArray(m) && 'method' in m && m.id !== undefined && m.id !== null;
const rpcError = (id, code, message, data) => ({ jsonrpc: '2.0', id, error: { code, message, ...(data ? { data } : {}) } });

// Answer every request in `msg` (a message or a batch) with the same error, so the client never waits forever.
function failAll(msg, code, message, data) {
  for (const m of Array.isArray(msg) ? msg : [msg]) if (hasId(m)) write(rpcError(m.id, code, message, data));
}

// Write one JSON-RPC answer, or a batch answer as one array (JSON-RPC 2.0), remembering the negotiated protocol version.
function emit(value) {
  for (const m of Array.isArray(value) ? value : [value]) {
    if (m && m.result && typeof m.result.protocolVersion === 'string') protocolVersion = m.result.protocolVersion;
  }
  if (value && typeof value === 'object') write(value);
}

// Parse a text/event-stream body: each event's data lines form one JSON-RPC message.
function emitSse(text) {
  for (const block of text.split(/\r?\n\r?\n/)) {
    const data = block.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5).replace(/^ /, '')).join('\n');
    if (!data) continue;
    try { emit(JSON.parse(data)); } catch { log('ignored a non-JSON event from the server'); }
  }
}

async function forward(msg) {
  const method = Array.isArray(msg) ? `batch(${msg.length})` : msg?.method ?? 'response';
  if (!apiKey) {
    failAll(msg, -32001, 'NODUS_API_KEY is not set. Create a key at https://console.nodus-compute.ai/keys and set it in this server\'s environment.');
    return;
  }
  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    authorization: `Bearer ${apiKey}`,
    'user-agent': `nodus-mcp-bridge/${VERSION}`,
  };
  if (sessionId) headers['mcp-session-id'] = sessionId;
  if (protocolVersion) headers['mcp-protocol-version'] = protocolVersion;
  let res, text;
  try {
    res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(msg), signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    text = await res.text();
  } catch (e) {
    log(`${method}: network error: ${e?.message || e}`);
    failAll(msg, -32002, `Could not reach the Nodus MCP server: ${e?.message || e}`);
    return;
  }
  if (debug) log(`${method} -> HTTP ${res.status}`);
  const sid = res.headers.get('mcp-session-id');
  if (sid) sessionId = sid;
  if (res.status === 202 || (res.ok && !text)) return;
  const type = res.headers.get('content-type') || '';
  if (res.ok && type.includes('text/event-stream')) return emitSse(text);
  let body = null;
  try { body = JSON.parse(text); } catch {}
  // A JSON-RPC answer (including JSON-RPC errors such as parse errors) is passed through as is.
  if (body && (Array.isArray(body) || body.jsonrpc === '2.0')) return emit(body);
  // Anything else is an HTTP-level refusal, e.g. { "error": { "code": "invalid_api_key", "message": ..., "retryable": false } }.
  const err = body && body.error && typeof body.error === 'object' ? body.error : null;
  const message = err ? `${err.code}: ${err.message}` : `HTTP ${res.status}${text ? `: ${text.slice(0, 300)}` : ''}`;
  log(`${method}: ${message}`);
  failAll(msg, res.status === 401 || res.status === 403 ? -32001 : -32603, message, err ? { status: res.status, ...err } : { status: res.status });
}

const inFlight = new Set();
const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', line => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch {
    write(rpcError(null, -32700, 'Parse error'));
    return;
  }
  const p = forward(msg).catch(e => { log(`internal error: ${e?.stack || e}`); failAll(msg, -32603, 'Internal bridge error'); });
  inFlight.add(p);
  p.finally(() => inFlight.delete(p));
});
rl.on('close', async () => {
  await Promise.allSettled([...inFlight]);
  process.exit(0);
});
process.stdout.on('error', () => process.exit(0)); // the client went away
