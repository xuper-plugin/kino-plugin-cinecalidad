// What Kino lists: Home rows, the CineCalidad section (8 tabs), Categorías (24 tiles), browse pages, search, a movie's
// details and a series' episodes. Lists both sites have come from cinecalidad.am, or cinecalidad.org when .am is down
// (backup.js). The groupings only .org has (animes, telenovelas, a type by genre, platforms, languages, countries,
// quality: list refs t:… and f:…) come from .org alone.
import * as am from "./am.js";
import * as org from "./org.js";
import { withBackup } from "./backup.js";
import { parseRef } from "./refs.js";
import { t, textIn } from "./i18n.js";
import { genreTitle, PLATFORMS } from "./terms.js";
import { FIRST_YEAR } from "./years.js";

export { FIRST_YEAR };
const MAX_TABS = 8;
const MAX_ROWS = 20;
const FIXED_TABS = ["inicio", "peliculas", "series", "animes", "generos", "plataformas"];
const TAB_TEXT = { inicio: "tabHome", peliculas: "rowMovies", series: "rowSeries", animes: "tabAnime", generos: "tabGenres", plataformas: "tabPlatforms", anios: "tabYears" };

/** The genre pages both sites have (the Géneros tab). */
export const GENRES = [
  "accion", "animacion", "aventura", "belica", "ciencia-ficcion", "comedia", "crimen", "documental", "drama", "familia",
  "fantasia", "historia", "misterio", "musica", "romance", "suspense", "terror",
];
// Per type, the genres .org files them under (series and animes use TMDB's TV genres).
const MOVIE_GENRES = ["accion", "aventura", "comedia", "drama", "terror", "suspense", "ciencia-ficcion", "animacion", "romance", "crimen", "familia", "fantasia", "misterio"];
const SERIES_GENRES = ["drama", "comedia", "crimen", "misterio", "action-adventure", "sci-fi-fantasy", "animacion", "kids", "documental", "reality", "familia", "war-politics"];
const ANIME_GENRES = ["action-adventure", "sci-fi-fantasy", "comedia", "drama", "misterio", "fantasia", "romance", "aventura", "accion", "terror"];

const LANGS = ["latino", "castellano", "subtitulado"];
const COUNTRIES = [["mexico", "mexico"], ["espana", "espana"], ["colombia", "colombia"], ["argentina", "argentina"], ["corea-del-sur", "koreaSouth"], ["japon", "japan"]];
const QUALITY_4K = "4k-ultra-hd,web-dl-4k-hdr,web-dl-4k,web-dl-4k-hdr10";
const CATEGORY_GENRES = ["accion", "comedia", "drama", "terror", "animacion", "ciencia-ficcion", "romance", "suspense", "aventura", "familia"];

async function listPage(ref, page) {
  if (/^(?:[tfx]|top):/.test(ref)) return org.list(ref, page);
  return (await withBackup(() => am.list(ref, page), () => org.list(ref, page))).value;
}

const pageOf = (cursor) => Math.max(1, parseInt(cursor || "1", 10) || 1);

export function browse(ref, cursor) {
  return listPage(String(ref || ""), pageOf(cursor));
}

/** Rows from list refs fetched side by side; a list that fails or comes back empty is left out. */
async function rowsOf(defs) {
  const settled = await Promise.allSettled(defs.map((d) => listPage(d.ref, 1)));
  const rows = [];
  settled.forEach((s, i) => {
    if (s.status === "fulfilled" && s.value.items.length) rows.push({ ...defs[i], items: s.value.items });
  });
  if (!rows.length) {
    const failed = settled.find((s) => s.status === "rejected");
    throw failed ? failed.reason : kino.error("unavailable", "every list came back empty", { userMessage: t("siteDown") });
  }
  return rows;
}

/** Kino's Home: what is new, the most watched today, series, anime, telenovelas, the three big platforms and three genres. */
export function homeRows(now = new Date().getFullYear()) {
  const named = (name) => t("homeRow", { name });
  return [
    { id: "latest", title: t("homeLatest"), ref: "l:home" },
    { id: "top-day", title: named(t("rowTopToday")), ref: "top:day:any" },
    { id: "y" + now, title: t("homeReleases", { year: now }), ref: "y:" + now },
    { id: "series", title: t("homeSeries"), ref: "l:series", genre: "series" },
    { id: "anime", title: named(t("rowAnime")), ref: "t:animes", genre: "anime" },
    { id: "novels", title: named(t("rowNovels")), ref: "t:novels", genre: "series" },
    ...PLATFORMS.slice(0, 3).map(([slug, name]) => ({ id: "p-" + slug, title: named(name), ref: `f:any:providers:${slug}` })),
    ...["accion", "comedia", "terror"].map((g) => ({ id: "g-" + g, title: named(genreTitle(g)), ref: "g:" + g })),
  ];
}

