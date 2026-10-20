# Skillora Hero Particle Drift Integration

- Added `src/components/ui/particle-drift.tsx` from the supplied component code (demo wrapper excluded).
- Updated the actual `/` route's `Hero` component in `src/components/skillora/sections.tsx` to render ParticleDrift as a background layer.
- Removed the static hero image from the hero section so the particle animation is the active background.
- Added responsive-safe background positioning in `src/styles.css`.
- The existing Skillora hero copy, CTA buttons, preview cards, trust band, and all other routes/sections are preserved.

## Run
1. Copy your local `.env.local` into this project if required by your setup.
2. Run `npm ci`
3. Run `npm run dev`

The uploaded archive's bundled dependencies could not be used for a build check in this Linux environment because its Rolldown native binding was missing. Run the project build in your normal development environment to confirm there are no environment-specific issues.
