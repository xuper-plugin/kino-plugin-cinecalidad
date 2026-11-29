// @ts-check
/// <reference path="./kino.d.ts" />
// CineCalidad: Spanish-language movies and series from cinecalidad.am (mirror: cinecalidad.org).
// HTML scraper — no API, no login needed. The site uses the DooPlay WordPress theme.
// Resolution: resolver plugin (kino.plugins.call) first, kino.browser.capture as fallback.
//
// Refs:
//   m:{slug}                       — movie  → /ver-pelicula/{slug}/
//   s:{slug}                       — series → /ver-serie/{slug}/
//   e:{series-slug}:{season}:{ep}  — episode → /ver-el-episodio/{slug}-{s}x{e}/
//   lazy:{urlencode(embedUrl)}      — alternative server, resolved on demand
//
// Read top to bottom: 1. texts  2. settings  3. http  4. parsers
//                     5. home/section/browse/categories/search/details/episodes/resolve  6. settings form

// ---- 1. texts ----

const T = {
  es: {
    noStreams: "No hay fuentes disponibles para este título ahora.",
    siteDown: "No se pudo conectar con CineCalidad. Revisa tu conexión.",
    notFound: "No encontramos ese título.",
    recentMovies: "Películas recientes",
    recentSeries: "Series recientes",
    needBrowser: "CineCalidad necesita permiso para abrir páginas ocultas. Apruébalo en sus ajustes.",
    movies: "Películas",
    series: "Series",
    action: "Acción", adventure: "Aventura", comedy: "Comedia", drama: "Drama",
    horror: "Terror", scifi: "Ciencia ficción", romance: "Romance", animation: "Animación",
    thriller: "Suspenso", family: "Familia", crime: "Crimen", fantasy: "Fantasía",
    mystery: "Misterio", western: "Western", music: "Música", history: "Historia",
    connected: "conectado", unreachable: "sin respuesta",
    clearCache: "Caché limpiada.",
  },
  en: {
    noStreams: "No streams available for this title right now.",
    siteDown: "Could not reach CineCalidad. Check your connection.",
    notFound: "We could not find that title.",
    recentMovies: "Recent movies",
    recentSeries: "Recent series",
    needBrowser: "CineCalidad needs permission to open hidden pages. Approve it in its settings.",
    movies: "Movies",
    series: "Series",
    action: "Action", adventure: "Adventure", comedy: "Comedy", drama: "Drama",
    horror: "Horror", scifi: "Sci-fi", romance: "Romance", animation: "Animation",
    thriller: "Thriller", family: "Family", crime: "Crime", fantasy: "Fantasy",
    mystery: "Mystery", western: "Western", music: "Music", history: "History",
    connected: "connected", unreachable: "unreachable",
    clearCache: "Cache cleared.",
  },
};

const isEs = () => !String(kino.language || "").toLowerCase().startsWith("en");
function t(key) { return (isEs() ? T.es : T.en)[key] || T.es[key] || key; }

// ---- 2. settings ----

function cfg(key, fallback) {
  try {
    const v = kino.config.get(key);
    return (v === null || v === undefined || v === "") ? fallback : v;
  } catch { return fallback; }
}

function baseUrl() {
  return String(cfg("mirror", "am")) === "org"
    ? "https://cinecalidad.org"
    : "https://www.cinecalidad.am";
}

// ---- 3. http ----

const UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";

async function fetchHtml(url, { timeoutMs = 14000 } = {}) {
  let r;
  try {
    r = await kino.fetch(url, { headers: { "User-Agent": UA }, timeoutMs });
  } catch {
    throw kino.error("unavailable", "fetch " + url, { userMessage: t("siteDown") });
  }
  if (r.status === 404) throw kino.error("not_found", "404 " + url, { userMessage: t("notFound") });
  if (!r.ok) throw kino.error("unavailable", "http " + r.status, { userMessage: t("siteDown") });
  return r.text();
}

// ---- 4. HTML parsers ----

/**
 * Parse content cards from a listing or search page.
 * Real articles have id="post-N"; ad articles have class "naadb" and no post id.
 */
