# Skillora Skills & Careers page redesign

## What changed
- Skills page now follows a beginner-friendly sequence: page intro → Find Your Direction career cards → skill learning cards.
- Career path cards remain linked to their existing career guides; skill chips remain linked to existing skill guides.
- Portfolio builder moved from Skills to Careers so project evidence sits beside Career Twin/readiness planning.
- Careers page is now positioned for users who are ready to assess a chosen direction: Career Twin → interactive Career Readiness Scorecard → Portfolio.
- Replaced the duplicated adaptive-roadmap presentation with a role-specific self-check covering fundamentals, practice, project evidence, communication, and application readiness.
- Readiness checkboxes persist in browser storage per user/guest and selected target role. The score is explicitly a self-check, not an AI verdict or hiring prediction.

## Files changed
- `src/routes/skills.tsx`
- `src/routes/careers.tsx`
- `src/components/skillora/sections.tsx`
- `src/components/skillora/career-workspace.tsx`

## Validation
The changes were reviewed structurally, but a full production build was not run in this environment. Run `npm install` and `npm run build` locally before replacing the current project. Keep your existing `.env` / `.env.local` files outside the ZIP and copy them into the project root only if needed.
