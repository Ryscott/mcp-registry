# mcp.json cwd: Cursor result vs schema result

Date: Dec 4, 2026.

| `cwd` value | Real Cursor 3.33.23 (Windows) | Agent Plugins schema (ajv, draft 2020-12) |
| --- | --- | --- |
| `./` | Fails. Cursor resolves it to its own install folder: "Cannot find module ...\cursor\server.mjs", 0 tools. | Pass |
| omitted | Not tested in Cursor | Pass |
| `${CURSOR_PLUGIN_ROOT}` | Connects, 3 tools | Fail (the `cwd` pattern only allows `./`, `${PLUGIN_ROOT}` or `${PLUGIN_DATA}` prefixes) |

Decision: ship `${CURSOR_PLUGIN_ROOT}`. A plugin that does not start in Cursor is worse than a schema warning.

The server runs the same way with any working directory when it is started by `npx` or `node <path>`, so this setting only matters for the Cursor plugin install.

## ajv output for the shipped files (draft 2020-12, official Agent Plugins schemas)

```
plugin.json PASS 
mcp.json FAIL: /mcpServers/mcp-registry/cwd must match pattern ^(?:\./|\$\{PLUGIN_ROOT\}(?:/|$)|\$\{PLUGIN_DATA\}(?:/|$))
```

(The other errors ajv prints for mcp.json are the oneOf branches failing for the same reason.)