function parseCards(html) {
  const items = [];
  const re = /<article\b([^>]+)>([\s\S]*?)<\/article>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const body = m[2];

    // Filter: only articles with a numeric WordPress post id
    if (!/id="post-\d+"/.test(attrs)) continue;

    // Type from class: "item movies" or "item tvshows"
    const typeM = /class="item (movies|tvshows)"/.exec(attrs);
    if (!typeM) continue;
    const kind = typeM[1] === "tvshows" ? "series" : "movie";

    // Slug from href
    const hrefM = /href="https?:\/\/[^"]+\/ver-(?:pelicula|serie)\/([\w-]+)\/"/i.exec(body);
    if (!hrefM) continue;
    const slug = hrefM[1];
    const ref = (kind === "series" ? "s:" : "m:") + slug;

    // Title from in_title div or img alt
    const titleM = /<div class="in_title">([^<]+)<\/div>/.exec(body)
                || /<img[^>]+alt="([^"]+)"/.exec(body);
    const title = (titleM ? titleM[1] : slug.replace(/-/g, " ")).trim();

    // Poster from TMDB img (src or data-src)
    const posterM = /(?:src|data-src)="(https:\/\/image\.tmdb\.org\/[^"]+)"/.exec(body);
    const poster = posterM ? posterM[1] : undefined;

    // Year
    const yearM = /<p>((?:19|20)\d{2})<\/p>/.exec(body);
    const year = yearM ? Number(yearM[1]) : undefined;

    // Overview
    const overviewM = /<p class="custom_synop">([^<]+)/.exec(body);
    const overview = overviewM ? overviewM[1].trim() : undefined;

    const item = { id: ref, ref, title, kind };
    if (poster) item.poster = poster;
    if (year) item.year = year;
    if (overview) item.overview = overview.slice(0, 300);
    items.push(item);
  }
  return items;
}

/**
 * Parse embed server buttons from a title or episode page.
 * DooPlay stores embed URLs in li[data-option] before JS rewrites them.
 * Skips YouTube trailers.
 */
function parseServers(html) {
  const servers = [];
  const liRe = /<li\b[^>]*>/g;
  let lm;
  while ((lm = liRe.exec(html)) !== null) {
    const tag = lm[0];
    if (!tag.includes("dooplay_player_option")) continue;
    if (tag.includes("trailer")) continue;

    const urlM = /data-option="([^"]+)"/.exec(tag);
    if (!urlM) continue;
    const url = urlM[1];
    if (!url.startsWith("http") || url.includes("youtube.com") || url.includes("youtu.be")) continue;

    // Server name: text content right after the opening tag, before any child tag
    const start = lm.index + tag.length;
    const end = html.indexOf("</li>", start);
    const inner = end > start ? html.slice(start, Math.min(end, start + 150)) : "";
    const name = inner.replace(/<[^>]+>/g, "").trim().split(/[\r\n ]/)[0].slice(0, 30) || "Servidor";

    servers.push({ url, name });
  }
  return servers;
}

/**
 * Parse metadata from a detail page (movie or series).
 * DooPlay theme layout: title in <h1>, poster from TMDB img, overview in a long <p>.
 */