export function home() {
  return rowsOf(homeRows());
}

/** The year tabs that fit beside the fixed ones: newest first, one row per year, down to FIRST_YEAR. */
export function yearTabs(now = new Date().getFullYear()) {
  const count = MAX_TABS - FIXED_TABS.length;
  const per = Math.min(MAX_ROWS, Math.ceil((now - FIRST_YEAR + 1) / count));
  const tabs = [];
  for (let to = now; to >= FIRST_YEAR && tabs.length < count; to -= per) {
    const from = Math.max(FIRST_YEAR, to - per + 1);
    const years = [];
    for (let y = to; y >= from; y--) years.push(y);
    tabs.push({ id: "y" + to, label: `${to} – ${from}`, years });
  }
  return tabs;
}

const byGenre = (prefix, type, genres) => genres.map((g) => ({ id: `${prefix}-${g}`, title: genreTitle(g), ref: `f:${type}:genres:${g}` }));

/** The rows of a fixed tab. */
export function tabRows(tab, now = new Date().getFullYear()) {
  switch (tab) {
    case "peliculas":
      return [{ id: "movies", title: t("rowLatest"), ref: "l:movies" }, { id: "m-top", title: t("rowPopularToday"), ref: "top:day:movies" }, ...byGenre("m", "movies", MOVIE_GENRES)];
    case "series":
      return [{ id: "series", title: t("rowLatest"), ref: "l:series" }, { id: "s-top", title: t("rowPopularToday"), ref: "top:day:tvshows" }, ...byGenre("s", "tvshows", SERIES_GENRES)];
    case "animes":
      return [{ id: "anime", title: t("rowLatest"), ref: "t:animes" }, { id: "a-top", title: t("rowPopularToday"), ref: "top:day:animes" }, ...byGenre("a", "animes", ANIME_GENRES)];
    case "generos":
      return GENRES.map((g) => ({ id: "g-" + g, title: genreTitle(g), ref: "g:" + g }));
    case "plataformas":
      return PLATFORMS.map(([slug, name]) => ({ id: "p-" + slug, title: name, ref: `f:any:providers:${slug}` }));
    default:
      return [
        { id: "latest", title: t("rowLatest"), ref: "l:home" },
        { id: "top-day", title: t("rowTopToday"), ref: "top:day:any" },
        { id: "y" + now, title: t("rowReleases", { year: now }), ref: "y:" + now },
        { id: "movies", title: t("rowMovies"), ref: "l:movies" },
        { id: "series", title: t("rowSeries"), ref: "l:series" },
        { id: "anime", title: t("rowAnime"), ref: "t:animes" },
        { id: "novels", title: t("rowNovels"), ref: "t:novels" },
        { id: "top-week", title: t("rowTopWeek"), ref: "top:week:any" },
      ];
  }
}

export function sectionTabs(now = new Date().getFullYear()) {
  return [...FIXED_TABS.map((id) => ({ id, label: t(TAB_TEXT[id]) })), ...yearTabs(now).map(({ id, label }) => ({ id, label }))];
}

export async function section(arg) {
  const now = new Date().getFullYear();
  const wanted = (arg && arg.tab) || "inicio";
  const yearTab = yearTabs(now).find((y) => y.id === wanted);
  const tab = yearTab ? yearTab.id : FIXED_TABS.includes(wanted) ? wanted : "inicio";
  const defs = yearTab ? yearTab.years.map((y) => ({ id: "y" + y, title: String(y), ref: "y:" + y })) : tabRows(tab, now);
  return { tabs: sectionTabs(now), tab, rows: await rowsOf(defs) };
}

// ---- the plugin's own screen (screen.js): the standard screen's tabs, at most 8 rails each, and a hidden row of slides ----

