// Playing a movie or an episode. The page lists its servers (player buttons) with the embed address in
// data-option, readable before the site's JavaScript swaps it for a redirect. Each embed goes first to the shared
// kino-resolver through its door (kino.plugins.call: Vimeos comes back as a direct HLS address); when the resolver
// is missing, cannot read the host (Videoapp) or finds nothing, the embed is captured in Kino's hidden browser.
//
// Refs: m:<slug> and e:<slug> pick the first server that plays and list the rest as lazy copies c:<ref>@<index>.
import { SITE, getHtml, titlePath } from "./site.js";
import { parseServers } from "./parse.js";
import { t } from "./i18n.js";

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

async function viaResolver(url) {
  if (!kino.plugins || typeof kino.plugins.call !== "function") return { streams: [], error: "no_protocol" };
  try {
    const r = await kino.plugins.call("resolver", "resolve", { url, referer: SITE + "/" });
    return { streams: Array.isArray(r && r.streams) ? r.streams : [], error: (r && r.error) || "" };
  } catch (e) {
    note("resolver", (e && e.code) || "call_failed");
    return { streams: [], error: (e && e.code) || "call_failed" };
  }
}

async function viaCapture(url) {
  if (!kino.browser || typeof kino.browser.capture !== "function") return [];
  try {
    const cap = await kino.browser.capture(url, { timeoutMs: CAPTURE_MS, match: "\\.m3u8|\\.mp4", headers: { Referer: SITE + "/" } });
    return ((cap && cap.media) || [])
      .filter((m) => m && m.url)
      .map((m) => ({ url: m.url, kind: /\.m3u8(\?|$)/i.test(m.url) ? "hls" : "mp4", headers: m.headers || {} }));
  } catch (e) {
    note("capture", (e && e.code) || "failed");
    return [];
  }
}

async function openServer(server, budget) {
  const r = await viaResolver(server.url);
  let streams = r.streams;
  const dead = !streams.length && r.error === "dead";
  if (!streams.length && !dead && budget.captures > 0 && budget.deadline - Date.now() > CAPTURE_MS) {
    budget.captures--;
    streams = await viaCapture(server.url);
  }
  const s = pickBest(streams);
  if (!s) return null;
  const headers = headersOf(s);
  const mime = isHls(s) ? HLS : /\.mp4(\?|$)/i.test(s.url) ? "video/mp4" : undefined;
  return { url: s.url, ...(mime ? { mime } : {}), ...(Object.keys(headers).length ? { headers } : {}) };
}

export async function resolve(ref) {
  const copy = /^c:(.+)@(\d{1,2})$/.exec(String(ref || ""));
  const base = copy ? copy[1] : String(ref || "");
  const only = copy ? Number(copy[2]) : null;
  const path = /^[me]:/.test(base) ? titlePath(base) : null;
  if (!path) throw kino.error("not_found", "not playable: " + base, { userMessage: t("notFound") });
  const servers = parseServers(await getHtml(path));
  if (!servers.length) throw kino.error("not_found", "no servers on " + path, { userMessage: t("noStreams") });
  const budget = { captures: only == null ? MAX_CAPTURES : 1, deadline: Date.now() + RESOLVE_MS };
  const order = only == null ? servers.map((_, i) => i) : [only];
  for (const i of order) {
    const server = servers[i];
    if (!server) continue;
    const out = await openServer(server, budget);
    if (!out) { note("no stream from", server.name); continue; }
    const stream = { ...out, label: server.name };
    if (only == null) {
      const others = servers.map((_, j) => j).filter((j) => j !== i).slice(0, MAX_ALTERNATIVES);
      if (others.length) stream.alternatives = others.map((j) => ({ ref: `c:${base}@${j}`, label: servers[j].name }));
    }
    return stream;
  }
  throw kino.error("unavailable", "no server played for " + base, { userMessage: t("noStreams") });
}