function parseDetails(html, slug) {
  // Title — the first <h1> that is not the site's brand name
  const h1Re = /<h1[^>]*>([^<]{3,120})<\/h1>/g;
  let title = slug.replace(/-/g, " ");
  let hm;
  while ((hm = h1Re.exec(html)) !== null) {
    const c = hm[1].trim();
    if (c.length > 3 && c !== "Cinecalidad" && !/cinecalidad/i.test(c)) { title = c; break; }
  }

  // Poster
  const posterM = /(?:src|data-src)="(https:\/\/image\.tmdb\.org\/t\/p\/w342[^"]+)"/.exec(html);
  const poster = posterM ? posterM[1] : undefined;

  // Overview — paragraph with 80+ characters (the synopsis)
  const overviewM = /<p>([^<]{80,})<\/p>/.exec(html);
  const overview = overviewM ? overviewM[1].trim().slice(0, 800) : undefined;

  // Rating from div.rating (TMDB score displayed on the page)
  const ratingM = /<div[^>]+class="[^"]*rating[^"]*"[^>]*>([\d.]+)<\/div>/.exec(html);
  const rating = ratingM ? parseFloat(ratingM[1]) : undefined;

  // Year — from the release-year URL slug or year class
  const yearM = /fecha-de-lanzamiento\/((?:19|20)\d{2})\//.exec(html)
             || /class="[^"]*year[^"]*"[^>]*>((?:19|20)\d{2})/.exec(html);
  const year = yearM ? Number(yearM[1]) : undefined;

  // Genres from genre links
  const genres = [];
  const genreRe = /\/genero-de-la-pelicula\/[^/"]+\/"[^>]*>([^<]+)</g;
  let gm;
  while ((gm = genreRe.exec(html)) !== null) {
    const g = gm[1].trim();
    if (g && !genres.includes(g)) genres.push(g);
  }

  const d = { title };
  if (poster) d.poster = poster;
  if (overview) d.overview = overview;
  if (rating && !isNaN(rating) && rating > 0) d.rating = Math.round(rating * 10) / 10;
  if (year) d.year = year;
  if (genres.length) d.genres = genres.slice(0, 5);
  return d;
}

/**
 * Parse seasons and episodes from a series page.
 * DooPlay structure: each season in <div id="jstab" data-tab="N">
 * with <li class="mark-N"> episode items.
 */
function parseEpisodesFromHtml(html) {
  const eps = [];

  // Episode thumbnails in document order (align with episodes by index within each season)
  const thumbRe = /<div class="imagen">[\s\S]{0,300}?(?:data-src|src)="(https:\/\/image\.tmdb\.org[^"]+)"/g;
  const thumbs = [];
  let thm;
  while ((thm = thumbRe.exec(html)) !== null) thumbs.push(thm[1]);

  // Episodes: S{n}-E{n} numerando divs followed by episodiotitle
  const epRe = /<div class="numerando">S(\d+)-E(\d+)<\/div>\s*<div class="episodiotitle">\s*<a href="([^"]+)">([^<]*)<\/a>/g;
  let em;
  let idx = 0;
  while ((em = epRe.exec(html)) !== null) {
    const s = Number(em[1]);
    const e = Number(em[2]);
    const href = em[3];
    const epTitle = em[4].trim();

    // Extract series slug from the episode URL: /ver-el-episodio/{series-slug}-{s}x{e}/
    const slugM = /\/ver-el-episodio\/([\w-]+)-\d+x\d+\//.exec(href);
    const seriesSlug = slugM ? slugM[1] : "";

    const ep = {
      season: s,
      number: e,
      ref: `e:${seriesSlug}:${s}:${e}`,
      title: epTitle || `Episodio ${e}`,
    };
    if (thumbs[idx]) ep.still = thumbs[idx];
    eps.push(ep);
    idx++;
  }

  eps.sort((a, b) => a.season - b.season || a.number - b.number);
  return eps;
}

// ---- 5. home / section / browse / categories / search / details / episodes / resolve ----

export async function home() {
  const html = await fetchHtml(baseUrl() + "/");
  const all = parseCards(html);

  const movies = all.filter(i => i.kind === "movie").slice(0, 20);
  const series = all.filter(i => i.kind === "series").slice(0, 20);

  const rows = [];
  if (movies.length) rows.push({ id: "rcm", title: t("recentMovies"), ref: "browse:latest", items: movies });
  if (series.length) rows.push({ id: "rcs", title: t("recentSeries"), ref: "browse:latest", items: series });

  if (!rows.length) throw kino.error("unavailable", "empty home", { userMessage: t("siteDown") });
  return rows;
}

export async function section() {
  const rows = await home();
  const first = rows[0] && rows[0].items.find(i => i.poster);
  return {
    rows,
    ...(first ? { hero: { title: first.title, image: first.poster, text: (first.overview || "").slice(0, 300) || undefined } } : {}),
  };
}

export async function browse(ref, cursor) {
  const page = Math.max(1, parseInt(cursor || "1", 10) || 1);
  const parts = String(ref).split(":");

  let url;
  if (parts[0] === "browse" && parts[1] === "genre" && parts[2]) {
    const genre = parts[2];
    url = page === 1
      ? `${baseUrl()}/genero-de-la-pelicula/${genre}/`
      : `${baseUrl()}/genero-de-la-pelicula/${genre}/page/${page}/`;
  } else {
    // General catalog: paginate the homepage
    url = page === 1 ? baseUrl() + "/" : `${baseUrl()}/page/${page}/`;
  }

  const html = await fetchHtml(url);
  const items = parseCards(html);

  // Detect next page from presence of a /page/N/ link in pagination
  const hasNext = /href="[^"]+\/page\/\d+\/"/i.test(html) && items.length >= 8;
  return { items, next: hasNext ? String(page + 1) : undefined };
}

