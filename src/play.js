// Playing a movie or an episode. Its servers come from cinecalidad.am (the page's player buttons, whose data-option
// holds the embed before the site's JavaScript swaps it) or, when .am is down or lacks the title, from
// cinecalidad.org's player API: the same embeds. Nothing plays without kino-resolver installed (the screen is its install
// gate meanwhile). Each embed goes first to the resolver through its door (kino.plugins.call: Vimeos comes back as a
// direct HLS address); when the resolver cannot read the host (Videoapp) or finds nothing, the embed is captured in
// Kino's hidden browser.
//
// The first server that plays is the stream; the rest are lazy copies c:<ref>@<a|o><index> (a = .am, o = .org, so a
// copy is looked up on the site that listed it).
import * as am from "./am.js";
import * as org from "./org.js";
import { withBackup } from "./backup.js";
import { parseRef, titleRef } from "./refs.js";
import { t } from "./i18n.js";
import { notePlayed } from "./screen.js";

const HLS = "application/vnd.apple.mpegurl";
const RESOLVE_MS = 60000;
const CAPTURE_MS = 20000;
const MAX_CAPTURES = 2;
const MAX_ALTERNATIVES = 8;

function note(...args) {
  try { kino.log("[cinecalidad]", ...args); } catch (_) { /* logging is optional */ }
}

/** A stream's headers (a [{name, value}] list or a plain object) with its referer. */
export function headersOf(s) {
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

const isHls = (s) => s.kind === "hls" || /\.m3u8(\?|$)/i.test(s.url);

/** An HLS copy first, else the first with an address. */
export function pickBest(streams) {
  return streams.find((s) => s && s.url && isHls(s)) || streams.find((s) => s && s.url) || null;
}

/** True when kino-resolver answers through its door: only provider_missing means it is not installed. */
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
    return { streams: Array.isArray(r && r.streams) ? r.streams : [], subtitles, error: (r && r.error) || "" };
  } catch (e) {
    note("resolver", (e && e.code) || "call_failed");
    return { streams: [], subtitles: [], error: (e && e.code) || "call_failed" };
  }
}

async function viaCapture(url, referer) {
  if (!kino.browser || typeof kino.browser.capture !== "function") return [];
  try {
    const cap = await kino.browser.capture(url, { timeoutMs: CAPTURE_MS, match: "\\.m3u8|\\.mp4", headers: { Referer: referer } });
    return ((cap && cap.media) || [])
      .filter((m) => m && m.url)
      .map((m) => ({ url: m.url, kind: /\.m3u8(\?|$)/i.test(m.url) ? "hls" : "mp4", headers: m.headers || {} }));
  } catch (e) {
    note("capture", (e && e.code) || "failed");
    return [];
  }
}

export async function openServer(server, referer, budget) {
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
  const mime = isHls(s) ? HLS : /\.mp4(\?|$)/i.test(s.url) ? "video/mp4" : undefined;
  return { url: s.url, ...(mime ? { mime } : {}), ...(Object.keys(headers).length ? { headers } : {}), ...(r.subtitles.length ? { subtitles: r.subtitles } : {}) };
}

const SITES = { a: { name: "am", servers: am.servers, referer: am.AM + "/" }, o: { name: "org", servers: org.servers, referer: org.ORG + "/" } };
const LETTER = { am: "a", org: "o" };

export async function resolve(ref) {
  const copy = /^c:(.+)@([ao])(\d{1,2})$/.exec(String(ref || ""));
  const base = copy ? copy[1] : String(ref || "");
  const only = copy ? Number(copy[3]) : null;
  const r = parseRef(base);
  if (!r || r.kind === "series") throw kino.error("not_found", "not playable: " + base, { userMessage: t("notFound") });
  // Like every resolver-consumer plugin of this author: no resolver, no play (the screen is its install gate meanwhile).
  if (!(await resolverInstalled())) throw kino.error("unavailable", "resolver missing", { userMessage: t("needResolver") });
  let servers;
  let letter;
  if (copy) {
    letter = copy[2];
    servers = await SITES[letter].servers(r);
  } else {
    const found = await withBackup(() => am.servers(r), () => org.servers(r));
    servers = found.value;
    letter = LETTER[found.from];
  }
  if (!servers.length) throw kino.error("not_found", "no servers for " + base, { userMessage: t("noStreams") });
  const referer = SITES[letter].referer;
  const budget = { captures: only == null ? MAX_CAPTURES : 1, deadline: Date.now() + RESOLVE_MS };
  const order = only == null ? servers.map((_, i) => i) : [only];
  for (const i of order) {
    const server = servers[i];
    if (!server) continue;
    const out = await openServer(server, referer, budget);
    if (!out) { note("no stream from", server.name); continue; }
    const stream = { ...out, label: server.name };
    if (only == null) {
      const others = servers.map((_, j) => j).filter((j) => j !== i).slice(0, MAX_ALTERNATIVES);
      if (others.length) stream.alternatives = others.map((j) => ({ ref: `c:${base}@${letter}${j}`, label: servers[j].name }));
      // The screen's recent row shows the card: a movie's own ref, an episode's series.
      notePlayed(r.kind === "episode" ? titleRef("series", r.series, r.year) : base);
    }
    return stream;
  }
  throw kino.error("unavailable", "no server played for " + base, { userMessage: t("noStreams") });
}
