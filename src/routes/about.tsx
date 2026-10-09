import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/skillora-data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Skillora",
      "Skillora is designed for Indian college students, freshers and tech learners who want direction, not another disconnected list of resources.",
      "/about",
    ),
  component: Page,
});
function Page() {
  return (
    <div className="site-container">
      <div className="page-intro">
        <div className="section-kicker">SKILLORA</div>
        <h1>A clearer path from learning to opportunity.</h1>
        <p>
          Skillora is designed for Indian college students, freshers and tech learners who want
          direction, not another disconnected list of resources.
        </p>
      </div>
      <div className="info-body">
        <h2>Our purpose</h2>
        <p>
          Choosing a career can feel overwhelming. Skillora brings career discovery, structured
          skill roadmaps and placement preparation together so learners can make their next step
          with confidence.
        </p>
        <h2>Where we are today</h2>
        <p>
          This is a product preview. Career and skill roadmaps are available to explore. AI
          recommendations, accounts, live hiring feeds, assessments and certificates are planned and
          are not currently connected.
        </p>
        <h2>From Learning Skills to Landing Jobs.</h2>
        <p>
          We believe career preparation should connect what you learn with the work you aspire to do
          — without fabricated hiring statistics or promises of placement.
        </p>
        <Button asChild className="mt-8">
          <Link to="/careers">
            Explore career paths <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
