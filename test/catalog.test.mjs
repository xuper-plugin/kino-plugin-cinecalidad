import { test } from "node:test";
import assert from "node:assert/strict";
import { withYear, yearTabs, sectionTabs, tabRows, categories, homeRows, GENRES, FIRST_YEAR } from "../src/catalog.js";
import { listBase, linksToPage } from "../src/am.js";
import { listQuery, combinedRef } from "../src/org.js";
import { headersOf, pickBest } from "../src/play.js";
import { TEXT_KEYS } from "../src/i18n.js";

const ID = /^[A-Za-z0-9._~-]{1,128}$/;

test("year tabs: the two that fit beside the six fixed ones, one row per year down to the first year", () => {
  const tabs = yearTabs(2026);
  assert.deepEqual(tabs.map((x) => x.label), ["2026 – 2011", "2010 – 1995"]);
  assert.equal(tabs[0].years.length, 16);
  assert.equal(tabs.at(-1).years.at(-1), FIRST_YEAR);
  assert.deepEqual(yearTabs(2027).map((x) => x.label), ["2027 – 2011", "2010 – 1995"]);
  for (const x of yearTabs(2100)) assert.ok(x.years.length <= 20);
});

test("the section: at most 8 tabs and 20 rows a tab, labels of 24 characters, ids Kino accepts", () => {
  const tabs = sectionTabs(2026);
  assert.deepEqual(tabs.map((x) => x.id), ["inicio", "peliculas", "series", "animes", "generos", "plataformas", "y2026", "y2010"]);
  for (const tab of tabs) {
    assert.match(tab.id, ID);
    assert.ok(tab.label && tab.label.length <= 24, tab.id);
    if (tab.id.startsWith("y")) continue;
    const rows = tabRows(tab.id, 2026);
    assert.ok(rows.length >= 1 && rows.length <= 20, tab.id);
    assert.equal(new Set(rows.map((r) => r.id)).size, rows.length, tab.id);
    for (const r of rows) {
      assert.match(r.id, ID);
      assert.ok(r.title && !r.title.startsWith("genre_"), `${tab.id}/${r.id} has a text`);
      assert.ok(listBase(r.ref) || listQuery(r.ref), `${r.ref} is a list ref`);
    }
  }
});

test("categories: 24 tiles with texts, unique ids and list refs", async () => {
  const tiles = await categories();
  assert.equal(tiles.length, 24);
  assert.equal(new Set(tiles.map((c) => c.id)).size, 24);
  for (const c of tiles) {
    assert.match(c.id, ID);
    assert.ok(c.title && c.title.length <= 40 && !/_/.test(c.title), c.id);
    assert.ok(listBase(c.ref) || listQuery(c.ref), c.ref);
  }
});

test(".org list refs: types, a type filtered by up to four terms of one taxonomy, and the sheet's combined filters", () => {
  assert.deepEqual(listQuery("t:animes"), { type: "animes", filters: [] });
  assert.deepEqual(listQuery("g:terror"), { type: "any", filters: [{ tax: "genres", slugs: ["terror"] }] });
  assert.deepEqual(listQuery("f:movies:genres:ciencia-ficcion"), { type: "movies", filters: [{ tax: "genres", slugs: ["ciencia-ficcion"] }] });
  assert.deepEqual(listQuery("f:any:quality:a,b,c,d"), { type: "any", filters: [{ tax: "quality", slugs: ["a", "b", "c", "d"] }] });
  assert.deepEqual(listQuery("x:tvshows|genres=drama|years=2024"), { type: "tvshows", filters: [{ tax: "genres", slugs: ["drama"] }, { tax: "years", slugs: ["2024"] }] });
  assert.deepEqual(listQuery("x:novels"), { type: "novels", filters: [] });
  assert.deepEqual(listQuery("top:day:any"), { type: "any", filters: [], top: "day" });
  assert.deepEqual(listQuery("top:week:animes"), { type: "animes", filters: [], top: "week" });
  assert.equal(listQuery("top:year:any"), null);
  assert.equal(listQuery("top:day:novels"), null);
  for (const bad of ["f:any:quality:a,b,c,d,e", "f:wwe:genres:x", "f:any:cast:x", "t:movies", "f:any:genres:", "x:any|genres=a|genres=b", "x:any|cast=x", "x:any|genres=a,b,c,d,e"]) {
    assert.equal(listQuery(bad), null, bad);
  }
});

test("the sheet's picks as a ref: only known taxonomies, four terms each, nothing picked is no ref", () => {
  assert.equal(combinedRef("movies", { genres: ["terror"], years: ["2024"] }), "x:movies|genres=terror|years=2024");
  assert.equal(combinedRef("any", { genres: ["a", "b", "c", "d", "e"] }), "x:any|genres=a,b,c,d");
  assert.equal(combinedRef("any", {}), null);
  assert.equal(combinedRef("animes", {}), "x:animes");
});

test("Kino's Home: what is new first, at most 20 rows, ids Kino accepts", () => {
  const rows = homeRows(2026);
  assert.equal(rows[0].ref, "l:home");
  assert.ok(rows.length >= 8 && rows.length <= 20);
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  for (const r of rows) assert.ok(listBase(r.ref) || listQuery(r.ref), r.ref);
});

test("list refs map to cinecalidad.am's listing pages", () => {
  assert.equal(listBase("l:home"), "/");
  assert.equal(listBase("l:movies"), "/ver-pelicula/");
  assert.equal(listBase("l:series"), "/ver-serie/");
  assert.equal(listBase("g:terror"), "/genero-de-la-pelicula/terror/");
  assert.equal(listBase("y:2003"), "/release/2003/");
  assert.equal(listBase("y:20"), null);
  assert.equal(listBase("x:1"), null);
  assert.equal(GENRES.length, 17);
});

test("pagination: a link to the next page of the same list, never another list's", () => {
  const html = `<a href="https://www.cinecalidad.am/ver-serie/page/3/">3</a><a href="https://www.cinecalidad.am/page/5/?s=batman">5</a>`;
  assert.equal(linksToPage(html, "/ver-serie/", 3), true);
  assert.equal(linksToPage(html, "/", 3), false);
  assert.equal(linksToPage(html, "/", 5, "?s="), true);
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

test("details and series answers carry the ref's year as a string when the page gave none", () => {
  assert.equal(withYear({ title: "x" }, { year: "2026" }).year, "2026");
  assert.equal(withYear({ year: "2020" }, { year: "2026" }).year, "2020");
  assert.equal(withYear({}, { year: "" }).year, undefined);
});
