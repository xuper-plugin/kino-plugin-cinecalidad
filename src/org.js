// cinecalidad.org, the backup: the same catalog and the same video links as cinecalidad.am, behind a JavaScript app,
// read through the JSON API that app uses. Its titles are named "<.am slug>-<year>" (a repeated name gets "-2"), so
// items listed from here carry the same refs and ids as .am's, and a ref from .am finds its title here.
import { t } from "./i18n.js";
import { UA } from "./am.js";
import { titleRef, episodeRef, itemId } from "./refs.js";
import { decode, ratingOf, hostName } from "./parse.js";

export const ORG = "https://cinecalidad.org";
const API = ORG + "/wp-api/v1";
const UPLOADS = ORG + "/wp-content/uploads";
const STILLS = "https://image.tmdb.org/t/p/w300";
const PER_PAGE = 24;
const MAX_SEASONS = 40;
// .am lists animes and telenovelas as series; .org keeps them as their own types, with the same episode and player API.
const TYPES = { movie: ["movies"], series: ["tvshows", "animes", "novels"] };
const KIND = { movies: "movie", tvshows: "series", animes: "series", novels: "series" };

async function api(path, params = {}, { timeoutMs = 9000 } = {}) {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("&");
  const url = API + path + (qs ? "?" + qs : "");
  let res;
  try {
    res = await kino.fetch(url, { headers: { "User-Agent": UA, Accept: "application/json", Referer: ORG + "/" }, timeoutMs });
  } catch (e) {
    throw kino.error("unavailable", `fetch ${url}: ${(e && e.code) || e}`, { userMessage: t("siteDown") });
  }
  if (res.status === 404) throw kino.error("not_found", "404 " + url, { userMessage: t("notFound") });
  if (!res.ok) throw kino.error("unavailable", `http ${res.status} ${url}`, { userMessage: t("siteDown") });
  let body;
  try {
    body = JSON.parse(await res.text());
  } catch (_) {
    throw kino.error("unavailable", "not JSON: " + url, { userMessage: t("siteDown") });
  }
  // {error: true, message} is the API's answer for a missing title and for a search with no results.
  if (!body || body.error) throw kino.error("not_found", `${url}: ${(body && body.message) || "error"}`, { userMessage: t("notFound") });
  return body.data;
}

const orEmpty = (fallback) => (e) => {
  if (e && e.code === "not_found") return fallback;
  throw e;
};

/** A .org slug as .am's slug and its year: "batman-ninja-2018" → batman-ninja, 2018; "tornado-1996-2" → tornado, 1996. */
export function splitSlug(slug) {
  const m = /^(.+?)-((?:19|20)\d{2})(?:-\d{1,2})?$/.exec(String(slug || ""));
  return m ? { slug: m[1], year: m[2] } : { slug: String(slug || ""), year: "" };
}

const titleOf = (s) => decode(String(s || "")).replace(/\s*\((?:19|20)\d{2}\)\s*$/, "").trim();

/**
 * A movie, series, anime or telenovela post as a Kino item with .am's ref and id; null for the site's other kinds (wwe).
 * The backdrop only with `backdrop` (the slider and a title's page): Kino draws a list card that has one wide, and .am's
 * cards have none, so lists keep one shape.
 */
export function itemOf(p, { backdrop = false } = {}) {
  const kind = KIND[p && p.type];
  if (!kind) return null;
  const { slug, year: slugYear } = splitSlug(p.slug);
  const title = titleOf(p.title);
  if (!slug || !title) return null;
  const year = slugYear || String(p.release_date || "").slice(0, 4);
  const item = { id: itemId(kind, slug), ref: titleRef(kind, slug, year), title, kind };
  const img = p.images || {};
  if (img.poster) item.poster = UPLOADS + img.poster;
  if (backdrop && img.backdrop) item.backdrop = UPLOADS + img.backdrop;
  if (/^\d{4}$/.test(year)) item.year = year;
  const overview = decode(p.overview || "").trim();
  if (overview) item.overview = overview;
  const rating = ratingOf(p.rating);
  if (rating) item.rating = rating;
  const minutes = Math.round(parseFloat(p.runtime));
  if (kind === "movie" && minutes >= 1 && minutes <= 1000) item.runtimeMinutes = minutes;
  return item;
}

