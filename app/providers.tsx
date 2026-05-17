"use client";

import { UiVariantProvider } from "@/components/UiVariantProvider";
import { UiResetFab } from "@/components/UiResetFab";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <UiVariantProvider>
      {children}
      <UiResetFab />
    </UiVariantProvider>
  );
}
