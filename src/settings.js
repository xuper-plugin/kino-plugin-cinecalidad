// The settings form's status lines: whether each site answers, and how fast.
import * as am from "./am.js";
import * as org from "./org.js";

export async function settingsStatus() {
  const [siteStatus, backupStatus] = await Promise.all([am.status(), org.status()]);
  return { siteStatus, backupStatus };
}
