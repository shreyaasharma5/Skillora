import { createFileRoute } from "@tanstack/react-router";
import { ReadinessSection, FutureTools } from "@/components/skillora/sections";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";
export const Route = createFileRoute("/placement-prep")({
  head: () =>
    pageHead(
      "Placement Preparation",
      "Explore a sample placement readiness dashboard, assessments and interview preparation.",
      "/placement-prep",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <div className="site-container page-intro">
        <div className="section-kicker">SKILLORA / PLACEMENT PREPARATION</div>
        <h1>Preparation you can feel confident about.</h1>
        <p>
          Explore a sample placement readiness dashboard, assessments and interview preparation.
        </p>
      </div>
      <ReadinessSection />
      <FutureTools />
      <FinalCTA />
    </>
  );
}
