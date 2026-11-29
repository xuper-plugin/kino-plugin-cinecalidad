// cinecalidad.am, the main site: server-rendered pages read with a plain kino.fetch (no JavaScript runs).
//
// List refs (browse) and their pages:
//   l:home      the home page, newest first (movies and series)     /page/N/
//   l:movies    movies only                                          /ver-pelicula/page/N/
//   l:series    series only                                          /ver-serie/page/N/
//   g:<slug>    a genre                                              /genero-de-la-pelicula/<slug>/page/N/
//   y:<year>    a release year                                       /release/<year>/page/N/
import { t } from "./i18n.js";
import { parseCards, parseServers, parseTitlePage, parseEpisodes, episodePageOf } from "./parse.js";

export const AM = "https://www.cinecalidad.am";
export const UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";

// A title page is read by details() and again by resolve() moments later; a short memo saves the second trip.
const MEMO_MS = 60000;
const MEMO_MAX = 6;
const memo = new Map();

/** A path of the site as HTML text. Throws a KinoError: not_found on a 404, unavailable when the site does not answer. */
export async function getHtml(path, { timeoutMs = 8000 } = {}) {
  const url = AM + path;
  const hit = memo.get(url);
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.html;
  let res;
  try {
    res = await kino.fetch(url, { headers: { "User-Agent": UA, Referer: AM + "/" }, timeoutMs });
  } catch (e) {
    throw kino.error("unavailable", `fetch ${url}: ${(e && e.code) || e}`, { userMessage: t("siteDown") });
  }
  if (res.status === 404) throw kino.error("not_found", "404 " + url, { userMessage: t("notFound") });
  if (!res.ok) throw kino.error("unavailable", `http ${res.status} ${url}`, { userMessage: t("siteDown") });
  const html = await res.text();
  memo.set(url, { at: Date.now(), html });
  if (memo.size > MEMO_MAX) memo.delete(memo.keys().next().value);
  return html;
}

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
  return html.includes(`"${AM}${tail}`) || html.includes(`"${tail}`);
}

export async function list(ref, page) {
  const base = listBase(ref);
  if (!base) throw kino.error("not_found", "unknown list " + ref, { userMessage: t("notFound") });
  const html = await getHtml(page > 1 ? `${base}page/${page}/` : base);
  const items = parseCards(html, badge);
  return { items, next: items.length && linksToPage(html, base, page + 1) ? String(page + 1) : null };
}

export async function search(q, page) {
  const html = await getHtml((page > 1 ? `/page/${page}/` : "/") + "?s=" + encodeURIComponent(q));
  const items = parseCards(html, badge);
  return { items, next: items.length && linksToPage(html, "/", page + 1, "?s=") ? String(page + 1) : null };
}

export async function details(title) {
  return parseTitlePage(await getHtml(`/ver-pelicula/${title.slug}/`));
}

export async function episodes(title) {
  const html = await getHtml(`/ver-serie/${title.slug}/`);
  return { series: parseTitlePage(html), episodes: parseEpisodes(html, title.slug, title.year) };
}

/** The player buttons of a movie or episode. An episode listed by the backup has no .am page yet: its series page names it. */
export async function servers(r) {
  if (r.kind === "movie") return parseServers(await getHtml(`/ver-pelicula/${r.slug}/`));
  let page = r.page;
  if (!page) page = episodePageOf(await getHtml(`/ver-serie/${r.series}/`), r.season, r.episode);
  if (!page) throw kino.error("not_found", `no S${r.season}E${r.episode} of ${r.series}`, { userMessage: t("notFound") });
  return parseServers(await getHtml(`/ver-el-episodio/${page}/`));
}

/** How the site answers right now, for the settings form. */
export async function status() {
  const started = Date.now();
  try {
    const res = await kino.fetch(AM + "/", { method: "HEAD", headers: { "User-Agent": UA }, timeoutMs: 8000 });
    return res.ok ? t("statusOk", { ms: Date.now() - started }) : t("statusHttp", { code: res.status });
  } catch (_) {
    return t("statusDown");
  }
}
