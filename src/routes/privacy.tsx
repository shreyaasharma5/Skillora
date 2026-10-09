import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/skillora-data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "A transparent overview of the Skillora product preview.",
      "/privacy",
    ),
  component: Page,
});
function Page() {
  return (
    <div className="site-container">
      <div className="page-intro">
        <div className="section-kicker">SKILLORA</div>
        <h1>Your privacy matters.</h1>
        <p>A transparent overview of the Skillora product preview.</p>
      </div>
      <div className="info-body">
        <h2>Current preview</h2>
        <p>
          This preview does not offer accounts or collect resumes, student profiles or sign-in
          credentials. Sample job bookmarks last only during your current page session.
        </p>
        <h2>Third-party services</h2>
        <p>
          Fonts are loaded from Google Fonts. The hosting platform may process technical request
          information to operate the website. Do not enter sensitive personal information into this
          preview.
        </p>
        <h2>Before full launch</h2>
        <p>
          A complete privacy policy covering accounts, analytics, AI services and data controls will
          be published before those services are introduced.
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
