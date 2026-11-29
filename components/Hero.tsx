"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Phone,
  X,
  Home,
  BookOpen,
  Users,
  PhoneCall,
  ChevronRight,
  ArrowRight,
  Leaf,
  Flame,
  Heart,
  ShoppingBag,
  Clock,
  MapPin,
} from "lucide-react";
import { Logo } from "./Logo";
import { LvMenuCoverImage } from "./LvMenuCoverImage";
import { ScrollReveal } from "./ScrollReveal";
import { FavorittMenyKort } from "./FavorittMenyKort";
import {
  FAVORITT_ALL_IN_BEEF,
  FAVORITT_BIFFSNADDER,
  FAVORITT_BJERKVIK_SPESIAL,
  FAVORITT_JUICY_LUCY,
  FAVORITT_MEATLOVER,
  FAVORITT_MEKSISNADDER,
  FAVORITT_TOUCH,
} from "@/lib/favoritt-meny-kort-props";
import { StarsRow, parseRatingDisplay } from "@/components/Reviews";
import { useUiVariant } from "@/components/UiVariantProvider";
import { IMG, OPENING_WEEK, SITE } from "@/lib/constants";
import { FORSIDE_PLAKAT_TOPBAR_BG } from "@/lib/plakat-bakgrunn";
import { LV_MENU, HURTIGVALG_BIFF_BANNER } from "@/lib/layout-valg/menu-data";

const FAVORITT_KORT_LENKE_KLASSE =
  "group/card relative flex h-64 w-56 shrink-0 touch-manipulation flex-col overflow-hidden rounded-2xl border border-[rgba(181,137,82,0.45)] sm:h-64 sm:w-60 md:rounded-[18px]";

const NAV_LINKS = [
  { href: "#hjem", label: "Hjem", Icon: Home },
  { href: "/meny", label: "Meny", Icon: BookOpen },
  { href: "#om", label: "Om oss", Icon: Users },
  { href: "/kontakt", label: "Kontakt oss", Icon: PhoneCall },
] as const;

type LvMenuItem = (typeof LV_MENU)[number];

type HurtigvalgMenyBannerItem = LvMenuItem | typeof HURTIGVALG_BIFF_BANNER;

/** Samme fotostil på alle meny-hurtigkortene. */
const HURTIGVALG_IMG_KLASSE =
  "brightness-[1.05] saturate-[1.06] md:brightness-[1.06] md:saturate-[1.07]";

/** Mobil: min-høyde. Desktop: fast sideforhold — bildene «passer i boksen» bedre enn ekstrem bred stripe. */
function hurtigvalgKortFormat(featured: boolean): string {
  if (featured) return "min-h-[13.5rem] md:min-h-0 md:aspect-[5/2]";
  return "min-h-[13.5rem] md:min-h-0 md:aspect-[4/3]";
}

function hurtigvalgImgObject(item: HurtigvalgMenyBannerItem, featured: boolean): string {
  if (!featured) return "object-[52%_center] md:object-[68%_center]";
  if (item.key === "biff") return "object-[52%_center] md:object-[56%_50%]";
  if (item.key === "burger") return "object-[58%_center] md:object-[62%_52%]";
  return "object-[58%_center] md:object-[60%_50%]";
}

const HURTIGVALG_CARD_KLASSE =
  "group relative isolate overflow-hidden rounded-2xl border border-[#b58952]/32 bg-[#16120f] shadow-[0_10px_36px_rgba(0,0,0,0.36),0_2px_10px_rgba(0,0,0,0.18)] ring-1 ring-inset ring-white/[0.055] transition-none hover:border-[#c9a063]/42 hover:shadow-[0_16px_44px_rgba(0,0,0,0.42)] md:transition-[box-shadow,border-color] md:duration-300 md:ease-out";


