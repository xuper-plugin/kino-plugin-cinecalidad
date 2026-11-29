// What Kino lists: Home rows, the CineCalidad section (Inicio + year tabs), Categorías, browse pages, search,
// a movie's details and a series' episodes.
//
// List refs (browse):
//   l:home      the home page, newest first (movies and series)     /page/N/
//   l:movies    movies only                                          /ver-pelicula/page/N/
//   l:series    series only                                          /ver-serie/page/N/
//   g:<slug>    a genre                                              /genero-de-la-pelicula/<slug>/page/N/
//   y:<year>    a release year                                       /release/<year>/page/N/
import { SITE, getHtml, titlePath } from "./site.js";
import { parseCards, parseTitlePage, parseEpisodes } from "./parse.js";
import { t } from "./i18n.js";

export const FIRST_YEAR = 1995;
const YEARS_PER_TAB = 8;
const MAX_TABS = 8;

/** The site's genre pages, [slug, text key]. */
export const GENRES = [
  ["accion", "action"],
  ["animacion", "animation"],
  ["aventura", "adventure"],
  ["belica", "war"],
  ["ciencia-ficcion", "scifi"],
  ["comedia", "comedy"],
  ["crimen", "crime"],
  ["documental", "documentary"],
  ["drama", "drama"],
  ["familia", "family"],
  ["fantasia", "fantasy"],
  ["historia", "history"],
  ["misterio", "mystery"],
  ["musica", "music"],
  ["romance", "romance"],
  ["suspense", "thriller"],
  ["terror", "horror"],
  ["universo-marvel", "marvel"],
  ["peliculas-de-dc-comics-online-cinecalidad", "dc"],
];

const badge = (s, e) => t("lastEpisode", { s, e });

/** The first page's path of a list ref, without the page part, or null. */
export function listBase(ref) {
  const r = String(ref || "");
  let m;
  if (r === "l:home") return "/";
  if (r === "l:movies") return "/ver-pelicula/";
  if (r === "l:series") return "/ver-serie/";
  if ((m = /^g:([a-z0-9-]{1,80})$/.exec(r))) return `/genero-de-la-pelicula/${m[1]}/`;
  if ((m = /^y:(\d{4})$/.exec(r))) return `/release/${m[1]}/`;
  return null;
}

/** True when the page links to page `n` of the same list (its pagination). */
export function linksToPage(html, base, n, query = "") {
  const tail = `${base}page/${n}/${query}`;
  return html.includes(`"${SITE}${tail}`) || html.includes(`"${tail}`);
}

async function listPage(ref, page) {
  const base = listBase(ref);
  if (!base) throw kino.error("not_found", "unknown list " + ref, { userMessage: t("notFound") });
  const html = await getHtml(page > 1 ? `${base}page/${page}/` : base);
  const items = parseCards(html, badge);
  return { items, next: items.length && linksToPage(html, base, page + 1) ? String(page + 1) : null };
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

/** Year tabs, newest first: 8 years each, down to FIRST_YEAR, as many as fit beside Inicio. */
export function yearTabs(now = new Date().getFullYear()) {
  const tabs = [];
  for (let to = now; to >= FIRST_YEAR && tabs.length < MAX_TABS - 1; to -= YEARS_PER_TAB) {
    const from = Math.max(FIRST_YEAR, to - YEARS_PER_TAB + 1);
    const years = [];
    for (let y = to; y >= from; y--) years.push(y);
    tabs.push({ id: "y" + to, label: `${to} – ${from}`, years });
  }
  return tabs;
}

export async function section(arg) {
  const years = yearTabs();
  const tabs = [{ id: "inicio", label: t("tabHome") }, ...years.map(({ id, label }) => ({ id, label }))];
  const wanted = years.find((y) => y.id === (arg && arg.tab));
  if (wanted) {
    const rows = await rowsOf(wanted.years.map((y) => ({ id: "y" + y, title: String(y), ref: "y:" + y })));
    return { tabs, tab: wanted.id, rows };
  }
  const now = new Date().getFullYear();
  const rows = await rowsOf([
    { id: "latest", title: t("rowLatest"), ref: "l:home" },
    { id: "movies", title: t("rowMovies"), ref: "l:movies" },
    { id: "series", title: t("rowSeries"), ref: "l:series" },
    { id: "y" + now, title: t("rowReleases", { year: now }), ref: "y:" + now },
  ]);
  return { tabs, tab: "inicio", rows };
}

export async function categories() {
  return [
    { id: "movies", title: t("allMovies"), ref: "l:movies" },
    { id: "series", title: t("allSeries"), ref: "l:series" },
    ...GENRES.map(([slug, key]) => ({ id: "g-" + slug, title: t("genre_" + key), ref: "g:" + slug })),
  ];
}

export async function search(query) {
  const q = String((query && query.q) || "").trim();
  if (!q) return [];
  const page = pageOf(query && query.cursor);
  const html = await getHtml((page > 1 ? `/page/${page}/` : "/") + "?s=" + encodeURIComponent(q));
  const items = parseCards(html, badge);
  const lean = query && query.type;
  if (lean === "movie" || lean === "series") items.sort((a, b) => (b.kind === lean) - (a.kind === lean));
  const next = items.length && linksToPage(html, "/", page + 1, "?s=") ? String(page + 1) : null;
  return { items, next };
}

function infoOf(page) {
  const info = {};
  for (const k of ["title", "poster", "overview", "genres", "rating", "ids"]) if (page[k] !== undefined) info[k] = page[k];
  return info;
}

export async function details(ref) {
  if (!/^m:/.test(String(ref || ""))) return null;
  const path = titlePath(ref);
  if (!path) return null;
  return infoOf(parseTitlePage(await getHtml(path)));
}

export async function episodes(ref) {
  const path = /^s:/.test(String(ref || "")) ? titlePath(ref) : null;
  if (!path) throw kino.error("not_found", "not a series ref: " + ref, { userMessage: t("notFound") });
  const html = await getHtml(path);
  const list = parseEpisodes(html);
  if (!list.length) throw kino.error("not_found", "no episodes on " + path, { userMessage: t("noEpisodes") });
  return { series: infoOf(parseTitlePage(html)), episodes: list };
}
