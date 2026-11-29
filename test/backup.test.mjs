import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { withBackup, resetBackup } from "../src/backup.js";

const fail = (code) => async () => { throw Object.assign(new Error(code), { code }); };
const page = (n) => ({ items: Array.from({ length: n }, (_, i) => ({ id: "x" + i })), next: null });

beforeEach(resetBackup);

test("the main site answers: the backup is never asked", async () => {
  let asked = false;
  const r = await withBackup(async () => page(2), async () => { asked = true; return page(9); });
  assert.equal(r.from, "am");
  assert.equal(r.value.items.length, 2);
  assert.equal(asked, false);
});

test("the main site is down: the backup answers, and the main site is skipped for a while", async () => {
  let mainCalls = 0;
  const main = async () => { mainCalls++; throw Object.assign(new Error("down"), { code: "unavailable" }); };
  assert.equal((await withBackup(main, async () => page(3))).from, "org");
  assert.equal((await withBackup(main, async () => page(3))).from, "org");
  assert.equal(mainCalls, 1);
});

test("the main site lacks the title or comes back empty: the backup is tried", async () => {
  assert.equal((await withBackup(fail("not_found"), async () => [1])).from, "org");
  assert.equal((await withBackup(async () => page(0), async () => page(1))).from, "org");
  assert.equal((await withBackup(async () => ({ series: {}, episodes: [] }), async () => ({ series: {}, episodes: [1] }))).from, "org");
});

test("both fail: the main site's error wins; both empty: the main answer is kept", async () => {
  await assert.rejects(withBackup(fail("not_found"), fail("unavailable")), { code: "not_found" });
  const r = await withBackup(async () => page(0), fail("not_found"));
  assert.equal(r.from, "am");
  assert.equal(r.value.items.length, 0);
});

test("a main answer that is an object (a movie's details) is kept as it is", async () => {
  const r = await withBackup(async () => ({ title: "Batman Ninja" }), fail("unavailable"));
  assert.deepEqual(r, { value: { title: "Batman Ninja" }, from: "am" });
});
