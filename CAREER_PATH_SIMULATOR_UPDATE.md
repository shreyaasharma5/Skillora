# Skillora Career Path Simulator update

## What changed
- Replaced the repetitive Career Readiness Scorecard in Careers with a Career Path Simulator.
- Users can compare up to three paths: Frontend Developer, Software Developer, Data Analyst, and AI/ML Engineer.
- Interest selection affects the ordering and explains interest alignment.
- Existing learner-profile skills are compared against each path's skill list. When no profile skills are available, the UI explicitly says profile data is missing instead of presenting a fabricated match score.
- Each path includes missing skills, a practical starter-project idea, and a button to set that path as the Career Twin target.
- Simulator preferences are saved in localStorage per user and restored on return.
- Resume analysis and the existing portfolio section were not intentionally changed.

## Validation
- TypeScript check reports no errors in the new simulator code.
- The project-wide TypeScript check still reports existing errors in other code, including a PDF.js option in `career-workspace.tsx` and issues in `jobs.tsx` / `career-twin.ts`.
- A full Vite build could not run in this environment because the bundled Rolldown native binary is unavailable. Run `npm install` then `npm run build` locally before replacing the working project.
