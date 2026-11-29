import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));

test("the committed plugin.js is exactly what `npm run build` makes from src/", async () => {
  const out = await build({
    absWorkingDir: root, entryPoints: ["src/plugin.js"], bundle: true, format: "esm", target: "es2020",
    outfile: "plugin.js", write: false, logLevel: "silent",
  });
  const fresh = out.outputFiles[0].text;
  const committed = readFileSync(new URL("../plugin.js", import.meta.url), "utf8");
  assert.equal(committed, fresh, "plugin.js is stale: run npm run build");
});
