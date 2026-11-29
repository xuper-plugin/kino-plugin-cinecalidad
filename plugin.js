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
    genre_actionAdventure: "Acci\xF3n y aventura",
    genre_scifiFantasy: "Ciencia ficci\xF3n y fantas\xEDa",
    genre_kids: "Infantil",
    genre_reality: "Reality",
    genre_warPolitics: "Guerra y pol\xEDtica",
    tabAnime: "Animes",
    tabGenres: "G\xE9neros",
    tabPlatforms: "Plataformas",
    rowAnime: "Animes",
    rowNovels: "Novelas",
    allAnime: "Todos los animes",
    allNovels: "Todas las novelas",
    lang_latino: "Audio latino",
    lang_castellano: "Audio castellano",
    lang_subtitulado: "Subtituladas",
    country_mexico: "De M\xE9xico",
    country_espana: "De Espa\xF1a",
    country_colombia: "De Colombia",
    country_argentina: "De Argentina",
    country_koreaSouth: "De Corea del Sur",
    country_japan: "De Jap\xF3n",
    quality4k: "En 4K"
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
    genre_actionAdventure: "Action & Adventure",
    genre_scifiFantasy: "Sci-Fi & Fantasy",
    genre_kids: "Kids",
    genre_reality: "Reality",
    genre_warPolitics: "War & Politics",
    tabAnime: "Anime",
    tabGenres: "Genres",
    tabPlatforms: "Platforms",
    rowAnime: "Anime",
    rowNovels: "Telenovelas",
    allAnime: "All anime",
    allNovels: "All telenovelas",
    lang_latino: "Latin American Spanish audio",
    lang_castellano: "Castilian Spanish audio",
    lang_subtitulado: "Subtitled",
    country_mexico: "From Mexico",
    country_espana: "From Spain",
    country_colombia: "From Colombia",
    country_argentina: "From Argentina",
    country_koreaSouth: "From South Korea",
    country_japan: "From Japan",
    quality4k: "In 4K"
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

