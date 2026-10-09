import { createFileRoute } from "@tanstack/react-router";
import { SkillsSection } from "@/components/skillora/sections";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";
export const Route = createFileRoute("/skills")({
  head: () =>
    pageHead(
      "Build Skills With Purpose",
      "Explore suggested roadmaps for programming, SQL, DSA, aptitude and core computer science.",
      "/skills",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <div className="site-container page-intro">
        <div className="section-kicker">SKILLORA / BUILD SKILLS WITH PURPOSE</div>
        <h1>Your next skill starts here.</h1>
        <p>
          Explore suggested roadmaps for programming, SQL, DSA, aptitude and core computer science.
        </p>
      </div>
      <SkillsSection />
      <FinalCTA />
    </>
  );
}
