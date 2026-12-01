import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const upstream = new URL(".upstream/", root);
const read = (name, base = root) => readFileSync(new URL(name, base), "utf8");
const commit = "e5808cb2ca2e4208a92e4770e7700bec51b277e4";
assert.equal(execFileSync("git", ["rev-parse", "HEAD"], { cwd: upstream, encoding: "utf8" }).trim(), commit);
const config = JSON.parse(read("opencode.json"));
assert.equal(config.mcp.bw.enabled, true);
assert.equal(config.mcp.bw.environment.BW_TOOL_MODE, "full");
assert.equal(config.mcp.bw.environment.BW_TLS_VERIFY, "on");
assert.deepEqual(
  Object.entries(config.permission).filter(([key]) => key.startsWith("bw_")),
  [["bw_*", "allow"]],
);
const registered = read("src/index.ts", upstream);
const samples = {
  bw_search: ["search_term", "object_type"],
  bw_xref: ["object_type", "object_name", "source_system"],
  bw_get_dataflow: ["object_type", "object_name", "direction", "levels", "source_system", "format"],
  bw_get_transformation: ["transformation_name", "format"],
  bw_read_metadata_tables: ["object_type", "object_name"],
  bw_get_composite_provider: ["composite_provider_name", "node"],
  bw_get_query: ["query_name", "format"],
  bw_check: ["object_type", "object_name"],
  bw_create_query: ["query_name", "infoprovider", "description", "copy_from"]
};
for (const [name, keys] of Object.entries(samples)) {
  const start = registered.indexOf("name: '" + name + "'");
  assert.ok(start >= 0, name);
  const schemaBlock = registered.slice(start).split(/\n\s+name: 'bw_/)[0];
  for (const key of keys) {
    assert.match(schemaBlock, new RegExp("^\\s+" + key + ": \\{", "m"), name + "." + key);
  }
}
console.log("Verified full-tool configuration and " + Object.keys(samples).length + " source parameter contracts.");
