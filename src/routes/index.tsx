import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  CareersSection,
  SkillsSection,
  MarketSection,
  ReadinessSection,
  HowItWorks,
  AssistantSection,
  HiringSection,
  FutureTools,
} from "@/components/skillora/sections";
import { FinalCTA } from "@/components/skillora/site-shell";
import { pageHead } from "@/lib/skillora-data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "From Learning Skills to Landing Jobs",
      "Discover career paths, learn purposeful skills, and explore the future of placement preparation for Indian students and freshers.",
      "/",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <Hero />
      <CareersSection />
      <SkillsSection />
      <MarketSection />
      <ReadinessSection />
      <HowItWorks />
      <AssistantSection />
      <HiringSection />
      <FutureTools />
      <FinalCTA />
    </>
  );
}
