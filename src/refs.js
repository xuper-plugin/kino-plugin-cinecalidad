// Title refs, shared by both sites. The slug is cinecalidad.am's; cinecalidad.org names the same title "<slug>-<year>",
// so a ref carries the year when it is known (~YYYY): with it the backup finds the title in one call.
//
//   m:<slug>[~<year>]                                  a movie
//   s:<slug>[~<year>]                                  a series
//   e:[<page>]|<series slug>[~<year>]|<season>|<ep>   an episode; <page> is its .am page slug when known

const SLUG = "[A-Za-z0-9%._-]{1,200}";
const TITLE = new RegExp(`^([ms]):(${SLUG})(?:~(\\d{4}))?$`);
const EPISODE = new RegExp(`^e:(${SLUG})?\\|(${SLUG})(?:~(\\d{4}))?\\|(\\d{1,3})\\|(\\d{1,4})$`);

/** A title ref as { kind: "movie"|"series", slug, year } or { kind: "episode", page, series, year, season, episode }; null otherwise. */
export function parseRef(ref) {
  const r = String(ref || "");
  let m;
  if ((m = TITLE.exec(r))) return { kind: m[1] === "s" ? "series" : "movie", slug: m[2], year: m[3] || "" };
  if ((m = EPISODE.exec(r))) {
    return { kind: "episode", page: m[1] || "", series: m[2], year: m[3] || "", season: Number(m[4]), episode: Number(m[5]) };
  }
  return null;
}

const yearPart = (year) => (/^\d{4}$/.test(String(year || "")) ? "~" + year : "");

export function titleRef(kind, slug, year) {
  return (kind === "series" ? "s:" : "m:") + slug + yearPart(year);
}

export function episodeRef(page, series, year, season, episode) {
  return `e:${page || ""}|${series}${yearPart(year)}|${season}|${episode}`;
}

function fnv1a(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, "0");
}

/**
 * A title's Kino item id (^[A-Za-z0-9._~-]{1,128}$, stable): kind and slug only, never the year, so a card with and
 * without its year is the same title in the library. "%" becomes "_"; a slug too long keeps its start plus a hash.
 */
export function itemId(kind, slug) {
  const key = (kind === "series" ? "s." : "m.") + slug;
  const id = key.replace(/%/g, "_");
  return id.length <= 128 ? id : id.slice(0, 118) + "-" + fnv1a(key);
}
