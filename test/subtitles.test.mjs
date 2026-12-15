import { test } from "node:test";
import assert from "node:assert/strict";

let answer;
globalThis.kino = { log() {}, plugins: { call: async () => answer } };
const { openServer } = await import("../src/play.js");
const budget = () => ({ captures: 0, deadline: Date.now() });
const streams = [{ url: "https://h/v.m3u8", kind: "hls" }];

test("the hoster's subtitles reach the stream, keeping only entries with lang and url", async () => {
  answer = { streams, subtitles: [{ lang: "es", url: "https://h/es.vtt", format: "vtt" }, { lang: "en" }, { url: "https://h/x.vtt" }] };
  const out = await openServer({ url: "https://e/1", name: "s" }, "https://r/", budget());
  assert.deepEqual(out.subtitles, [{ lang: "es", url: "https://h/es.vtt", format: "vtt" }]);
});

test("without tracks the stream has no subtitles field", async () => {
  answer = { streams };
  const out = await openServer({ url: "https://e/1", name: "s" }, "https://r/", budget());
  assert.equal("subtitles" in out, false);
});
