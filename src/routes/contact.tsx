import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/skillora-data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Skillora",
      "We are preparing our support channels for the full platform.",
      "/contact",
    ),
  component: Page,
});
function Page() {
  return (
    <div className="site-container">
      <div className="page-intro">
        <div className="section-kicker">SKILLORA</div>
        <h1>Let’s build a better career journey.</h1>
        <p>We are preparing our support channels for the full platform.</p>
      </div>
      <div className="info-body">
        <h2>Contact availability</h2>
        <p>
          A verified support email or contact channel has not been published yet. No messages or
          personal information are collected in this preview.
        </p>
        <h2>What you can explore today</h2>
        <p>
          Browse the career roadmaps, explore the skills hub and view illustrative placement
          preparation tools. Official contact details will be added when provided by the Skillora
          team.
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
