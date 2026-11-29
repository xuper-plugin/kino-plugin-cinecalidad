// The filters sheet of the plugin's screen, laid out like cinecalidad.org's Explorar: type, genres, year, platforms,
// languages, countries and quality, all combined. The «Filtros» button under the slider opens it at once (a local ui
// operation, no plugin call);
// «Ver resultados» opens Kino's own paged list of the matching titles (an x: list ref that .org answers).
import { combinedRef, LIST_TYPES } from "./org.js";
import { textIn } from "./i18n.js";
import { GENRE_SLUGS, genreTitleIn, PLATFORMS, LANGUAGES, COUNTRIES, QUALITIES } from "./terms.js";
import { FIRST_LISTED_YEAR } from "./years.js";

export const SHEET = "filtersSheet";
const INPUTS = ["fType", "fGenres", "fYear", "fProviders", "fLangs", "fCountries", "fQuality"];
const TYPE_TEXT = { any: "filterAll", movies: "rowMovies", tvshows: "rowSeries", animes: "rowAnime", novels: "rowNovels" };

const twin = (key, field) => ({ [field]: textIn("es", key), [field + "En"]: textIn("en", key) });
const keyed = (value, key) => ({ value, label: textIn("es", key), labelEn: textIn("en", key) });
const named = (value, name) => ({ value, label: name, labelEn: name });

/** «Filtros» under the slider (std's extras.top): a labelled button in a row of its own, so it keeps its own width. */
export function filtersButton() {
  return { type: "Row", key: "filtersRow", children: [
    { type: "Button", key: "filtersButton", variant: "secondary", icon: "filter_list", ...twin("filters", "labelText"), onPressed: { ui: [{ open: SHEET }] } },
  ] };
}

export function filtersSheet(now = new Date().getFullYear()) {
  const years = [];
  for (let y = now; y >= FIRST_LISTED_YEAR; y--) years.push(named(String(y), String(y)));
  return {
    type: "BottomSheet", key: SHEET, ...twin("filters", "title"),
    children: [
      { type: "Chips", key: "fType", ...twin("filterType", "labelText"), options: LIST_TYPES.map((v) => keyed(v, TYPE_TEXT[v])), value: "any" },
      { type: "Chips", key: "fGenres", multiple: true, maxLength: 4, ...twin("filterGenres", "labelText"),
        options: GENRE_SLUGS.map((g) => ({ value: g, label: genreTitleIn("es", g), labelEn: genreTitleIn("en", g) })) },
      { type: "DropdownButton", key: "fYear", ...twin("filterYear", "labelText"), options: [keyed("any", "filterAnyYear"), ...years], value: "any" },
      { type: "Chips", key: "fProviders", multiple: true, maxLength: 4, ...twin("filterProviders", "labelText"), options: PLATFORMS.map(([v, name]) => named(v, name)) },
      { type: "Chips", key: "fLangs", multiple: true, maxLength: 4, ...twin("filterLangs", "labelText"), options: LANGUAGES.map((v) => keyed(v, "lname_" + v)) },
      { type: "Chips", key: "fCountries", multiple: true, maxLength: 4, ...twin("filterCountries", "labelText"), options: COUNTRIES.map(([v, k]) => keyed(v, "cname_" + k)) },
      { type: "Chips", key: "fQuality", ...twin("filterQuality", "labelText"), options: [keyed("any", "filterAnyQuality"), ...Object.keys(QUALITIES).map((q) => named(q, q.toUpperCase()))], value: "any" },
      { type: "Row", key: "filtersButtons", gap: 8, mainAxisAlignment: "end", children: [
        { type: "TextButton", key: "filtersClear", ...twin("filterClear", "labelText"), onPressed: { ui: INPUTS.map((k) => ({ clear: k })) } },
        { type: "ElevatedButton", key: "filtersApply", ...twin("filterApply", "labelText"), onPressed: { ui: [{ close: SHEET }], event: "applyFilters" } },
      ] },
    ],
  };
}

const one = (x) => String((Array.isArray(x) ? x[0] : x) ?? "");
const many = (x, allowed) => [...new Set((Array.isArray(x) ? x : x ? [x] : []).map(String))].filter((v) => allowed.includes(v)).slice(0, 4);
const PROVIDER_SLUGS = PLATFORMS.map(([v]) => v);
const COUNTRY_SLUGS = COUNTRIES.map(([v]) => v);

/** The sheet's inputs as a list: its ref (null: nothing picked) and its title in both languages. Pure. */
export function filtersQuery(inputs) {
  const v = inputs && typeof inputs === "object" ? inputs : {};
  const type = LIST_TYPES.includes(one(v.fType)) ? one(v.fType) : "any";
  const year = /^\d{4}$/.test(one(v.fYear)) ? one(v.fYear) : "";
  const quality = Object.hasOwn(QUALITIES, one(v.fQuality)) ? one(v.fQuality) : "";
  const genres = many(v.fGenres, GENRE_SLUGS);
  const providers = many(v.fProviders, PROVIDER_SLUGS);
  const langs = many(v.fLangs, LANGUAGES);
  const countries = many(v.fCountries, COUNTRY_SLUGS);
  const ref = combinedRef(type, { genres, years: year ? [year] : [], providers, lang: langs, country: countries, quality: quality ? QUALITIES[quality] : [] });
  const title = (lang) => {
    const parts = [
      ...(type !== "any" ? [textIn(lang, TYPE_TEXT[type])] : []),
      ...genres.map((g) => genreTitleIn(lang, g)),
      ...(year ? [year] : []),
      ...providers.map((p) => PLATFORMS.find(([s]) => s === p)[1]),
      ...langs.map((l) => textIn(lang, "lname_" + l)),
      ...countries.map((c) => textIn(lang, "cname_" + COUNTRIES.find(([s]) => s === c)[1])),
      ...(quality ? [quality.toUpperCase()] : []),
    ];
    const text = parts.join(" · ");
    return text.length > 0 && text.length <= 80 ? text : textIn(lang, "filterResults");
  };
  return { ref, title: title("es"), titleEn: title("en") };
}

/** «Ver resultados»: Kino's own list of the matching titles; with nothing picked, every title, newest first. */
export function applyFilters(inputs) {
  const q = filtersQuery(inputs);
  return { go: { browse: { ref: q.ref || "l:home", title: q.title, titleEn: q.titleEn } } };
}