// Genre pages on cinecalidad.am use these slug patterns
const GENRES = [
  { slug: "accion",          key: "action"    },
  { slug: "aventura",        key: "adventure" },
  { slug: "comedia",         key: "comedy"    },
  { slug: "drama",           key: "drama"     },
  { slug: "terror",          key: "horror"    },
  { slug: "ciencia-ficcion", key: "scifi"     },
  { slug: "romance",         key: "romance"   },
  { slug: "animacion",       key: "animation" },
  { slug: "suspenso",        key: "thriller"  },
  { slug: "familia",         key: "family"    },
  { slug: "crimen",          key: "crime"     },
  { slug: "fantasia",        key: "fantasy"   },
  { slug: "misterio",        key: "mystery"   },
  { slug: "western",         key: "western"   },
  { slug: "musica",          key: "music"     },
  { slug: "historia",        key: "history"   },
];

export async function categories() {
  return GENRES.map(g => ({
    id: "g_" + g.slug,
    title: t(g.key),
    ref: "browse:genre:" + g.slug,
  }));
}

export async function search(query) {
  const q = (typeof query === "string" ? query : (query && query.q) || "").trim();
  if (!q) return [];

  let html;
  try { html = await fetchHtml(`${baseUrl()}/?s=${encodeURIComponent(q)}`); } catch { return []; }

  const items = parseCards(html);
  const lean = query && typeof query === "object" ? query.type : null;
  if (lean === "movie")  return [...items.filter(i => i.kind === "movie"),  ...items.filter(i => i.kind !== "movie")];
  if (lean === "series") return [...items.filter(i => i.kind === "series"), ...items.filter(i => i.kind !== "series")];
  return items.slice(0, 40);
}

export async function details(ref) {
  const m = /^([ms]):([\w-]+)$/.exec(String(ref || ""));
  if (!m) return null;
  const kind = m[1] === "s" ? "series" : "movie";
  const slug = m[2];
  const url = kind === "series"
    ? `${baseUrl()}/ver-serie/${slug}/`
    : `${baseUrl()}/ver-pelicula/${slug}/`;
  let html;
  try { html = await fetchHtml(url); } catch { return null; }
  return parseDetails(html, slug);
}

export async function episodes(ref) {
  const m = /^s:([\w-]+)$/.exec(String(ref || ""));
  if (!m) throw kino.error("not_found", "not a series ref", { userMessage: t("notFound") });
  const slug = m[1];

  const html = await fetchHtml(`${baseUrl()}/ver-serie/${slug}/`);
  const meta = parseDetails(html, slug);
  const eps = parseEpisodesFromHtml(html);

  if (!eps.length) throw kino.error("not_found", "no episodes for " + slug, { userMessage: t("notFound") });

  return {
    series: {
      title: meta.title,
      poster: meta.poster,
      overview: meta.overview,
      genres: meta.genres,
      year: meta.year,
      rating: meta.rating,
    },
    episodes: eps,
  };
}

// ---- resolve ----
// 1. Fetch the title/episode page and extract embed URLs from li[data-option].
// 2. For each server: try the resolver plugin first; if unavailable, use browser.capture.
// 3. Return the first working stream with remaining servers as alternatives.

const isHttp = (u) => typeof u === "string" && /^https?:\/\//.test(u);

function titlePageUrl(ref) {
  const movieM = /^m:([\w-]+)$/.exec(ref);
  if (movieM) return `${baseUrl()}/ver-pelicula/${movieM[1]}/`;

  const epM = /^e:([\w-]+):(\d+):(\d+)$/.exec(ref);
  if (epM) return `${baseUrl()}/ver-el-episodio/${epM[1]}-${epM[2]}x${epM[3]}/`;

  return null;
}

function headersFromStream(s) {
  const h = {};
  if (!s || !s.headers) return h;
  for (const e of s.headers) {
    if (e && e.name) h[e.name] = String(e.value || "");
  }
  if (s.referer && !h.Referer) h.Referer = s.referer;
  return h;
}

function mimeFromKind(kind) {
  if (kind === "hls") return "application/x-mpegurl";
  if (kind === "mp4") return "video/mp4";
  return undefined;
}

