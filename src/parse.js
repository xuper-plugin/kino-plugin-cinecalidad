// Readers for the site's HTML. Pure functions: HTML text in, plain objects out (no network, no kino).
//
// Two card templates share the listings:
//   - DooPlay cards (home, /ver-serie/, genres, years, search): <article id="post-N" class="item movies">, with
//     .in_title, a <p>YEAR</p>, .custom_synop, .squal (quality) and, on a series, .last-s/.last-ep. Every card says
//     "movies" in its class, series too: the kind comes from the link (/ver-pelicula/ or /ver-serie/).
//   - Theme cards (/ver-pelicula/): <article class="post dfx fcl movies">, with .entry-title, .year, .rating, .duration.
// Ad cards (class "naadb") link nowhere on the site and are skipped.

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—",
  laquo: "«", raquo: "»", iexcl: "¡", iquest: "¿", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
  aacute: "á", eacute: "é", iacute: "í", oacute: "ó", uacute: "ú", ntilde: "ñ", uuml: "ü",
  Aacute: "Á", Eacute: "É", Iacute: "Í", Oacute: "Ó", Uacute: "Ú", Ntilde: "Ñ", Uuml: "Ü",
};

export function decode(s) {
  return String(s || "").replace(/&(#[xX][0-9a-fA-F]+|#\d+|[A-Za-z]+);/g, (whole, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : whole;
    }
    return ENTITIES[e] === undefined ? whole : ENTITIES[e];
  });
}

/** Text of an HTML fragment: tags dropped, entities decoded, a trailing "[…]" cut, spaces collapsed. */
export function clean(s) {
  return decode(String(s || "").replace(/<[^>]*>/g, " "))
    .replace(/\[\s*(…|\.\.\.)\s*\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function* each(re, text) {
  const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
  let m;
  while ((m = g.exec(text)) !== null) {
    yield m;
    if (m[0] === "") g.lastIndex++;
  }
}

/** The first group of the first pattern that matches, or "". */
function first(text, ...patterns) {
  for (const re of patterns) {
    const m = re.exec(text);
    if (m && m[1] !== undefined) return m[1];
  }
  return "";
}

/** The site writes TMDB pictures as ".../w342//abc.jpg"; Kino wants a clean address. */
export function tmdbImage(url) {
  return String(url || "").replace(/(\/t\/p\/[a-z0-9]+)\/{2,}/i, "$1/");
}

function runtimeOf(text) {
  const m = /(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?/i.exec(String(text || "").trim());
  const minutes = m ? Number(m[1] || 0) * 60 + Number(m[2] || 0) : 0;
  return minutes >= 1 && minutes <= 1000 ? minutes : 0;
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

const CARD_LINK = /href="(?:https?:\/\/[^"/]+)?\/ver-(pelicula|serie)\/([A-Za-z0-9%._~-]{1,200})\/"/i;

function fnv1a(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, "0");
}

/**
 * A ref as a Kino item id (^[A-Za-z0-9._~-]{1,128}$, stable): ":" and "%" become "." and "_"; a slug too long for
 * 128 characters keeps its start plus a hash of the whole ref, so two long titles never share an id.
 */
export function idOf(ref) {
  const id = ref.replace(":", ".").replace(/%/g, "_");
  return id.length <= 128 ? id : id.slice(0, 118) + "-" + fnv1a(ref);
}

/** Cards of a listing page as Kino items. `badge(season, episode)` writes the latest-episode badge of a series card. */
export function parseCards(html, badge = null) {
  const out = [];
  const seen = new Set();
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
    const title = clean(first(body,
      /<div class="in_title">([\s\S]*?)<\/div>/,
      /class="entry-title">([\s\S]*?)<\/(?:h2|div)>/,
      /<img[^>]+alt="([^"]+)"/));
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
    if (kind === "series" && badge) {
      const s = first(body, /class="last-s">\D*(\d+)/);
      const e = first(body, /class="last-ep">\D*(\d+)/);
      if (s && e) item.badges = [badge(Number(s), Number(e))];
    }
    out.push(item);
  }
  return out;
}

/** The player buttons of a movie or episode page, in the site's order; the trailer is left out. */
export function parseServers(html) {
  const out = [];
  const seen = new Set();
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

/** The facts of a movie or series page: title, poster, synopsis, genres, rating and, when the page reveals it, the TMDB id. */
export function parseTitlePage(html) {
  const info = {};
  for (const m of each(/<h1[^>]*>([\s\S]*?)<\/h1>/, html)) {
    const h = clean(m[1]);
    if (h && !/^cinecalidad$/i.test(h)) { info.title = h; break; }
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
  const tmdb = Number(first(html,
    /videoapp\.[a-z]+\/e\/(?:movie|tv)\/(\d+)/i,
    /\/ver-el-episodio\/tmdb-(\d+)-s\d+-e\d+\//i)) || 0;
  if (tmdb > 0) info.ids = { tmdb };
  return info;
}

/** The episodes of a series page, every season, sorted. Each ref is e:<the episode page's own slug>. */
export function parseEpisodes(html) {
  const out = [];
  const seen = new Set();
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