function hurtigvalgCtaTekst(label: HurtigvalgMenyBannerItem["label"]): string {
  if (label === "Burgere") return "Se burgermeny";
  if (label === "Kebab") return "Se kebabmeny";
  if (label === "Pizza") return "Se pizzameny";
  if (label === "Biff") return "Se biffmeny";
  return "Se i menyen";
}

/** Normaliser «12–21» til «12:00 – 21:00» (som på referanse-skissen). */
function formatOpeningClockRange(raw: string): string {
  const m = raw.trim().match(/^(\d{1,2})\s*[\u2013\-]\s*(\d{1,2})$/);
  if (!m) return raw;
  const [, a, b] = m;
  return `${String(a).padStart(2, "0")}:00 – ${String(b).padStart(2, "0")}:00`;
}

function heroOpeningSummary():
  | { mode: "uniform"; label: string; timeLine: string }
  | { mode: "today"; label: string; dayLine: string; timeLine: string } {
  const hourVariants = [...new Set(OPENING_WEEK.map((d) => d.hours))];
  const uniform = hourVariants.length === 1;
  const raw = hourVariants[0] ?? "";
  const timeLine = formatOpeningClockRange(raw);
  if (uniform) {
    return { mode: "uniform", label: "Hver dag", timeLine };
  }
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
  const todayRow = OPENING_WEEK[todayIdx];
  return {
    mode: "today",
    label: "I dag",
    dayLine: todayRow.day,
    timeLine: formatOpeningClockRange(todayRow.hours),
  };
}

function splitBusinessTitle(name: string): { lead: string; last: string } {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return { lead: "", last: name.trim() };
  const last = parts[parts.length - 1]!;
  const lead = parts.slice(0, -1).join(" ");
  return { lead, last };
}

/**
 * Mobil hero som matcher referanse-layout: velkomst, tagline, tre egenskaper,
 * «Se vår meny» + «Ring oss», og tre kolonner info nederst.
 */
