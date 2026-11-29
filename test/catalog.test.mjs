import { test } from "node:test";
import assert from "node:assert/strict";
import { yearTabs, listBase, linksToPage, GENRES, FIRST_YEAR } from "../src/catalog.js";
import { headersOf, pickBest } from "../src/play.js";
import { titlePath } from "../src/site.js";
import { TEXT_KEYS } from "../src/i18n.js";

test("year tabs: 8 years each, newest first, down to the first year, at most 7 beside Inicio", () => {
  const tabs = yearTabs(2026);
  assert.deepEqual(tabs.map((x) => x.label), ["2026 – 2019", "2018 – 2011", "2010 – 2003", "2002 – 1995"]);
  assert.deepEqual(tabs[0].years, [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019]);
  assert.equal(tabs.at(-1).years.at(-1), FIRST_YEAR);
  assert.equal(yearTabs(2027).at(-1).label, "1995 – 1995");
  assert.equal(yearTabs(2100).length, 7);
  for (const x of tabs) assert.ok(x.label.length <= 24);
});

test("list refs map to the site's listing pages", () => {
  assert.equal(listBase("l:home"), "/");
  assert.equal(listBase("l:movies"), "/ver-pelicula/");
  assert.equal(listBase("l:series"), "/ver-serie/");
  assert.equal(listBase("g:terror"), "/genero-de-la-pelicula/terror/");
  assert.equal(listBase("y:2003"), "/release/2003/");
  assert.equal(listBase("y:20"), null);
  assert.equal(listBase("x:1"), null);
  assert.equal(GENRES.length, 19);
});

test("pagination: a link to the next page of the same list, never another list's", () => {
  const html = `<a href="https://www.cinecalidad.am/ver-serie/page/3/">3</a><a href="https://www.cinecalidad.am/page/5/?s=batman">5</a>`;
  assert.equal(linksToPage(html, "/ver-serie/", 3), true);
  assert.equal(linksToPage(html, "/", 3), false);
  assert.equal(linksToPage(html, "/", 5, "?s="), true);
});

test("title refs map to their pages; anything else is refused", () => {
  assert.equal(titlePath("m:batman-ninja"), "/ver-pelicula/batman-ninja/");
  assert.equal(titlePath("s:breaking-bad"), "/ver-serie/breaking-bad/");
  assert.equal(titlePath("e:tmdb-15804-s1-e1"), "/ver-el-episodio/tmdb-15804-s1-e1/");
  assert.equal(titlePath("e:../../wp-admin"), null);
  assert.equal(titlePath("m:a/b"), null);
});

test("streams: HLS preferred, header lists and referer merged", () => {
  const s = pickBest([{ url: "https://x/v.mp4", kind: "mp4" }, { url: "https://x/m.m3u8?t=1", kind: "hls" }]);
  assert.equal(s.kind, "hls");
  assert.deepEqual(headersOf({ referer: "https://vimeos.net/", headers: [{ name: "User-Agent", value: "UA" }] }),
    { Referer: "https://vimeos.net/", "User-Agent": "UA" });
});

test("every text exists in Spanish and English", () => {
  assert.deepEqual([...TEXT_KEYS.en].sort(), [...TEXT_KEYS.es].sort());
});
