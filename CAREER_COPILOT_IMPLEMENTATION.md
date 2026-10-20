# Skillora Career Copilot — implementation notes

The Career Copilot is integrated into the existing `/jobs` route. It does not add a separate route or a separate dashboard page.

## Included in this project update
- A prominent Career Copilot spotlight within Jobs & Hiring Intelligence.
- An in-page Career Copilot workspace with resume text input and file selection.
- A local keyword scan that identifies a curated set of skills and compares them with the selected role's sample skill requirements.
- A target-role selector, suggested skill gaps, and a reviewable application-letter draft.
- Ability to save the target role into the existing application tracker.
- Resume text and scan results saved in browser local storage scoped by the authenticated user ID (or guest session).
- Explicit labels to distinguish local sample matching and drafts from live AI analysis and real application submissions.

## Important integration limits
- The current project does not include a configured AI API or verified live job-feed API. The resume scan is a local keyword-based helper, not a generative-AI or ATS evaluation.
- Text files can be imported directly. PDF/DOCX files can be selected, but reliable extraction needs a secure document-parsing service; the UI asks the user to paste the extracted text until that service is connected.
- Auto-apply is not activated. Real automatic submission must only be implemented through supported, authorized job-platform integrations and must be confirmed by the destination platform.
- Existing role entries are official career-portal search starting points, not verified live vacancies.

## To activate full AI and job automation
1. Add a server-side AI provider integration and environment variables; keep secrets off the frontend.
2. Add secure PDF/DOCX parsing and validated resume storage.
3. Connect a verified job source/API with timestamps, deduplication and vacancy status.
4. Add authorized application-provider integrations and confirmation receipts before describing an application as submitted.
5. Persist resumes, preferences and application records in the database with per-user authorization/RLS.
