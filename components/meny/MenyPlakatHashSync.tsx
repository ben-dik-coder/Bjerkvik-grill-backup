"use client";

import { useEffect } from "react";

import { applyMenyUrlHash } from "@/lib/meny-hash-nav";

/** Åpner riktig menydel fra `#pizza`, `#hovedretter` osv. etter navigasjon fra forsiden. */
export function MenyPlakatHashSync() {
  useEffect(() => {
    applyMenyUrlHash();
    const onHashChange = () => applyMenyUrlHash();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return null;
}