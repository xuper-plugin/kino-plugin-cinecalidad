// src/i18n.js
var TEXTS = {
  es: {
    siteDown: "No pudimos abrir CineCalidad. Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.",
    notFound: "No encontramos ese t\xEDtulo en CineCalidad.",
    noEpisodes: "Esta serie todav\xEDa no tiene episodios en CineCalidad.",
    noStreams: "Ning\xFAn servidor de este t\xEDtulo respondi\xF3. Prueba otro t\xEDtulo o int\xE9ntalo m\xE1s tarde.",
    tabHome: "Inicio",
    rowLatest: "Reci\xE9n agregadas",
    rowMovies: "Pel\xEDculas",
    rowSeries: "Series",
    rowReleases: "Estrenos {year}",
    homeLatest: "Reci\xE9n agregadas en CineCalidad",
    homeSeries: "Series en CineCalidad",
    allMovies: "Todas las pel\xEDculas",
    allSeries: "Todas las series",
    lastEpisode: "T{s} E{e}",
    statusOk: "Responde ({ms} ms)",
    statusHttp: "Responde con error {code}",
    statusDown: "No responde",
    genre_action: "Acci\xF3n",
    genre_animation: "Animaci\xF3n",
    genre_adventure: "Aventura",
    genre_war: "B\xE9lica",
    genre_scifi: "Ciencia ficci\xF3n",
    genre_comedy: "Comedia",
    genre_crime: "Crimen",
    genre_documentary: "Documental",
    genre_drama: "Drama",
    genre_family: "Familia",
    genre_fantasy: "Fantas\xEDa",
    genre_history: "Historia",
    genre_mystery: "Misterio",
    genre_music: "M\xFAsica",
    genre_romance: "Romance",
    genre_thriller: "Suspenso",
    genre_horror: "Terror",
    genre_marvel: "Universo Marvel",
    genre_dc: "DC Comics"
  },
  en: {
    siteDown: "We could not open CineCalidad. Check your connection and try again.",
    notFound: "We could not find that title on CineCalidad.",
    noEpisodes: "This series has no episodes on CineCalidad yet.",
    noStreams: "None of this title's servers answered. Try another title or try again later.",
    tabHome: "Home",
    rowLatest: "Recently added",
    rowMovies: "Movies",
    rowSeries: "Series",
    rowReleases: "{year} releases",
    homeLatest: "Recently added on CineCalidad",
    homeSeries: "Series on CineCalidad",
    allMovies: "All movies",
    allSeries: "All series",
    lastEpisode: "S{s} E{e}",
    statusOk: "Responding ({ms} ms)",
    statusHttp: "Answers with error {code}",
    statusDown: "Not responding",
    genre_action: "Action",
    genre_animation: "Animation",
    genre_adventure: "Adventure",
    genre_war: "War",
    genre_scifi: "Science fiction",
    genre_comedy: "Comedy",
    genre_crime: "Crime",
    genre_documentary: "Documentary",
    genre_drama: "Drama",
    genre_family: "Family",
    genre_fantasy: "Fantasy",
    genre_history: "History",
    genre_mystery: "Mystery",
    genre_music: "Music",
    genre_romance: "Romance",
    genre_thriller: "Thriller",
    genre_horror: "Horror",
    genre_marvel: "Marvel Universe",
    genre_dc: "DC Comics"
  }
};
function lang() {
  try {
    return String(kino.lang || "es").slice(0, 2).toLowerCase() === "en" ? "en" : "es";
  } catch (_) {
    return "es";
  }
}
function t(key, vars) {
  const text = TEXTS[lang()] && TEXTS[lang()][key] || TEXTS.es[key] || key;
  return vars ? text.replace(/\{(\w+)\}/g, (_, k) => vars[k] === void 0 ? "" : String(vars[k])) : text;
}
var TEXT_KEYS = { es: Object.keys(TEXTS.es), en: Object.keys(TEXTS.en) };

