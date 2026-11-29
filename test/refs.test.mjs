import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRef, titleRef, episodeRef, itemId } from "../src/refs.js";

test("title refs: slug with an optional year", () => {
  assert.deepEqual(parseRef("m:batman-ninja~2018"), { kind: "movie", slug: "batman-ninja", year: "2018" });
  assert.deepEqual(parseRef("s:breaking-bad"), { kind: "series", slug: "breaking-bad", year: "" });
  assert.equal(titleRef("movie", "batman-ninja", "2018"), "m:batman-ninja~2018");
  assert.equal(titleRef("series", "the-middle", ""), "s:the-middle");
  assert.equal(titleRef("series", "the-middle", "20"), "s:the-middle");
});

test("episode refs: .am page (or none), series with year, season and number", () => {
  const ref = episodeRef("tmdb-15804-s2-e3", "batman-el-valiente", "2008", 2, 3);
  assert.equal(ref, "e:tmdb-15804-s2-e3|batman-el-valiente~2008|2|3");
  assert.deepEqual(parseRef(ref), { kind: "episode", page: "tmdb-15804-s2-e3", series: "batman-el-valiente", year: "2008", season: 2, episode: 3 });
  assert.deepEqual(parseRef(episodeRef("", "breaking-bad", "", 5, 16)), { kind: "episode", page: "", series: "breaking-bad", year: "", season: 5, episode: 16 });
});

test("anything else is not a title ref", () => {
  for (const bad of ["", "m:", "m:a/b", "e:../../wp-admin", "e:x|y", "c:m:a@a1", "l:home", "m:a~19", "s:a b"]) assert.equal(parseRef(bad), null, bad);
});

test("ids: Kino's pattern, the same with or without the year, distinct for long slugs", () => {
  const long1 = "%e3%81%a1".repeat(40) + "a";
  const long2 = "%e3%81%a1".repeat(40) + "b";
  for (const slug of [long1, long2, "saint-seiya-%cf%89-omega"]) assert.match(itemId("series", slug), /^[A-Za-z0-9._~-]{1,128}$/);
  assert.equal(itemId("movie", "batman-ninja"), "m.batman-ninja");
  assert.notEqual(itemId("series", long1), itemId("series", long2));
  assert.notEqual(itemId("movie", "x"), itemId("series", "x"));
});
