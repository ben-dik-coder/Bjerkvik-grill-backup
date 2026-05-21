"use client";

import type { ReactNode } from "react";

/**
 * Tidligere fade/slide ved inn-scroll — fjernet for stabil scrolling (ingen IntersectionObserver-jitter fra Motion).
 * Eksporterte konstanter beholdes for komponenter som bruker egne motion-elementer med samme viewport-regler.
 */
export const SCROLL_VIEWPORT = {
  once: true,
  amount: 0.01,
  margin: "120px 0px 120px 0px",
};

export const SCROLL_EASE = [0.22, 1, 0.36, 1] as const;

export function scrollRevealTransition(delay = 0) {
  return {
    duration: 0.52,
    delay,
    ease: SCROLL_EASE,
  };
}

type ScrollRevealProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  children: ReactNode;
  /** Ubrukt — beholdes for bakoverkompatibel API */
  y?: number;
  delay?: number;
};

/** Statisk wrapper — ingen scroll-drevne animasjoner (mindre jitter på mobil/WebKit). */
export function ScrollReveal({
  children,
  className,
  y,
  delay,
  ...rest
}: ScrollRevealProps) {
  void y;
  void delay;
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}
