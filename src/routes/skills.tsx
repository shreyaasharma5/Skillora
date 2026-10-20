import { createFileRoute } from "@tanstack/react-router";
import { SkillsSection, CareersSection } from "@/components/skillora/sections";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";
export const Route = createFileRoute("/skills")({
  head: () =>
    pageHead(
      "Skills & Career Direction",
      "Explore career paths first, then build the programming and technical skills needed to pursue them.",
      "/skills",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <div className="site-container page-intro">
        <div className="section-kicker">SKILLORA / YOUR LEARNING JOURNEY</div>
        <h1>Explore first. Build skills next.</h1>
        <p>
          New to coding or already preparing for a role? Start with career possibilities, discover the
          skills behind each path, and open a focused learning guide whenever you're ready.
        </p>
      </div>
      <CareersSection />
      <SkillsSection />
      <FinalCTA />
    </>
  );
}
