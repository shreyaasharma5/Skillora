# Skillora Shiny Button UI

The supplied ShinyButton design has been adapted for Skillora's Vite + React setup.

- `src/components/ui/shiny-button.tsx` exports a reusable `ShinyButton` component.
- `src/components/ui/button.tsx` applies the shiny treatment to shared primary, outline, and secondary buttons.
- `src/styles.css` contains the reusable animated gradient-border styles and applies the same treatment to major Jobs, Placement Prep, auth, and lesson actions.
- Tabs, quiz navigation, dropdowns, and large feature-card controls retain their own layout to avoid turning every interface control into a pill CTA.

The styling uses CSS in `src/styles.css`; it does not use Next.js-only `style jsx`.
