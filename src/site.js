// The site and the one way this plugin reads it: a plain kino.fetch of a server-rendered page (no JavaScript runs).
import { t } from "./i18n.js";

export const SITE = "https://www.cinecalidad.am";
export const UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";

// A title page is read by details() and again by resolve() moments later; a short memo saves the second trip.
const MEMO_MS = 60000;
const MEMO_MAX = 6;
const memo = new Map();

/** A path of the site (or a full address on it) as HTML text. Throws a KinoError the person can read. */
export async function getHtml(path, { timeoutMs = 12000 } = {}) {
  const url = /^https?:\/\//.test(path) ? path : SITE + path;
  const hit = memo.get(url);
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.html;
  let res;
  try {
    res = await kino.fetch(url, { headers: { "User-Agent": UA, Referer: SITE + "/" }, timeoutMs });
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

const SLUG = "([A-Za-z0-9%._~-]{1,200})";
const MOVIE = new RegExp(`^m:${SLUG}$`);
const SERIES = new RegExp(`^s:${SLUG}$`);
const EPISODE = new RegExp(`^e:${SLUG}$`);

/** The page of a title ref: m:<slug> a movie, s:<slug> a series, e:<slug> an episode. Null for anything else. */
export function titlePath(ref) {
  const r = String(ref || "");
  let m;
  if ((m = MOVIE.exec(r))) return `/ver-pelicula/${m[1]}/`;
  if ((m = SERIES.exec(r))) return `/ver-serie/${m[1]}/`;
  if ((m = EPISODE.exec(r))) return `/ver-el-episodio/${m[1]}/`;
  return null;
}
