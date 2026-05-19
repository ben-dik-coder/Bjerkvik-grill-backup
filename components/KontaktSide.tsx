import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FacebookGlyph } from "@/components/icons/FacebookGlyph";
import { Logo } from "@/components/Logo";
import { OpeningHoursBlock } from "@/components/OpeningHoursBlock";
import { SITE } from "@/lib/constants";
import { FORSIDE_PLAKAT_TOPBAR_BG } from "@/lib/plakat-bakgrunn";

const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(
  SITE.address
)}&output=embed`;

const panelKlasser =
  "rounded-2xl border border-white/[0.08] border-b-black/40 bg-[#4e4a47] shadow-[0_14px_36px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.06)]";

const iconWrapKlasser =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent ring-1 ring-accent/25";

type KontaktKortProps = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  action?: ReactNode;
};

function KontaktKort({ icon, title, children, action }: KontaktKortProps) {
  return (
    <article className={`${panelKlasser} p-4 md:p-5`}>
      <div className="flex gap-3.5">
        <span className={iconWrapKlasser} aria-hidden>
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf9a]">
            {title}
          </h2>
          <div className="mt-2 text-sm leading-relaxed text-white/90">{children}</div>
          {action ? <div className="mt-3">{action}</div> : null}
        </div>
      </div>
    </article>
  );
}

export function KontaktSide() {
  return (
    <div className="mx-auto flex min-h-[100svh] w-full max-w-lg flex-col px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] text-[#f5f1eb] md:max-w-xl md:px-6">
      <header
        className="-mx-4 mb-5 flex items-center justify-between gap-3 border-b border-[#b58952]/35 px-4 pb-4 md:-mx-6 md:px-6"
        style={{ backgroundColor: FORSIDE_PLAKAT_TOPBAR_BG }}
      >
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-sm font-semibold text-[#ece7df] transition hover:bg-white/5 active:scale-[0.98]"
        >
          <ArrowLeft className="size-4 shrink-0" strokeWidth={2.25} aria-hidden />
          Hjem
        </Link>
        <Logo className="pointer-events-none scale-[0.92]" />
        <span className="w-[4.5rem]" aria-hidden />
      </header>

      <div className="mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#e8cf9a]">
          Kontakt
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-[0.04em] text-white md:text-4xl">
          Kontakt oss
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/80">
          {SITE.aboutExtra}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <KontaktKort
          icon={<Phone className="size-5" strokeWidth={2} />}
          title="Telefon"
        >
          <a
            href={SITE.phoneHref}
            className="text-lg font-semibold text-white hover:text-[#e8cf9a]"
          >
            {SITE.phoneDisplay}
          </a>
          <p className="mt-1 text-[13px] text-white/55">Ring for bestilling eller spørsmål</p>
        </KontaktKort>

        <KontaktKort
          icon={<MapPin className="size-5" strokeWidth={2} />}
          title="Adresse"
          action={
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#c9a063]/50 bg-black/25 px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e8cf9a] transition hover:bg-black/40 active:scale-[0.99]"
            >
              <MapPin className="size-4" strokeWidth={2} aria-hidden />
              Veibeskrivelse
            </a>
          }
        >
          <p className="font-medium">{SITE.address}</p>
        </KontaktKort>

        <KontaktKort
          icon={<FacebookGlyph className="size-5" />}
          title="Facebook"
          action={
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-[#1877F2]/90 px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#1877F2] active:scale-[0.99]"
            >
              <FacebookGlyph className="size-4" />
              Besøk Facebook-siden
              <ChevronRight className="size-4 opacity-80" strokeWidth={2.5} aria-hidden />
            </a>
          }
        >
          <p className="text-white/75">{SITE.facebookLabel}</p>
        </KontaktKort>

        <KontaktKort
          icon={<MessageCircle className="size-5" strokeWidth={2} />}
          title="Messenger"
          action={
            <a
              href={SITE.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#0084ff]/40 bg-[#0084ff]/90 px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#0084ff] active:scale-[0.99]"
            >
              <MessageCircle className="size-4" strokeWidth={2} aria-hidden />
              Åpne Messenger
              <ChevronRight className="size-4 opacity-80" strokeWidth={2.5} aria-hidden />
            </a>
          }
        >
          <p className="text-white/75">{SITE.messengerLabel}</p>
        </KontaktKort>
      </div>

      <section
        className={`${panelKlasser} mt-4 p-4 md:p-5`}
        aria-labelledby="kontakt-apning-heading"
      >
        <div className="flex gap-3.5">
          <span className={iconWrapKlasser} aria-hidden>
            <Clock className="size-5" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="kontakt-apning-heading" className="sr-only">
              Åpningstider
            </h2>
            <OpeningHoursBlock />
          </div>
        </div>
      </section>

      <section
        className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/[0.08] shadow-[0_14px_36px_rgba(0,0,0,0.28)]"
        aria-label="Kart"
      >
        <div className="relative aspect-video w-full bg-zinc-900">
          <iframe
            title="Kart til Bjerkvik Grill"
            src={mapEmbed}
            className="absolute inset-0 h-full w-full brightness-[0.55] contrast-[1.05] saturate-[0.85]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/30" />
          <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wide text-black shadow-lg">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {SITE.mapPinLabel}
          </div>
        </div>
      </section>

      <div className="mt-6 flex flex-col gap-3">
        <a
          href={SITE.phoneHref}
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#C59D5F] px-5 text-xs font-black uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-1 ring-black/10 transition hover:brightness-[1.06] active:scale-[0.99]"
        >
          <Phone className="size-4" strokeWidth={2.5} aria-hidden />
          Ring {SITE.phoneDisplay}
        </a>
        <Link
          href="/meny"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-white/90 bg-transparent px-5 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-white/10 active:scale-[0.99]"
        >
          <BookOpen className="size-4" strokeWidth={2} aria-hidden />
          Se menyen
        </Link>
      </div>
    </div>
  );
}
