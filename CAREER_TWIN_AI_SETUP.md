# Skillora AI Career Twin setup

The AI Career Twin uses Google's Gemini API from a TanStack Start server function. The API key is read only on the server and is never placed in a `VITE_` variable.

## Configure the AI provider

1. Create a Gemini API key in Google AI Studio for your project.
2. In the `Skillora` project root, create or update `.env` (or the server environment file your deployment uses):

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Stop and restart the development server after changing the environment.
4. Open **Careers → AI Career Twin**, choose a target role, upload a readable text-based PDF resume (up to 10 MB), and generate the report.

## What data is combined

- Current signed-in learner profile skill interests.
- Projects stored by the Skills page in browser storage.
- Placement Prep practice attempts and topic statistics stored in browser storage.
- Resume text and any extra assessment context entered into the Career Twin form.

Placement Prep history is read from the existing `skillora-placement-practice-v1` browser-storage record. Portfolio entries are self-reported and are not independently verified. If a section is empty, the AI prompt explicitly marks that evidence as unavailable instead of inventing it.

## Privacy and limits

- The PDF is parsed in your browser; the extracted resume text and selected evidence are sent to Google's Gemini API only when you click Generate AI career analysis. Do not paste sensitive details that are not needed.
- The API key must stay in the server environment; never rename it to `VITE_GEMINI_API_KEY` or hard-code it in frontend code.
- The report is AI-generated guidance, not a hiring prediction or verified credential.
- Skill-gap analysis is refreshed when the user generates a new report after changing their evidence. It does not continuously call the AI in the background.
- Live job vacancies and automatic job applications are not part of this integration.


## Resume PDF support

The Career Twin now accepts PDF uploads rather than asking users to paste resume text. It extracts selectable text locally using `pdfjs-dist`, limits uploads to 10 MB and 35 pages, and rejects PDFs with too little extracted text. Scanned-image PDFs require OCR, which is not included; use a text-based/exported PDF for now. The original PDF file is not uploaded to the server.


## Troubleshooting when analysis fails

- Ensure `GEMINI_API_KEY=...` is in the `.env` file at the same level as `package.json` and `vite.config.ts` (the `Skillora` project root).
- Do not add a `VITE_` prefix.
- Stop the running dev server with Ctrl+C and run `npm run dev` again after changing `.env`.
- The server now returns a more specific Gemini API error (for example invalid key, unavailable model, or quota limit) instead of a generic connection message. Check the terminal for a short provider diagnostic if the page still errors.
- Verify the key is enabled for Gemini API in Google AI Studio and check Usage / Rate Limit. Never paste the secret key into chat or commit `.env` to Git.


## Gemini model update

Career Twin calls `models/gemini-3.8-flash:generateContent`. If Google retires or restricts this model for your account, check the current model list for your API key in Google AI Studio and update the model identifier in `src/server/career-twin.ts`. The error message includes the provider's diagnostic so model retirement/access issues are easier to identify.
