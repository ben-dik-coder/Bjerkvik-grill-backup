/**
 * Delt hash → seksjon for `/meny` (plakat og klassisk meny bruker samme fragment-navn).
 * `snadder` og `drikke` ligger ofte under en annen `<details>`-seksjon — da åpnes forelderen og vi scroller til ankeret.
 */
const HASH_TO_DETAILS_ID: Record<string, string> = {
  pizza: "pizza",
  hovedretter: "hovedretter",
  snadder: "hovedretter",
  kebab: "kebab",
  barnemeny: "barnemeny",
  smaretter: "smaretter",
  dessert: "dessert",
  drikke: "drikke",
  alkohol: "alkohol",
};

const HASH_SCROLL_TARGET_ID: Record<string, string> = {
  snadder: "snadder",
  drikke: "drikke",
};

function normalizeFragment(raw: string): string {
  const decoded = decodeURIComponent(raw).trim();
  if (HASH_TO_DETAILS_ID[decoded]) return decoded;
  if (decoded.startsWith("meny-")) return decoded.slice(5);
  return decoded;
}

/** Kjør i nettleser etter at menyens DOM er tilgjengelig. */
export function applyMenyUrlHash(): void {
  if (typeof document === "undefined") return;

  const raw = window.location.hash.slice(1);
  if (!raw) return;

  const hash = normalizeFragment(raw);
  const detailsId = HASH_TO_DETAILS_ID[hash] ?? hash;
  const details = document.getElementById(detailsId);
  if (details instanceof HTMLDetailsElement) {
    details.open = true;
  }

  const scrollId = HASH_SCROLL_TARGET_ID[hash] ?? hash;
  const scrollEl =
    document.getElementById(scrollId) ??
    (details instanceof HTMLElement ? details : null);

  if (!scrollEl) return;

  requestAnimationFrame(() => {
    scrollEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}