const SCREEN_TABS = ["inicio", "peliculas", "series", "animes", "generos", "plataformas", "anios"];
const SCREEN_RAILS = 8;
/** Where each tab's slider comes from: .org's titles carry a wide picture and a synopsis. */
const SLIDES_FROM = { inicio: "l:home", peliculas: "l:movies", series: "l:series", animes: "t:animes", generos: "g:accion", plataformas: "f:any:providers:netflix" };

export function screenTabs() {
  return SCREEN_TABS.map((id) => ({ id, label: textIn("es", TAB_TEXT[id]), labelEn: textIn("en", TAB_TEXT[id]) }));
}

/** A screen tab's rails: the section's own rows, cut to what the screen draws; the years tab, the last eight years. */
export function screenRowDefs(tab, now = new Date().getFullYear()) {
  if (tab === "anios") return Array.from({ length: SCREEN_RAILS }, (_, i) => now - i).map((y) => ({ id: "y" + y, title: String(y), ref: "y:" + y }));
  if (tab === "inicio") {
    return [
      ...tabRows("inicio", now),
      ...PLATFORMS.slice(0, 2).map(([slug, name]) => ({ id: "p-" + slug, title: name, ref: `f:any:providers:${slug}` })),
    ].slice(0, SCREEN_RAILS);
  }
  return tabRows(SCREEN_TABS.includes(tab) ? tab : "inicio", now).slice(0, SCREEN_RAILS);
}

async function slidesRow(ref) {
  if (!ref) return null;
  try {
    const items = (await org.list(ref, 1, { backdrops: true })).items.filter((i) => i.backdrop).slice(0, 10);
    return items.length ? { id: "slides", title: "slides", hidden: true, items } : null;
  } catch (_) {
    return null;
  }
}

/** The standard screen's loadTab: `{ rows }`, the slides first (a hidden row feeds the slider only). */
export async function screenTab(tab, now = new Date().getFullYear()) {
  const [rows, slides] = await Promise.all([rowsOf(screenRowDefs(tab, now)), slidesRow(tab === "anios" ? "y:" + now : SLIDES_FROM[tab])]);
  return { rows: slides ? [slides, ...rows] : rows };
}

export async function categories() {
  return [
    { id: "movies", title: t("allMovies"), ref: "l:movies" },
    { id: "series", title: t("allSeries"), ref: "l:series" },
    { id: "anime", title: t("allAnime"), ref: "t:animes" },
    { id: "novels", title: t("allNovels"), ref: "t:novels" },
    ...LANGS.map((l) => ({ id: "l-" + l, title: t("lang_" + l), ref: `f:any:lang:${l}` })),
    ...COUNTRIES.map(([slug, key]) => ({ id: "c-" + slug, title: t("country_" + key), ref: `f:any:country:${slug}` })),
    { id: "q-4k", title: t("quality4k"), ref: `f:any:quality:${QUALITY_4K}` },
    ...CATEGORY_GENRES.map((g) => ({ id: "g-" + g, title: genreTitle(g), ref: "g:" + g })),
  ];
}

export async function search(query) {
  const q = String((query && query.q) || "").trim();
  if (!q) return [];
  const page = pageOf(query && query.cursor);
  const found = (await withBackup(() => am.search(q, page), () => org.search(q, page))).value;
  const lean = query && query.type;
  if (lean === "movie" || lean === "series") found.items.sort((a, b) => (b.kind === lean) - (a.kind === lean));
  return found;
}

const INFO_KEYS = ["title", "poster", "backdrop", "overview", "genres", "rating", "year", "runtimeMinutes", "ids"];
function infoOf(page) {
  const info = {};
  for (const k of INFO_KEYS) if (page && page[k] !== undefined) info[k] = page[k];
  return info;
}

/** The year the ref carries (as a string) when the page gave none. */
export function withYear(info, r) {
  if (!info.year && /^(19|20)\d{2}$/.test(r.year)) info.year = r.year;
  return info;
}

export async function details(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "movie") return null;
  return withYear(infoOf((await withBackup(() => am.details(r), () => org.details(r))).value), r);
}

export async function episodes(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "series") throw kino.error("not_found", "not a series ref: " + ref, { userMessage: t("notFound") });
  const answer = (await withBackup(() => am.episodes(r), () => org.episodes(r))).value;
  if (!answer.episodes.length) throw kino.error("not_found", "no episodes for " + ref, { userMessage: t("noEpisodes") });
  return { series: withYear(infoOf(answer.series), r), episodes: answer.episodes };
}