// src/refs.js
var SLUG = "[A-Za-z0-9%._-]{1,200}";
var TITLE = new RegExp(`^([ms]):(${SLUG})(?:~(\\d{4}))?$`);
var EPISODE = new RegExp(`^e:(${SLUG})?\\|(${SLUG})(?:~(\\d{4}))?\\|(\\d{1,3})\\|(\\d{1,4})$`);
function parseRef(ref) {
  const r = String(ref || "");
  let m;
  if (m = TITLE.exec(r)) return { kind: m[1] === "s" ? "series" : "movie", slug: m[2], year: m[3] || "" };
  if (m = EPISODE.exec(r)) {
    return { kind: "episode", page: m[1] || "", series: m[2], year: m[3] || "", season: Number(m[4]), episode: Number(m[5]) };
  }
  return null;
}
var yearPart = (year) => /^\d{4}$/.test(String(year || "")) ? "~" + year : "";
function titleRef(kind, slug, year) {
  return (kind === "series" ? "s:" : "m:") + slug + yearPart(year);
}
function episodeRef(page, series, year, season, episode) {
  return `e:${page || ""}|${series}${yearPart(year)}|${season}|${episode}`;
}
function fnv1a(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h.toString(16).padStart(8, "0");
}
function itemId(kind, slug) {
  const key = (kind === "series" ? "s." : "m.") + slug;
  const id = key.replace(/%/g, "_");
  return id.length <= 128 ? id : id.slice(0, 118) + "-" + fnv1a(key);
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
function hostName(url) {
  const host = first(String(url || ""), /^https?:\/\/(?:www\.)?([^/:]+)/i);
  const word = host.split(".")[0] || "Servidor";
  return word.charAt(0).toUpperCase() + word.slice(1);
}
function genresOf(fragment) {
  const out = [];
  for (const m of each(/\/genero-de-la-pelicula\/[^"/]+\/"[^>]*>([^<]+)</, fragment)) {
    const g = clean(m[1]);
    if (g && !out.includes(g)) out.push(g);
  }
  return out.slice(0, 5);
}
var CARD_LINK = /href="(?:https?:\/\/[^"/]+)?\/ver-(pelicula|serie)\/([A-Za-z0-9%._-]{1,200})\/"/i;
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
    const id = itemId(kind, slug);
    if (seen.has(id)) continue;
    const title = clean(first(
      body,
      /<div class="in_title">([\s\S]*?)<\/div>/,
      /class="entry-title">([\s\S]*?)<\/(?:h2|div)>/,
      /<img[^>]+alt="([^"]+)"/
    ));
    if (!title) continue;
    seen.add(id);
    const year = first(body, /<p>\s*((?:19|20)\d{2})\s*<\/p>/, /class="year">\s*((?:19|20)\d{2})/);
    const item = { id, ref: titleRef(kind, slug, year), title, kind };
    const poster = first(body, /data-src="(https:\/\/image\.tmdb\.org\/[^"]+)"/, /\ssrc="(https:\/\/image\.tmdb\.org\/[^"]+)"/);
    if (poster) item.poster = tmdbImage(poster);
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
function parseEpisodes(html, series, year = "") {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const m of each(/<li class="mark-[^"]*">([\s\S]*?)<\/li>/, html)) {
    const body = m[1];
    const num = /class="numerando">\s*S(\d+)\s*-\s*E(\d+)/i.exec(body);
    const link = /href="[^"]*\/ver-el-episodio\/([A-Za-z0-9%._-]{1,200})\/"[^>]*>([\s\S]*?)<\/a>/i.exec(body);
    if (!num || !link) continue;
    const season = Number(num[1]);
    const number = Number(num[2]);
    if (season < 1 || number < 1 || seen.has(season + "x" + number)) continue;
    seen.add(season + "x" + number);
    const ep = { season, number, ref: episodeRef(link[1], series, year, season, number) };
    const title = clean(link[2]);
    if (title) ep.title = title;
    const still = first(body, /data-src="(https:\/\/image\.tmdb\.org\/[^"]+)"/, /\ssrc="(https:\/\/image\.tmdb\.org\/[^"]+)"/);
    if (still) ep.still = tmdbImage(still);
    out.push(ep);
  }
  return out.sort((a, b) => a.season - b.season || a.number - b.number);
}
function episodePageOf(html, season, episode) {
  const found2 = parseEpisodes(html, "x").find((e) => e.season === season && e.number === episode);
  return found2 ? found2.ref.slice(2, found2.ref.indexOf("|")) : "";
}

