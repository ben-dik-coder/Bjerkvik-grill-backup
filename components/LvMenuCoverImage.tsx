import Image from "next/image";
import type { MenuKortCoverImgSrc } from "@/lib/layout-valg/menu-data";

/** Meny-kort med foto, eller ingenting (kortets egen bakgrunn synes). */
export function LvMenuCoverImage({
  img,
  sizes,
  className = "object-cover",
  priority = false,
}: {
  img: MenuKortCoverImgSrc;
  sizes: string;
  className?: string;
  /** Forside hurtigvalg: sett true for å unngå sen dekoding som flytter layout under scroll */
  priority?: boolean;
}) {
  if (img == null) {
    return null;
  }
  return (
    <Image
      src={img}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      quality={85}
      className={`z-0 ${className}`}
    />
  );
}
