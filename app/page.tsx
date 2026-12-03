import { CanvasHero } from "@/components/sections/CanvasHero";
import { MetricsGrid } from "@/components/sections/MetricsGrid";
import {
  CompaniesMarquee,
  MarqueeTicker,
} from "@/components/sections/MarqueeTicker";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Capabilities } from "@/components/sections/Capabilities";
import { ToolsMethods } from "@/components/sections/ToolsMethods";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";

export default function HomePage() {
  return (
    <>
      <CanvasHero />
      <MetricsGrid />
      <MarqueeTicker />
      <FeaturedWork />
      <Capabilities />
      <ToolsMethods />
      <ProcessTimeline />
      <CompaniesMarquee />
    </>
  );
}
