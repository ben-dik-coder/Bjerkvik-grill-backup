import type { Metadata } from "next";

import { KontaktSide } from "@/components/KontaktSide";
import { ForsidePlakatBakgrunnSkall } from "@/components/ForsidePlakatBakgrunnSkall";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontakt oss · Bjerkvik Grill",
  description: `Ring ${SITE.phoneDisplay}, finn oss på ${SITE.address}, eller ta kontakt via Facebook og Messenger.`,
};

export default function KontaktPage() {
  return (
    <ForsidePlakatBakgrunnSkall>
      <KontaktSide />
    </ForsidePlakatBakgrunnSkall>
  );
}
