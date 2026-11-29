// The plugin's screen: its tabs, the filters sheet and what «Ver resultados» opens, checked with the kit's own rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { filtersQuery, applyFilters, filtersSheet, filtersButton, SHEET } from "../src/filters.js";
import { listQuery } from "../src/org.js";
import { screenTabs, screenRowDefs } from "../src/catalog.js";
import { makeStandardScreen } from "../src/std/index.js";

const kit = await import(new URL("../sdk/screen.mjs", import.meta.url).href);
const fold = (v) => JSON.parse(JSON.stringify(v));
const SETTINGS = [{ key: "siteStatus", type: "status", label: "Sitio principal", labelEn: "Main site" }];

function fakeKino() {
  const m = new Map();
  return { storage: { get: (k) => (m.has(k) ? m.get(k) : null), set: (k, v) => m.set(k, v), remove: (k) => m.delete(k) }, log() {} };
}

function nodes(tree, out = []) {
  if (Array.isArray(tree)) { for (const t of tree) nodes(t, out); return out; }
  if (!tree || typeof tree !== "object") return out;
  if (typeof tree.type === "string") out.push(tree);
  for (const v of Object.values(tree)) if (v && typeof v === "object") nodes(v, out);
  return out;
}

test("picks become one combined .org list, with a readable title in both languages", () => {
  const q = filtersQuery({ fType: "movies", fGenres: ["terror", "drama"], fYear: "2024", fProviders: ["netflix"], fLangs: ["latino"], fCountries: ["mexico"], fQuality: "4k" });
  assert.equal(q.ref, "x:movies|genres=terror,drama|years=2024|providers=netflix|lang=latino|country=mexico|quality=4k-ultra-hd,web-dl-4k-hdr,web-dl-4k,web-dl-4k-hdr10");
  assert.equal(q.title, "Películas · Terror · Drama · 2024 · Netflix · Latino · México · 4K");
  assert.equal(q.titleEn, "Movies · Horror · Drama · 2024 · Netflix · Latin American Spanish · Mexico · 4K");
  assert.deepEqual(listQuery(q.ref).filters.map((f) => f.tax), ["genres", "years", "providers", "lang", "country", "quality"]);
});

test("nothing picked opens every title; unknown values and a fifth term are left out", () => {
  assert.deepEqual(applyFilters({}), { go: { browse: { ref: "l:home", title: "Resultados de filtros", titleEn: "Filter results" } } });
  assert.deepEqual(applyFilters({ fType: "any", fYear: "any", fQuality: "any", fGenres: [] }).go.browse.ref, "l:home");
  assert.equal(filtersQuery({ fType: "tvshows" }).ref, "x:tvshows");
  assert.equal(filtersQuery({ fType: "series" }).ref, null);
  assert.equal(filtersQuery({ fType: "tvshows", fGenres: ["a", "b", "drama", "<x>"] }).ref, "x:tvshows|genres=drama");
  assert.equal(filtersQuery({ fGenres: ["drama", "comedia", "terror", "crimen", "romance"] }).ref, "x:any|genres=drama,comedia,terror,crimen");
});

test("the sheet and its answer pass Kino's rules on phone and TV, in both languages", async () => {
  const s = makeStandardScreen({
    kino: fakeKino(), name: "CineCalidad", logo: "data:image/png;base64,AAAA", needsResolver: false, hasSettings: true,
    tabs: screenTabs(), loadTab: async () => ({ rows: [{ id: "r", title: "R", ref: "l:home", items: [{ id: "m.x", ref: "m:x~2020", title: "X", kind: "movie", poster: "https://image.tmdb.org/t/p/w342/x.jpg" }] }] }),
    extras: { top: () => [filtersButton()], nodes: () => [filtersSheet(2026)], events: { applyFilters: async ({ state }) => applyFilters(state.inputs) } },
  });
  for (const device of ["phone", "tv"]) {
    for (const lang of ["es", "en"]) {
      let state = (await s.screenEvent({ name: "open", state: {}, device, route: { name: "main" } })).state;
      for (let i = 0; i < 5 && state.pending && state.pending.length; i++) state = { ...state, ...((await s.screenEvent({ name: "tick", state, device })) || {}).state };
      const tree = await s.screen({ state, device, installed: {} });
      assert.ok(nodes(tree).some((n) => n.key === SHEET), "the sheet is declared");
      assert.ok(!tree.appBar.actions.some((a) => a.key === "filtersButton"), "not in the bar");
      const scroll = nodes(tree.body).find((n) => n.type === "SingleChildScrollView");
      const button = nodes(scroll.children[1].children[0]).find((n) => n.key === "filtersButton");
      assert.equal(button.labelText, "Filtros", "a labelled button right under the slider");
      assert.deepEqual(button.onPressed, { ui: [{ open: SHEET }] });
      const r = kit.checkScreenTree(fold(tree), lang, undefined, { apiVersion: 30, settings: SETTINGS });
      assert.deepEqual(r.dropped, [], `${device}/${lang}`);
      const answer = await s.screenEvent({ name: "applyFilters", state: { inputs: { fType: "animes", fGenres: ["comedia"] } } });
      assert.deepEqual(kit.checkScreenAnswer(fold(answer), lang, {}).dropped, [], `${device}/${lang} answer`);
      assert.equal(answer.go.browse.ref, "x:animes|genres=comedia");
    }
  }
});

test("the screen: seven tabs with both labels, at most eight rails each", () => {
  const tabs = screenTabs();
  assert.deepEqual(tabs.map((x) => x.id), ["inicio", "peliculas", "series", "animes", "generos", "plataformas", "anios"]);
  for (const tab of tabs) {
    assert.ok(tab.label && tab.labelEn, tab.id);
    const rows = screenRowDefs(tab.id, 2026);
    assert.ok(rows.length >= 1 && rows.length <= 8, tab.id);
    assert.equal(new Set(rows.map((r) => r.id)).size, rows.length, tab.id);
  }
  assert.deepEqual(screenRowDefs("anios", 2026).map((r) => r.ref), ["y:2026", "y:2025", "y:2024", "y:2023", "y:2022", "y:2021", "y:2020", "y:2019"]);
});