// src/site.js
var SITE = "https://www.cinecalidad.am";
var UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
var MEMO_MS = 6e4;
var MEMO_MAX = 6;
var memo = /* @__PURE__ */ new Map();
async function getHtml(path, { timeoutMs = 12e3 } = {}) {
  const url = /^https?:\/\//.test(path) ? path : SITE + path;
  const hit = memo.get(url);
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.html;
  let res;
  try {
    res = await kino.fetch(url, { headers: { "User-Agent": UA, Referer: SITE + "/" }, timeoutMs });
  } catch (e) {
    throw kino.error("unavailable", `fetch ${url}: ${e && e.code || e}`, { userMessage: t("siteDown") });
  }
  if (res.status === 404) throw kino.error("not_found", "404 " + url, { userMessage: t("notFound") });
  if (!res.ok) throw kino.error("unavailable", `http ${res.status} ${url}`, { userMessage: t("siteDown") });
  const html = await res.text();
  memo.set(url, { at: Date.now(), html });
  if (memo.size > MEMO_MAX) memo.delete(memo.keys().next().value);
  return html;
}
var SLUG = "([A-Za-z0-9%._~-]{1,200})";
var MOVIE = new RegExp(`^m:${SLUG}$`);
var SERIES = new RegExp(`^s:${SLUG}$`);
var EPISODE = new RegExp(`^e:${SLUG}$`);
function titlePath(ref) {
  const r = String(ref || "");
  let m;
  if (m = MOVIE.exec(r)) return `/ver-pelicula/${m[1]}/`;
  if (m = SERIES.exec(r)) return `/ver-serie/${m[1]}/`;
  if (m = EPISODE.exec(r)) return `/ver-el-episodio/${m[1]}/`;
  return null;
}

