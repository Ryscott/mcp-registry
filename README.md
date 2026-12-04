# MCP Registry Agent Plugin

An Agent Plugin that wraps the official MCP Registry API at https://registry.modelcontextprotocol.io. The registry is in preview and has no SLA.

It lets an agent search for MCP servers, inspect one server, and list the published versions of a server. It is read-only. It does not publish anything, and it needs no API key.

Author: NodeWright LLC. License: MIT.

## Tools

1. `search_servers`: find the latest matching servers by a name substring (at least 3 characters).
2. `get_server`: inspect one exact server name. Version defaults to latest.
3. `list_server_versions`: list published versions of one named server. The default is the 20 newest. The maximum is 100.

## Requirement

Node.js 18 or newer. Check with `node -v`.

## How to install locally in Cursor

See [TEST-IN-CURSOR.md](TEST-IN-CURSOR.md) for the full step-by-step test on a Windows PC.

The official Cursor docs say to put an Agent Plugin (a root `plugin.json`) in `~/.cursor/plugins/local/<plugin-name>`, then restart Cursor or run Developer: Reload Window. Source: https://cursor.com/docs/plugins (section "Test plugins locally").

On Windows that path is:

`%USERPROFILE%\.cursor\plugins\local\mcp-registry`

On macOS and Linux that path is:

`~/.cursor/plugins/local/mcp-registry`

Copy the plugin files into that folder. Do not use a symlink that points to a repo outside that folder. Cursor skips those symlinks (same docs page).

Then restart Cursor, open Customize, and confirm the MCP server is running with the three tools above.

In `mcp.json`, the MCP server working directory is `${CURSOR_PLUGIN_ROOT}`. Cursor needs this to find `server.mjs` (verified in Cursor 3.33.23 on Windows: the server connects and shows 3 tools). A relative `./` does not work in Cursor, because Cursor resolves it against its own install folder. The generic Agent Plugins schema validator flags `${CURSOR_PLUGIN_ROOT}` in `cwd`, but real Cursor wins, so it stays. See [proof/cursor-vs-schema.md](proof/cursor-vs-schema.md). Source: https://cursor.com/docs/plugins.

## npm package

The npm package name is `nodewright-mcp-registry`. It ships only the MCP server (`server.mjs` and a small launcher). It does not include `plugin.json`, `mcp.json`, or `skills/`. Cursor users should install the plugin from this repo, as described above.

Once the package is on npm, run the server with:

`npx -y nodewright-mcp-registry`

An example MCP config:

```json
{
  "mcpServers": {
    "mcp-registry": {
      "command": "npx",
      "args": ["-y", "nodewright-mcp-registry"]
    }
  }
}
```

The package is prepared in this repo and is not published to npm yet.

## Credit and status

The plugin talks only to the official MCP Registry at https://registry.modelcontextprotocol.io. That registry is a preview service with no SLA. This plugin is not an official MCP project.

## Name change

As of version 0.1.1 this server is published to the official MCP Registry as `io.github.nodewright-llc/mcp-registry`, from the GitHub repo `nodewright-llc/mcp-registry`. It replaces the earlier listing `io.github.Ryscott/mcp-registry` (version 0.1.0). The npm package name `nodewright-mcp-registry` is unchanged.
