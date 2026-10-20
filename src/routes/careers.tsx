import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";
import { CareerIntelligenceWorkspace, CareerTwinAI, ProofPortfolio } from "@/components/skillora/career-workspace";
export const Route = createFileRoute("/careers")({
  head: () =>
    pageHead(
      "Career Intelligence",
      "Use your resume, profile and project evidence to assess career readiness and plan your next steps.",
      "/careers",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <div className="site-container page-intro">
        <div className="section-kicker">SKILLORA / CAREER INTELLIGENCE</div>
        <h1>Show what you can build. Plan what comes next.</h1>
        <p>
          Start with your AI Career Twin for personalized guidance, showcase your project evidence,
          then compare career paths and choose your next step.
        </p>
      </div>
      <section className="section career-twin-section">
        <div className="site-container">
          <CareerTwinAI />
        </div>
      </section>
      <ProofPortfolio />
      <CareerIntelligenceWorkspace />
      <FinalCTA />
    </>
  );
}
