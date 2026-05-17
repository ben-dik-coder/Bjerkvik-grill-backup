/** localStorage-nøkkel for forsides utseende (enhanced vs legacy). */
export const UI_VARIANT_STORAGE_KEY = "bjerkvik-ui-variant";

export type UiVariant = "enhanced" | "legacy";

export function isUiVariant(s: string | null): s is UiVariant {
  return s === "enhanced" || s === "legacy";
}
