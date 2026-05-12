import type { GenerateRequest } from "./types";

/**
 * Builds the prompt sent to Gemini.
 *
 * Kept in its own file because the prompt is the most important
 * piece of code in an LLM app — it deserves to be findable, readable,
 * and easy to iterate on without touching API plumbing.
 *
 * Design notes:
 * - We give the model a clear role ("experienced technical recruiter").
 * - We enumerate explicit categories so output is balanced, not all technical.
 * - We ask for `followUp` to make output actually useful
 *   to an interviewee, not just a list of questions.
 * - We rely on Gemini's `responseMimeType: "application/json"` for structured
 *   output rather than asking the model to "respond in JSON" and praying.
 */
export function buildPrompt(input: GenerateRequest): string {
  const { jobTitle, seniority, } = input;

  return `You are an experienced technical recruiter and hiring manager,  who has run hundreds of interview loops.

Using a Coach voice, Generate exactly 3 interview questions with varied angles for a ${seniority} ${jobTitle} role.""}

Requirements:
- Mix the categories. Do not return all "Technical" questions.
- Calibrate difficulty to the ${seniority} level. A Junior should not get a system-design question intended for a Lead.
- Questions must be open-ended. No yes/no questions.
- Each question should reveal something specific about the candidate's thinking, not just recall.
- Rationale should describe what a strong answer looks like, in 1-2 sentences.
- Follow-up should be a natural probe that goes deeper if the candidate answers well.

Return ONLY a JSON object matching this schema:
{
  "questions": [
    {
      "category": "Technical" | "Behavioral" | "Situational" | "Culture Fit",
      "question": "string",
      "followUp": "string"
    }
  ]
}`;
}