// src/am.js
var AM = "https://www.cinecalidad.am";
var UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
var MEMO_MS = 6e4;
var MEMO_MAX = 6;
var memo = /* @__PURE__ */ new Map();
async function getHtml(path, { timeoutMs = 8e3 } = {}) {
  const url = AM + path;
  const hit = memo.get(url);
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.html;
  let res;
  try {
    res = await kino.fetch(url, { headers: { "User-Agent": UA, Referer: AM + "/" }, timeoutMs });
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
  return html.includes(`"${AM}${tail}`) || html.includes(`"${tail}`);
}
async function list(ref, page) {
  const base = listBase(ref);
  if (!base) throw kino.error("not_found", "unknown list " + ref, { userMessage: t("notFound") });
  const html = await getHtml(page > 1 ? `${base}page/${page}/` : base);
  const items = parseCards(html, badge);
  return { items, next: items.length && linksToPage(html, base, page + 1) ? String(page + 1) : null };
}
async function search(q, page) {
  const html = await getHtml((page > 1 ? `/page/${page}/` : "/") + "?s=" + encodeURIComponent(q));
  const items = parseCards(html, badge);
  return { items, next: items.length && linksToPage(html, "/", page + 1, "?s=") ? String(page + 1) : null };
}
async function details(title) {
  return parseTitlePage(await getHtml(`/ver-pelicula/${title.slug}/`));
}
async function episodes(title) {
  const html = await getHtml(`/ver-serie/${title.slug}/`);
  return { series: parseTitlePage(html), episodes: parseEpisodes(html, title.slug, title.year) };
}
async function servers(r) {
  if (r.kind === "movie") return parseServers(await getHtml(`/ver-pelicula/${r.slug}/`));
  let page = r.page;
  if (!page) page = episodePageOf(await getHtml(`/ver-serie/${r.series}/`), r.season, r.episode);
  if (!page) throw kino.error("not_found", `no S${r.season}E${r.episode} of ${r.series}`, { userMessage: t("notFound") });
  return parseServers(await getHtml(`/ver-el-episodio/${page}/`));
}
async function status() {
  const started = Date.now();
  try {
    const res = await kino.fetch(AM + "/", { method: "HEAD", headers: { "User-Agent": UA }, timeoutMs: 8e3 });
    return res.ok ? t("statusOk", { ms: Date.now() - started }) : t("statusHttp", { code: res.status });
  } catch (_) {
    return t("statusDown");
  }
}

// src/org.js
var ORG = "https://cinecalidad.org";
var API = ORG + "/wp-api/v1";
var UPLOADS = ORG + "/wp-content/uploads";
var STILLS = "https://image.tmdb.org/t/p/w300";
var PER_PAGE = 24;
var MAX_SEASONS = 40;
var TYPES = { movie: ["movies"], series: ["tvshows", "animes", "novels"] };
var KIND = { movies: "movie", tvshows: "series", animes: "series", novels: "series" };
async function api(path, params = {}, { timeoutMs = 9e3 } = {}) {
  const qs = Object.entries(params).filter(([, v]) => v !== void 0 && v !== null && v !== "").map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join("&");
  const url = API + path + (qs ? "?" + qs : "");
  let res;
  try {
    res = await kino.fetch(url, { headers: { "User-Agent": UA, Accept: "application/json", Referer: ORG + "/" }, timeoutMs });
  } catch (e) {
    throw kino.error("unavailable", `fetch ${url}: ${e && e.code || e}`, { userMessage: t("siteDown") });
  }
  if (res.status === 404) throw kino.error("not_found", "404 " + url, { userMessage: t("notFound") });
  if (!res.ok) throw kino.error("unavailable", `http ${res.status} ${url}`, { userMessage: t("siteDown") });
  let body;
  try {
    body = JSON.parse(await res.text());
  } catch (_) {
    throw kino.error("unavailable", "not JSON: " + url, { userMessage: t("siteDown") });
  }
  if (!body || body.error) throw kino.error("not_found", `${url}: ${body && body.message || "error"}`, { userMessage: t("notFound") });
  return body.data;
}
var orEmpty = (fallback) => (e) => {
  if (e && e.code === "not_found") return fallback;
  throw e;
};
function splitSlug(slug) {
  const m = /^(.+?)-((?:19|20)\d{2})(?:-\d{1,2})?$/.exec(String(slug || ""));
  return m ? { slug: m[1], year: m[2] } : { slug: String(slug || ""), year: "" };
}
var titleOf = (s) => decode(String(s || "")).replace(/\s*\((?:19|20)\d{2}\)\s*$/, "").trim();
function itemOf(p) {
  const kind = KIND[p && p.type];
  if (!kind) return null;
  const { slug, year: slugYear } = splitSlug(p.slug);
  const title = titleOf(p.title);
  if (!slug || !title) return null;
  const year = slugYear || String(p.release_date || "").slice(0, 4);
  const item = { id: itemId(kind, slug), ref: titleRef(kind, slug, year), title, kind };
  const img = p.images || {};
  if (img.poster) item.poster = UPLOADS + img.poster;
  if (img.backdrop) item.backdrop = UPLOADS + img.backdrop;
  if (/^\d{4}$/.test(year)) item.year = year;
  const overview = decode(p.overview || "").trim();
  if (overview) item.overview = overview;
  const rating = ratingOf(p.rating);
  if (rating) item.rating = rating;
  const minutes = Math.round(parseFloat(p.runtime));
  if (kind === "movie" && minutes >= 1 && minutes <= 1e3) item.runtimeMinutes = minutes;
  return item;
}
function pageOf(data, page) {
  const items = (data && data.posts || []).map(itemOf).filter(Boolean);
  const last = Number(data && data.pagination && data.pagination.last_page) || 0;
  return { items, next: items.length && last > page ? String(page + 1) : null };
}
var termIds = /* @__PURE__ */ new Map();
async function termId(tax, slug) {
  const key = tax + "/" + slug;
  if (!termIds.has(key)) termIds.set(key, (await api(`/listing/tax/${tax}/${encodeURIComponent(slug)}`)).term_id);
  return termIds.get(key);
}
var FILTERED = /^f:(any|movies|tvshows|animes|novels):(genres|years|providers|lang|country|quality):([a-z0-9-]{1,60}(?:,[a-z0-9-]{1,60}){0,3})$/;
function listQuery(ref) {
  const r = String(ref || "");
  let m;
  if (r === "l:home") return { type: "any" };
  if (r === "l:movies") return { type: "movies" };
  if (r === "l:series") return { type: "tvshows" };
  if (m = /^t:(animes|novels)$/.exec(r)) return { type: m[1] };
  if (m = /^g:([a-z0-9-]{1,80})$/.exec(r)) return { type: "any", tax: "genres", slugs: [m[1]] };
  if (m = /^y:(\d{4})$/.exec(r)) return { type: "any", tax: "years", slugs: [m[1]] };
  if (m = FILTERED.exec(r)) return { type: m[1], tax: m[2], slugs: m[3].split(",") };
  return null;
}
async function list2(ref, page) {
  const q = listQuery(ref);
  if (!q) throw kino.error("not_found", "unknown list " + ref, { userMessage: t("notFound") });
  const filter = q.tax ? { [q.tax]: await Promise.all(q.slugs.map((s) => termId(q.tax, s))) } : null;
  const data = await api(`/listing/${q.type}`, {
    ...filter ? { filter: JSON.stringify(filter) } : {},
    page,
    orderBy: "latest",
    order: "desc",
    postType: q.type,
    postsPerPage: PER_PAGE
  });
  return pageOf(data, page);
}
async function search2(q, page) {
  return pageOf(await api("/search", { postType: "any", q, postsPerPage: PER_PAGE, page }).catch(orEmpty(null)), page);
}
function matchPost(posts, types, slug, year) {
  const base = slug.replace(/-\d{1,2}$/, "");
  const mine = (posts || []).filter((p) => p && types.includes(p.type) && p._id).map((p) => ({ p, ...splitSlug(p.slug) }));
  const hit = (year ? mine.find((c) => c.p.slug === `${slug}-${year}`) : null) || mine.find((c) => c.slug === slug && (!year || c.year === year)) || (year ? mine.find((c) => c.slug === base && c.year === year) : null) || (year ? null : mine.find((c) => c.slug === base));
  return hit ? hit.p : null;
}
function wordsOf(slug) {
  let s = slug.replace(/-\d{1,2}$/, "");
  try {
    s = decodeURIComponent(s);
  } catch (_) {
  }
  return s.split("-").filter(Boolean);
}
var found = /* @__PURE__ */ new Map();
async function find(kind, slug, year) {
  const types = TYPES[kind];
  const key = `${kind}:${slug}:${year}`;
  if (found.has(key)) return found.get(key);
  let post = null;
  for (const type of year ? types : []) {
    const p = await api(`/single/${type}`, { slug: `${slug}-${year}`, postType: type }).catch(orEmpty(null));
    if (p && p._id) {
      post = { ...p, type: p.type || type };
      break;
    }
  }
  if (!post) {
    const words = wordsOf(slug);
    const longest = words.slice().sort((a, b) => b.length - a.length)[0] || "";
    search: for (const q of [.../* @__PURE__ */ new Set([words.join(" "), longest])]) {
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
  const item = itemOf(p) || {};
  const info = {};
  for (const k of ["title", "poster", "backdrop", "overview", "rating", "year", "runtimeMinutes"]) if (item[k] !== void 0) info[k] = item[k];
  return info;
}
async function details2(title) {
  return infoOf(await find("movie", title.slug, title.year));
}
async function seasonEpisodes(id, season) {
  const out = [];
  for (let page = 1; page <= 5; page++) {
    const data = await api("/single/episodes/list", { _id: id, season, page, postsPerPage: 100 }).catch(orEmpty(null));
    out.push(...(data && data.posts || []).map((x) => x.episode || x));
    if (page >= (Number(data && data.pagination && data.pagination.last_page) || 1)) break;
  }
  return out;
}
async function allSeasons(show) {
  const known = Math.min(MAX_SEASONS, Number(show.latest_episode && show.latest_episode.season) || 0);
  const one = (s) => seasonEpisodes(show._id, s).catch(() => []);
  if (known) return Promise.all(Array.from({ length: known }, (_, i) => one(i + 1)));
  const out = [];
  for (let start = 1; start <= MAX_SEASONS; start += 4) {
    const batch = await Promise.all([0, 1, 2, 3].map((i) => start + i).filter((s) => s <= MAX_SEASONS).map(one));
    for (const list3 of batch) {
      if (!list3.length) return out;
      out.push(list3);
    }
  }
  return out;
}
var GENERIC_EPISODE = /Temporada\s+\d+\s+Episodio\s+\d+\s*$/i;
async function episodes2(title) {
  let show = await find("series", title.slug, title.year);
  if (!show.latest_episode) {
    const full = await api(`/single/${show.type}`, { slug: show.slug, postType: show.type }).catch(orEmpty(null));
    if (full && full._id) show = { ...show, ...full };
  }
  const year = title.year || splitSlug(show.slug).year;
  const lists = await allSeasons(show);
  const out = [];
  const seen = /* @__PURE__ */ new Set();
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
    if (minutes >= 1 && minutes <= 1e3) ep.runtimeMinutes = minutes;
    if (!tmdb && Number(e.show_id) > 0) tmdb = Number(e.show_id);
    out.push(ep);
  }
  out.sort((a, b) => a.season - b.season || a.number - b.number);
  return { series: { ...infoOf(show), ...tmdb ? { ids: { tmdb } } : {} }, episodes: out };
}
async function servers2(r) {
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
  const seen = /* @__PURE__ */ new Set();
  return (data && data.embeds || []).filter((e) => e && /^https?:\/\//i.test(e.url) && !/youtube\.com|youtu\.be/i.test(e.url) && !seen.has(e.url) && seen.add(e.url)).map((e) => ({ url: e.url, name: hostName(e.url) }));
}
async function status2() {
  const started = Date.now();
  try {
    await api("/listing/latest", { postTypes: "movies", postsPerPage: 1 }, { timeoutMs: 8e3 });
    return t("statusOk", { ms: Date.now() - started });
  } catch (e) {
    return e && e.code === "not_found" ? t("statusHttp", { code: 404 }) : t("statusDown");
  }
}

// src/backup.js
var SKIP_MS = 3 * 60 * 1e3;
var mainDownUntil = 0;
function isEmpty(v) {
  if (v == null) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (Array.isArray(v.items)) return v.items.length === 0;
  if (Array.isArray(v.episodes)) return v.episodes.length === 0;
  return false;
}
async function withBackup(main, backup) {
  let error = null;
  let empty;
  if (Date.now() >= mainDownUntil) {
    try {
      const value = await main();
      if (!isEmpty(value)) return { value, from: "am" };
      empty = value;
    } catch (e) {
      error = e;
      if (e && e.code === "unavailable") mainDownUntil = Date.now() + SKIP_MS;
    }
  }
  try {
    const value = await backup();
    if (!isEmpty(value) || empty === void 0) return { value, from: "org" };
  } catch (e) {
    if (empty === void 0) throw error || e;
  }
  return { value: empty, from: "am" };
}

// src/catalog.js
var FIRST_YEAR = 1995;
var MAX_TABS = 8;
var MAX_ROWS = 20;
var FIXED_TABS = ["inicio", "peliculas", "series", "animes", "generos", "plataformas"];
var TAB_TEXT = { inicio: "tabHome", peliculas: "rowMovies", series: "rowSeries", animes: "tabAnime", generos: "tabGenres", plataformas: "tabPlatforms" };
var GENRE_TEXT = {
  accion: "action",
  animacion: "animation",
  aventura: "adventure",
  belica: "war",
  "ciencia-ficcion": "scifi",
  comedia: "comedy",
  crimen: "crime",
  documental: "documentary",
  drama: "drama",
  familia: "family",
  fantasia: "fantasy",
  historia: "history",
  misterio: "mystery",
  musica: "music",
  romance: "romance",
  suspense: "thriller",
  terror: "horror",
  "action-adventure": "actionAdventure",
  "sci-fi-fantasy": "scifiFantasy",
  kids: "kids",
  reality: "reality",
  "war-politics": "warPolitics"
};
var genreTitle = (slug) => t("genre_" + GENRE_TEXT[slug]);
var GENRES = [
  "accion",
  "animacion",
  "aventura",
  "belica",
  "ciencia-ficcion",
  "comedia",
  "crimen",
  "documental",
  "drama",
  "familia",
  "fantasia",
  "historia",
  "misterio",
  "musica",
  "romance",
  "suspense",
  "terror"
];
var MOVIE_GENRES = ["accion", "aventura", "comedia", "drama", "terror", "suspense", "ciencia-ficcion", "animacion", "romance", "crimen", "familia", "fantasia", "misterio"];
var SERIES_GENRES = ["drama", "comedia", "crimen", "misterio", "action-adventure", "sci-fi-fantasy", "animacion", "kids", "documental", "reality", "familia", "war-politics"];
var ANIME_GENRES = ["action-adventure", "sci-fi-fantasy", "comedia", "drama", "misterio", "fantasia", "romance", "aventura", "accion", "terror"];
var PLATFORMS = [
  ["netflix", "Netflix"],
  ["disney-plus", "Disney+"],
  ["amazon-prime-video", "Prime Video"],
  ["hbo-max", "HBO Max"],
  ["paramount-plus", "Paramount+"],
  ["crunchyroll", "Crunchyroll"],
  ["vix", "ViX"]
];
var LANGS = ["latino", "castellano", "subtitulado"];
var COUNTRIES = [["mexico", "mexico"], ["espana", "espana"], ["colombia", "colombia"], ["argentina", "argentina"], ["corea-del-sur", "koreaSouth"], ["japon", "japan"]];
var QUALITY_4K = "4k-ultra-hd,web-dl-4k-hdr,web-dl-4k,web-dl-4k-hdr10";
var CATEGORY_GENRES = ["accion", "comedia", "drama", "terror", "animacion", "ciencia-ficcion", "romance", "suspense", "aventura", "familia"];
async function listPage(ref, page) {
  if (/^[tf]:/.test(ref)) return list2(ref, page);
  return (await withBackup(() => list(ref, page), () => list2(ref, page))).value;
}
var pageOf2 = (cursor) => Math.max(1, parseInt(cursor || "1", 10) || 1);
function browse(ref, cursor) {
  return listPage(String(ref || ""), pageOf2(cursor));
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
  const count = MAX_TABS - FIXED_TABS.length;
  const per = Math.min(MAX_ROWS, Math.ceil((now - FIRST_YEAR + 1) / count));
  const tabs = [];
  for (let to = now; to >= FIRST_YEAR && tabs.length < count; to -= per) {
    const from = Math.max(FIRST_YEAR, to - per + 1);
    const years = [];
    for (let y = to; y >= from; y--) years.push(y);
    tabs.push({ id: "y" + to, label: `${to} \u2013 ${from}`, years });
  }
  return tabs;
}
var byGenre = (prefix, type, genres) => genres.map((g) => ({ id: `${prefix}-${g}`, title: genreTitle(g), ref: `f:${type}:genres:${g}` }));
function tabRows(tab, now = (/* @__PURE__ */ new Date()).getFullYear()) {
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
        { id: "novels", title: t("rowNovels"), ref: "t:novels" }
      ];
  }
}
function sectionTabs(now = (/* @__PURE__ */ new Date()).getFullYear()) {
  return [...FIXED_TABS.map((id) => ({ id, label: t(TAB_TEXT[id]) })), ...yearTabs(now).map(({ id, label }) => ({ id, label }))];
}
async function section(arg) {
  const now = (/* @__PURE__ */ new Date()).getFullYear();
  const wanted = arg && arg.tab || "inicio";
  const yearTab = yearTabs(now).find((y) => y.id === wanted);
  const tab = yearTab ? yearTab.id : FIXED_TABS.includes(wanted) ? wanted : "inicio";
  const defs = yearTab ? yearTab.years.map((y) => ({ id: "y" + y, title: String(y), ref: "y:" + y })) : tabRows(tab, now);
  return { tabs: sectionTabs(now), tab, rows: await rowsOf(defs) };
}
async function categories() {
  return [
    { id: "movies", title: t("allMovies"), ref: "l:movies" },
    { id: "series", title: t("allSeries"), ref: "l:series" },
    { id: "anime", title: t("allAnime"), ref: "t:animes" },
    { id: "novels", title: t("allNovels"), ref: "t:novels" },
    ...LANGS.map((l) => ({ id: "l-" + l, title: t("lang_" + l), ref: `f:any:lang:${l}` })),
    ...COUNTRIES.map(([slug, key]) => ({ id: "c-" + slug, title: t("country_" + key), ref: `f:any:country:${slug}` })),
    { id: "q-4k", title: t("quality4k"), ref: `f:any:quality:${QUALITY_4K}` },
    ...CATEGORY_GENRES.map((g) => ({ id: "g-" + g, title: genreTitle(g), ref: "g:" + g }))
  ];
}
async function search3(query) {
  const q = String(query && query.q || "").trim();
  if (!q) return [];
  const page = pageOf2(query && query.cursor);
  const found2 = (await withBackup(() => search(q, page), () => search2(q, page))).value;
  const lean = query && query.type;
  if (lean === "movie" || lean === "series") found2.items.sort((a, b) => (b.kind === lean) - (a.kind === lean));
  return found2;
}
var INFO_KEYS = ["title", "poster", "backdrop", "overview", "genres", "rating", "year", "runtimeMinutes", "ids"];
function infoOf2(page) {
  const info = {};
  for (const k of INFO_KEYS) if (page && page[k] !== void 0) info[k] = page[k];
  return info;
}
async function details3(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "movie") return null;
  return infoOf2((await withBackup(() => details(r), () => details2(r))).value);
}
async function episodes3(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "series") throw kino.error("not_found", "not a series ref: " + ref, { userMessage: t("notFound") });
  const answer = (await withBackup(() => episodes(r), () => episodes2(r))).value;
  if (!answer.episodes.length) throw kino.error("not_found", "no episodes for " + ref, { userMessage: t("noEpisodes") });
  return { series: infoOf2(answer.series), episodes: answer.episodes };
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
async function viaResolver(url, referer) {
  if (!kino.plugins || typeof kino.plugins.call !== "function") return { streams: [], error: "no_protocol" };
  try {
    const r = await kino.plugins.call("resolver", "resolve", { url, referer });
    return { streams: Array.isArray(r && r.streams) ? r.streams : [], error: r && r.error || "" };
  } catch (e) {
    note("resolver", e && e.code || "call_failed");
    return { streams: [], error: e && e.code || "call_failed" };
  }
}
async function viaCapture(url, referer) {
  if (!kino.browser || typeof kino.browser.capture !== "function") return [];
  try {
    const cap = await kino.browser.capture(url, { timeoutMs: CAPTURE_MS, match: "\\.m3u8|\\.mp4", headers: { Referer: referer } });
    return (cap && cap.media || []).filter((m) => m && m.url).map((m) => ({ url: m.url, kind: /\.m3u8(\?|$)/i.test(m.url) ? "hls" : "mp4", headers: m.headers || {} }));
  } catch (e) {
    note("capture", e && e.code || "failed");
    return [];
  }
}
async function openServer(server, referer, budget) {
  const r = await viaResolver(server.url, referer);
  let streams = r.streams;
  const dead = !streams.length && r.error === "dead";
  if (!streams.length && !dead && budget.captures > 0 && budget.deadline - Date.now() > CAPTURE_MS) {
    budget.captures--;
    streams = await viaCapture(server.url, referer);
  }
  const s = pickBest(streams);
  if (!s) return null;
  const headers = headersOf(s);
  const mime = isHls(s) ? HLS : /\.mp4(\?|$)/i.test(s.url) ? "video/mp4" : void 0;
  return { url: s.url, ...mime ? { mime } : {}, ...Object.keys(headers).length ? { headers } : {} };
}
var SITES = { a: { name: "am", servers, referer: AM + "/" }, o: { name: "org", servers: servers2, referer: ORG + "/" } };
var LETTER = { am: "a", org: "o" };
async function resolve(ref) {
  const copy = /^c:(.+)@([ao])(\d{1,2})$/.exec(String(ref || ""));
  const base = copy ? copy[1] : String(ref || "");
  const only = copy ? Number(copy[3]) : null;
  const r = parseRef(base);
  if (!r || r.kind === "series") throw kino.error("not_found", "not playable: " + base, { userMessage: t("notFound") });
  let servers3;
  let letter;
  if (copy) {
    letter = copy[2];
    servers3 = await SITES[letter].servers(r);
  } else {
    const found2 = await withBackup(() => servers(r), () => servers2(r));
    servers3 = found2.value;
    letter = LETTER[found2.from];
  }
  if (!servers3.length) throw kino.error("not_found", "no servers for " + base, { userMessage: t("noStreams") });
  const referer = SITES[letter].referer;
  const budget = { captures: only == null ? MAX_CAPTURES : 1, deadline: Date.now() + RESOLVE_MS };
  const order = only == null ? servers3.map((_, i) => i) : [only];
  for (const i of order) {
    const server = servers3[i];
    if (!server) continue;
    const out = await openServer(server, referer, budget);
    if (!out) {
      note("no stream from", server.name);
      continue;
    }
    const stream = { ...out, label: server.name };
    if (only == null) {
      const others = servers3.map((_, j) => j).filter((j) => j !== i).slice(0, MAX_ALTERNATIVES);
      if (others.length) stream.alternatives = others.map((j) => ({ ref: `c:${base}@${letter}${j}`, label: servers3[j].name }));
    }
    return stream;
  }
  throw kino.error("unavailable", "no server played for " + base, { userMessage: t("noStreams") });
}

// src/settings.js
async function settingsStatus() {
  const [siteStatus, backupStatus] = await Promise.all([status(), status2()]);
  return { siteStatus, backupStatus };
}
export {
  browse,
  categories,
  details3 as details,
  episodes3 as episodes,
  home,
  resolve,
  search3 as search,
  section,
  settingsStatus
};
