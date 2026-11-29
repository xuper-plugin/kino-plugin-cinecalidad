// The plugin's own screen: the standard xuper-plugin screen (src/std) with CineCalidad's tabs, its slider and the filters
// sheet. Like every resolver-consumer plugin of this author, it plays only with kino-resolver installed (resolve() refuses
// meanwhile), so while the resolver is missing the screen is its install gate.
import { makeStandardScreen } from "./std/index.js";
import { LOGO, LOGO_ASPECT } from "./logo.js";
import { screenTabs, screenTab } from "./catalog.js";
import { filtersButton, filtersSheet, applyFilters } from "./filters.js";

let std = null;
const standard = () => (std ??= makeStandardScreen({
  kino, name: "CineCalidad", logo: LOGO, logoAspect: LOGO_ASPECT, needsResolver: true, hasSettings: true,
  // The bar holds four buttons (search, filters, settings and the back arrow): a smaller name keeps it on one line on a phone.
  nameStyle: { compact: "h5", expanded: "h4" },
  tabs: screenTabs(),
  loadTab: (tab) => screenTab(tab),
  extras: {
    actions: () => [filtersButton()],
    nodes: () => [filtersSheet()],
    events: { applyFilters: async ({ state }) => applyFilters(state && state.inputs) },
  },
}));

export async function screen(ctx) {
  await null;
  return standard().screen(ctx && typeof ctx === "object" ? ctx : {});
}

export async function screenEvent(ev) {
  await null;
  return standard().screenEvent(ev && typeof ev === "object" ? ev : {});
}

/** A title just played, for the screen's row of recent titles (never fails a play). */
export function notePlayed(ref) {
  try { standard().notePlayed(ref); } catch (_) { /* the row just misses a title */ }
}