function pageOf(data, page, opts) {
  const items = ((data && data.posts) || []).map((p) => itemOf(p, opts)).filter(Boolean);
  const last = Number(data && data.pagination && data.pagination.last_page) || 0;
  return { items, next: items.length && last > page ? String(page + 1) : null };
}

const termIds = new Map();
async function termId(tax, slug) {
  const key = tax + "/" + slug;
  if (!termIds.has(key)) termIds.set(key, (await api(`/listing/tax/${tax}/${encodeURIComponent(slug)}`)).term_id);
  return termIds.get(key);
}

export const LIST_TYPES = ["any", "movies", "tvshows", "animes", "novels"];
export const TAXONOMIES = ["genres", "years", "providers", "lang", "country", "quality"];
const TERMS = "[a-z0-9-]{1,60}(?:,[a-z0-9-]{1,60}){0,3}";
const FILTERED = new RegExp(`^f:(${LIST_TYPES.join("|")}):(${TAXONOMIES.join("|")}):(${TERMS})$`);
const COMBINED = new RegExp(`^x:(${LIST_TYPES.join("|")})((?:\\|(?:${TAXONOMIES.join("|")})=${TERMS}){0,6})$`);

/**
 * The API query of a list ref: { type, filters: [{ tax, slugs }] }, or null. Besides .am's refs (l:home, l:movies,
 * l:series, g:<genre>, y:<year>), only .org answers t:<type> (animes, novels), f:<type>:<taxonomy>:<slug>[,<slug>…] (a
 * type filtered by up to four terms of one taxonomy: the API reads no more than four) and
 * x:<type>|<taxonomy>=<slugs>|… (the filters sheet: several taxonomies at once, each at most once).
 */
export function listQuery(ref) {
  const r = String(ref || "");
  let m;
  if (r === "l:home") return { type: "any", filters: [] };
  if (r === "l:movies") return { type: "movies", filters: [] };
  if (r === "l:series") return { type: "tvshows", filters: [] };
  if ((m = /^t:(animes|novels)$/.exec(r))) return { type: m[1], filters: [] };
  // The most watched (the site's "populares"): today, this week or this month, of every type or one.
  if ((m = /^top:(day|week|month):(any|movies|tvshows|animes)$/.exec(r))) return { type: m[2], filters: [], top: m[1] };
  if ((m = /^g:([a-z0-9-]{1,80})$/.exec(r))) return { type: "any", filters: [{ tax: "genres", slugs: [m[1]] }] };
  if ((m = /^y:(\d{4})$/.exec(r))) return { type: "any", filters: [{ tax: "years", slugs: [m[1]] }] };
  if ((m = FILTERED.exec(r))) return { type: m[1], filters: [{ tax: m[2], slugs: m[3].split(",") }] };
  if ((m = COMBINED.exec(r))) {
    const filters = m[2].split("|").filter(Boolean).map((part) => {
      const [tax, terms] = part.split("=");
      return { tax, slugs: terms.split(",") };
    });
    return new Set(filters.map((f) => f.tax)).size === filters.length ? { type: m[1], filters } : null;
  }
  return null;
}

/** The ref of the filters sheet's picks ({ tax: [slugs] }), or null when nothing is picked. */
export function combinedRef(type, picks) {
  const t0 = LIST_TYPES.includes(type) ? type : "any";
  const parts = TAXONOMIES
    .map((tax) => [tax, (Array.isArray(picks[tax]) ? picks[tax] : []).filter((s) => /^[a-z0-9-]{1,60}$/.test(s)).slice(0, 4)])
    .filter(([, slugs]) => slugs.length > 0)
    .map(([tax, slugs]) => `|${tax}=${slugs.join(",")}`);
  return parts.length || t0 !== "any" ? `x:${t0}${parts.join("")}` : null;
}

