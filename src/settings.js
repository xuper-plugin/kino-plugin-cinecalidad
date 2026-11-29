// The settings form's status line: whether the site answers, and how fast.
import { SITE, UA } from "./site.js";
import { t } from "./i18n.js";

export async function settingsStatus() {
  const started = Date.now();
  try {
    const res = await kino.fetch(SITE + "/", { method: "HEAD", headers: { "User-Agent": UA }, timeoutMs: 8000 });
    return { siteStatus: res.ok ? t("statusOk", { ms: Date.now() - started }) : t("statusHttp", { code: res.status }) };
  } catch (_) {
    return { siteStatus: t("statusDown") };
  }
}
