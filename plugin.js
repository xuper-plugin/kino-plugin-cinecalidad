// src/i18n.js
var TEXTS = {
  es: {
    siteDown: "No pudimos abrir CineCalidad. Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.",
    notFound: "No encontramos ese t\xEDtulo en CineCalidad.",
    noEpisodes: "Esta serie todav\xEDa no tiene episodios en CineCalidad.",
    noStreams: "Ning\xFAn servidor de este t\xEDtulo respondi\xF3. Prueba otro t\xEDtulo o int\xE9ntalo m\xE1s tarde.",
    needResolver: "Para reproducir, abre CineCalidad desde el men\xFA e instala el motor de reproducci\xF3n que te pedir\xE1.",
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
    quality4k: "En 4K",
    genre_western: "Western",
    tabYears: "A\xF1os",
    rowTopToday: "Lo m\xE1s visto hoy",
    rowTopWeek: "Lo m\xE1s visto de la semana",
    rowPopularToday: "Populares hoy",
    homeRow: "{name} en CineCalidad",
    homeReleases: "Estrenos {year} en CineCalidad",
    filters: "Filtros",
    filterType: "Tipo",
    filterGenres: "G\xE9neros (hasta 4)",
    filterYear: "A\xF1o",
    filterProviders: "Plataformas (hasta 4)",
    filterLangs: "Idiomas (hasta 4)",
    filterCountries: "Pa\xEDses (hasta 4)",
    filterQuality: "Calidad",
    filterAll: "Todo",
    filterAnyYear: "Cualquier a\xF1o",
    filterAnyQuality: "Cualquiera",
    filterApply: "Ver resultados",
    filterClear: "Limpiar",
    filterResults: "Resultados de filtros",
    lname_latino: "Latino",
    lname_castellano: "Castellano",
    lname_subtitulado: "Subtitulado",
    lname_ingles: "Ingl\xE9s",
    lname_japones: "Japon\xE9s",
    lname_coreano: "Coreano",
    cname_mexico: "M\xE9xico",
    cname_espana: "Espa\xF1a",
    cname_colombia: "Colombia",
    cname_argentina: "Argentina",
    cname_estadosUnidos: "Estados Unidos",
    cname_reinoUnido: "Reino Unido",
    cname_coreaDelSur: "Corea del Sur",
    cname_japon: "Jap\xF3n",
    cname_francia: "Francia",
    cname_india: "India"
  },
  en: {
    siteDown: "We could not open CineCalidad. Check your connection and try again.",
    notFound: "We could not find that title on CineCalidad.",
    noEpisodes: "This series has no episodes on CineCalidad yet.",
    noStreams: "None of this title's servers answered. Try another title or try again later.",
    needResolver: "To play, open CineCalidad from the menu and install the playback engine it asks for.",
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
    quality4k: "In 4K",
    genre_western: "Western",
    tabYears: "Years",
    rowTopToday: "Most watched today",
    rowTopWeek: "Most watched this week",
    rowPopularToday: "Popular today",
    homeRow: "{name} on CineCalidad",
    homeReleases: "{year} releases on CineCalidad",
    filters: "Filters",
    filterType: "Type",
    filterGenres: "Genres (up to 4)",
    filterYear: "Year",
    filterProviders: "Platforms (up to 4)",
    filterLangs: "Languages (up to 4)",
    filterCountries: "Countries (up to 4)",
    filterQuality: "Quality",
    filterAll: "All",
    filterAnyYear: "Any year",
    filterAnyQuality: "Any",
    filterApply: "Show results",
    filterClear: "Clear",
    filterResults: "Filter results",
    lname_latino: "Latin American Spanish",
    lname_castellano: "Castilian Spanish",
    lname_subtitulado: "Subtitled",
    lname_ingles: "English",
    lname_japones: "Japanese",
    lname_coreano: "Korean",
    cname_mexico: "Mexico",
    cname_espana: "Spain",
    cname_colombia: "Colombia",
    cname_argentina: "Argentina",
    cname_estadosUnidos: "United States",
    cname_reinoUnido: "United Kingdom",
    cname_coreaDelSur: "South Korea",
    cname_japon: "Japan",
    cname_francia: "France",
    cname_india: "India"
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
function textIn(language, key, vars) {
  const text = TEXTS[language] && TEXTS[language][key] || TEXTS.es[key] || key;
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
  const host2 = first(String(url || ""), /^https?:\/\/(?:www\.)?([^/:]+)/i);
  const word = host2.split(".")[0] || "Servidor";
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
function itemOf(p, { backdrop = false } = {}) {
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
  if (kind === "movie" && minutes >= 1 && minutes <= 1e3) item.runtimeMinutes = minutes;
  return item;
}
function pageOf(data, page, opts) {
  const items = (data && data.posts || []).map((p) => itemOf(p, opts)).filter(Boolean);
  const last = Number(data && data.pagination && data.pagination.last_page) || 0;
  return { items, next: items.length && last > page ? String(page + 1) : null };
}
var termIds = /* @__PURE__ */ new Map();
async function termId(tax, slug) {
  const key = tax + "/" + slug;
  if (!termIds.has(key)) termIds.set(key, (await api(`/listing/tax/${tax}/${encodeURIComponent(slug)}`)).term_id);
  return termIds.get(key);
}
var LIST_TYPES = ["any", "movies", "tvshows", "animes", "novels"];
var TAXONOMIES = ["genres", "years", "providers", "lang", "country", "quality"];
var TERMS = "[a-z0-9-]{1,60}(?:,[a-z0-9-]{1,60}){0,3}";
var FILTERED = new RegExp(`^f:(${LIST_TYPES.join("|")}):(${TAXONOMIES.join("|")}):(${TERMS})$`);
var COMBINED = new RegExp(`^x:(${LIST_TYPES.join("|")})((?:\\|(?:${TAXONOMIES.join("|")})=${TERMS}){0,6})$`);
function listQuery(ref) {
  const r = String(ref || "");
  let m;
  if (r === "l:home") return { type: "any", filters: [] };
  if (r === "l:movies") return { type: "movies", filters: [] };
  if (r === "l:series") return { type: "tvshows", filters: [] };
  if (m = /^t:(animes|novels)$/.exec(r)) return { type: m[1], filters: [] };
  if (m = /^top:(day|week|month):(any|movies|tvshows|animes)$/.exec(r)) return { type: m[2], filters: [], top: m[1] };
  if (m = /^g:([a-z0-9-]{1,80})$/.exec(r)) return { type: "any", filters: [{ tax: "genres", slugs: [m[1]] }] };
  if (m = /^y:(\d{4})$/.exec(r)) return { type: "any", filters: [{ tax: "years", slugs: [m[1]] }] };
  if (m = FILTERED.exec(r)) return { type: m[1], filters: [{ tax: m[2], slugs: m[3].split(",") }] };
  if (m = COMBINED.exec(r)) {
    const filters = m[2].split("|").filter(Boolean).map((part) => {
      const [tax, terms] = part.split("=");
      return { tax, slugs: terms.split(",") };
    });
    return new Set(filters.map((f) => f.tax)).size === filters.length ? { type: m[1], filters } : null;
  }
  return null;
}
function combinedRef(type, picks) {
  const t0 = LIST_TYPES.includes(type) ? type : "any";
  const parts = TAXONOMIES.map((tax) => [tax, (Array.isArray(picks[tax]) ? picks[tax] : []).filter((s) => /^[a-z0-9-]{1,60}$/.test(s)).slice(0, 4)]).filter(([, slugs]) => slugs.length > 0).map(([tax, slugs]) => `|${tax}=${slugs.join(",")}`);
  return parts.length || t0 !== "any" ? `x:${t0}${parts.join("")}` : null;
}
async function list2(ref, page, { backdrops = false } = {}) {
  const q = listQuery(ref);
  if (!q) throw kino.error("not_found", "unknown list " + ref, { userMessage: t("notFound") });
  if (q.top) {
    const data2 = await api("/tops", { postType: q.type, range: q.top, page, orderBy: "latest", order: "desc", postsPerPage: PER_PAGE });
    return pageOf(data2, page, { backdrop: backdrops });
  }
  const filter = {};
  for (const f of q.filters) filter[f.tax] = await Promise.all(f.slugs.map((s) => termId(f.tax, s)));
  const data = await api(`/listing/${q.type}`, {
    ...q.filters.length ? { filter: JSON.stringify(filter) } : {},
    page,
    orderBy: "latest",
    order: "desc",
    postType: q.type,
    postsPerPage: PER_PAGE
  });
  return pageOf(data, page, { backdrop: backdrops });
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
  const item = itemOf(p, { backdrop: true }) || {};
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
  const one2 = (s) => seasonEpisodes(show._id, s).catch(() => []);
  if (known) return Promise.all(Array.from({ length: known }, (_, i) => one2(i + 1)));
  const out = [];
  for (let start = 1; start <= MAX_SEASONS; start += 4) {
    const batch = await Promise.all([0, 1, 2, 3].map((i) => start + i).filter((s) => s <= MAX_SEASONS).map(one2));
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

// src/terms.js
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
  western: "western",
  "action-adventure": "actionAdventure",
  "sci-fi-fantasy": "scifiFantasy",
  kids: "kids",
  reality: "reality",
  "war-politics": "warPolitics"
};
var GENRE_SLUGS = Object.keys(GENRE_TEXT);
var genreTitle = (slug) => t("genre_" + GENRE_TEXT[slug]);
var genreTitleIn = (language, slug) => textIn(language, "genre_" + GENRE_TEXT[slug]);
var PLATFORMS = [
  ["netflix", "Netflix"],
  ["disney-plus", "Disney+"],
  ["amazon-prime-video", "Prime Video"],
  ["hbo-max", "HBO Max"],
  ["paramount-plus", "Paramount+"],
  ["crunchyroll", "Crunchyroll"],
  ["vix", "ViX"],
  ["claro-video", "Claro video"]
];
var LANGUAGES = ["latino", "castellano", "subtitulado", "ingles", "japones", "coreano"];
var COUNTRIES = [
  ["mexico", "mexico"],
  ["espana", "espana"],
  ["colombia", "colombia"],
  ["argentina", "argentina"],
  ["estados-unidos", "estadosUnidos"],
  ["reino-unido", "reinoUnido"],
  ["corea-del-sur", "coreaDelSur"],
  ["japon", "japon"],
  ["francia", "francia"],
  ["india", "india"]
];
var QUALITIES = {
  "4k": ["4k-ultra-hd", "web-dl-4k-hdr", "web-dl-4k", "web-dl-4k-hdr10"],
  "1080p": ["dual-1080p", "full-hd", "web-dl-1080p", "1080p"],
  "720p": ["hd-720p", "dual-720p", "web-dl-720p", "720p"]
};

// src/years.js
var FIRST_YEAR = 1995;
var FIRST_LISTED_YEAR = 1950;

// src/catalog.js
var MAX_TABS = 8;
var MAX_ROWS = 20;
var FIXED_TABS = ["inicio", "peliculas", "series", "animes", "generos", "plataformas"];
var TAB_TEXT = { inicio: "tabHome", peliculas: "rowMovies", series: "rowSeries", animes: "tabAnime", generos: "tabGenres", plataformas: "tabPlatforms", anios: "tabYears" };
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
var LANGS = ["latino", "castellano", "subtitulado"];
var COUNTRIES2 = [["mexico", "mexico"], ["espana", "espana"], ["colombia", "colombia"], ["argentina", "argentina"], ["corea-del-sur", "koreaSouth"], ["japon", "japan"]];
var QUALITY_4K = "4k-ultra-hd,web-dl-4k-hdr,web-dl-4k,web-dl-4k-hdr10";
var CATEGORY_GENRES = ["accion", "comedia", "drama", "terror", "animacion", "ciencia-ficcion", "romance", "suspense", "aventura", "familia"];
async function listPage(ref, page) {
  if (/^(?:[tfx]|top):/.test(ref)) return list2(ref, page);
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
function homeRows(now = (/* @__PURE__ */ new Date()).getFullYear()) {
  const named2 = (name) => t("homeRow", { name });
  return [
    { id: "latest", title: t("homeLatest"), ref: "l:home" },
    { id: "top-day", title: named2(t("rowTopToday")), ref: "top:day:any" },
    { id: "y" + now, title: t("homeReleases", { year: now }), ref: "y:" + now },
    { id: "series", title: t("homeSeries"), ref: "l:series", genre: "series" },
    { id: "anime", title: named2(t("rowAnime")), ref: "t:animes", genre: "anime" },
    { id: "novels", title: named2(t("rowNovels")), ref: "t:novels", genre: "series" },
    ...PLATFORMS.slice(0, 3).map(([slug, name]) => ({ id: "p-" + slug, title: named2(name), ref: `f:any:providers:${slug}` })),
    ...["accion", "comedia", "terror"].map((g) => ({ id: "g-" + g, title: named2(genreTitle(g)), ref: "g:" + g }))
  ];
}
function home() {
  return rowsOf(homeRows());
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
        { id: "top-week", title: t("rowTopWeek"), ref: "top:week:any" }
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
var SCREEN_TABS = ["inicio", "peliculas", "series", "animes", "generos", "plataformas", "anios"];
var SCREEN_RAILS = 8;
var SLIDES_FROM = { inicio: "l:home", peliculas: "l:movies", series: "l:series", animes: "t:animes", generos: "g:accion", plataformas: "f:any:providers:netflix" };
function screenTabs() {
  return SCREEN_TABS.map((id) => ({ id, label: textIn("es", TAB_TEXT[id]), labelEn: textIn("en", TAB_TEXT[id]) }));
}
function screenRowDefs(tab, now = (/* @__PURE__ */ new Date()).getFullYear()) {
  if (tab === "anios") return Array.from({ length: SCREEN_RAILS }, (_, i) => now - i).map((y) => ({ id: "y" + y, title: String(y), ref: "y:" + y }));
  if (tab === "inicio") {
    return [
      ...tabRows("inicio", now),
      ...PLATFORMS.slice(0, 2).map(([slug, name]) => ({ id: "p-" + slug, title: name, ref: `f:any:providers:${slug}` }))
    ].slice(0, SCREEN_RAILS);
  }
  return tabRows(SCREEN_TABS.includes(tab) ? tab : "inicio", now).slice(0, SCREEN_RAILS);
}
async function slidesRow(ref) {
  if (!ref) return null;
  try {
    const items = (await list2(ref, 1, { backdrops: true })).items.filter((i) => i.backdrop).slice(0, 10);
    return items.length ? { id: "slides", title: "slides", hidden: true, items } : null;
  } catch (_) {
    return null;
  }
}
async function screenTab(tab, now = (/* @__PURE__ */ new Date()).getFullYear()) {
  const [rows, slides] = await Promise.all([rowsOf(screenRowDefs(tab, now)), slidesRow(tab === "anios" ? "y:" + now : SLIDES_FROM[tab])]);
  return { rows: slides ? [slides, ...rows] : rows };
}
async function categories() {
  return [
    { id: "movies", title: t("allMovies"), ref: "l:movies" },
    { id: "series", title: t("allSeries"), ref: "l:series" },
    { id: "anime", title: t("allAnime"), ref: "t:animes" },
    { id: "novels", title: t("allNovels"), ref: "t:novels" },
    ...LANGS.map((l) => ({ id: "l-" + l, title: t("lang_" + l), ref: `f:any:lang:${l}` })),
    ...COUNTRIES2.map(([slug, key]) => ({ id: "c-" + slug, title: t("country_" + key), ref: `f:any:country:${slug}` })),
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
function withYear(info, r) {
  if (!info.year && /^(19|20)\d{2}$/.test(r.year)) info.year = r.year;
  return info;
}
async function details3(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "movie") return null;
  return withYear(infoOf2((await withBackup(() => details(r), () => details2(r))).value), r);
}
async function episodes3(ref) {
  const r = parseRef(ref);
  if (!r || r.kind !== "series") throw kino.error("not_found", "not a series ref: " + ref, { userMessage: t("notFound") });
  const answer = (await withBackup(() => episodes(r), () => episodes2(r))).value;
  if (!answer.episodes.length) throw kino.error("not_found", "no episodes for " + ref, { userMessage: t("noEpisodes") });
  return { series: withYear(infoOf2(answer.series), r), episodes: answer.episodes };
}

// src/std/model.js
var MAX_SLIDES = 5;
var MAX_RAILS = 8;
var MAX_RAIL_ITEMS = 20;
var MAX_SLIDE_TEXT = 160;
var HTTPS = /^https:\/\//;
function cardOf(item) {
  const out = { id: item.id, ref: item.ref, title: item.title, kind: item.kind };
  if (item.poster && HTTPS.test(item.poster)) out.poster = item.poster;
  if (item.backdrop && HTTPS.test(item.backdrop)) out.backdrop = item.backdrop;
  if (item.badges) out.badges = item.badges;
  if (item.rating !== void 0) out.rating = item.rating;
  if (item.year !== void 0) out.year = item.year;
  if (item.ids && item.ids.tmdb) out.ids = { tmdb: item.ids.tmdb };
  if (item.lang) out.lang = item.lang;
  if (item.adult === true) out.adult = true;
  return out;
}
var slidesOf = (rows) => pickSlides(rows, (item) => item.backdrop);
var posterSlidesOf = (rows) => pickSlides(rows, (item) => item.poster);
function slideText(overview, item = {}) {
  const text = typeof overview === "string" ? overview.trim() : "";
  if (text === "") return [item.year, item.rating ? "\u2605 " + item.rating : null].filter(Boolean).join(" \xB7 ");
  return text.length <= MAX_SLIDE_TEXT ? text : `${text.slice(0, MAX_SLIDE_TEXT - 1).trimEnd()}\u2026`;
}
function pickSlides(rows, pictureOf) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const row of rows) {
    for (const item of row.items || []) {
      if (out.length >= MAX_SLIDES) return out;
      const image = pictureOf(item);
      if (item.adult === true || seen.has(item.id) || !image || !HTTPS.test(image)) continue;
      seen.add(item.id);
      out.push({ id: item.id, ref: item.ref, kind: item.kind, title: item.title, image, text: slideText(item.overview, item) });
    }
  }
  return out;
}
var uniform = (items) => items.every((i) => i.backdrop) ? items : items.map(({ backdrop, ...rest }) => rest);
function railsOf(rows) {
  return rows.filter((r) => !r.hidden && r.items && r.items.length > 0).slice(0, MAX_RAILS).map((r) => ({
    id: r.id,
    title: r.title,
    ...r.titleEn ? { titleEn: r.titleEn } : {},
    ...r.ref ? { ref: r.ref } : {},
    items: uniform(r.items.slice(0, MAX_RAIL_ITEMS).map(cardOf))
  }));
}
function tabOf(page) {
  const rows = page && Array.isArray(page.rows) ? page.rows : [];
  const rails = railsOf(rows);
  if (rails.length === 0) return null;
  return { slides: slidesOf(rows), posterSlides: posterSlidesOf(rows), rails };
}
function playedKey(ref) {
  const m = /^(?:m|s|e):(\d{1,10})(?::|$)/.exec(String(ref || ""));
  return m ? `t:${m[1]}` : String(ref || "");
}
function recentOf(keys, tabs) {
  if (keys.length === 0) return [];
  const byKey = /* @__PURE__ */ new Map();
  for (const data of tabs) {
    for (const rail2 of data.rails) {
      for (const card of rail2.items) {
        const ks = [card.ref];
        if (card.ids && card.ids.tmdb) ks.push(`t:${card.ids.tmdb}`);
        for (const k of ks) if (!byKey.has(k)) byKey.set(k, card);
      }
    }
  }
  const out = [];
  const used = /* @__PURE__ */ new Set();
  for (const key of keys) {
    const card = byKey.get(key);
    if (card && !used.has(card.id)) {
      used.add(card.id);
      out.push(card);
    }
  }
  return out;
}

// src/std/strings.js
var WORDS = {
  watch: ["Ver", "Watch"],
  info: ["M\xE1s informaci\xF3n", "More info"],
  recent: ["Continuar viendo", "Continue watching"],
  search: ["Buscar", "Search"],
  searchHint: ["Buscar en {name}", "Search {name}"],
  failed: ["No se pudo cargar esta secci\xF3n. Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.", "This section could not be loaded. Check your connection and try again."],
  retry: ["Reintentar", "Retry"],
  empty: ["A\xFAn no hay nada aqu\xED.", "Nothing here yet."],
  back: ["Atr\xE1s", "Back"],
  close: ["Cerrar", "Close"],
  settings: ["Ajustes", "Settings"],
  resultsTitle: ["Resultados: {q}", "Results: {q}"],
  resultsIn: ["En {name}", "In {name}"],
  resultsSearching: ["Buscando en {name}\u2026", "Searching {name}\u2026"],
  resultsFailed: ["{name} no respondi\xF3 esta vez.", "{name} did not answer this time."],
  noResults: ["No encontramos nada con esas palabras en tus plugins.", "Nothing in your plugins matched those words."],
  supportTv: ["Si te gusta mi trabajo, escan\xE9alo y ap\xF3yame", "If you like my work, scan it and support me"],
  support: ["Si te gusta mi trabajo, ap\xF3yame", "If you like my work, support me"],
  gateTitle: ["Necesitas el motor de reproducci\xF3n", "You need the playback engine"],
  gateText: [
    "{name} reproduce a trav\xE9s de Kino Resolver (gratis). Inst\xE1lalo una vez y sirve para este y para otros plugins de sitios.",
    "{name} plays through Kino Resolver (free). Install it once and it works here and in other site plugins."
  ],
  gateInstall: ["Instalar Kino Resolver", "Install Kino Resolver"]
};
var fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => vars && vars[k] != null ? String(vars[k]) : m);
function twin(key, field = "text", vars) {
  const [es, en] = WORDS[key];
  const pick = (i) => vars && Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, Array.isArray(v) ? v[i] : v]));
  return { [field]: fill(es, pick(0)), [field + "En"]: fill(en, pick(1)) };
}
var STRING_KEYS = Object.keys(WORDS);

// src/std/view.js
var SUPPORT_URL = "https://ko-fi.com/xuperplugins";
var RESOLVER_REPO = "xuper-plugin/kino-plugin-kino-resolver";
var POLL_MS = 1500;
function brand(cfg) {
  return {
    type: "Row",
    key: "brand",
    gap: 12,
    crossAxisAlignment: "center",
    children: [
      ...cfg.logo ? [{ type: "Image", key: "logo", url: cfg.logo, aspect: cfg.logoAspect || "1:1", fit: "contain", h: 32, alt: cfg.name, altEn: cfg.nameEn || cfg.name }] : [],
      // std 1.11.1: one line, never wrapped under the bar's buttons; `nameStyle` (Kino's text styles, per size class) for a
      // long name or a bar with more buttons.
      { type: "Text", key: "name", style: cfg.nameStyle || "h4", maxLines: 1, text: cfg.name, textEn: cfg.nameEn || cfg.name }
    ]
  };
}
var tabBar = (tabs, active) => ({
  type: "TabBar",
  key: "tabs",
  divider: false,
  value: active,
  onChanged: "tab",
  tabs: tabs.map((t2) => ({ value: t2.id, label: t2.label, labelEn: t2.labelEn || t2.label }))
});
var iconButton = (key, icon, word, onPressed) => ({ type: "IconButton", key, icon, ...twin(word, "labelText"), ...twin(word, "tooltip"), onPressed });
var searchOpenOps = (tabsInBar) => [
  { hide: "close" },
  { hide: "brand" },
  { hide: "searchButton" },
  { hide: "settingsButton" },
  ...tabsInBar ? [{ hide: "tabs" }] : [],
  { show: "closeSearch" },
  { show: "q" },
  { focus: "q" }
];
var searchClosedOps = (tabsInBar) => [
  { hide: "closeSearch" },
  { hide: "q" },
  { clear: "q" },
  { show: "close" },
  { show: "brand" },
  { show: "searchButton" },
  { show: "settingsButton" },
  ...tabsInBar ? [{ show: "tabs" }] : []
];
var leaveButton = (cfg) => cfg.backArrow ? iconButton("close", "arrow_back", "back", { go: { close: true } }) : iconButton("close", "close", "close", { go: { close: true } });
function supportNode(device) {
  if (device === "tv") return { type: "QrImage", key: "donate", value: SUPPORT_URL, size: "large", ...twin("supportTv", "labelText") };
  return { type: "ElevatedButton", key: "donate", icon: "heart", ...twin("support", "labelText"), onPressed: { go: { url: { href: SUPPORT_URL } } } };
}
var bar = ({ leading, title, actions = [] }) => ({ type: "AppBar", mergeWithKinoBar: true, dense: true, divider: false, leading, title, actions });
var railSkeleton = (n) => ({
  type: "Column",
  key: "skel" + n,
  gap: 8,
  children: [
    { type: "Skeleton", shape: "line", width: 120 },
    { type: "Row", gap: 12, sizes: ["compact"], children: [1, 2, 3].map((i) => ({ type: "Skeleton", shape: "card", key: `sk${n}c${i}`, flex: 1 })) },
    { type: "Row", gap: 12, sizes: ["medium", "expanded"], children: [1, 2, 3, 4, 5, 6].map((i) => ({ type: "Skeleton", shape: "card", key: `sk${n}w${i}`, flex: 1 })) }
  ]
});
var heroSkeleton = () => ({ type: "Skeleton", key: "heroSkeleton", shape: "block", height: { compact: 200, expanded: 320 } });
var titleOf2 = (s) => ({ ref: s.ref, kind: s.kind, id: s.id, title: s.title });
var withHeaders = (headers) => headers ? { headers } : {};
var slideNode = (s, headers) => ({
  type: "heroCard",
  key: "slide-" + s.id,
  h: { compact: 200, expanded: 240 },
  ...s.logo ? { logo: s.logo } : {},
  title: s.title,
  text: s.text,
  image: s.image,
  ...withHeaders(headers),
  buttons: [
    { type: "ElevatedButton", key: "watch-" + s.id, ...twin("watch", "labelText"), icon: "play", onPressed: { go: { play: titleOf2(s) } } },
    { type: "TextButton", key: "info-" + s.id, ...twin("info", "labelText"), onPressed: { go: { title: titleOf2(s) } } }
  ]
});
var hero = (slides, headers) => slides.length === 1 ? slideNode(slides[0], headers) : {
  type: "PageView",
  key: "hero" + slides.length,
  autoPlayMs: 6e3,
  children: slides.map((s) => slideNode(s, headers))
};
var rail = (r, key, words, headers) => ({
  type: "titleRail",
  key,
  ...words || { title: r.title, titleEn: r.titleEn || r.title },
  ...r.ref ? { ref: r.ref } : {},
  items: r.items,
  ...withHeaders(headers)
});
function browseView(cfg, { tab, data, recent, pending, failed, searching = false, device = "phone", own = null, ownActions = [], ownNodes = [], ownTop = [] }) {
  const tv = device === "tv";
  const tabs = own ? [cfg.tabs[0]] : cfg.tabs;
  const active = tabs.some((t2) => t2.id === tab) ? tab : tabs[0].id;
  const withTabs = tabs.length > 1;
  const body = [];
  const ownBlocks = own && !Array.isArray(own) && Array.isArray(own.blocks) ? own.blocks : null;
  if (ownBlocks) {
  } else if (own) {
    body.push(...own);
  } else if (data) {
    const h = cfg.imageHeaders;
    if (data.slides.length > 0) body.push(hero(data.slides, h));
    if (recent.length > 0) body.push(rail({ items: recent }, "recent", twin("recent", "title"), h));
    for (const r of data.rails) body.push(rail(r, "rail-" + String(r.id).replace(/[^A-Za-z0-9_-]/g, "_"), null, h));
    if (data.rails.length === 0) body.push({ type: "Text", key: "empty", ...twin("empty"), color: "muted" });
  } else if (failed) {
    body.push({ type: "MaterialBanner", key: "loadFailed", role: "error", ...twin("failed"), action: { ...twin("retry", "label"), onTap: "retry" } });
  } else {
    body.push(heroSkeleton(), railSkeleton(1), railSkeleton(2), railSkeleton(3));
  }
  const isBanner = (n) => !!n && (n.type === "heroCard" || n.key === "heroSkeleton" || n.type === "PageView" && String(n.key).startsWith("hero"));
  const banner = body.length > 0 && isBanner(body[0]) ? body.shift() : null;
  const tabsInBar = tv && withTabs;
  const appBar = bar({
    leading: leaveButton(cfg),
    title: { type: "Row", key: "titleRow", gap: tabsInBar ? 24 : 8, crossAxisAlignment: "center", children: [
      { ...iconButton("closeSearch", "arrow_back", "back", { ui: searchClosedOps(tabsInBar), event: "searchClosed" }), hidden: true },
      brand(cfg),
      ...tabsInBar ? [tabBar(tabs, active)] : [],
      {
        type: "TextField",
        key: "q",
        hidden: true,
        flex: 1,
        kind: "search",
        maxLength: 200,
        ...twin("searchHint", "hintText", { name: [cfg.name, cfg.nameEn || cfg.name] }),
        onSubmitted: "search",
        trailingIcon: "search",
        ...twin("search", "trailingLabel"),
        onTrailingTap: "search"
      }
    ] },
    actions: [
      // barSearch: false (std 1.7.0): the plugin draws its own search field in its page instead of the bar's icon.
      ...cfg.barSearch ? [iconButton("searchButton", "search", "search", { ui: searchOpenOps(tabsInBar), event: "searchOpened" })] : [],
      // std 1.9.0: the page's own bar buttons (page.actions), before the settings gear.
      ...Array.isArray(ownActions) ? ownActions : [],
      iconButton("settingsButton", "settings", "settings", "openSettings")
    ]
  });
  return {
    type: "Scaffold",
    ...searching ? { onBack: { ui: searchClosedOps(tabsInBar), event: "searchClosed" } } : {},
    appBar,
    body: { type: "Column", key: "page", children: [
      ...withTabs && !tv ? [{ type: "Column", key: "tabsRow", padding: { compact: 0, expanded: 24 }, children: [tabBar(tabs, active)] }] : [],
      { type: "SingleChildScrollView", key: "browse-" + active, flex: 1, children: ownBlocks ? ownBlocks.filter((b) => b && Array.isArray(b.nodes) && b.nodes.length).flatMap((b, i) => b.edge ? b.nodes : [{ type: "Column", key: "block-" + i, padding: { compact: 12, expanded: 24 }, gap: 16, crossAxisAlignment: "stretch", children: b.nodes }]) : [...banner ? [banner] : [], { type: "Column", padding: { compact: 12, expanded: 24 }, gap: 16, children: [...Array.isArray(ownTop) ? ownTop : [], ...body] }] },
      // std 1.11.0: the plugin's own nodes (extras.nodes): pop-ups declared in the tree, drawn only once opened.
      ...Array.isArray(ownNodes) ? ownNodes : []
    ] },
    ...pending ? { every: { ms: POLL_MS, event: "tick" } } : {}
  };
}
function resultsView(cfg, { q, order, names, pending, found: found2, device = "phone" }) {
  const body = [];
  let shown = 0;
  order.forEach((repo, i) => {
    const name = [names[repo] || repo, names[repo] || repo];
    if (pending.includes(repo)) {
      body.push({ type: "Column", key: "wait-" + i, gap: 8, children: [{ type: "Text", key: "waitText-" + i, color: "muted", ...twin("resultsSearching", "text", { name }) }, railSkeleton(i)] });
      return;
    }
    const r = found2.get(repo);
    if (!r || !r.ok) {
      body.push({ type: "Text", key: "failed-" + i, color: "muted", ...twin("resultsFailed", "text", { name }) });
      return;
    }
    if (!r.items.length) return;
    shown++;
    body.push(rail({ items: r.items }, "found-" + i, twin("resultsIn", "title", { name }), cfg.imageHeaders));
  });
  if (!pending.length && shown === 0 && order.some((r) => {
    const x = found2.get(r);
    return x && x.ok;
  })) body.unshift({ type: "Text", key: "noResults", ...twin("noResults") });
  return {
    type: "Scaffold",
    appBar: bar({ leading: iconButton("back", "arrow_back", "back", "back"), title: { type: "Text", key: "resultsTitle", style: "h4", ...twin("resultsTitle", "text", { q }) } }),
    body: { type: "SingleChildScrollView", key: "results-page", children: [{ type: "Column", padding: { compact: 12, expanded: 24 }, gap: 16, children: body }] },
    ...pending.length ? { every: { ms: 1500, event: "tick" } } : {}
  };
}
function settingsView(cfg, device = "phone") {
  return {
    type: "Scaffold",
    appBar: bar({ leading: iconButton("back", "arrow_back", "back", "back"), title: brand(cfg) }),
    body: { type: "SingleChildScrollView", key: "settings-page", children: [{ type: "Column", padding: { compact: 12, expanded: 24 }, gap: 16, children: [
      ...cfg.hasSettings ? [{ type: "settings", key: "form" }, { type: "Divider", key: "supportDivider" }] : [],
      supportNode(device)
    ] }] }
  };
}
function gateView(cfg, device = "phone") {
  const name = [cfg.name, cfg.nameEn || cfg.name];
  return {
    type: "Scaffold",
    appBar: bar({ leading: leaveButton(cfg), title: brand(cfg) }),
    body: { type: "Column", key: "gate", mainAxisAlignment: "center", crossAxisAlignment: "center", padding: 24, gap: 16, children: [
      { type: "Text", key: "gateTitle", style: "h3", ...twin("gateTitle") },
      { type: "Text", key: "gateText", style: "p", ...twin("gateText", "text", { name }) },
      { type: "ElevatedButton", key: "installResolver", ...twin("gateInstall", "labelText"), onPressed: { go: { installPlugin: { repo: RESOLVER_REPO } } } },
      supportNode(device)
    ] }
  };
}

// src/std/metaCache.js
var KEY = "meta3";
var MAX = 160;
var CONCURRENCY = 3;
var OVERVIEW_MAX = 160;
var HTTPS2 = /^https:\/\//;
function makeMetaCache({ kino: kino2, titleOf: titleOf3 = (c) => c.title, typeOf = (c) => c.kind === "series" ? "series" : "movie", tmdbPictures = false, clock = { now: () => Date.now() } }) {
  const usable = () => {
    try {
      return typeof kino2.meta === "function" && kino2.meta.byTitle === true;
    } catch (_) {
      return false;
    }
  };
  let book = null;
  function read() {
    if (book) return book;
    try {
      const o = JSON.parse(kino2.storage.get(KEY) || "null");
      book = o && typeof o === "object" && !Array.isArray(o) ? o : {};
    } catch (_) {
      book = {};
    }
    return book;
  }
  function write() {
    try {
      const ids = Object.keys(book);
      if (ids.length > MAX) for (const id of ids.slice(0, ids.length - MAX)) delete book[id];
      kino2.storage.set(KEY, JSON.stringify(book));
    } catch (_) {
    }
  }
  function known(id) {
    const e = read()[id];
    if (!e) return {};
    return {
      ...e.t > 0 ? { tmdb: e.t } : {},
      ...e.l && HTTPS2.test(e.l) ? { logo: e.l } : {},
      ...e.p && HTTPS2.test(e.p) ? { poster: e.p } : {},
      ...e.b && HTTPS2.test(e.b) ? { backdrop: e.b } : {},
      ...typeof e.o === "string" && e.o ? { overview: e.o } : {}
    };
  }
  const asked = (id) => Object.hasOwn(read(), id);
  function dress(cards) {
    return cards.map((c) => {
      const k = known(c.id);
      const poster = tmdbPictures && k.poster ? k.poster : null;
      if (!k.tmdb && !poster) return c;
      return { ...c, ...k.tmdb && !(c.ids && c.ids.tmdb) ? { ids: { ...c.ids || {}, tmdb: k.tmdb } } : {}, ...poster ? { poster } : {} };
    });
  }
  async function fill2(cards, budgetMs) {
    if (!usable()) return 0;
    const b = read();
    const end = clock.now() + budgetMs;
    let count = 0;
    let stop = false;
    const seen = /* @__PURE__ */ new Set();
    const todo = cards.filter((c) => {
      if (!c || typeof c.id !== "string" || seen.has(c.id) || Object.hasOwn(b, c.id) || c.ids && c.ids.tmdb && c.noLogo) return false;
      seen.add(c.id);
      return true;
    });
    let next = 0;
    const str = (v, max) => typeof v === "string" ? v.slice(0, max) : "";
    const worker = async () => {
      while (!stop && next < todo.length && clock.now() < end) {
        const c = todo[next++];
        const year = c.year !== void 0 ? { year: c.year } : {};
        try {
          const a = await kino2.meta({ type: typeOf(c), title: titleOf3(c), ...year });
          b[c.id] = {
            t: a && a.ids && Number.isInteger(a.ids.tmdb) ? a.ids.tmdb : 0,
            l: str(a && a.logo, 2048),
            p: str(a && a.poster, 2048),
            b: str(a && a.backdrop, 2048),
            o: str(a && a.overview, OVERVIEW_MAX)
          };
          count++;
        } catch (e) {
          if (e && e.code === "rate_limited") stop = true;
        }
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    if (count > 0) write();
    return count;
  }
  return { known, asked, dress, fill: fill2, usable, tmdbPictures };
}

// src/std/telegram.js
var CONFIG_URL = "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/config.json";
var TG_URL = "https://t.me/Kinoapptv";
var IMG_TV = "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/telegram/welcome-tv.jpg";
var IMG_PHONE = "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/telegram/welcome-phone.jpg";
var KEY2 = "tgSeen";
var CFG_KEY = "tgConfig";
var CFG_TTL_MS = 5 * 60 * 1e3;
var CFG_TIMEOUT_MS = 8e3;
var CFG_RETRY_MS = 60 * 1e3;
var host = (k) => k || globalThis.kino;
var isHttps = (s) => typeof s === "string" && s.length <= 2048 && /^https:\/\/[^\s/]+\.[^\s/]+\/\S*$/.test(s);
var isTgUrl = (s) => isHttps(s) && (s.startsWith("https://t.me/") || s.startsWith("https://telegram.me/"));
function tgParse(t2) {
  if (!t2 || typeof t2 !== "object" || Array.isArray(t2)) return null;
  if (!isTgUrl(t2.url) || !isHttps(t2.imageTv) || !isHttps(t2.imagePhone)) return null;
  if (!Number.isInteger(t2.welcomeVersion) || t2.welcomeVersion < 1) return null;
  const exclude = t2.exclude === void 0 ? [] : t2.exclude;
  if (!Array.isArray(exclude) || !exclude.every((x) => typeof x === "string")) return null;
  return {
    enabled: t2.enabled === true,
    welcome: t2.welcome === true,
    button: t2.button === true,
    welcomeVersion: t2.welcomeVersion,
    url: t2.url,
    imageTv: t2.imageTv,
    imagePhone: t2.imagePhone,
    exclude
  };
}
var readCache = (k) => {
  try {
    const o = JSON.parse(host(k).storage.get(CFG_KEY) || "null");
    return o && typeof o === "object" && Number.isFinite(o.at) ? o : null;
  } catch (_) {
    return null;
  }
};
async function tgLoad(k) {
  const now = Date.now();
  const kept = readCache(k);
  if (kept && kept.cfg && now - kept.at >= 0 && now - kept.at < CFG_TTL_MS) return tgParse(kept.cfg);
  if (kept && Number.isFinite(kept.failAt) && now - kept.failAt >= 0 && now - kept.failAt < CFG_RETRY_MS) return kept.cfg ? tgParse(kept.cfg) : null;
  try {
    const r = await host(k).fetch(CONFIG_URL, { timeoutMs: CFG_TIMEOUT_MS });
    if (!r || !r.ok) throw new Error("config " + (r && r.status));
    let o = null;
    try {
      o = JSON.parse(await r.text());
    } catch (_) {
      o = null;
    }
    const cfg = tgParse(o && o.telegram);
    try {
      host(k).storage.set(CFG_KEY, JSON.stringify({ at: now, cfg }));
    } catch (_) {
    }
    return cfg;
  } catch (_) {
    const cfg = kept && kept.cfg ? tgParse(kept.cfg) : null;
    try {
      host(k).storage.set(CFG_KEY, JSON.stringify({ at: kept && kept.cfg ? kept.at : 0, cfg, failAt: now }));
    } catch (_2) {
    }
    return cfg;
  }
}
function tgShouldWelcome(cfg, k) {
  if (!cfg) return false;
  try {
    const o = JSON.parse(host(k).storage.get(KEY2) || "null");
    const v = o && Number.isInteger(o.v) ? o.v : o ? 0 : -1;
    return v < cfg.welcomeVersion;
  } catch (_) {
    return false;
  }
}
function tgMarkWelcomed(v, k) {
  try {
    host(k).storage.set(KEY2, JSON.stringify({ at: Date.now(), v }));
  } catch (_) {
  }
}
function tgPlainHome(ev) {
  const r = ev && ev.route;
  return !r || (r.name == null || r.name === "main") && !(r.args && typeof r.args === "object" && Object.keys(r.args).length);
}
async function tgOpen(answer, ev, { id, allowWelcome = true, kino: k } = {}) {
  const base = answer && typeof answer === "object" ? answer : {};
  let tg = null;
  try {
    const cfg = typeof id === "string" && id ? await tgLoad(k) : null;
    if (cfg && cfg.enabled && !cfg.exclude.includes(id)) {
      const welcome = !!allowWelcome && cfg.welcome && tgShouldWelcome(cfg, k);
      const tv = !!ev && ev.device === "tv";
      tg = { fab: cfg.button, welcome, url: cfg.url, img: tv ? cfg.imageTv : cfg.imagePhone };
    }
  } catch (_) {
    tg = null;
  }
  return { ...base, state: { ...base.state || {}, tg } };
}
var tgOf = (ctx) => {
  const t2 = ctx && ctx.state && ctx.state.tg;
  return t2 && typeof t2 === "object" && isTgUrl(t2.url) && isHttps(t2.img) ? t2 : null;
};
var LINK_TITLE = { es: "Vas a salir al grupo de Telegram oficial de Kino", en: "You will go to Kino's official Telegram group" };
var goUrl = (url, lang2) => ({ go: { url: { href: url, title: lang2 === "en" ? LINK_TITLE.en : LINK_TITLE.es } } });
var JOIN = { event: "tgJoin", arg: "join" };
var CLOSE = { event: "tgJoin", arg: "close" };
function tgWelcomeView(ctx) {
  const tv = !!ctx && ctx.device === "tv";
  const t2 = tgOf(ctx);
  const image = {
    type: "Image",
    key: "tgWelcomeImage",
    url: t2 ? t2.img : tv ? IMG_TV : IMG_PHONE,
    aspect: tv ? "16:9" : "3:4",
    fit: "contain",
    alt: "\xDAnete a Kino en Telegram",
    altEn: "Join Kino on Telegram"
  };
  const picture = tv ? { ...image, maxWidth: 560 } : { type: "Card", key: "tgWelcomeCard", flush: true, maxWidth: 400, onTap: JOIN, children: [image] };
  const close = {
    type: tv ? "ElevatedButton" : "Button",
    ...tv ? {} : { variant: "secondary" },
    key: "tgClose",
    icon: "arrow_forward",
    labelText: "Continuar",
    labelTextEn: "Continue",
    onPressed: CLOSE,
    ...tv ? { autofocus: true } : {}
  };
  const corner = {
    type: "IconButton",
    key: "tgCloseX",
    icon: "close",
    labelText: "Cerrar",
    labelTextEn: "Close",
    onPressed: CLOSE,
    positioned: { top: 8, right: 8 }
  };
  const framed = { type: "Stack", key: "tgWelcomeFrame", children: [picture, corner] };
  const buttons = tv ? [close] : [{ type: "ElevatedButton", key: "tgJoinButton", icon: "send", labelText: "Unirme", labelTextEn: "Join", onPressed: JOIN }, close];
  return { type: "SingleChildScrollView", key: "tgWelcome", flex: 1, children: [{
    type: "Column",
    key: "tgWelcomeColumn",
    padding: { compact: 16, expanded: 24 },
    gap: 16,
    crossAxisAlignment: "center",
    children: [
      framed,
      { type: "Row", key: "tgWelcomeButtons", gap: 12, mainAxisAlignment: "center", children: buttons }
    ]
  }] };
}
function tgFab(ctx) {
  const t2 = tgOf(ctx);
  return { type: "FloatingActionButton", key: "tgFab", icon: "send", labelText: "Telegram", labelTextEn: "Telegram", onPressed: goUrl(t2 ? t2.url : TG_URL, ctx && ctx.lang) };
}
function tgHandle(event, k) {
  const name = event && (event.name != null ? event.name : event.event);
  if (name !== "tgJoin") return null;
  const t2 = tgOf(event);
  if (!t2) return null;
  const closing = event.arg === "close";
  if (!closing && !t2.welcome) return goUrl(t2.url, event.lang);
  const kept = readCache(k);
  const cfg = kept && tgParse(kept.cfg);
  if (cfg) tgMarkWelcomed(cfg.welcomeVersion, k);
  const state = { state: { tg: { ...t2, welcome: false } } };
  return closing ? state : { ...goUrl(t2.url, event.lang), ...state };
}
function tgDecorate(tree, ctx) {
  const t2 = tgOf(ctx);
  if (!t2 || !t2.fab && !t2.welcome || !tree || typeof tree !== "object") return tree;
  if (t2.welcome) {
    return {
      type: "Scaffold",
      ...tree.type === "Scaffold" && tree.appBar ? { appBar: tree.appBar } : {},
      ...tree.every ? { every: tree.every } : {},
      body: tgWelcomeView(ctx)
    };
  }
  if (tree.type !== "Scaffold") {
    if (Array.isArray(tree.children)) {
      return tree.children.some((n) => n && n.type === "FloatingActionButton") ? tree : { ...tree, children: [...tree.children, tgFab(ctx)] };
    }
    return tgDecorate({ type: "Scaffold", body: tree }, ctx);
  }
  return tree.floatingActionButton ? tree : { ...tree, floatingActionButton: tgFab(ctx) };
}

// src/std/index.js
var TAB_KEY = "browseTab";
var SNAP_PREFIX = "browse1:";
var SNAP_TTL_MS = 7 * 24 * 3600 * 1e3;
var SNAP_MAX = 20 * 1024;
var SNAPS_TOTAL = 96 * 1024;
var RECENT_KEY = "recent1";
var RECENT_MAX = 12;
var Q_MAX = 200;
var META_TICK_MS = 3e3;
var META_TICK_CARDS = 24;
var INFLIGHT_KEY = "std:inflight";
var INFLIGHT_STALE_MS = 18e3;
var MAX_META_TICKS = 10;
var DEFAULT_TABS = [{ id: "inicio", label: "Inicio", labelEn: "Home" }];
var SNAPSHOT_VERSION = 1;
var SNAPSHOT_MAX_AGE_MS = 24 * 60 * 60 * 1e3;
var SNAPSHOT_TIMEOUT_MS = 8e3;
var snapshotUrl = (repo, tab) => "https://raw.githubusercontent.com/" + repo + "/main/home/" + encodeURIComponent(tab) + ".json";
function snapshotRows(text, tab, now = Date.now()) {
  let o;
  try {
    o = JSON.parse(String(text));
  } catch (_) {
    return null;
  }
  if (!o || o.v !== SNAPSHOT_VERSION || o.tab !== tab || !Array.isArray(o.rows) || o.rows.length === 0) return null;
  const at = Number(o.at);
  if (!Number.isFinite(at) || now - at > SNAPSHOT_MAX_AGE_MS || at - now > 60 * 60 * 1e3) return null;
  return o.rows;
}
var lastSource = null;
function makeStandardScreen({ kino: kino2, name, nameEn, nameStyle = null, logo = null, logoAspect = "1:1", needsResolver, hasSettings, tabs, loadTab, homeKey = null, titleOf: titleOf3, typeOf, tmdbPictures = false, imageHeaders = null, searchHere = null, page = null, extras = null, barSearch = true, backArrow = true, snapshot = null, pluginId = null }) {
  const cfg = { name, nameEn, nameStyle, logo, logoAspect, imageHeaders, hasSettings: !!hasSettings, barSearch: barSearch !== false, backArrow: backArrow !== false, tabs: Array.isArray(tabs) && tabs.length > 0 ? tabs : DEFAULT_TABS };
  const TAB_IDS = cfg.tabs.map((t2) => t2.id);
  lastSource = { tabs: cfg.tabs, loadTab, titleOf: titleOf3, typeOf };
  async function fromSnapshot(tab) {
    if (typeof snapshot !== "string" || !/^[\w.-]+\/[\w.-]+$/.test(snapshot)) return null;
    try {
      const r = await kino2.fetch(snapshotUrl(snapshot, tab), { timeoutMs: SNAPSHOT_TIMEOUT_MS });
      if (!r || !r.ok) return null;
      const rows = snapshotRows(await r.text(), tab);
      return rows ? { rows } : null;
    } catch (_) {
      return null;
    }
  }
  const meta = makeMetaCache({ kino: kino2, titleOf: titleOf3, typeOf, tmdbPictures });
  function slidesFromMeta(rails) {
    const out = [];
    for (const r of rails) {
      for (const c of r.items) {
        if (out.length >= MAX_SLIDES) return out;
        const k = meta.known(c.id);
        if (!k.backdrop || c.adult === true || out.some((x) => x.id === c.id)) continue;
        out.push({ id: c.id, ref: c.ref, kind: c.kind, title: c.title, image: k.backdrop, text: slideText(k.overview, c), ...k.logo ? { logo: k.logo } : {} });
      }
    }
    return out;
  }
  const enrich = (data) => {
    if (!data) return data;
    const own = data.slides.map((s) => {
      const k = meta.known(s.id);
      const image = tmdbPictures && k.backdrop ? k.backdrop : null;
      return k.logo || image ? { ...s, ...k.logo ? { logo: k.logo } : {}, ...image ? { image } : {} } : s;
    });
    const learned = own.length > 0 ? [] : slidesFromMeta(data.rails);
    return {
      // The site's own backdrops, else TMDB's, else the posters: every plugin has a hero.
      slides: own.length > 0 ? own : learned.length > 0 ? learned : data.posterSlides || [],
      rails: data.rails.map((r) => ({ ...r, items: meta.dress(r.items) }))
    };
  };
  const metaTicks = /* @__PURE__ */ new Map();
  const found2 = /* @__PURE__ */ new Map();
  const SOURCES_PER_TICK = 3;
  const asFound = (a, index) => ({
    ok: !!(a && a.ok),
    items: a && a.ok && Array.isArray(a.items) ? a.items.filter((x) => x && x.id && x.ref && x.title).slice(0, 40).map((x) => ({ ...x, id: ("p" + index + "~" + x.id).slice(0, 128), origin: a.repo })) : []
  });
  const memo2 = /* @__PURE__ */ new Map();
  const log = (...a) => {
    try {
      kino2.log("[std]", ...a);
    } catch (_) {
    }
  };
  const get = (k) => {
    try {
      return kino2.storage.get(k);
    } catch (_) {
      return null;
    }
  };
  const set = (k, v, opts) => {
    try {
      kino2.storage.set(k, v, opts);
    } catch (_) {
    }
  };
  function readSnap(tab) {
    try {
      const o = JSON.parse(get(SNAP_PREFIX + tab) || "null");
      return o && Date.now() - o.at < SNAP_TTL_MS && o.data && Array.isArray(o.data.rails) ? o.data : null;
    } catch (_) {
      return null;
    }
  }
  const snapMax = Math.min(SNAP_MAX, Math.floor(SNAPS_TOTAL / TAB_IDS.length));
  function writeSnap(tab, data) {
    for (let per = 10; per >= 3; per -= 2) {
      const slim = { slides: data.slides, posterSlides: data.posterSlides || [], rails: data.rails.map((r) => ({ ...r, items: r.items.slice(0, per) })) };
      const text = JSON.stringify({ at: Date.now(), data: slim });
      if (text.length <= snapMax) {
        set(SNAP_PREFIX + tab, text, { ttlMs: SNAP_TTL_MS });
        return;
      }
    }
  }
  function homeSeed(tab) {
    if (!homeKey || tab !== TAB_IDS[0]) return null;
    try {
      const o = JSON.parse(get(homeKey) || "null");
      return o && Array.isArray(o.rows) && o.rows.length ? tabOf({ rows: o.rows }) : null;
    } catch (_) {
      return null;
    }
  }
  const stored = () => {
    const t2 = get(TAB_KEY);
    return TAB_IDS.includes(t2) ? t2 : null;
  };
  function dataOf(tab) {
    if (memo2.has(tab)) return memo2.get(tab).data;
    const snap = readSnap(tab) || homeSeed(tab);
    if (snap) {
      memo2.set(tab, { data: snap, whole: false });
      return snap;
    }
    return null;
  }
  const readKeys = () => {
    try {
      const a = JSON.parse(get(RECENT_KEY) || "[]");
      return Array.isArray(a) ? a.filter((k) => typeof k === "string") : [];
    } catch (_) {
      return [];
    }
  };
  function notePlayed2(ref) {
    try {
      const key = playedKey(ref);
      if (key === "" || key.startsWith("x|")) return;
      const keys = readKeys();
      if (keys[0] === key) return;
      set(RECENT_KEY, JSON.stringify([key, ...keys.filter((k) => k !== key)].slice(0, RECENT_MAX)));
    } catch (_) {
    }
  }
  const tabFromArgs = (route) => {
    const a = route && route.args && typeof route.args === "object" ? route.args : {};
    return TAB_IDS.includes(a.tab) ? a.tab : null;
  };
  function needed(tab) {
    return memo2.get(tab) && memo2.get(tab).whole ? [] : [tab];
  }
  function screen2(ctx) {
    const c = ctx || {};
    const device = c.device || "phone";
    if (needsResolver && !(c.installed && c.installed[RESOLVER_REPO])) return gateView(cfg, device);
    if (c.route && c.route.name === "settings") return settingsView(cfg, device);
    if (searchHere && c.route && c.route.name === "results") {
      const st0 = c.state && typeof c.state === "object" ? c.state : {};
      return resultsView(cfg, {
        q: String(st0.rq || ""),
        order: Array.isArray(st0.rorder) ? st0.rorder : [],
        names: st0.rnames || {},
        pending: Array.isArray(st0.rpending) ? st0.rpending : [],
        found: found2,
        device
      });
    }
    const st = c.state && typeof c.state === "object" ? c.state : {};
    const tab = TAB_IDS.includes(st.tab) ? st.tab : tabFromArgs(c.route) ?? stored() ?? TAB_IDS[0];
    const data = enrich(dataOf(tab));
    const loaded = TAB_IDS.map((t2) => memo2.get(t2)).filter(Boolean).map((m) => m.data);
    const pending = Array.isArray(st.pending) && st.pending.length > 0;
    const searching = st.searching === true;
    if (page) {
      const tree = browseView(cfg, {
        tab: TAB_IDS[0],
        data: null,
        recent: [],
        pending: false,
        failed: false,
        searching,
        device,
        own: page.view({ ...c, state: st }) || [],
        ownActions: page.actions ? page.actions({ ...c, state: st }) || [] : []
      });
      const every = page.every ? page.every({ ...c, state: st }) : null;
      return tgDecorate(every ? { ...tree, every } : tree, c);
    }
    const x = { ...c, state: st };
    return tgDecorate(browseView(cfg, {
      tab,
      data,
      recent: meta.dress(recentOf(readKeys(), loaded)),
      pending,
      failed: !!(st.failed && st.failed[tab]),
      searching,
      device,
      ownActions: extras && extras.actions ? extras.actions(x) || [] : [],
      ownNodes: extras && extras.nodes ? extras.nodes(x) || [] : [],
      ownTop: extras && extras.top ? extras.top(x) || [] : []
    }), c);
  }
  function cutShort() {
    try {
      const o = JSON.parse(get(INFLIGHT_KEY) || "null");
      if (!o || typeof o.tab !== "string") return null;
      if (Date.now() - Number(o.at) < INFLIGHT_STALE_MS) return null;
      kino2.storage.remove(INFLIGHT_KEY);
      return o.tab;
    } catch (_) {
      return null;
    }
  }
  async function load(tab) {
    set(INFLIGHT_KEY, JSON.stringify({ tab, at: Date.now() }));
    let page2;
    try {
      page2 = await fromSnapshot(tab) || await loadTab(tab);
    } finally {
      try {
        kino2.storage.remove(INFLIGHT_KEY);
      } catch (_) {
      }
    }
    const data = tabOf(page2);
    if (data) {
      memo2.set(tab, { data, whole: true });
      writeSnap(tab, data);
    }
    return data !== null;
  }
  const events = {
    // std 1.12.0: the owner's Telegram switch (state.tg: the home's floating button) and its welcome, once per device, only on a
    // plain opening of the home, never under the resolver gate.
    async open(ev) {
      const gated = needsResolver && !(ev.installed && ev.installed[RESOLVER_REPO]);
      return tgOpen(await events.openHome(ev), ev, { id: pluginId, kino: kino2, allowWelcome: tgPlainHome(ev) && !gated });
    },
    async openHome(ev) {
      if (page) {
        let patch = {};
        try {
          patch = (page.open ? await page.open(ev) : {}) || {};
        } catch (e) {
          log("page open", e && e.code || "error");
        }
        return { state: { ...patch, tab: TAB_IDS[0], pending: [], failed: null } };
      }
      return events.openTabs(ev);
    },
    openTabs({ route, state, device }) {
      const tab = tabFromArgs(route) ?? (TAB_IDS.includes(state.tab) ? state.tab : stored() ?? TAB_IDS[0]);
      for (const t2 of TAB_IDS) dataOf(t2);
      return { state: { tab, pending: needed(tab), failed: null } };
    },
    tab({ value, arg, state }) {
      const tab = TAB_IDS.includes(value) ? value : TAB_IDS.includes(arg) ? arg : null;
      if (!tab) return null;
      set(TAB_KEY, tab);
      dataOf(tab);
      const failed = { ...state.failed || {} };
      delete failed[tab];
      const pending = [tab, ...Array.isArray(state.pending) ? state.pending.filter((t2) => t2 !== tab) : []];
      return { state: { tab, pending: memo2.get(tab) && memo2.get(tab).whole ? pending.slice(1) : pending, failed } };
    },
    retry({ state }) {
      const tab = TAB_IDS.includes(state.tab) ? state.tab : TAB_IDS[0];
      const queued = Array.isArray(state.pending) ? state.pending.filter((t2) => t2 !== tab) : [];
      return { state: { failed: null, pending: [tab, ...queued] } };
    },
    async tick({ state, route }) {
      if (searchHere && route && route.name === "results") {
        const rp = Array.isArray(state.rpending) ? state.rpending : [];
        if (rp.length === 0) return null;
        const batch = rp.slice(0, SOURCES_PER_TICK);
        const order = Array.isArray(state.rorder) ? state.rorder : [];
        let answers = [];
        try {
          answers = await searchHere.searchIn(String(state.rq || ""), batch);
        } catch (e) {
          log("results", (e && e.code || "error") + " " + String(e && e.message || "").slice(0, 200));
        }
        for (const repo of batch) {
          const a = (Array.isArray(answers) ? answers : []).find((x) => x && x.repo === repo);
          found2.set(repo, asFound(a, order.indexOf(repo)));
        }
        return { state: { rpending: rp.slice(SOURCES_PER_TICK) } };
      }
      const pending = Array.isArray(state.pending) ? state.pending : [];
      if (pending.length === 0) return null;
      const [next, ...rest] = pending;
      const failed = { ...state.failed || {} };
      if (next.startsWith("meta:")) {
        const tab = next.slice(5);
        const m = memo2.get(tab);
        if (!m) return { state: { pending: rest } };
        const ask = (x) => ({ id: x.id, title: x.title, kind: x.kind, ...x.year !== void 0 ? { year: x.year } : {} });
        const noOwnSlides = m.data.slides.length === 0;
        const cards = [...m.data.slides.map(ask), ...m.data.rails.flatMap((r) => r.items.slice(0, noOwnSlides ? MAX_SLIDES * 3 : 6).map(ask))].filter((c) => !meta.asked(c.id)).slice(0, META_TICK_CARDS);
        const count = await meta.fill(cards, META_TICK_MS);
        const ticks = (metaTicks.get(tab) || 0) + 1;
        metaTicks.set(tab, ticks);
        const again = noOwnSlides && count > 0 && ticks < MAX_META_TICKS && slidesFromMeta(m.data.rails).length < MAX_SLIDES && cards.some((c) => !meta.asked(c.id));
        return { state: { pending: again ? [next, ...rest] : rest } };
      }
      if (cutShort() === next) {
        log("tab", next, "cut short by Kino last time");
        failed[next] = true;
        return { state: { pending: rest, failed } };
      }
      try {
        const ok = await load(next);
        if (!ok) failed[next] = true;
        else delete failed[next];
        if (ok && meta.usable()) rest.unshift("meta:" + next);
      } catch (e) {
        log("tab", e && e.code || "error");
        failed[next] = true;
      }
      return { state: { pending: rest, failed } };
    },
    // The words go to Kino's own search, with this plugin as the source; the bar is put back as it was, locally.
    // The search button's own event (after its local ops): while searching, the tree declares onBack, so Back closes the box.
    searchOpened() {
      return { state: { searching: true } };
    },
    // The box was closed (its arrow, or Back through onBack, already ran the local ops): the flag and the ops go, so the next
    // tree declares no onBack and draws the bar's defaults.
    searchClosed() {
      return { state: { searching: false, ui: null } };
    },
    async search({ value, state, device }) {
      const typed = value && typeof value === "object" ? value.q : value;
      const raw = typed != null && String(typed).trim() !== "" ? typed : state.inputs && state.inputs.q;
      const q = String(raw == null ? "" : raw).trim().slice(0, Q_MAX);
      if (!q) return null;
      const closed = searchClosedOps(device === "tv" && TAB_IDS.length > 1);
      if (searchHere) {
        let sources = [];
        try {
          sources = await searchHere.sources() || [];
        } catch (e) {
          log("sources", e && e.code || "error");
        }
        const order = sources.map((x) => x.repo).filter((r) => typeof r === "string");
        found2.clear();
        return { route: { push: "results" }, ui: closed, state: {
          searching: false,
          ui: null,
          rq: q,
          rorder: order,
          rnames: Object.fromEntries(sources.map((x) => [x.repo, String(x.name || x.repo)])),
          rpending: order
        } };
      }
      return { go: { search: { q } }, ui: closed, state: { searching: false, ui: null } };
    },
    openSettings() {
      return { route: { push: "settings" }, state: { fromBrowse: true } };
    },
    back({ state, route }) {
      if (route && route.name === "settings" && !state.fromBrowse) return { close: true };
      return { route: { pop: true }, state: { fromBrowse: false } };
    }
  };
  async function screenEvent2(ev) {
    const e = ev || {};
    const name2 = e.name != null ? e.name : e.event;
    if (name2 === "tgJoin") return tgHandle(e, kino2);
    const ownEvents = page && page.events ? page.events : extras && extras.events ? extras.events : null;
    const own = ownEvents && typeof name2 === "string" && Object.hasOwn(ownEvents, name2) && !Object.hasOwn(events, name2) ? ownEvents[name2] : null;
    if (own) return await own({ ...e, state: e.state || {} }) ?? null;
    const handler = typeof name2 === "string" && name2 !== "openTabs" && name2 !== "openHome" && Object.hasOwn(events, name2) ? events[name2] : null;
    return handler ? await handler({ ...e, state: e.state || {} }) ?? null : null;
  }
  return { screen: screen2, screenEvent: screenEvent2, notePlayed: notePlayed2 };
}

// src/logo.js
var LOGO = "data:image/png;base64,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";
var LOGO_ASPECT = "1:1";

// src/filters.js
var SHEET = "filtersSheet";
var INPUTS = ["fType", "fGenres", "fYear", "fProviders", "fLangs", "fCountries", "fQuality"];
var TYPE_TEXT = { any: "filterAll", movies: "rowMovies", tvshows: "rowSeries", animes: "rowAnime", novels: "rowNovels" };
var twin2 = (key, field) => ({ [field]: textIn("es", key), [field + "En"]: textIn("en", key) });
var keyed = (value, key) => ({ value, label: textIn("es", key), labelEn: textIn("en", key) });
var named = (value, name) => ({ value, label: name, labelEn: name });
function filtersButton() {
  return { type: "Row", key: "filtersRow", children: [
    { type: "Button", key: "filtersButton", variant: "secondary", icon: "filter_list", ...twin2("filters", "labelText"), onPressed: { ui: [{ open: SHEET }] } }
  ] };
}
function filtersSheet(now = (/* @__PURE__ */ new Date()).getFullYear()) {
  const years = [];
  for (let y = now; y >= FIRST_LISTED_YEAR; y--) years.push(named(String(y), String(y)));
  return {
    type: "BottomSheet",
    key: SHEET,
    ...twin2("filters", "title"),
    children: [
      { type: "Chips", key: "fType", ...twin2("filterType", "labelText"), options: LIST_TYPES.map((v) => keyed(v, TYPE_TEXT[v])), value: "any" },
      {
        type: "Chips",
        key: "fGenres",
        multiple: true,
        maxLength: 4,
        ...twin2("filterGenres", "labelText"),
        options: GENRE_SLUGS.map((g) => ({ value: g, label: genreTitleIn("es", g), labelEn: genreTitleIn("en", g) }))
      },
      { type: "DropdownButton", key: "fYear", ...twin2("filterYear", "labelText"), options: [keyed("any", "filterAnyYear"), ...years], value: "any" },
      { type: "Chips", key: "fProviders", multiple: true, maxLength: 4, ...twin2("filterProviders", "labelText"), options: PLATFORMS.map(([v, name]) => named(v, name)) },
      { type: "Chips", key: "fLangs", multiple: true, maxLength: 4, ...twin2("filterLangs", "labelText"), options: LANGUAGES.map((v) => keyed(v, "lname_" + v)) },
      { type: "Chips", key: "fCountries", multiple: true, maxLength: 4, ...twin2("filterCountries", "labelText"), options: COUNTRIES.map(([v, k]) => keyed(v, "cname_" + k)) },
      { type: "Chips", key: "fQuality", ...twin2("filterQuality", "labelText"), options: [keyed("any", "filterAnyQuality"), ...Object.keys(QUALITIES).map((q) => named(q, q.toUpperCase()))], value: "any" },
      { type: "Row", key: "filtersButtons", gap: 8, mainAxisAlignment: "end", children: [
        { type: "TextButton", key: "filtersClear", ...twin2("filterClear", "labelText"), onPressed: { ui: INPUTS.map((k) => ({ clear: k })) } },
        { type: "ElevatedButton", key: "filtersApply", ...twin2("filterApply", "labelText"), onPressed: { ui: [{ close: SHEET }], event: "applyFilters" } }
      ] }
    ]
  };
}
var one = (x) => String((Array.isArray(x) ? x[0] : x) ?? "");
var many = (x, allowed) => [...new Set((Array.isArray(x) ? x : x ? [x] : []).map(String))].filter((v) => allowed.includes(v)).slice(0, 4);
var PROVIDER_SLUGS = PLATFORMS.map(([v]) => v);
var COUNTRY_SLUGS = COUNTRIES.map(([v]) => v);
function filtersQuery(inputs) {
  const v = inputs && typeof inputs === "object" ? inputs : {};
  const type = LIST_TYPES.includes(one(v.fType)) ? one(v.fType) : "any";
  const year = /^\d{4}$/.test(one(v.fYear)) ? one(v.fYear) : "";
  const quality = Object.hasOwn(QUALITIES, one(v.fQuality)) ? one(v.fQuality) : "";
  const genres = many(v.fGenres, GENRE_SLUGS);
  const providers = many(v.fProviders, PROVIDER_SLUGS);
  const langs = many(v.fLangs, LANGUAGES);
  const countries = many(v.fCountries, COUNTRY_SLUGS);
  const ref = combinedRef(type, { genres, years: year ? [year] : [], providers, lang: langs, country: countries, quality: quality ? QUALITIES[quality] : [] });
  const title = (lang2) => {
    const parts = [
      ...type !== "any" ? [textIn(lang2, TYPE_TEXT[type])] : [],
      ...genres.map((g) => genreTitleIn(lang2, g)),
      ...year ? [year] : [],
      ...providers.map((p) => PLATFORMS.find(([s]) => s === p)[1]),
      ...langs.map((l) => textIn(lang2, "lname_" + l)),
      ...countries.map((c) => textIn(lang2, "cname_" + COUNTRIES.find(([s]) => s === c)[1])),
      ...quality ? [quality.toUpperCase()] : []
    ];
    const text = parts.join(" \xB7 ");
    return text.length > 0 && text.length <= 80 ? text : textIn(lang2, "filterResults");
  };
  return { ref, title: title("es"), titleEn: title("en") };
}
function applyFilters(inputs) {
  const q = filtersQuery(inputs);
  return { go: { browse: { ref: q.ref || "l:home", title: q.title, titleEn: q.titleEn } } };
}

// src/screen.js
var std = null;
var standard = () => std ?? (std = makeStandardScreen({
  pluginId: "cinecalidad",
  kino,
  name: "CineCalidad",
  logo: LOGO,
  logoAspect: LOGO_ASPECT,
  needsResolver: true,
  hasSettings: true,
  // A smaller name on a phone keeps the bar on one line.
  nameStyle: { compact: "h5", expanded: "h4" },
  tabs: screenTabs(),
  loadTab: (tab) => screenTab(tab),
  extras: {
    top: () => [filtersButton()],
    nodes: () => [filtersSheet()],
    events: { applyFilters: async ({ state }) => applyFilters(state && state.inputs) }
  }
}));
async function screen(ctx) {
  await null;
  return standard().screen(ctx && typeof ctx === "object" ? ctx : {});
}
async function screenEvent(ev) {
  await null;
  return standard().screenEvent(ev && typeof ev === "object" ? ev : {});
}
function notePlayed(ref) {
  try {
    standard().notePlayed(ref);
  } catch (_) {
  }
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
async function resolverInstalled() {
  if (!kino.plugins || typeof kino.plugins.call !== "function") return false;
  try {
    await kino.plugins.call("resolver", "normalizeHost", { url: "https://probe.invalid/" });
    return true;
  } catch (e) {
    return (e && e.code) !== "provider_missing";
  }
}
async function viaResolver(url, referer) {
  if (!kino.plugins || typeof kino.plugins.call !== "function") return { streams: [], subtitles: [], error: "no_protocol" };
  try {
    const r = await kino.plugins.call("resolver", "resolve", { url, referer });
    const subtitles = (Array.isArray(r && r.subtitles) ? r.subtitles : []).filter((x) => x && x.lang && x.url);
    return { streams: Array.isArray(r && r.streams) ? r.streams : [], subtitles, error: r && r.error || "" };
  } catch (e) {
    note("resolver", e && e.code || "call_failed");
    return { streams: [], subtitles: [], error: e && e.code || "call_failed" };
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
  return { url: s.url, ...mime ? { mime } : {}, ...Object.keys(headers).length ? { headers } : {}, ...r.subtitles.length ? { subtitles: r.subtitles } : {} };
}
var SITES = { a: { name: "am", servers, referer: AM + "/" }, o: { name: "org", servers: servers2, referer: ORG + "/" } };
var LETTER = { am: "a", org: "o" };
async function resolve(ref) {
  const copy = /^c:(.+)@([ao])(\d{1,2})$/.exec(String(ref || ""));
  const base = copy ? copy[1] : String(ref || "");
  const only = copy ? Number(copy[3]) : null;
  const r = parseRef(base);
  if (!r || r.kind === "series") throw kino.error("not_found", "not playable: " + base, { userMessage: t("notFound") });
  if (!await resolverInstalled()) throw kino.error("unavailable", "resolver missing", { userMessage: t("needResolver") });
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
      notePlayed(r.kind === "episode" ? titleRef("series", r.series, r.year) : base);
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

// src/std/catalog.js
var CATALOG_MAX = 40;
var CATALOG_EPISODES_MAX = 500;
var OVERVIEW_MAX2 = 300;
var HTTPS3 = /^https:\/\//;
function catalogItems(found2) {
  const out = [];
  const list3 = Array.isArray(found2) ? found2 : found2 && Array.isArray(found2.items) ? found2.items : [];
  for (const it of list3) {
    if (out.length >= CATALOG_MAX) break;
    if (!it || typeof it.id !== "string" || !it.id || typeof it.ref !== "string" || !it.ref || typeof it.title !== "string" || !it.title) continue;
    const item = { id: it.id, ref: it.ref, title: it.title, kind: typeof it.kind === "string" && it.kind ? it.kind : "movie" };
    if (typeof it.poster === "string" && HTTPS3.test(it.poster)) item.poster = it.poster;
    if (typeof it.backdrop === "string" && HTTPS3.test(it.backdrop)) item.backdrop = it.backdrop;
    if (it.year !== void 0 && it.year !== null && String(it.year)) item.year = String(it.year);
    if (typeof it.overview === "string" && it.overview.trim()) item.overview = it.overview.trim().slice(0, OVERVIEW_MAX2);
    const tmdb = it.ids && Number.isInteger(it.ids.tmdb) ? it.ids.tmdb : Number.isInteger(it.tmdb) ? it.tmdb : 0;
    if (tmdb > 0) item.tmdb = tmdb;
    out.push(item);
  }
  return out;
}
function catalogQuery(arg) {
  const q = String(arg && arg.q || "").trim().slice(0, 200);
  const type = arg && (arg.type === "movie" || arg.type === "series") ? arg.type : "any";
  const tmdbId = arg && Number.isInteger(arg.tmdb) && arg.tmdb > 0 ? arg.tmdb : 0;
  return { q, type, season: 0, episode: 0, tmdbId, year: 0, originalTitle: "", altTitles: [], cursor: null };
}
function catalogDoor(search4) {
  return async (arg) => {
    const query = catalogQuery(arg);
    if (!query.q) return [];
    return catalogItems(await search4(query));
  };
}
function wholeNumber(v) {
  if (Number.isInteger(v)) return v;
  if (typeof v === "string" && /^\s*\d+\s*$/.test(v)) return parseInt(v, 10);
  return null;
}
function catalogEpisodes(list3) {
  const rows = Array.isArray(list3) ? list3 : list3 && Array.isArray(list3.episodes) ? list3.episodes : [];
  const out = [];
  for (const e of rows) {
    if (!e) continue;
    const number = wholeNumber(e.number);
    if (number === null || number < 1 || typeof e.ref !== "string" || !e.ref) continue;
    const season = e.season === void 0 || e.season === null ? 1 : wholeNumber(e.season);
    if (season === null || season < 0) continue;
    const row = { season, number, ref: e.ref };
    if (typeof e.title === "string" && e.title) row.title = e.title;
    out.push(row);
  }
  return out.length > CATALOG_EPISODES_MAX ? out.slice(-CATALOG_EPISODES_MAX) : out;
}
function catalogEpisodesDoor(episodes4) {
  return async (arg) => {
    const ref = arg && typeof arg.ref === "string" ? arg.ref.trim() : "";
    if (!ref) return [];
    return catalogEpisodes(await episodes4(ref));
  };
}

// src/doors.js
var proto_catalog_search = catalogDoor(search3);
var proto_catalog_episodes = catalogEpisodesDoor(episodes3);
export {
  browse,
  categories,
  details3 as details,
  episodes3 as episodes,
  home,
  proto_catalog_episodes,
  proto_catalog_search,
  resolve,
  screen,
  screenEvent,
  search3 as search,
  section,
  settingsStatus
};
