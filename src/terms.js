// The terms the tabs, the categories and the filters sheet group titles by: .org's slugs and the text keys of their names.
import { t, textIn } from "./i18n.js";

const GENRE_TEXT = {
  accion: "action", animacion: "animation", aventura: "adventure", belica: "war", "ciencia-ficcion": "scifi",
  comedia: "comedy", crimen: "crime", documental: "documentary", drama: "drama", familia: "family", fantasia: "fantasy",
  historia: "history", misterio: "mystery", musica: "music", romance: "romance", suspense: "thriller", terror: "horror",
  western: "western", "action-adventure": "actionAdventure", "sci-fi-fantasy": "scifiFantasy", kids: "kids",
  reality: "reality", "war-politics": "warPolitics",
};
export const GENRE_SLUGS = Object.keys(GENRE_TEXT);
export const genreTitle = (slug) => t("genre_" + GENRE_TEXT[slug]);
export const genreTitleIn = (language, slug) => textIn(language, "genre_" + GENRE_TEXT[slug]);

/** Streaming platforms, [.org slug, brand name]. */
export const PLATFORMS = [
  ["netflix", "Netflix"], ["disney-plus", "Disney+"], ["amazon-prime-video", "Prime Video"], ["hbo-max", "HBO Max"],
  ["paramount-plus", "Paramount+"], ["crunchyroll", "Crunchyroll"], ["vix", "ViX"], ["claro-video", "Claro video"],
];

/** Audio and subtitle languages, .org slugs (their names: lname_<slug>). */
export const LANGUAGES = ["latino", "castellano", "subtitulado", "ingles", "japones", "coreano"];

/** Countries, [.org slug, text key of the name (cname_<key>)]. */
export const COUNTRIES = [
  ["mexico", "mexico"], ["espana", "espana"], ["colombia", "colombia"], ["argentina", "argentina"],
  ["estados-unidos", "estadosUnidos"], ["reino-unido", "reinoUnido"], ["corea-del-sur", "coreaDelSur"], ["japon", "japon"],
  ["francia", "francia"], ["india", "india"],
];

/** Picture quality: the site writes it many ways; each choice is its four most used spellings (the API reads at most four). */
export const QUALITIES = {
  "4k": ["4k-ultra-hd", "web-dl-4k-hdr", "web-dl-4k", "web-dl-4k-hdr10"],
  "1080p": ["dual-1080p", "full-hd", "web-dl-1080p", "1080p"],
  "720p": ["hd-720p", "dual-720p", "web-dl-720p", "720p"],
};
