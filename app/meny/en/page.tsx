import type { Metadata } from "next";

import { MenyExperimentalPageContent } from "@/components/meny/MenyExperimentalPage";

export const metadata: Metadata = {
  title: "Menu · Bjerkvik Grill",
  description:
    "Full menu in English: pizza, mains, kebab, small plates, dessert and drinks at Bjerkvik Grill.",
};

export default function MenyEnglishPage() {
  return <MenyExperimentalPageContent locale="en" />;
}
