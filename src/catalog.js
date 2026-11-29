// What Kino lists: Home rows, the CineCalidad section (Inicio + year tabs), Categorías, browse pages, search,
// a movie's details and a series' episodes. Every list and title comes from cinecalidad.am, or from cinecalidad.org
// when .am is down (backup.js); both answer the same refs (am.js lists them).
import * as am from "./am.js";
import * as org from "./org.js";
import { withBackup } from "./backup.js";
import { parseRef } from "./refs.js";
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

async function listPage(ref, page) {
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