// src/parse.js
var ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "\u2026",
  ndash: "\u2013",
  mdash: "\u2014",
  laquo: "\xAB",
  raquo: "\xBB",
  iexcl: "\xA1",
  iquest: "\xBF",
  lsquo: "\u2018",
  rsquo: "\u2019",
  ldquo: "\u201C",
  rdquo: "\u201D",
  aacute: "\xE1",
  eacute: "\xE9",
  iacute: "\xED",
  oacute: "\xF3",
  uacute: "\xFA",
  ntilde: "\xF1",
  uuml: "\xFC",
  Aacute: "\xC1",
  Eacute: "\xC9",
  Iacute: "\xCD",
  Oacute: "\xD3",
  Uacute: "\xDA",
  Ntilde: "\xD1",
  Uuml: "\xDC"
};
function decode(s) {
  return String(s || "").replace(/&(#[xX][0-9a-fA-F]+|#\d+|[A-Za-z]+);/g, (whole, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 1114112 ? String.fromCodePoint(n) : whole;
    }
    return ENTITIES[e] === void 0 ? whole : ENTITIES[e];
  });
}
function clean(s) {
  return decode(String(s || "").replace(/<[^>]*>/g, " ")).replace(/\[\s*(…|\.\.\.)\s*\]/g, "").replace(/\s+/g, " ").trim();
}
function* each(re, text) {
  const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
  let m;
  while ((m = g.exec(text)) !== null) {
    yield m;
    if (m[0] === "") g.lastIndex++;
  }
}
function first(text, ...patterns) {
  for (const re of patterns) {
    const m = re.exec(text);
    if (m && m[1] !== void 0) return m[1];
  }
  return "";
}
function tmdbImage(url) {
  return String(url || "").replace(/(\/t\/p\/[a-z0-9]+)\/{2,}/i, "$1/");
}
function runtimeOf(text) {
  const m = /(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?/i.exec(String(text || "").trim());
  const minutes = m ? Number(m[1] || 0) * 60 + Number(m[2] || 0) : 0;
  return minutes >= 1 && minutes <= 1e3 ? minutes : 0;
}
function ratingOf(text) {
  const r = parseFloat(text);
  return Number.isFinite(r) && r > 0 && r <= 10 ? Math.round(r * 10) / 10 : 0;
}
function genresOf(fragment) {
  const out = [];
  for (const m of each(/\/genero-de-la-pelicula\/[^"/]+\/"[^>]*>([^<]+)</, fragment)) {
    const g = clean(m[1]);
    if (g && !out.includes(g)) out.push(g);
  }
  return out.slice(0, 5);
}
var CARD_LINK = /href="(?:https?:\/\/[^"/]+)?\/ver-(pelicula|serie)\/([A-Za-z0-9%._~-]{1,200})\/"/i;
function fnv1a(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h.toString(16).padStart(8, "0");
}
function idOf(ref) {
  const id = ref.replace(":", ".").replace(/%/g, "_");
  return id.length <= 128 ? id : id.slice(0, 118) + "-" + fnv1a(ref);
}
function parseCards(html, badge2 = null) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const m of each(/<article\b([^>]*)>([\s\S]*?)<\/article>/, html)) {
    const attrs = m[1];
    const body = m[2];
    if (/\bnaadb\b/.test(attrs)) continue;
    const link = CARD_LINK.exec(body);
    if (!link) continue;
    const kind = link[1].toLowerCase() === "serie" ? "series" : "movie";
    const slug = link[2];
    if (slug === "page" || slug === "feed") continue;
    const ref = (kind === "series" ? "s:" : "m:") + slug;
    if (seen.has(ref)) continue;
    const title = clean(first(
      body,
      /<div class="in_title">([\s\S]*?)<\/div>/,
      /class="entry-title">([\s\S]*?)<\/(?:h2|div)>/,
      /<img[^>]+alt="([^"]+)"/
    ));
    if (!title) continue;
    seen.add(ref);
    const item = { id: idOf(ref), ref, title, kind };
    const poster = first(body, /data-src="(https:\/\/image\.tmdb\.org\/[^"]+)"/, /\ssrc="(https:\/\/image\.tmdb\.org\/[^"]+)"/);
    if (poster) item.poster = tmdbImage(poster);
    const year = first(body, /<p>\s*((?:19|20)\d{2})\s*<\/p>/, /class="year">\s*((?:19|20)\d{2})/);
    if (year) item.year = year;
    const overview = clean(first(body, /class="custom_synop">([\s\S]*?)<\/p>/, /class="entry-content">\s*<p>([\s\S]*?)<\/p>/));
    if (overview) item.overview = overview;
    const quality = clean(first(body, /class="squal">([\s\S]*?)<\/div>/));
    if (quality) item.quality = quality;
    const rating = ratingOf(first(body, /class="rating[^"]*">\s*<span>([\d.]+)</));
    if (rating) item.rating = rating;
    const minutes = runtimeOf(first(body, /class="duration">([^<]+)</));
    if (minutes) item.runtimeMinutes = minutes;
    const genres = genresOf(body);
    if (genres.length) item.genres = genres;
    if (kind === "series" && badge2) {
      const s = first(body, /class="last-s">\D*(\d+)/);
      const e = first(body, /class="last-ep">\D*(\d+)/);
      if (s && e) item.badges = [badge2(Number(s), Number(e))];
    }
    out.push(item);
  }
  return out;
}
function parseServers(html) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const m of each(/<li\b([^>]*\bdooplay_player_option\b[^>]*)>([\s\S]*?)<\/li>/, html)) {
    const attrs = m[1];
    if (/dooplay_player_option_trailer/.test(attrs)) continue;
    const url = decode(first(attrs, /data-option="([^"]+)"/)).trim();
    if (!/^https?:\/\//i.test(url) || /youtube\.com|youtu\.be/i.test(url) || seen.has(url)) continue;
    seen.add(url);
    const name = clean(m[2].replace(/<span[\s\S]*?<\/span>/g, "")) || hostName(url);
    out.push({ url, name: name.slice(0, 40) });
  }
  return out;
}
function hostName(url) {
  const host = first(url, /^https?:\/\/(?:www\.)?([^/:]+)/i);
  const word = host.split(".")[0] || "Servidor";
  return word.charAt(0).toUpperCase() + word.slice(1);
}
function parseTitlePage(html) {
  const info = {};
  for (const m of each(/<h1[^>]*>([\s\S]*?)<\/h1>/, html)) {
    const h = clean(m[1]);
    if (h && !/^cinecalidad$/i.test(h)) {
      info.title = h;
      break;
    }
  }
  const poster = first(html, /(?:data-src|\ssrc)="(https:\/\/image\.tmdb\.org\/t\/p\/w342\/[^"]+)"/);
  if (poster) info.poster = tmdbImage(poster);
  const overview = clean(first(html, /text-align:\s*justify;?">\s*<p>([\s\S]*?)<\/p>/));
  if (overview) info.overview = overview;
  const genreBlock = first(html, /<strong>G[ée]nero:?<\/strong>([\s\S]*?)<\/span>/);
  const genres = genresOf(genreBlock);
  if (genres.length) info.genres = genres;
  const rating = ratingOf(first(html, /<b>\s*([\d.]+)\s*<\/b>\s*\/\s*10/));
  if (rating) info.rating = rating;
  const tmdb = Number(first(
    html,
    /videoapp\.[a-z]+\/e\/(?:movie|tv)\/(\d+)/i,
    /\/ver-el-episodio\/tmdb-(\d+)-s\d+-e\d+\//i
  )) || 0;
  if (tmdb > 0) info.ids = { tmdb };
  return info;
}
function parseEpisodes(html) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const m of each(/<li class="mark-[^"]*">([\s\S]*?)<\/li>/, html)) {
    const body = m[1];
    const num = /class="numerando">\s*S(\d+)\s*-\s*E(\d+)/i.exec(body);
    const link = /href="[^"]*\/ver-el-episodio\/([A-Za-z0-9%._~-]{1,200})\/"[^>]*>([\s\S]*?)<\/a>/i.exec(body);
    if (!num || !link) continue;
    const season = Number(num[1]);
    const number = Number(num[2]);
    if (season < 1 || number < 1 || seen.has(season + "x" + number)) continue;
    seen.add(season + "x" + number);
    const ep = { season, number, ref: "e:" + link[1] };
    const title = clean(link[2]);
    if (title) ep.title = title;
    const still = first(body, /data-src="(https:\/\/image\.tmdb\.org\/[^"]+)"/, /\ssrc="(https:\/\/image\.tmdb\.org\/[^"]+)"/);
    if (still) ep.still = tmdbImage(still);
    out.push(ep);
  }
  return out.sort((a, b) => a.season - b.season || a.number - b.number);
}

