import { AboutSection } from "@/components/AboutSection";
import { ForsideSectionDivider } from "@/components/ForsideSectionDivider";
import { ForsidePlakatBakgrunnSkall } from "@/components/ForsidePlakatBakgrunnSkall";
import { Hero } from "@/components/Hero";
import { FacebookFeed } from "@/components/FacebookFeed";
import { LocationSection } from "@/components/LocationSection";
import { Reviews } from "@/components/Reviews";
import { forsidePlakatBakgrunnAktivert } from "@/lib/forside-plakat-bakgrunn-rollout";

export default function Home() {
  const plakatForside = forsidePlakatBakgrunnAktivert();

  const main = (
    <main className="pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] md:pb-8">
      <Hero synkMenyBakgrunn={plakatForside} />
      <ForsideSectionDivider spacing="tight" />
      <div className="relative mx-auto max-w-7xl pt-6 md:pt-8">
        <FacebookFeed />
        <ForsideSectionDivider />
        <Reviews />
        <ForsideSectionDivider />
        <AboutSection />
        <ForsideSectionDivider />
        <LocationSection />
      </div>
    </main>
  );

  if (!plakatForside) {
    return <div className="w-full overflow-x-clip bg-background">{main}</div>;
  }

  return <ForsidePlakatBakgrunnSkall>{main}</ForsidePlakatBakgrunnSkall>;
}
