/** Språk for menydata og UI (url: `/meny` = norsk, `/meny/en` = engelsk). */
export type MenyLocale = "no" | "en";

export const defaultMenyLocale: MenyLocale = "no";

export function isMenyLocale(value: string | undefined | null): value is MenyLocale {
  return value === "no" || value === "en";
}
