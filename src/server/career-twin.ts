import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const requestSchema = z.object({
  targetRole: z.string().min(2).max(100),
  resumeText: z.string().max(18000).default(""),
  profileSkills: z.array(z.string().max(80)).max(80).default([]),
  projects: z.array(z.object({
    title: z.string().max(120),
    description: z.string().max(600),
    tech: z.string().max(200),
    repo: z.string().max(300),
    demo: z.string().max(300),
  })).max(30).default([]),
  assessmentSummary: z.string().max(6000).default(""),
});

export type CareerTwinReport = {
  profileSummary: string;
  strengths: { title: string; evidence: string; confidence: "high" | "medium" | "low" }[];
  gaps: { skill: string; whyItMatters: string; action: string; priority: "high" | "medium" | "low" }[];
  roleRecommendations: { role: string; fit: "strong" | "promising" | "stretch"; reason: string }[];
  roadmap: { week: string; goal: string; tasks: string[]; successEvidence: string }[];
  resumeFeedback: { area: string; issue: string; improvement: string; priority: "high" | "medium" | "low" }[];
  nextAction: string;
};

export const generateCareerTwinReport = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => requestSchema.parse(input))
  .handler(async ({ data }): Promise<CareerTwinReport> => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Career Twin AI isn't configured. Add GEMINI_API_KEY to the server environment and restart Skillora.");
    }
    if (data.resumeText.trim().length < 80 && data.projects.length === 0 && data.profileSkills.length === 0 && data.assessmentSummary.trim().length === 0) {
      throw new Error("Add resume text, profile skills, a portfolio project or assessment results before generating a report.");
    }
    const prompt = `You are Skillora Career Twin, a careful career coach for students and early-career candidates.
Analyze the supplied evidence for target role "${data.targetRole}". Return ONLY valid JSON matching:
{
"profileSummary": string,
"strengths": [{"title":string,"evidence":string,"confidence":"high"|"medium"|"low"}],
"gaps": [{"skill":string,"whyItMatters":string,"action":string,"priority":"high"|"medium"|"low"}],
"roleRecommendations": [{"role":string,"fit":"strong"|"promising"|"stretch","reason":string}],
"roadmap": [{"week":string,"goal":string,"tasks":string[],"successEvidence":string}],
"resumeFeedback": [{"area":string,"issue":string,"improvement":string,"priority":"high"|"medium"|"low"}],
"nextAction": string
}
Rules: strengths must cite evidence. Never invent qualifications, experience, scores, metrics or projects. Skills not mentioned are "not evidenced", not proof of absence. Explain each recommendation. Keep 3-6 strengths, 3-7 gaps, 3 role recommendations, a practical 4-week roadmap, 3-6 resume improvements. Return JSON only.
STUDENT EVIDENCE:
Target role: ${data.targetRole}
Resume text:
${data.resumeText || "(not provided)"}
Profile skills/interests:
${data.profileSkills.join(", ") || "(not provided)"}
Portfolio projects (user-reported, not independently verified):
${JSON.stringify(data.projects)}
Placement assessment summary:
${data.assessmentSummary || "(no assessment results provided)"}`;
    const GEMINI_MODEL = "gemini-3.8-flash";

const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.25, maxOutputTokens: 6000 },
      }),
    });
    if (!response.ok) {
      const bodyText = await response.text().catch(() => "");
      let providerMessage = "";
      try {
        const parsed = JSON.parse(bodyText) as { error?: { message?: string; status?: string } };
        providerMessage = parsed.error?.message ?? parsed.error?.status ?? "";
      } catch {
        providerMessage = bodyText.slice(0, 240);
      }
      // Log a short diagnostic server-side. Never log the API key or the full request.
      console.error("Gemini Career Twin request failed", {
        status: response.status,
        message: providerMessage.slice(0, 300),
      });
      if (response.status === 401 || response.status === 403) {
        throw new Error("Gemini rejected the API key or project permissions. Check that GEMINI_API_KEY is valid and Gemini API is enabled for its Google project.");
      }
      if (response.status === 429) {
        throw new Error("Gemini rate limit or quota reached. Check Google AI Studio → Usage and rate limits, then try again later.");
      }
      if ((response.status === 400 || response.status === 404) && /model|not found|unsupported|no longer available/i.test(providerMessage)) {
        throw new Error("The configured Gemini model isn't available for this API key. Update the model name to a currently supported Gemini model in src/server/career-twin.ts.");
      }
      if (response.status === 400 && /API key|key not valid/i.test(providerMessage)) {
        throw new Error("The Gemini API key is invalid. Copy a valid key from Google AI Studio into GEMINI_API_KEY and restart the server.");
      }
      throw new Error(`Gemini API error (${response.status})${providerMessage ? `: ${providerMessage.slice(0, 220)}` : ". Check server connectivity and API configuration."}`);
    }
    const payload = await response.json() as { candidates?: { content?: { parts?: { text?: string }[] }[] }[] };
    const raw = payload.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("") ?? "";
    if (!raw.trim()) {
      throw new Error("Gemini returned an empty response. Try again, or shorten the resume and assessment context.");
    }
    let report: unknown;
    try { report = JSON.parse(raw); } catch { throw new Error("The AI response could not be read. Please generate the report again."); }
    return z.object({
      profileSummary: z.string(),
      strengths: z.array(z.object({ title: z.string(), evidence: z.string(), confidence: z.enum(["high","medium","low"]) })),
      gaps: z.array(z.object({ skill: z.string(), whyItMatters: z.string(), action: z.string(), priority: z.enum(["high","medium","low"]) })),
      roleRecommendations: z.array(z.object({ role: z.string(), fit: z.enum(["strong","promising","stretch"]), reason: z.string() })),
      roadmap: z.array(z.object({ week: z.string(), goal: z.string(), tasks: z.array(z.string()), successEvidence: z.string() })),
      resumeFeedback: z.array(z.object({ area: z.string(), issue: z.string(), improvement: z.string(), priority: z.enum(["high","medium","low"]) })),
      nextAction: z.string(),
    }).parse(report);
  });
