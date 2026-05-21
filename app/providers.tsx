"use client";

import { UiVariantProvider } from "@/components/UiVariantProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <UiVariantProvider>{children}</UiVariantProvider>;
}