/** A list from the API; `backdrops` keeps each title's wide picture (the slider). */
export async function list(ref, page, { backdrops = false } = {}) {
  const q = listQuery(ref);
  if (!q) throw kino.error("not_found", "unknown list " + ref, { userMessage: t("notFound") });
  if (q.top) {
    const data = await api("/tops", { postType: q.type, range: q.top, page, orderBy: "latest", order: "desc", postsPerPage: PER_PAGE });
    return pageOf(data, page, { backdrop: backdrops });
  }
  const filter = {};
  for (const f of q.filters) filter[f.tax] = await Promise.all(f.slugs.map((s) => termId(f.tax, s)));
  const data = await api(`/listing/${q.type}`, {
    ...(q.filters.length ? { filter: JSON.stringify(filter) } : {}),
    page, orderBy: "latest", order: "desc", postType: q.type, postsPerPage: PER_PAGE,
  });
  return pageOf(data, page, { backdrop: backdrops });
}

export async function search(q, page) {
  return pageOf(await api("/search", { postType: "any", q, postsPerPage: PER_PAGE, page }).catch(orEmpty(null)), page);
}

/** The post of the .am title `slug`, preferring its year; a repeated .am name ("tornado-3") matches by name and year. */
export function matchPost(posts, types, slug, year) {
  const base = slug.replace(/-\d{1,2}$/, "");
  const mine = (posts || []).filter((p) => p && types.includes(p.type) && p._id).map((p) => ({ p, ...splitSlug(p.slug) }));
  const hit = (year ? mine.find((c) => c.p.slug === `${slug}-${year}`) : null)
    || mine.find((c) => c.slug === slug && (!year || c.year === year))
    || (year ? mine.find((c) => c.slug === base && c.year === year) : null)
    || (year ? null : mine.find((c) => c.slug === base));
  return hit ? hit.p : null;
}

function wordsOf(slug) {
  let s = slug.replace(/-\d{1,2}$/, "");
  try { s = decodeURIComponent(s); } catch (_) { /* keep it as it is */ }
  return s.split("-").filter(Boolean);
}

const found = new Map();
async function find(kind, slug, year) {
  const types = TYPES[kind];
  const key = `${kind}:${slug}:${year}`;
  if (found.has(key)) return found.get(key);
  let post = null;
  for (const type of year ? types : []) {
    const p = await api(`/single/${type}`, { slug: `${slug}-${year}`, postType: type }).catch(orEmpty(null));
    if (p && p._id) { post = { ...p, type: p.type || type }; break; }
  }
  if (!post) {
    // The search matches the title as written; punctuation ("Batman, el Valiente") breaks a full phrase, so the
    // longest word is the second try.
    const words = wordsOf(slug);
    const longest = words.slice().sort((a, b) => b.length - a.length)[0] || "";
    // One type per search: the API answers at most 30 titles, and a broad word across every type can push the
    // title past them.
    search: for (const q of [...new Set([words.join(" "), longest])]) {
      if (q.length < 2) continue;
      for (const type of types) {
        const data = await api("/search", { postType: type, q, postsPerPage: 30 }).catch(orEmpty(null));
        post = matchPost(data && data.posts, types, slug, year);
        if (post) break search;
      }
    }
  }
  if (!post) throw kino.error("not_found", `${kind} ${slug} ${year} not on the backup`, { userMessage: t("notFound") });
  found.set(key, post);
  if (found.size > 50) found.delete(found.keys().next().value);
  return post;
}

function infoOf(p) {
  const item = itemOf(p, { backdrop: true }) || {};
  const info = {};
  for (const k of ["title", "poster", "backdrop", "overview", "rating", "year", "runtimeMinutes"]) if (item[k] !== undefined) info[k] = item[k];
  return info;
}

export async function details(title) {
  return infoOf(await find("movie", title.slug, title.year));
}

async function seasonEpisodes(id, season) {
  const out = [];
  for (let page = 1; page <= 5; page++) {
    const data = await api("/single/episodes/list", { _id: id, season, page, postsPerPage: 100 }).catch(orEmpty(null));
    out.push(...((data && data.posts) || []).map((x) => x.episode || x));
    if (page >= (Number(data && data.pagination && data.pagination.last_page) || 1)) break;
  }
  return out;
}