function HeroMobilReferanseOppsett() {
  const opening = heroOpeningSummary();
  const { lead: titleLead, last: titleLast } = splitBusinessTitle(SITE.name);
  const addrParts = SITE.address.split(",").map((s) => s.trim()).filter(Boolean);
  const addrStreet = addrParts[0] ?? SITE.address;
  const addrRest = addrParts.slice(1).join(", ");

  const punktKlasser =
    "flex items-center gap-1 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#e8cf9a] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:text-[10px] sm:tracking-[0.16em]";

  /** Stripe under hero: Manrope + bred tracking — unngår «inntrykt» Oswald i små etiketter */
  const infoStripeTitleKlasser =
    "font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e8cf9a] sm:text-[11px]";

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-[min(100%,26rem)] flex-1 flex-col px-1 py-2 sm:max-w-md md:py-3 lg:max-w-xl">
      <div className="rounded-2xl bg-[rgba(12,10,9,0.58)] px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_40px_rgba(0,0,0,0.35)] ring-1 ring-black/35 sm:px-5 sm:py-6">
      <div className="flex flex-col items-center text-center">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.26em] text-[#e8cf9a] [text-shadow:0_1px_3px_rgba(0,0,0,0.65)] sm:text-xs">
          Velkommen til
        </p>

        <h1 className="mt-3 max-w-[min(100%,20rem)] font-display text-[1.85rem] font-black uppercase leading-[1.05] tracking-[0.02em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.72),0_1px_3px_rgba(0,0,0,0.55)] sm:text-[2.05rem] md:text-[2.25rem] lg:text-[2.45rem]">
          <span className="inline-block">{titleLead}</span>{" "}
          <span className="relative inline-block pb-1">
            {titleLast}
            <span
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#C59D5F]"
              aria-hidden
            />
          </span>
        </h1>

        <p className="mt-4 max-w-[min(100%,22rem)] px-1 text-[14px] font-medium leading-relaxed text-white/95 [text-shadow:0_1px_4px_rgba(0,0,0,0.75),0_0_20px_rgba(0,0,0,0.35)] sm:text-[15px]">
          Ekte grill, pizza og kebab laget med{" "}
          <span className="font-semibold text-[#f0d9a8]">
            kjærlighet
          </span>{" "}
          i Bjerkvik.
        </p>

        <div
          className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 px-1"
          role="group"
          aria-label="Kvaliteter"
        >
          <span className={punktKlasser}>
            <Leaf className="size-3 shrink-0 opacity-95 sm:size-3.5" strokeWidth={2} aria-hidden />
            Ferske råvarer
          </span>
          <span className="text-[11px] font-bold text-white/65 [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]" aria-hidden>
            ·
          </span>
          <span className={punktKlasser}>
            <Flame className="size-3 shrink-0 opacity-95 sm:size-3.5" strokeWidth={2} aria-hidden />
            Grillet med omsorg
          </span>
          <span className="text-[11px] font-bold text-white/65 [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]" aria-hidden>
            ·
          </span>
          <span className={punktKlasser}>
            <Heart className="size-3 shrink-0 opacity-95 sm:size-3.5" strokeWidth={2} aria-hidden />
            Lokal favoritt
          </span>
        </div>
      </div>
      </div>

      <div className="mt-auto flex w-full flex-col gap-3 pt-4 sm:gap-4 sm:pt-5 md:gap-5 md:pt-6">
        <div className="flex w-full flex-row items-stretch justify-center gap-2.5 sm:gap-3">
        <Link
          href="/meny"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#C59D5F] px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-1 ring-black/10 transition hover:brightness-[1.06] active:scale-[0.99] sm:min-h-[52px] sm:px-5 sm:text-xs sm:tracking-[0.16em]"
        >
          <span className="whitespace-nowrap">Se vår meny</span>
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white shadow-inner ring-1 ring-black/10"
            aria-hidden
          >
            <ArrowRight className="size-[15px] text-[#8a6838]" strokeWidth={2.75} />
          </span>
        </Link>
        <a
          href={SITE.phoneHref}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border-2 border-white/95 bg-transparent px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.14em] text-white shadow-[0_4px_18px_rgba(0,0,0,0.25)] transition hover:bg-white/10 active:scale-[0.99] sm:min-h-[52px] sm:px-5 sm:text-xs sm:tracking-[0.16em]"
        >
          <Phone className="size-[17px] shrink-0 opacity-95" strokeWidth={2.35} aria-hidden />
          Ring oss
        </a>
      </div>

      <div
        className="w-full rounded-xl border border-white/[0.14] bg-[rgba(18,16,14,0.92)] px-1 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.45)] sm:px-2 sm:py-4"
        aria-label="Åpningstider, takeaway og adresse"
      >
        <div className="grid grid-cols-3 divide-x divide-white/[0.12]">
          <div className="flex flex-col items-center gap-1.5 px-1 py-0.5 text-center sm:gap-2 sm:px-2">
            <Clock className="size-[18px] text-white/95 sm:size-5" strokeWidth={1.75} aria-hidden />
            <p className={infoStripeTitleKlasser}>
              Åpningstider
            </p>
            {opening.mode === "uniform" ? (
              <>
                <p className="text-[12px] font-semibold leading-tight text-white sm:text-[13px]">{opening.label}</p>
                <p className="text-[12px] font-medium tabular-nums leading-tight text-white/95 sm:text-[13px]">
                  {opening.timeLine}
                </p>
              </>
            ) : (
              <>
                <p className="text-[11px] font-semibold leading-tight text-white sm:text-[12px]">
                  <span className="text-[#e8cf9a]">{opening.label}</span> {opening.dayLine}
                </p>
                <p className="text-[12px] font-medium tabular-nums leading-tight text-white/95 sm:text-[13px]">
                  {opening.timeLine}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col items-center gap-1.5 px-1 py-0.5 text-center sm:gap-2 sm:px-2">
            <ShoppingBag className="size-[18px] text-white/95 sm:size-5" strokeWidth={1.75} aria-hidden />
            <p className={infoStripeTitleKlasser}>
              Takeaway
            </p>
            <p className="text-[12px] font-semibold leading-tight text-white sm:text-[13px]">Rask henting</p>
            <p className="text-[12px] font-medium leading-tight text-white/92 sm:text-[13px]">– klar når du er!</p>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-1 py-0.5 text-center sm:gap-2 sm:px-2">
            <MapPin className="size-[18px] text-white/95 sm:size-5" strokeWidth={1.75} aria-hidden />
            <p className={infoStripeTitleKlasser}>
              Finn oss
            </p>
            <p className="max-w-[6.5rem] text-[12px] font-semibold leading-snug text-white sm:max-w-none sm:text-[13px]">
              {addrStreet}
            </p>
            {addrRest ? (
              <p className="text-[12px] font-medium tabular-nums leading-snug text-white/92 sm:text-[13px]">{addrRest}</p>
            ) : null}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

/** Meny-hurtigkort: samme layout som burger (gyllen label, to tittellinjer, strek, CTA + rund knapp). */
function HurtigvalgMenyKort({
  item,
  variant,
  coverPriority = false,
}: {
  item: HurtigvalgMenyBannerItem;
  variant: "featured" | "half";
  /** Laster forsides meny-bilder tidlig — mindre høyde‑rykk når dekodet mens du scroller */
  coverPriority?: boolean;
}) {
  const featured = variant === "featured";
  const imgObj = hurtigvalgImgObject(item, featured);
  const kortFormat = hurtigvalgKortFormat(featured);

  /** Varm mørk venstreside, myk overgang ut i bildet. */
  const overlayGrad =
    "pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_right,rgba(24,19,15,0.9)_0%,rgba(20,16,13,0.5)_24%,rgba(18,14,11,0.12)_38%,transparent_50%)]";

  const ariaMeny = hurtigvalgCtaTekst(item.label);

  return (
    <Link
      href={item.menyHref}
      aria-label={`${ariaMeny}. ${item.heroEyebrow}: ${item.heroTitle1} ${item.heroTitle2}`}
      className={`${HURTIGVALG_CARD_KLASSE} flex w-full shrink-0 flex-col ${kortFormat}`}
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#16120f]">
        <LvMenuCoverImage
          img={item.img}
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 896px"
              : "(max-width: 768px) 50vw, 420px"
          }
          priority={coverPriority}
          className={`object-cover ${imgObj} ${HURTIGVALG_IMG_KLASSE}`}
        />
      </div>
      <div className={overlayGrad} aria-hidden />

      <div
        className={`relative z-10 flex min-h-0 w-full flex-1 flex-col justify-between ${
          featured
            ? "px-3.5 pb-5 pt-4 sm:px-5 sm:pb-6 sm:pt-5 md:px-6 md:pb-8 md:pt-8"
            : "px-3 pb-4 pt-3.5 sm:px-3.5 sm:pb-5 sm:pt-4 md:px-4 md:pb-6 md:pt-6 lg:px-5"
        }`}
      >
        <div
          className={
            featured
              ? "max-w-[min(20rem,calc(100%-3rem))] md:max-w-md"
              : "max-w-[min(100%,calc(100%-3rem))] sm:max-w-[16rem] md:max-w-[min(88%,17.5rem)]"
          }
        >
          <p
            className={`font-sans font-black uppercase tracking-[0.22em] text-[#d4b878] ${
              featured ? "text-[10px] md:text-[11px]" : "text-[9px] sm:text-[10px] md:text-[10.5px]"
            }`}
          >
            {item.heroEyebrow}
          </p>
          <h2
            className={`mt-1.5 font-display font-bold uppercase leading-[1.03] tracking-[0.06em] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.55),0_1px_2px_rgba(0,0,0,0.45)] sm:mt-2 ${
              featured
                ? "text-[1.65rem] sm:text-[2rem] md:text-[2.35rem] lg:text-[2.75rem]"
                : "text-[1.05rem] sm:text-[1.15rem] md:text-xl lg:text-[1.55rem] xl:text-[1.75rem]"
            }`}
          >
            {item.heroTitle1}
          </h2>
          <h3
            className={`mt-0.5 font-display font-bold uppercase leading-tight tracking-[0.14em] text-white/96 [text-shadow:0_2px_14px_rgba(0,0,0,0.5)] ${
              featured
                ? "text-[1.08rem] sm:text-[1.18rem] md:text-[1.28rem] lg:text-[1.42rem]"
                : "text-[0.72rem] sm:text-[0.82rem] md:text-[0.92rem] lg:text-[1.05rem] xl:text-[1.15rem]"
            }`}
          >
            {item.heroTitle2}
          </h3>
          <div
            className={`mt-2.5 h-[2px] max-w-[5.5rem] shrink-0 rounded-full bg-gradient-to-r from-[#e8cf9a] via-[#c9a063] to-transparent opacity-95 sm:mt-3 ${
              featured ? "md:max-w-[6.25rem]" : "max-w-[4.75rem] sm:max-w-[5.25rem]"
            }`}
            aria-hidden
          />
        </div>

        <div className={`flex items-center gap-2.5 sm:gap-3 ${featured ? "pt-5 md:pt-6" : "pt-3 md:pt-5"}`}>
          <span
            className={`font-sans font-black uppercase tracking-[0.26em] text-[#e0cfaa] drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] ${
              featured
                ? "text-[10px] md:text-[11px] md:tracking-[0.28em]"
                : "text-[9px] tracking-[0.22em] sm:text-[10px] sm:tracking-[0.24em] md:text-[10.5px]"
            }`}
          >
            Se meny
          </span>
          <span
            className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#ddc085] to-[#b8894a] text-[#16130f] shadow-[0_8px_22px_rgba(0,0,0,0.4)] ring-1 ring-black/25 transition-none group-active:scale-[0.97] md:transition md:duration-300 md:group-hover:from-[#e6cc90] md:group-hover:to-[#c09450] md:group-hover:shadow-[0_10px_28px_rgba(0,0,0,0.45)] ${
              featured
                ? "h-10 w-10 md:h-11 md:w-11"
                : "h-9 w-9 sm:h-[2.375rem] sm:w-[2.375rem] md:h-10 md:w-10"
            }`}
            aria-hidden
          >
            <ChevronRight
              className={featured ? "h-5 w-5 md:h-[1.35rem] md:w-[1.35rem]" : "h-[1.1rem] w-[1.1rem] sm:h-5 sm:w-5"}
              strokeWidth={2.65}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Hero({ synkMenyBakgrunn = false }: { synkMenyBakgrunn?: boolean } = {}) {
  const { variant: uiVariant } = useUiVariant();
  const enhancedUi = uiVariant === "enhanced";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <header
      id="hjem"
      className={`relative overflow-x-hidden text-[#ece7df] ${synkMenyBakgrunn ? "bg-transparent" : "bg-background"}`}
    >
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobil-meny-root"
            className="fixed inset-0 z-[200]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/75"
              aria-label="Lukk meny"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              id="mobil-meny"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute right-0 top-0 flex h-[100svh] w-[min(100vw,18rem)] flex-col border-l border-accent/15 bg-sunken shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="border-b border-accent/15 px-4 py-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  Meny
                </p>
              </div>
              <ul className="flex flex-col gap-1 p-3">
                {NAV_LINKS.map(({ href, label, Icon }) => (
                  <li key={href}>
                    {href.startsWith("/") ? (
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 rounded-2xl px-3 py-3.5 text-sm font-semibold text-[#ece7df] transition hover:bg-accent/10"
                      >
                        <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
                        {label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 rounded-2xl px-3 py-3.5 text-sm font-semibold text-[#ece7df] transition hover:bg-accent/10"
                      >
                        <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t border-accent/15 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <a
                  href={SITE.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-accent bg-accent py-3 text-sm font-bold text-ink"
                >
                  <Phone className="h-4 w-4" strokeWidth={2.5} />
                  Ring oss
                </a>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Hero — fullskjerm bak topplinje; bilde `IMG.hero1` (lop1.png); lg som før */}
      <div className="border-y border-[#b58952]/35">
        <div
          className={`relative flex flex-col overflow-x-clip bg-[#453a32] ${
            synkMenyBakgrunn
              ? "max-lg:min-h-[100svh] lg:min-h-[min(600px,62svh)]"
              : "max-lg:min-h-[100svh] lg:min-h-[min(520px,55svh)]"
          }`}
        >
          <div
            className="pointer-events-none z-0 max-lg:sticky max-lg:top-0 max-lg:mb-[calc(-100svh)] max-lg:h-[100svh] max-lg:w-full max-lg:shrink-0 max-lg:overflow-hidden lg:absolute lg:inset-0 lg:mb-0"
            aria-hidden
          >
            <div className="absolute inset-0 overflow-hidden bg-[#453a32]">
              <Image
                src={IMG.hero1}
                alt=""
                fill
                className="object-cover object-[center_74%] lg:object-[center_62%]"
              sizes="100vw"
              priority
              quality={88}
            />
            </div>
            <div
              className={`absolute inset-0 z-[1] ${
                synkMenyBakgrunn ? "bg-[#453a32]/20" : "bg-[#453a32]/89"
              }`}
            />
            <div
              className={`absolute inset-0 z-[2] bg-gradient-to-b ${
                synkMenyBakgrunn
                  ? "from-black/10 via-transparent to-black/18"
                  : "from-black/40 via-black/12 to-black/50"
              }`}
            />
            {synkMenyBakgrunn ? (
              <div className="absolute inset-x-0 bottom-0 z-[3] h-[55%] bg-gradient-to-t from-black/82 via-black/48 to-transparent" />
            ) : null}
          </div>
          <div
            className={`relative z-10 flex w-full flex-col max-lg:min-h-[100svh] ${
              synkMenyBakgrunn ? "lg:min-h-[min(600px,62svh)]" : "lg:min-h-[min(520px,55svh)]"
            }`}
          >
            <div
              className={`relative z-[103] flex w-full shrink-0 items-center justify-between gap-3 overflow-visible border-b border-accent/25 px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-10 md:pb-4 ${
                synkMenyBakgrunn ? "" : "bg-background"
              }`}
              style={synkMenyBakgrunn ? { backgroundColor: FORSIDE_PLAKAT_TOPBAR_BG } : undefined}
            >
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobil-meny"
                aria-label={menuOpen ? "Lukk meny" : "Åpne meny"}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-sunken text-[#ece7df] shadow-card transition hover:border-accent/45 hover:bg-raised active:scale-95"
              >
                {menuOpen ? (
                  <X className="h-4 w-4" strokeWidth={2.25} />
                ) : (
                  <Menu className="h-4 w-4" strokeWidth={2} />
                )}
              </button>
            </div>

            <div
              className={`flex min-h-0 w-full flex-1 flex-col ${
                synkMenyBakgrunn
                  ? "items-center px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2 text-center md:px-8 md:pb-7 md:pt-3 lg:px-10 lg:pb-9 lg:pt-6"
                  : "items-stretch px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-3 lg:px-12 lg:pb-14 lg:pt-6"
              }`}
            >
              <HeroMobilReferanseOppsett />
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="forside-intro-heading"
        className="border-t border-[#b58952]/35 bg-[#453a32] pb-4 pt-4 text-[#e8e2da] md:pb-5 md:pt-5 lg:pb-6 lg:pt-6"
      >
        <ScrollReveal className="mx-auto max-w-2xl px-4 py-5 md:px-8 md:py-7">
          <div className="rounded-2xl border border-white/[0.08] border-b-black/40 bg-[#4e4a47] px-4 py-5 shadow-[0_14px_36px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.06)] md:px-6 md:py-6">
            <div
              className={`text-center font-serif ${
                enhancedUi ? "space-y-2.5 md:space-y-4" : "space-y-1.5 md:space-y-2"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-[0.26em] md:text-sm ${
                  enhancedUi
                    ? "text-[#e8cf94] [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]"
                    : "text-accent"
                }`}
              >
                {SITE.forsideIntroEyebrow}
              </p>
              <h2
                id="forside-intro-heading"
                className="text-balance text-xl font-semibold leading-snug tracking-tight text-[#faf7f2] [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] sm:text-2xl md:text-[1.85rem] md:leading-snug"
              >
                {SITE.forsideIntroHeading}
              </h2>
              <div
                className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.8rem] tabular-nums text-[#f0ebe5] [text-shadow:0_1px_2px_rgba(0,0,0,0.25)] sm:text-sm ${
                  enhancedUi ? "mt-1" : ""
                }`}
                role="group"
                aria-label={`${SITE.rating} av 5 på Google, basert på ${SITE.reviewCount} vurderinger`}
              >
                <StarsRow value={parseRatingDisplay(SITE.rating)} size="sm" />
                <span
                  className={`font-semibold ${enhancedUi ? "text-[#edc988]" : "text-accent"}`}
                >
                  {SITE.rating}
                </span>
                <span className="text-[#d8d0c8]">·</span>
                <a
                  href={enhancedUi ? SITE.googleReviewsListingUrl : SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    enhancedUi
                      ? "font-medium text-[#f0ebe5] underline decoration-[#b58952]/55 underline-offset-2 transition hover:text-[#faf7f2] hover:decoration-accent"
                      : "font-medium text-[#e8dfd5] underline decoration-[#b58952]/50 underline-offset-2 transition hover:text-[#faf7f2] hover:decoration-accent"
                  }
                >
                  {SITE.reviewCount} vurderinger på Google
                </a>
              </div>
              {enhancedUi ? (
                <p className="text-[13px] font-medium leading-relaxed text-[#dfd6cc]/95">
                  {SITE.forsideOrderHint}
                </p>
              ) : null}
              <p
                className={`text-base font-medium leading-relaxed text-[#f3efe8] [font-family:Times,'Times_New_Roman',Georgia,serif] [text-shadow:0_1px_2px_rgba(0,0,0,0.28)] ${
                  enhancedUi ? "pt-1" : ""
                }`}
              >
                {SITE.forsideIntro}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section
        aria-label="Menykategorier — hurtigvalg"
        className={`space-y-2 px-4 pb-4 pt-4 md:space-y-2 md:px-8 md:pb-5 md:pt-4 ${synkMenyBakgrunn ? "bg-transparent" : "bg-background"}`}
      >
        <div className="flex flex-col gap-3.5 md:mx-auto md:max-w-3xl md:gap-5 lg:max-w-4xl">
          <ScrollReveal delay={0}>
            <HurtigvalgMenyKort item={LV_MENU[0]} variant="featured" coverPriority />
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <ScrollReveal delay={0.06}>
              <HurtigvalgMenyKort item={LV_MENU[1]} variant="half" coverPriority />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <HurtigvalgMenyKort item={LV_MENU[2]} variant="half" coverPriority />
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.08}>
            <HurtigvalgMenyKort item={HURTIGVALG_BIFF_BANNER} variant="featured" coverPriority />
          </ScrollReveal>
        </div>
      </section>

      {/* Våre favoritter — horisontale firkantede kort (kort i full bredde mot skjermkant) */}
      <section className="border-t border-[#b58952]/35 pb-5 pt-6 md:pb-6 md:pt-8" aria-label="Våre favoritter">
        <ScrollReveal className="mb-2 px-4 md:mb-3 md:px-8" delay={0}>
          <p
            className="inline-block px-1 font-display text-xl font-semibold uppercase tracking-[0.08em] text-[#f2ebe3] md:text-2xl"
            style={{
              textShadow: `
                0 1px 0 rgba(255,255,255,0.04),
                0 2px 6px rgba(0,0,0,0.35)
              `,
            }}
          >
            Våre favoritter
          </p>
        </ScrollReveal>
        <ScrollReveal
          className="no-scrollbar flex touch-pan-x gap-3 overflow-x-auto overscroll-x-contain pb-1 ps-[max(0px,env(safe-area-inset-left))] pe-[max(0px,env(safe-area-inset-right))]"
          delay={0.05}
        >
          {LV_MENU.map((c) =>
            c.key === "burger" ? (
              <Link
                key={`fav-${c.key}`}
                href={c.menyHref}
                aria-label="Touch — se hovedretter i menyen"
                className={FAVORITT_KORT_LENKE_KLASSE}
              >
                <FavorittMenyKort {...FAVORITT_TOUCH} />
              </Link>
            ) : c.key === "kebab" ? (
              <Link
                key={`fav-${c.key}-meatlover`}
                href="/meny#pizza"
                aria-label="Meatlover pizza — se pizzameny"
                className={FAVORITT_KORT_LENKE_KLASSE}
              >
                <FavorittMenyKort {...FAVORITT_MEATLOVER} />
              </Link>
            ) : (
              <Link
                key={`fav-${c.key}`}
                href={c.menyHref}
                aria-label="Bjerkvik spesial — se pizzameny"
                className={FAVORITT_KORT_LENKE_KLASSE}
              >
                <FavorittMenyKort {...FAVORITT_BJERKVIK_SPESIAL} />
              </Link>
            ),
          )}
          <Link
            key="fav-juicy-lucy"
            href="/meny#hovedretter"
            aria-label="Juicy Lucy — se burgere i menyen"
            className={FAVORITT_KORT_LENKE_KLASSE}
          >
            <FavorittMenyKort {...FAVORITT_JUICY_LUCY} />
          </Link>
          <Link
            key="fav-all-in-beef"
            href="/meny#hovedretter"
            aria-label="All in beef — se burgere i menyen"
            className={FAVORITT_KORT_LENKE_KLASSE}
          >
            <FavorittMenyKort {...FAVORITT_ALL_IN_BEEF} />
          </Link>
          <Link
            key="fav-biffsnadder"
            href="/meny#snadder"
            aria-label="Biffsnadder — se snadder i menyen"
            className={FAVORITT_KORT_LENKE_KLASSE}
          >
            <FavorittMenyKort {...FAVORITT_BIFFSNADDER} />
          </Link>
          <Link
            key="fav-meksisnadder"
            href="/meny#snadder"
            aria-label="Meksikansk biffsnadder — se snadder i menyen"
            className={FAVORITT_KORT_LENKE_KLASSE}
          >
            <FavorittMenyKort {...FAVORITT_MEKSISNADDER} />
          </Link>
        </ScrollReveal>
      </section>

      <div className="pb-7 pt-3 md:pb-8 md:pt-4">
        <ScrollReveal className="mx-auto max-w-md px-5 md:px-8" delay={0.04}>
          <Link
            href="/meny"
            aria-label="Se hele menyen"
            className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-full bg-[#C59D5F] px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-1 ring-black/10 transition hover:brightness-[1.06] active:scale-[0.99] sm:min-h-[52px] sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
          >
            <span className="flex min-w-0 items-center gap-2">
              <BookOpen className="h-4 w-4 shrink-0 text-white" strokeWidth={2.25} aria-hidden />
              <span className="min-w-0 truncate font-black uppercase tracking-[0.14em] text-white sm:tracking-[0.16em]">
                Se hele menyen
              </span>
            </span>
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white shadow-inner ring-1 ring-black/10"
              aria-hidden
            >
              <ChevronRight className="size-[15px] shrink-0 text-[#8a6838]" strokeWidth={2.75} />
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </header>
  );
}
