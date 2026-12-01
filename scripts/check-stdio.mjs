import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
const upstream = new URL(".upstream/", root);
const requireUpstream = createRequire(new URL("package.json", upstream));
const load = (path) => import(pathToFileURL(requireUpstream.resolve(path)).href);
const { Client } = await load("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = await load("@modelcontextprotocol/sdk/client/stdio.js");
const client = new Client({ name: "bwarchitect-offline-check", version: "1.0.0" });
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [fileURLToPath(new URL("dist/stdio.js", upstream))],
  env: { BW_TOOL_MODE: "full", BW_URL: "" },
  stderr: "pipe",
});
transport.stderr.resume();
try {
  await client.connect(transport, { timeout: 10000 });
  assert.equal(client.getServerVersion()?.version, "2.1.1");
  const catalog = new Map();
  let cursor;
  do {
    const result = await client.listTools(cursor ? { cursor } : undefined, { timeout: 10000 });
    for (const tool of result.tools) catalog.set(tool.name, tool);
    cursor = result.nextCursor;
  } while (cursor);
  for (const name of ["bw_system_profile", "bw_get_query", "bw_create_query", "bw_query_data", "bw_activate"]) {
    assert.ok(catalog.get(name)?.inputSchema, name);
  }
  console.log("MCP initialize/tools/list passed with " + catalog.size + " tools. No tools called.");
} finally {
  await transport.close();
}