/**
 * Every season's episodes. `latest_episode` names the last season when the site keeps it; when it does not, seasons are
 * read four at a time until one comes back empty.
 */
async function allSeasons(show) {
  const known = Math.min(MAX_SEASONS, Number(show.latest_episode && show.latest_episode.season) || 0);
  const one = (s) => seasonEpisodes(show._id, s).catch(() => []);
  if (known) return Promise.all(Array.from({ length: known }, (_, i) => one(i + 1)));
  const out = [];
  for (let start = 1; start <= MAX_SEASONS; start += 4) {
    const batch = await Promise.all([0, 1, 2, 3].map((i) => start + i).filter((s) => s <= MAX_SEASONS).map(one));
    for (const list of batch) {
      if (!list.length) return out;
      out.push(list);
    }
  }
  return out;
}

const GENERIC_EPISODE = /Temporada\s+\d+\s+Episodio\s+\d+\s*$/i;

export async function episodes(title) {
  let show = await find("series", title.slug, title.year);
  if (!show.latest_episode) {
    const full = await api(`/single/${show.type}`, { slug: show.slug, postType: show.type }).catch(orEmpty(null));
    if (full && full._id) show = { ...show, ...full };
  }
  const year = title.year || splitSlug(show.slug).year;
  const lists = await allSeasons(show);
  const out = [];
  const seen = new Set();
  let tmdb = 0;
  for (const e of lists.flat()) {
    const season = Number(e.season_number);
    const number = Number(e.episode_number);
    if (!(season >= 1 && number >= 1) || seen.has(season + "x" + number)) continue;
    seen.add(season + "x" + number);
    const ep = { season, number, ref: episodeRef("", title.slug, year, season, number) };
    const name = decode(e.title || "").trim();
    if (name && !GENERIC_EPISODE.test(name)) ep.title = name;
    const overview = decode(e.overview || "").trim();
    if (overview) ep.overview = overview;
    if (e.still_path) ep.still = STILLS + e.still_path;
    const minutes = parseInt(e.runtime, 10);
    if (minutes >= 1 && minutes <= 1000) ep.runtimeMinutes = minutes;
    if (!tmdb && Number(e.show_id) > 0) tmdb = Number(e.show_id);
    out.push(ep);
  }
  out.sort((a, b) => a.season - b.season || a.number - b.number);
  return { series: { ...infoOf(show), ...(tmdb ? { ids: { tmdb } } : {}) }, episodes: out };
}

/** The embeds of a movie or an episode, as { url, name } like .am's player buttons. */
export async function servers(r) {
  let postId;
  let parent = {};
  if (r.kind === "movie") {
    postId = (await find("movie", r.slug, r.year))._id;
  } else {
    const show = await find("series", r.series, r.year);
    const ep = (await seasonEpisodes(show._id, r.season)).find((e) => Number(e.episode_number) === r.episode);
    if (!ep) throw kino.error("not_found", `no S${r.season}E${r.episode} of ${r.series} on the backup`, { userMessage: t("notFound") });
    postId = ep._id;
    parent = { parentType: show.type };
  }
  const data = await api("/player", { postId, demo: 0, ...parent });
  const seen = new Set();
  return ((data && data.embeds) || [])
    .filter((e) => e && /^https?:\/\//i.test(e.url) && !/youtube\.com|youtu\.be/i.test(e.url) && !seen.has(e.url) && seen.add(e.url))
    .map((e) => ({ url: e.url, name: hostName(e.url) }));
}

/** How the API answers right now, for the settings form. */
export async function status() {
  const started = Date.now();
  try {
    await api("/listing/latest", { postTypes: "movies", postsPerPage: 1 }, { timeoutMs: 8000 });
    return t("statusOk", { ms: Date.now() - started });
  } catch (e) {
    return e && e.code === "not_found" ? t("statusHttp", { code: 404 }) : t("statusDown");
  }
}