/** Try the resolver plugin (kino.plugins.call). Returns stream object or null. */
async function resolveViaPlugin(url) {
  if (typeof kino.plugins !== "object") return null;
  let r;
  try {
    r = await kino.plugins.call("resolver", "resolve", { url });
  } catch { return null; }

  if (!r || !Array.isArray(r.streams) || !r.streams.length) return null;
  const s = r.streams[0];
  if (!isHttp(s.url)) return null;

  return {
    url: s.url,
    mime: mimeFromKind(s.kind),
    headers: headersFromStream(s),
    label: s.server ? "CineCalidad · " + s.server : "CineCalidad",
    // Extra streams from the same extractor become direct alternatives
    extras: r.streams.slice(1, 8).filter(x => isHttp(x.url)),
  };
}

/** Try kino.browser.capture on the embed page. Returns stream object or null. */
async function resolveViaBrowser(url) {
  let cap;
  try {
    cap = await kino.browser.capture(url, { timeoutMs: 20000 });
  } catch (e) {
    if (e && (e.code === "not_allowed" || e.code === "browser_unavailable")) {
      throw kino.error("unavailable", "browser " + e.code, { userMessage: t("needBrowser") });
    }
    return null;
  }
  const media = cap && cap.media && cap.media[0];
  if (!media || !isHttp(media.url)) return null;
  return {
    url: media.url,
    mime: media.mime,
    headers: media.headers || {},
    label: "CineCalidad",
    extras: (cap.media || []).slice(1, 8).filter(x => isHttp(x.url)),
  };
}

export async function resolve(ref) {
  const r = String(ref || "");

  // Lazy alternative: a server deferred from a previous resolve call
  const lazyM = /^lazy:(.+)$/.exec(r);
  if (lazyM) {
    const url = decodeURIComponent(lazyM[1]);
    const stream = await resolveViaPlugin(url) || await resolveViaBrowser(url);
    if (stream) return { url: stream.url, mime: stream.mime, headers: stream.headers, label: stream.label };
    throw kino.error("unavailable", "lazy server failed", { userMessage: t("noStreams") });
  }

  const pageUrl = titlePageUrl(r);
  if (!pageUrl) throw kino.error("not_found", "unknown ref: " + r, { userMessage: t("notFound") });

  const html = await fetchHtml(pageUrl);
  const servers = parseServers(html);

  if (!servers.length) throw kino.error("unavailable", "no embeds found", { userMessage: t("noStreams") });

  // Try each server in order until one works
  for (let i = 0; i < Math.min(servers.length, 4); i++) {
    const sv = servers[i];
    let stream;
    try {
      stream = await resolveViaPlugin(sv.url) || await resolveViaBrowser(sv.url);
    } catch (e) {
      // browser not_allowed propagates up
      throw e;
    }
    if (!stream) continue;

    // Build alternatives: extra direct streams + remaining page servers as lazy
    const alternatives = [
      ...stream.extras.map(x => ({
        url: x.url,
        mime: mimeFromKind(x.kind),
        headers: headersFromStream(x),
        label: stream.label,
      })),
      ...servers.slice(i + 1, i + 8).map(s => ({
        label: "CineCalidad · " + s.name,
        ref: `lazy:${encodeURIComponent(s.url)}`,
      })),
    ];

    return {
      url: stream.url,
      mime: stream.mime,
      headers: stream.headers,
      label: stream.label,
      ...(alternatives.length ? { alternatives } : {}),
    };
  }

  throw kino.error("unavailable", "no stream captured", { userMessage: t("noStreams") });
}

// ---- 6. settings form ----

export async function settingsStatus(key) {
  if (key !== "serverStatus") return { text: "?", textEn: "?" };
  const base = baseUrl();
  try {
    const r = await kino.fetch(base + "/", { headers: { "User-Agent": UA }, timeoutMs: 8000 });
    const ok = r.ok || r.status < 500;
    const sym = ok ? "✓" : "✗";
    return {
      text: `${sym} ${base}: ${ok ? T.es.connected : T.es.unreachable}`,
      textEn: `${sym} ${base}: ${ok ? T.en.connected : T.en.unreachable}`,
    };
  } catch {
    return {
      text: `✗ ${base}: ${T.es.unreachable}`,
      textEn: `✗ ${base}: ${T.en.unreachable}`,
    };
  }
}

export async function action(key) {
  if (key === "checkConn") return settingsStatus("serverStatus");
  if (key === "clearCache") {
    try { const keys = kino.storage.keys(); for (const k of keys) kino.storage.remove(k); } catch {}
    return { text: T.es.clearCache, textEn: T.en.clearCache };
  }
  return null;
}
