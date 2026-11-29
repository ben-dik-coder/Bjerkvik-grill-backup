import type { MenyLocale } from "@/lib/meny-locale";
import { defaultMenyLocale } from "@/lib/meny-locale";

import { MenyPlakatHashSync } from "./MenyPlakatHashSync";
import { MenyPlakatReferanse } from "./MenyPlakatReferanse";

/** Eksperimentell meny: varm mørkere beige bakgrunn (`MenyPlakatReferanse` matcher). */
export function MenyExperimentalPageContent({
  locale = defaultMenyLocale,
}: {
  locale?: MenyLocale;
} = {}) {
  return (
    <div className="relative isolate min-h-screen min-h-[100svh] w-full overflow-x-hidden bg-[#d9d4cc] text-[#1c1917] antialiased">
      <MenyPlakatHashSync />
      <MenyPlakatReferanse locale={locale} />
    </div>
  );
}
