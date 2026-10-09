import { createFileRoute } from "@tanstack/react-router";
import { MarketSection, HiringSection } from "@/components/skillora/sections";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";
export const Route = createFileRoute("/jobs")({
  head: () =>
    pageHead(
      "Jobs & Hiring Intelligence",
      "Preview fresher job discovery, hiring insights and eligibility information. All current job examples are illustrative.",
      "/jobs",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <div className="site-container page-intro">
        <div className="section-kicker">SKILLORA / JOBS & HIRING INTELLIGENCE</div>
        <h1>A clearer view of opportunity.</h1>
        <p>
          Preview fresher job discovery, hiring insights and eligibility information. All current
          job examples are illustrative.
        </p>
      </div>
      <MarketSection />
      <HiringSection />
      <FinalCTA />
    </>
  );
}
