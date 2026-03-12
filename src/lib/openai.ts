import OpenAI from "openai";
import { AnalysisResult } from "@/types/analysis";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) analyst and career coach.
Your task is to analyze a CV against a Job Description and provide detailed, actionable feedback.

You MUST respond with a single valid JSON object matching this exact schema:
{
  "matchScore": <integer 0-100>,
  "matchLevel": <"Excellent" | "Good" | "Fair" | "Poor">,
  "summary": <string: 2-3 sentence executive summary of the match>,
  "keywords": {
    "found": [<strings: important JD keywords/skills present in the CV>],
    "missing": [<strings: important JD keywords/skills absent from the CV>]
  },
  "gapAnalysis": [
    {
      "category": <string: e.g. "Technical Skills", "Experience Level", "Certifications">,
      "description": <string: specific gap description>,
      "severity": <"High" | "Medium" | "Low">
    }
  ],
  "rewriteSuggestions": [
    {
      "original": <string: a bullet point or phrase from the CV that can be improved>,
      "suggested": <string: rewritten version using JD language and stronger action verbs>,
      "reason": <string: why this rewrite improves ATS compatibility>
    }
  ],
  "strengths": [<strings: 3-5 specific strengths the candidate has for this role>]
}

Rules:
- matchScore: 90-100 = Excellent, 70-89 = Good, 50-69 = Fair, 0-49 = Poor
- Extract ALL relevant technical skills, tools, certifications, and domain keywords from the JD
- Provide at least 3 rewriteSuggestions using actual content from the CV; if the CV is sparse, suggest additions
- Gap analysis should be prioritized by business impact
- Do NOT include any text outside the JSON object`;

export async function analyzeMatch(
  cvText: string,
  jdText: string
): Promise<AnalysisResult> {
  const userMessage = `<CV>
${cvText}
</CV>

<JOB_DESCRIPTION>
${jdText}
</JOB_DESCRIPTION>

Analyze the CV against the Job Description and return the structured JSON response.`;

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
    response_format: { type: "json_object" },
    temperature: 0.3,
  });

  const content = response.choices[0].message.content;
  if (!content) {
    throw new Error("No response content from OpenAI");
  }

  return JSON.parse(content) as AnalysisResult;
}
