# Resume Intelligence setup

The Jobs page now extracts text from text-based PDF and DOCX resumes in the browser using `pdfjs-dist` and `mammoth`. Resume text and parsed profile data remain in React memory only and are cleared when the page/session is refreshed or the user removes the resume.

## Install dependencies

Run `npm install` in the project directory. The package manifest includes `pdfjs-dist` and `mammoth`; the lockfile is intentionally omitted so npm can resolve the new dependencies in your environment.

## Current capabilities and limits

- PDF: extracts selectable text. Scanned/image-only PDFs are detected and reported; OCR is not configured.
- DOCX: extracts raw document text.
- Profile extraction and skill-gap matching are rule-based and local. No AI provider is configured in this project, so the interface does not claim that a generative AI model analyzed the resume.
- The current job catalogue is sample/official-careers search guidance, not a verified live vacancy feed. Confirm openings on the linked official employer portal.
- Resume documents are not uploaded to Supabase or saved in localStorage. Removing the resume clears in-memory text, detected profile and analysis.

PDF/DOCX parsing is client-side. If you later add server-side AI analysis or cloud resume storage, implement authenticated user-scoped endpoints, private storage, retention controls, and server-side secrets before enabling those features.
