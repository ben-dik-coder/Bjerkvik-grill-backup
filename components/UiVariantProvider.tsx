"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { isUiVariant, type UiVariant, UI_VARIANT_STORAGE_KEY } from "@/lib/ui-variant";

type Ctx = {
  variant: UiVariant;
  setVariant: (v: UiVariant) => void;
};

const UiVariantContext = createContext<Ctx | null>(null);

export function UiVariantProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariantState] = useState<UiVariant>("enhanced");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(UI_VARIANT_STORAGE_KEY);
      const next = isUiVariant(raw) ? raw : "enhanced";
      setVariantState(next);
      document.documentElement.dataset.uiVariant = next;
    } catch {
      document.documentElement.dataset.uiVariant = "enhanced";
    }
  }, []);

  const setVariant = useCallback((v: UiVariant) => {
    setVariantState(v);
    try {
      window.localStorage.setItem(UI_VARIANT_STORAGE_KEY, v);
    } catch {
      /* ignore */
    }
    document.documentElement.dataset.uiVariant = v;
  }, []);

  const value = useMemo(() => ({ variant, setVariant }), [variant, setVariant]);

  return (
    <UiVariantContext.Provider value={value}>{children}</UiVariantContext.Provider>
  );
}

export function useUiVariant(): Ctx {
  const ctx = useContext(UiVariantContext);
  if (!ctx) {
    return { variant: "enhanced", setVariant: () => {} };
  }
  return ctx;
}
