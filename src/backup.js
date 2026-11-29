// cinecalidad.am first; cinecalidad.org when .am does not answer, comes back empty, or lacks the title.
// Once .am fails to answer it is skipped for a few minutes, so every call does not wait for its timeout again.

const SKIP_MS = 3 * 60 * 1000;
let mainDownUntil = 0;

function isEmpty(v) {
  if (v == null) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (Array.isArray(v.items)) return v.items.length === 0;
  if (Array.isArray(v.episodes)) return v.episodes.length === 0;
  return false;
}

/**
 * `main()` (cinecalidad.am), else `backup()` (cinecalidad.org): `{ value, from: "am" | "org" }`. When both fail the
 * main site's error wins (a 404 there says more than the backup's); when both are empty the main answer is kept.
 */
export async function withBackup(main, backup) {
  let error = null;
  let empty;
  if (Date.now() >= mainDownUntil) {
    try {
      const value = await main();
      if (!isEmpty(value)) return { value, from: "am" };
      empty = value;
    } catch (e) {
      error = e;
      if (e && e.code === "unavailable") mainDownUntil = Date.now() + SKIP_MS;
    }
  }
  try {
    const value = await backup();
    if (!isEmpty(value) || empty === undefined) return { value, from: "org" };
  } catch (e) {
    if (empty === undefined) throw error || e;
  }
  return { value: empty, from: "am" };
}

/** Forget that the main site was down (tests). */
export function resetBackup() {
  mainDownUntil = 0;
}
