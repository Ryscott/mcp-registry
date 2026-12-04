# mcp-registry local proof

These files record local checks of the plugin against the official Agent Plugins schemas and live JSON-RPC calls to the official MCP Registry. No API key is required. No `.env` files or plugin dependencies are included.

The current proof files use a `-v2` suffix. Files without that suffix are earlier runs kept for comparison. `schema-validation-license.txt` records the later check after `"license": "MIT"` was added to `plugin.json`. `schema-validation-cwd.txt` is an earlier check from when `mcp.json` `cwd` was `./`. That value does not work in Cursor. The current `cwd` is `${CURSOR_PLUGIN_ROOT}`. See `cursor-vs-schema.md` for the Cursor result next to the schema result.

The v2 proof was run Thursday, Dec 3, 2026, around 10:07 to 10:08 PM America/Denver.

## Checks (v2)

| Check | Result | Evidence |
| --- | --- | --- |
| `plugin.json` schema | PASS | ajv draft 2020-12 against the official Agent Plugins schema. Valid, no errors. See `schema-validation-v2.txt`. |
| `mcp.json` schema | Historical PASS only | The v2 check passed. See `schema-validation-v2.txt`. After `cwd` was temporarily set to `./`, see `schema-validation-cwd.txt`. Those results are not current. The current `cwd` is `${CURSOR_PLUGIN_ROOT}`, which Cursor needs and which the official schema flags. See `cursor-vs-schema.md`. |
| JSON-RPC `initialize` | PASS | Protocol `2025-06-18`, `serverInfo={name: mcp-registry, version: 0.1.0}`, `capabilities.tools={}`. See `jsonrpc-initialize-v2.txt`. |
| JSON-RPC `tools/list` | PASS | Exactly `search_servers`, `get_server`, `list_server_versions`. `list_server_versions` advertises a `limit` argument. See `jsonrpc-tools-list-v2.txt`. |
| Live `search_servers` (`query=github`, `limit=3`) | PASS | 3 trimmed `McpServerRelease` records plus `nextCursor`. First name `ai.agentapigate/github-huggingface-arxiv-papers-repos-search-api-mcp` `1.3.0`. See `jsonrpc-search-servers-v2.txt`. |
| Live `get_server` (name from search, `version=latest`) | PASS | Same name/version, `status=active`, `publishedAt=2026-11-20T16:05:37.129799Z`. See `jsonrpc-get-server-v2.txt`. |
| Live `list_server_versions` cap (`io.github.github/github-mcp-server`, default limit) | PASS | `count=20`, `total=65`, `truncated=true`. Newest first: `2.3.0` at `2026-11-24T15:20:41.943748Z`, 20th is `1.4.0` at `2026-06-18T12:41:06.862605Z`. See `jsonrpc-list-server-versions-v2.txt`. |
| Error: nonexistent server | PASS | `get_server` on `io.github.does-not-exist/no-such-server` returned `isError=true` and `Server not found: io.github.does-not-exist/no-such-server (version latest).` See `jsonrpc-error-nonexistent-v2.txt`. |
| Host lock (unit-level `resolveRegistryUrl`) | PASS | Rejected `https://example.com/`, `//evil.example/foo`, and an absolute official-host URL. Allowed `/servers` to `https://registry.modelcontextprotocol.io/v0.1/servers`. See `host-lock-v2.txt`. |

## Notes

- `list_server_versions` takes `limit` (default 20 newest by `publishedAt`, max 100) and returns `count`, `total`, and `truncated`. Raw response bodies are refused past 1,048,576 bytes.
- Host lock: registry requests stay on `https://registry.modelcontextprotocol.io`. Absolute URLs, protocol-relative URLs, and off-host redirects are refused.
- The official MCP Registry is a preview service with no SLA. Live results can change.
- No secrets are required or present.
