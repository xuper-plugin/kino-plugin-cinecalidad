// What Kino lists: Home rows, the CineCalidad section (8 tabs), Categorías (24 tiles), browse pages, search, a movie's
// details and a series' episodes. Lists both sites have come from cinecalidad.am, or cinecalidad.org when .am is down
// (backup.js). The groupings only .org has (animes, telenovelas, a type by genre, platforms, languages, countries,
// quality: list refs t:… and f:…) come from .org alone.
import * as am from "./am.js";
import * as org from "./org.js";
import { withBackup } from "./backup.js";
import { parseRef } from "./refs.js";
import { t } from "./i18n.js";

export const FIRST_YEAR = 1995;
const MAX_TABS = 8;
const MAX_ROWS = 20;
const FIXED_TABS = ["inicio", "peliculas", "series", "animes", "generos", "plataformas"];
const TAB_TEXT = { inicio: "tabHome", peliculas: "rowMovies", series: "rowSeries", animes: "tabAnime", generos: "tabGenres", plataformas: "tabPlatforms" };

const GENRE_TEXT = {
  accion: "action", animacion: "animation", aventura: "adventure", belica: "war", "ciencia-ficcion": "scifi",
  comedia: "comedy", crimen: "crime", documental: "documentary", drama: "drama", familia: "family", fantasia: "fantasy",
  historia: "history", misterio: "mystery", musica: "music", romance: "romance", suspense: "thriller", terror: "horror",
  "action-adventure": "actionAdventure", "sci-fi-fantasy": "scifiFantasy", kids: "kids", reality: "reality",
  "war-politics": "warPolitics",
};
const genreTitle = (slug) => t("genre_" + GENRE_TEXT[slug]);

/** The genre pages both sites have (the Géneros tab). */
export const GENRES = [
  "accion", "animacion", "aventura", "belica", "ciencia-ficcion", "comedia", "crimen", "documental", "drama", "familia",
  "fantasia", "historia", "misterio", "musica", "romance", "suspense", "terror",
];
// Per type, the genres .org files them under (series and animes use TMDB's TV genres).
const MOVIE_GENRES = ["accion", "aventura", "comedia", "drama", "terror", "suspense", "ciencia-ficcion", "animacion", "romance", "crimen", "familia", "fantasia", "misterio"];
const SERIES_GENRES = ["drama", "comedia", "crimen", "misterio", "action-adventure", "sci-fi-fantasy", "animacion", "kids", "documental", "reality", "familia", "war-politics"];
const ANIME_GENRES = ["action-adventure", "sci-fi-fantasy", "comedia", "drama", "misterio", "fantasia", "romance", "aventura", "accion", "terror"];

/** Streaming platforms, [.org slug, brand name]. */
export const PLATFORMS = [
  ["netflix", "Netflix"], ["disney-plus", "Disney+"], ["amazon-prime-video", "Prime Video"], ["hbo-max", "HBO Max"],
  ["paramount-plus", "Paramount+"], ["crunchyroll", "Crunchyroll"], ["vix", "ViX"],
];
const LANGS = ["latino", "castellano", "subtitulado"];
const COUNTRIES = [["mexico", "mexico"], ["espana", "espana"], ["colombia", "colombia"], ["argentina", "argentina"], ["corea-del-sur", "koreaSouth"], ["japon", "japan"]];
const QUALITY_4K = "4k-ultra-hd,web-dl-4k-hdr,web-dl-4k,web-dl-4k-hdr10";
const CATEGORY_GENRES = ["accion", "comedia", "drama", "terror", "animacion", "ciencia-ficcion", "romance", "suspense", "aventura", "familia"];

async function listPage(ref, page) {
  if (/^[tf]:/.test(ref)) return org.list(ref, page);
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

export function home() {
  return rowsOf([
    { id: "latest", title: t("homeLatest"), ref: "l:home" },
    { id: "series", title: t("homeSeries"), ref: "l:series" },
  ]);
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
      return [{ id: "movies", title: t("rowLatest"), ref: "l:movies" }, ...byGenre("m", "movies", MOVIE_GENRES)];
    case "series":
      return [{ id: "series", title: t("rowLatest"), ref: "l:series" }, ...byGenre("s", "tvshows", SERIES_GENRES)];
    case "animes":
      return [{ id: "anime", title: t("rowLatest"), ref: "t:animes" }, ...byGenre("a", "animes", ANIME_GENRES)];
    case "generos":
      return GENRES.map((g) => ({ id: "g-" + g, title: genreTitle(g), ref: "g:" + g }));
    case "plataformas":
      return PLATFORMS.map(([slug, name]) => ({ id: "p-" + slug, title: name, ref: `f:any:providers:${slug}` }));
    default:
      return [
        { id: "latest", title: t("rowLatest"), ref: "l:home" },
        { id: "y" + now, title: t("rowReleases", { year: now }), ref: "y:" + now },
        { id: "movies", title: t("rowMovies"), ref: "l:movies" },
        { id: "series", title: t("rowSeries"), ref: "l:series" },
        { id: "anime", title: t("rowAnime"), ref: "t:animes" },
        { id: "novels", title: t("rowNovels"), ref: "t:novels" },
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

export async function details(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "movie") return null;
  return infoOf((await withBackup(() => am.details(r), () => org.details(r))).value);
}

export async function episodes(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "series") throw kino.error("not_found", "not a series ref: " + ref, { userMessage: t("notFound") });
  const answer = (await withBackup(() => am.episodes(r), () => org.episodes(r))).value;
  if (!answer.episodes.length) throw kino.error("not_found", "no episodes for " + ref, { userMessage: t("noEpisodes") });
  return { series: infoOf(answer.series), episodes: answer.episodes };
}
