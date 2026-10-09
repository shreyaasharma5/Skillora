import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/skillora-data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead("Terms of Use", "Terms for the Skillora frontend product preview.", "/terms"),
  component: Page,
});
function Page() {
  return (
    <div className="site-container">
      <div className="page-intro">
        <div className="section-kicker">SKILLORA</div>
        <h1>Explore with clear expectations.</h1>
        <p>Terms for the Skillora frontend product preview.</p>
      </div>
      <div className="info-body">
        <h2>Educational information</h2>
        <p>
          Career timelines and learning roadmaps are suggestions, not guarantees of eligibility,
          employment or placement. Your results depend on your experience, preparation and the
          requirements of each employer.
        </p>
        <h2>Illustrative content</h2>
        <p>
          Job cards contain fictional companies and sample requirements. They are not active
          vacancies. Dashboard metrics and AI conversations are illustrative, not verified market
          data or personalized advice.
        </p>
        <h2>Upcoming services</h2>
        <p>
          Sign-in, AI, job alerts, timed assessments, verifiable certificates and official
          applications are not available in this preview. Full service terms will be provided before
          launch.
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
