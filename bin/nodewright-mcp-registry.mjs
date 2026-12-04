#!/usr/bin/env node
// Launcher for the npm bin. npm links bins through a symlink, and server.mjs only
// starts when it is run directly, so this starts it as a child on the same stdio.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const server = fileURLToPath(new URL("../server.mjs", import.meta.url));
const child = spawn(process.execPath, [server], { stdio: "inherit" });
child.on("error", (err) => {
  process.stderr.write(`mcp-registry: failed to start: ${err.message}\n`);
  process.exit(1);
});
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
