// Every text the person sees, in Spanish and English. Kino reports its language in kino.lang ("es-CO", "en-US").

const TEXTS = {
  es: {
    siteDown: "No pudimos abrir CineCalidad. Revisa tu conexión e inténtalo de nuevo.",
    notFound: "No encontramos ese título en CineCalidad.",
    noEpisodes: "Esta serie todavía no tiene episodios en CineCalidad.",
    noStreams: "Ningún servidor de este título respondió. Prueba otro título o inténtalo más tarde.",
    tabHome: "Inicio",
    rowLatest: "Recién agregadas",
    rowMovies: "Películas",
    rowSeries: "Series",
    rowReleases: "Estrenos {year}",
    homeLatest: "Recién agregadas en CineCalidad",
    homeSeries: "Series en CineCalidad",
    allMovies: "Todas las películas",
    allSeries: "Todas las series",
    lastEpisode: "T{s} E{e}",
    statusOk: "Responde ({ms} ms)",
    statusHttp: "Responde con error {code}",
    statusDown: "No responde",
    genre_action: "Acción",
    genre_animation: "Animación",
    genre_adventure: "Aventura",
    genre_war: "Bélica",
    genre_scifi: "Ciencia ficción",
    genre_comedy: "Comedia",
    genre_crime: "Crimen",
    genre_documentary: "Documental",
    genre_drama: "Drama",
    genre_family: "Familia",
    genre_fantasy: "Fantasía",
    genre_history: "Historia",
    genre_mystery: "Misterio",
    genre_music: "Música",
    genre_romance: "Romance",
    genre_thriller: "Suspenso",
    genre_horror: "Terror",
    genre_marvel: "Universo Marvel",
    genre_dc: "DC Comics",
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
    genre_dc: "DC Comics",
  },
};

export function lang() {
  try {
    return String(kino.lang || "es").slice(0, 2).toLowerCase() === "en" ? "en" : "es";
  } catch (_) {
    return "es";
  }
}

export function t(key, vars) {
  const text = (TEXTS[lang()] && TEXTS[lang()][key]) || TEXTS.es[key] || key;
  return vars ? text.replace(/\{(\w+)\}/g, (_, k) => (vars[k] === undefined ? "" : String(vars[k]))) : text;
}

export const TEXT_KEYS = { es: Object.keys(TEXTS.es), en: Object.keys(TEXTS.en) };
