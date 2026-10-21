import { createFileRoute } from "@tanstack/react-router";
import { Hero, CareersSection } from "@/components/skillora/sections";
import { FinalCTA } from "@/components/skillora/site-shell";
import { HomeLearningDashboard } from "@/components/skillora/home-learning-dashboard";
import { pageHead } from "@/lib/skillora-data";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "From Learning Skills to Landing Jobs",
      "Discover career paths, learn purposeful skills, and prepare for your next opportunity with Skillora.",
      "/",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <HomeLearningDashboard />
      <CareersSection />
      <FinalCTA />
    </>
  );
}
