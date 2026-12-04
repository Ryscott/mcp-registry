# Test the MCP Registry plugin in Cursor

This script is for a Windows PC. Follow the steps in order. It should take about 10 minutes.

The install path comes from Cursor's official docs: https://cursor.com/docs/plugins (section "Test plugins locally"). Put an Agent Plugin with a root `plugin.json` in `~/.cursor/plugins/local/<plugin-name>`, then restart Cursor or run Developer: Reload Window. On Windows that is `%USERPROFILE%\.cursor\plugins\local\mcp-registry`. On macOS and Linux that is `~/.cursor/plugins/local/mcp-registry`. If a later docs page names a different path, follow the docs.

## Steps

1. Open a terminal (Command Prompt or PowerShell). Check that Node.js 18 or newer is installed:

   `node -v`

   You should see a version like `v18` or higher (for example `v22` or `v24`). If the command says `node` is not recognized, install Node.js 18 or newer from https://nodejs.org, then close and reopen the terminal and check again.

2. Clone this repo. Sign in to GitHub first if you are asked. In GitHub Desktop: File, then Clone repository, pick `nodewright-llc/mcp-registry`, and clone it to a folder of your choice. Or in a terminal:

   `git clone https://github.com/nodewright-llc/mcp-registry.git`

3. Create the local plugin folder and copy the files into it. Do not symlink the repo. Cursor only loads a symlink when the target is already inside `~/.cursor/plugins/local` (same docs page).

   In Command Prompt, replace `C:\path\to\mcp-registry` with the folder you cloned in step 2:

   `mkdir "%USERPROFILE%\.cursor\plugins\local\mcp-registry"`

   `xcopy /E /I /Y "C:\path\to\mcp-registry\*" "%USERPROFILE%\.cursor\plugins\local\mcp-registry\"`

   The copied folder must contain `plugin.json`, `mcp.json`, and `server.mjs` at the top level (not one folder deeper).

4. Restart Cursor. You can also open the Command Palette and run Developer: Reload Window.

5. Open Customize (or Cursor Settings) and find the MCP server named `mcp-registry`. It should show as running, with these 3 tools: `search_servers`, `get_server`, and `list_server_versions`.

6. Open Agent chat and ask:

   `is there an MCP connector for Stripe?`

## PASS

The answer cites real registry entries. It should name one or more Stripe-related servers with a version and, when the tool returns it, a repository. The chat should show that a tool was actually called (for example `search_servers`). Do not count a guess that did not call a tool.

## FAIL

Use these signs if something goes wrong.

1. `node -v` fails, or the version is below 18. Install Node.js 18 or newer, restart the terminal and Cursor, then try again from step 4.

2. The clone fails. Sign in to GitHub in the browser, GitHub Desktop, or Git Credential Manager, then clone again.

3. The plugin does not appear after reload. Confirm the files are at `%USERPROFILE%\.cursor\plugins\local\mcp-registry\plugin.json`, not one folder deeper. If you are on a Cursor Enterprise team, an admin may need to turn on "Allow local plugin imports" (same docs page).

4. The MCP server is red or stopped. Open the server log in Cursor settings. Confirm Node is on your PATH, and that `plugin.json`, `mcp.json`, and `server.mjs` are at the top of the plugin folder. This repo sets `cwd` in `mcp.json` to `${CURSOR_PLUGIN_ROOT}`, which is what Cursor needs (verified in Cursor 3.33.23 on Windows). If you changed `cwd` to `./` or removed it, Cursor looks for `server.mjs` in its own install folder and the server fails with "Cannot find module ... server.mjs". Set it back to `${CURSOR_PLUGIN_ROOT}` and reload. The generic Agent Plugins schema validator flags this value, but Cursor accepts it. Source: https://cursor.com/docs/plugins.

5. The server is running, but the chat answer does not call a tool, or it invents names. Ask again and say to use the mcp-registry tools. If it still does not call a tool, the plugin skill may not have loaded. Recheck Customize for the mcp-registry skill, then start a new Agent chat.

6. The tool is called but returns an error or an empty result. The official registry is a preview with no SLA and can be temporarily down. Wait a few minutes and ask again.
