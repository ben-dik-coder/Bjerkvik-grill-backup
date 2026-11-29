import type { FavorittMenyKortProps } from "@/components/FavorittMenyKort";

/** Statiske favorittkort — uten `meny-data` slik at forsiden ikke drar hele menyen inn i klient-bundle. */

export const FAVORITT_TOUCH: FavorittMenyKortProps = {
  category: "Kjøtt",
  titleLine1: "Touch",
  titleLine2: "",
  description:
    "Serveres med stekt grønnsaker, bacon, sjampinjong i creme rødvinsaus og valgfrie poteter.",
  price: "385",
  accent: "flame",
  tags: [{ kind: "alert", text: "Egg, melk, selleri — spor gluten" }],
};

export const FAVORITT_MEATLOVER: FavorittMenyKortProps = {
  category: "Pizza",
  titleLine1: "Meat",
  titleLine2: "lover",
  description: "Tomatsaus, ost, skinke, pepperoni, kjøttdeig, biff og bacon.",
  priceLines: [
    { label: "Medium", amount: 219 },
    { label: "Stor", amount: 309 },
  ],
  accent: "pizza",
  tags: [
    { kind: "leaf", text: "Kan tilpasses vegetar" },
    { kind: "alert", text: "Gluten, melk" },
  ],
};

export const FAVORITT_BIFFSNADDER: FavorittMenyKortProps = {
  category: "Snadder",
  titleLine1: "Biff",
  titleLine2: "snadder",
  description:
    "Biff indrefilet i terninger, paprika, løk, sopp — serveres med salat, pommes frites og hjemmelagd bearnaisesaus.",
  price: "285",
  accent: "flame",
  tags: [{ kind: "alert", text: "Egg, selleri" }],
};

export const FAVORITT_ALL_IN_BEEF: FavorittMenyKortProps = {
  category: "Burger",
  titleLine1: "All in",
  titleLine2: "beef",
  description:
    "170 g beefburger med kebabkjøtt, ost, bacon, BBQ-saus, løk, tomat, salat og rømmedressing. Pommes frites, løkringer og BBQ-dip.",
  price: "245",
  accent: "flame",
  tags: [{ kind: "alert", text: "Egg, gluten, melk, sennep, soya" }],
};

export const FAVORITT_JUICY_LUCY: FavorittMenyKortProps = {
  category: "Burger",
  titleLine1: "Juicy",
  titleLine2: "Lucy",
  description:
    "170 g beefburger med BBQ-saus, ost og bacon, sylteagurk, mais, tomat, løk, salat og coleslaw. Pommes frites, løkringer og BBQ-dip.",
  price: "245",
  accent: "flame",
  tags: [{ kind: "alert", text: "Egg, gluten, melk, sennep, soya" }],
};

export const FAVORITT_BJERKVIK_SPESIAL: FavorittMenyKortProps = {
  category: "Pizza",
  titleLine1: "Bjerkvik",
  titleLine2: "spesial",
  description:
    "Tomatsaus, ost, kylling, kjøttdeig, løk, paprika, bacon og svartpepper.",
  priceLines: [
    { label: "Medium", amount: 219 },
    { label: "Stor", amount: 309 },
  ],
  accent: "pizza",
  tags: [
    { kind: "leaf", text: "Kan tilpasses vegetar" },
    { kind: "alert", text: "Gluten, melk" },
  ],
};

export const FAVORITT_MEKSISNADDER: FavorittMenyKortProps = {
  category: "Snadder",
  titleLine1: "Meksikansk",
  titleLine2: "biffsnadder",
  description:
    "Biff indrefilet i terninger, paprika, løk, sopp, jalapeños — serveres med salat, pommes frites og hjemmelaget peppersaus.",
  price: "285",
  accent: "flame",
  tags: [
    {
      kind: "alert",
      text: "Egg, selleri og melk. Kan ha spor av hvetemel.",
    },
  ],
};