// src/catalog.js
var FIRST_YEAR = 1995;
var YEARS_PER_TAB = 8;
var MAX_TABS = 8;
var GENRES = [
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
  ["peliculas-de-dc-comics-online-cinecalidad", "dc"]
];
var badge = (s, e) => t("lastEpisode", { s, e });
function listBase(ref) {
  const r = String(ref || "");
  let m;
  if (r === "l:home") return "/";
  if (r === "l:movies") return "/ver-pelicula/";
  if (r === "l:series") return "/ver-serie/";
  if (m = /^g:([a-z0-9-]{1,80})$/.exec(r)) return `/genero-de-la-pelicula/${m[1]}/`;
  if (m = /^y:(\d{4})$/.exec(r)) return `/release/${m[1]}/`;
  return null;
}
function linksToPage(html, base, n, query = "") {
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
var pageOf = (cursor) => Math.max(1, parseInt(cursor || "1", 10) || 1);
function browse(ref, cursor) {
  return listPage(String(ref || ""), pageOf(cursor));
}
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
function home() {
  return rowsOf([
    { id: "latest", title: t("homeLatest"), ref: "l:home" },
    { id: "series", title: t("homeSeries"), ref: "l:series" }
  ]);
}
function yearTabs(now = (/* @__PURE__ */ new Date()).getFullYear()) {
  const tabs = [];
  for (let to = now; to >= FIRST_YEAR && tabs.length < MAX_TABS - 1; to -= YEARS_PER_TAB) {
    const from = Math.max(FIRST_YEAR, to - YEARS_PER_TAB + 1);
    const years = [];
    for (let y = to; y >= from; y--) years.push(y);
    tabs.push({ id: "y" + to, label: `${to} \u2013 ${from}`, years });
  }
  return tabs;
}
async function section(arg) {
  const years = yearTabs();
  const tabs = [{ id: "inicio", label: t("tabHome") }, ...years.map(({ id, label }) => ({ id, label }))];
  const wanted = years.find((y) => y.id === (arg && arg.tab));
  if (wanted) {
    const rows2 = await rowsOf(wanted.years.map((y) => ({ id: "y" + y, title: String(y), ref: "y:" + y })));
    return { tabs, tab: wanted.id, rows: rows2 };
  }
  const now = (/* @__PURE__ */ new Date()).getFullYear();
  const rows = await rowsOf([
    { id: "latest", title: t("rowLatest"), ref: "l:home" },
    { id: "movies", title: t("rowMovies"), ref: "l:movies" },
    { id: "series", title: t("rowSeries"), ref: "l:series" },
    { id: "y" + now, title: t("rowReleases", { year: now }), ref: "y:" + now }
  ]);
  return { tabs, tab: "inicio", rows };
}
async function categories() {
  return [
    { id: "movies", title: t("allMovies"), ref: "l:movies" },
    { id: "series", title: t("allSeries"), ref: "l:series" },
    ...GENRES.map(([slug, key]) => ({ id: "g-" + slug, title: t("genre_" + key), ref: "g:" + slug }))
  ];
}
async function search(query) {
  const q = String(query && query.q || "").trim();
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
  for (const k of ["title", "poster", "overview", "genres", "rating", "ids"]) if (page[k] !== void 0) info[k] = page[k];
  return info;
}
async function details(ref) {
  if (!/^m:/.test(String(ref || ""))) return null;
  const path = titlePath(ref);
  if (!path) return null;
  return infoOf(parseTitlePage(await getHtml(path)));
}
async function episodes(ref) {
  const path = /^s:/.test(String(ref || "")) ? titlePath(ref) : null;
  if (!path) throw kino.error("not_found", "not a series ref: " + ref, { userMessage: t("notFound") });
  const html = await getHtml(path);
  const list = parseEpisodes(html);
  if (!list.length) throw kino.error("not_found", "no episodes on " + path, { userMessage: t("noEpisodes") });
  return { series: infoOf(parseTitlePage(html)), episodes: list };
}

// src/play.js
var HLS = "application/vnd.apple.mpegurl";
var RESOLVE_MS = 6e4;
var CAPTURE_MS = 2e4;
var MAX_CAPTURES = 2;
var MAX_ALTERNATIVES = 8;
function note(...args) {
  try {
    kino.log("[cinecalidad]", ...args);
  } catch (_) {
  }
}
function headersOf(s) {
  const out = {};
  if (s.referer) out.Referer = String(s.referer);
  const h = s.headers;
  if (Array.isArray(h)) {
    for (const x of h) if (x && x.name) out[x.name] = String(x.value);
  } else if (h && typeof h === "object") {
    for (const [k, v] of Object.entries(h)) if (v != null) out[k] = String(v);
  }
  return out;
}
var isHls = (s) => s.kind === "hls" || /\.m3u8(\?|$)/i.test(s.url);
function pickBest(streams) {
  return streams.find((s) => s && s.url && isHls(s)) || streams.find((s) => s && s.url) || null;
}
async function viaResolver(url) {
  if (!kino.plugins || typeof kino.plugins.call !== "function") return { streams: [], error: "no_protocol" };
  try {
    const r = await kino.plugins.call("resolver", "resolve", { url, referer: SITE + "/" });
    return { streams: Array.isArray(r && r.streams) ? r.streams : [], error: r && r.error || "" };
  } catch (e) {
    note("resolver", e && e.code || "call_failed");
    return { streams: [], error: e && e.code || "call_failed" };
  }
}
async function viaCapture(url) {
  if (!kino.browser || typeof kino.browser.capture !== "function") return [];
  try {
    const cap = await kino.browser.capture(url, { timeoutMs: CAPTURE_MS, match: "\\.m3u8|\\.mp4", headers: { Referer: SITE + "/" } });
    return (cap && cap.media || []).filter((m) => m && m.url).map((m) => ({ url: m.url, kind: /\.m3u8(\?|$)/i.test(m.url) ? "hls" : "mp4", headers: m.headers || {} }));
  } catch (e) {
    note("capture", e && e.code || "failed");
    return [];
  }
}
async function openServer(server, budget) {
  const r = await viaResolver(server.url);
  let streams = r.streams;
  const dead = !streams.length && r.error === "dead";
  if (!streams.length && !dead && budget.captures > 0 && budget.deadline - Date.now() > CAPTURE_MS) {
    budget.captures--;
    streams = await viaCapture(server.url);
  }
  const s = pickBest(streams);
  if (!s) return null;
  const headers = headersOf(s);
  const mime = isHls(s) ? HLS : /\.mp4(\?|$)/i.test(s.url) ? "video/mp4" : void 0;
  return { url: s.url, ...mime ? { mime } : {}, ...Object.keys(headers).length ? { headers } : {} };
}
async function resolve(ref) {
  const copy = /^c:(.+)@(\d{1,2})$/.exec(String(ref || ""));
  const base = copy ? copy[1] : String(ref || "");
  const only = copy ? Number(copy[2]) : null;
  const path = /^[me]:/.test(base) ? titlePath(base) : null;
  if (!path) throw kino.error("not_found", "not playable: " + base, { userMessage: t("notFound") });
  const servers = parseServers(await getHtml(path));
  if (!servers.length) throw kino.error("not_found", "no servers on " + path, { userMessage: t("noStreams") });
  const budget = { captures: only == null ? MAX_CAPTURES : 1, deadline: Date.now() + RESOLVE_MS };
  const order = only == null ? servers.map((_, i) => i) : [only];
  for (const i of order) {
    const server = servers[i];
    if (!server) continue;
    const out = await openServer(server, budget);
    if (!out) {
      note("no stream from", server.name);
      continue;
    }
    const stream = { ...out, label: server.name };
    if (only == null) {
      const others = servers.map((_, j) => j).filter((j) => j !== i).slice(0, MAX_ALTERNATIVES);
      if (others.length) stream.alternatives = others.map((j) => ({ ref: `c:${base}@${j}`, label: servers[j].name }));
    }
    return stream;
  }
  throw kino.error("unavailable", "no server played for " + base, { userMessage: t("noStreams") });
}

// src/settings.js
async function settingsStatus() {
  const started = Date.now();
  try {
    const res = await kino.fetch(SITE + "/", { method: "HEAD", headers: { "User-Agent": UA }, timeoutMs: 8e3 });
    return { siteStatus: res.ok ? t("statusOk", { ms: Date.now() - started }) : t("statusHttp", { code: res.status }) };
  } catch (_) {
    return { siteStatus: t("statusDown") };
  }
}
export {
  browse,
  categories,
  details,
  episodes,
  home,
  resolve,
  search,
  section,
  settingsStatus
};
