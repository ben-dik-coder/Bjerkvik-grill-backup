"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FacebookGlyph } from "@/components/icons/FacebookGlyph";
import { FACEBOOK_FEED_IMAGES, SITE } from "@/lib/constants";
import {
  ScrollReveal,
} from "@/components/ScrollReveal";

const shots = FACEBOOK_FEED_IMAGES;

/** Antall Facebook-bilder på én rad på PC før «Vis alle». */
const DESKTOP_PREVIEW_COUNT = 4;

function FacebookImageTile({
  src,
  onOpen,
  className = "",
}: {
  src: string;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-square shrink-0 md:aspect-[4/5] md:w-auto ${className}`}
    >
      <button
        type="button"
        onClick={onOpen}
        className="group relative block h-full w-full overflow-hidden rounded-2xl ring-1 ring-white/10 outline-none transition focus-visible:ring-2 focus-visible:ring-accent active:brightness-110"
        aria-label="Åpne bilde i fullskjerm"
      >
        <Image
          src={src}
          alt=""
          fill
          className="object-cover object-center transition group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 26vw, 20vw"
          quality={82}
        />
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent transition group-hover:from-black/25"
          aria-hidden
        />
      </button>
    </div>
  );
}

export function FacebookFeed() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [showAllOnDesktop, setShowAllOnDesktop] = useState(false);

  useEffect(() => {
    if (lightboxSrc == null) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxSrc]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-7 md:px-8 md:py-9">
      <ScrollReveal delay={0}>
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
          Finn oss på Facebook
        </h2>
      </ScrollReveal>
      {/* Mobil — uendret horisontal scroll */}
      <ScrollReveal className="-mx-4 mt-3 md:hidden" delay={0.03}>
        <div className="no-scrollbar flex touch-pan-x gap-3 overflow-x-auto overscroll-x-contain px-4 pb-1">
          {shots.map((src) => (
            <FacebookImageTile
              key={src}
              src={src}
              onOpen={() => setLightboxSrc(src)}
              className="w-[26vw]"
            />
          ))}
        </div>
      </ScrollReveal>

      {/* PC — én rad (4 bilder), «Vis alle» for resten */}
      <ScrollReveal className="mt-3 hidden md:block" delay={0.03}>
        <div className="grid grid-cols-4 gap-3">
          {(showAllOnDesktop ? shots : shots.slice(0, DESKTOP_PREVIEW_COUNT)).map(
            (src) => (
              <FacebookImageTile
                key={src}
                src={src}
                onOpen={() => setLightboxSrc(src)}
              />
            )
          )}
        </div>
        {shots.length > DESKTOP_PREVIEW_COUNT ? (
          <button
            type="button"
            onClick={() => setShowAllOnDesktop((open) => !open)}
            aria-expanded={showAllOnDesktop}
            className="mt-4 flex w-full min-h-[48px] items-center justify-center rounded-2xl border border-white/20 bg-black/25 px-4 text-sm font-bold uppercase tracking-[0.14em] text-[#e8cf9a] transition hover:border-accent/45 hover:bg-black/40 active:scale-[0.99]"
          >
            {showAllOnDesktop
              ? "Vis færre bilder"
              : `Vis alle (${shots.length} bilder)`}
          </button>
        ) : null}
      </ScrollReveal>

      <AnimatePresence>
        {lightboxSrc != null ? (
          <motion.div
            key="fb-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Bilde i fullskjerm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/93 p-[max(0.75rem,env(safe-area-inset-left))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(3.25rem,env(safe-area-inset-top))] pe-[max(0.75rem,env(safe-area-inset-right))] ps-[max(0.75rem,env(safe-area-inset-left))]"
            onClick={() => setLightboxSrc(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              className="absolute right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] z-[2] flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/25 transition hover:bg-black/65"
              aria-label="Lukk"
            >
              <X className="h-6 w-6" strokeWidth={2} />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              className="relative mx-auto flex max-h-full max-w-full items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxSrc}
                alt=""
                width={1920}
                height={1440}
                className="max-h-[calc(100svh-6rem-env(safe-area-inset-bottom)-env(safe-area-inset-top))] max-w-[calc(100vw-1.75rem-env(safe-area-inset-left)-env(safe-area-inset-right))] h-auto w-auto object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ScrollReveal delay={0.06}>
        <a
          href={SITE.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full min-h-[52px] items-center justify-center gap-2 rounded-3xl border border-accent/60 bg-black/35 py-3 text-sm font-bold uppercase tracking-wide text-accent transition hover:bg-accent/10 active:scale-[0.99]"
        >
          <FacebookGlyph className="h-4 w-4" />
          {SITE.facebookLabel}
        </a>
      </ScrollReveal>
    </section>
  );
}
