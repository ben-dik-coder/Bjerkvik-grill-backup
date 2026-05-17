"use client";

import { useUiVariant } from "@/components/UiVariantProvider";

/**
 * Liten knapp over bunnmenyen: bytt mellom forbedret utseende og forrige versjon.
 * Trygg «undo» uten git — lagres i nettleseren (localStorage).
 */
export function UiResetFab() {
  const { variant, setVariant } = useUiVariant();

  if (variant === "legacy") {
    return (
      <div className="pointer-events-none fixed bottom-[calc(0.85rem+env(safe-area-inset-bottom,0px))] left-3 z-[250] max-w-[min(100vw-1.5rem,16rem)] md:bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]">
        <button
          type="button"
          onClick={() => {
            setVariant("enhanced");
            window.location.reload();
          }}
          className="pointer-events-auto rounded-full border border-accent/40 bg-[#2a231c]/96 px-3 py-2 text-left text-[10px] font-semibold leading-snug text-[#ece7df] shadow-lg transition hover:border-accent/70 hover:bg-[#352d26]"
        >
          Prøv det nye utseendet igjen
        </button>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed bottom-[calc(0.85rem+env(safe-area-inset-bottom,0px))] left-3 z-[250] max-w-[min(100vw-1.5rem,16rem)] md:bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]">
      <button
        type="button"
        onClick={() => {
          if (
            typeof window !== "undefined" &&
            !window.confirm(
              "Vil du gå tilbake til forrige utseende på forsiden? Du kan når som helst prøve igjen.",
            )
          ) {
            return;
          }
          setVariant("legacy");
          window.location.reload();
        }}
        className="pointer-events-auto rounded-full border border-white/[0.14] bg-black/72 px-3 py-2 text-left text-[10px] font-medium leading-snug text-white/85 shadow-lg transition hover:border-white/25 hover:bg-black/80 hover:text-white/92"
      >
        Ikke fornøyd? Tilbake til før
      </button>
    </div>
  );
}
