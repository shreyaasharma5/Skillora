import { createFileRoute } from "@tanstack/react-router";
import { CareersSection } from "@/components/skillora/sections";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";
export const Route = createFileRoute("/careers")({
  head: () =>
    pageHead(
      "Explore Career Paths",
      "Explore software development, data analytics, cloud, QA and AI career roadmaps.",
      "/careers",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <div className="site-container page-intro">
        <div className="section-kicker">SKILLORA / EXPLORE CAREER PATHS</div>
        <h1>Find a direction that feels like you.</h1>
        <p>Explore software development, data analytics, cloud, QA and AI career roadmaps.</p>
      </div>
      <CareersSection />
      <FinalCTA />
    </>
  );
}
