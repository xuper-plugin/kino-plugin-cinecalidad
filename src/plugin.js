// CineCalidad for Kino: the exports Kino calls. `npm run build` bundles src/ into the single plugin.js Kino loads.
export { home, section, categories, browse, search, details, episodes } from "./catalog.js";
export { resolve } from "./play.js";
export { settingsStatus } from "./settings.js";
export { screen, screenEvent } from "./screen.js";
export { proto_catalog_search, proto_catalog_episodes } from "./doors.js";
