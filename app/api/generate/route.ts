import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { buildPrompt } from "@/lib/prompt";
import type {
  ApiError,
  GenerateRequest,
  GenerateResponse,
  InterviewQuestion,
} from "@/lib/types";

// Force this route to run on the Node.js runtime (the Gemini SDK is happiest there).
export const runtime = "nodejs";

const VALID_SENIORITY = ["Junior", "Mid-level", "Senior", "Lead"] as const;
const MAX_QUESTIONS = 10;
const MIN_QUESTIONS = 1;

export async function POST(req: Request) {
  // 1. Parse + validate input. Cheap to do, prevents wasted API calls.
  let body: Partial<GenerateRequest>;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON in request body.", 400);
  }

  const jobTitle = (body.jobTitle ?? "").trim();
  const seniority = body.seniority;

  if (!jobTitle) {
    return jsonError("Job title is required.", 400);
  }
  if (!seniority || !VALID_SENIORITY.includes(seniority)) {
    return jsonError("Seniority must be Junior, Mid-level, Senior, or Lead.", 400);
  }

  // 2. Make sure the server is actually configured. Catches the most common
  //    deploy mistake (forgot to add the env var on Vercel).
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set.");
    return jsonError(
      "Server is missing GEMINI_API_KEY. Add it to your environment variables.",
      500
    );
  }

  // 3. Call Gemini.
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        // Asking for JSON output natively is way more reliable than
        // begging the model in the prompt and then parsing markdown fences.
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const prompt = buildPrompt({ jobTitle, seniority});
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // 4. Parse + sanity-check the model output.
    let parsed: { questions?: unknown };
    try {
      parsed = JSON.parse(text);
    } catch {
      console.error("Model returned non-JSON:", text);
      return jsonError("The AI returned an unparseable response. Try again.", 502);
    }

    if (!parsed || !Array.isArray(parsed.questions)) {
      return jsonError("The AI response was missing a questions array.", 502);
    }

    const questions = parsed.questions.filter(isValidQuestion);
    if (questions.length === 0) {
      return jsonError("The AI returned no valid questions. Try again.", 502);
    }

    const payload: GenerateResponse = { questions };
    return NextResponse.json(payload);
  } catch (err) {
    // We don't leak the raw error to the client they don't need stack traces
    // and exposing them is a small but real info leak.
    console.error("Gemini call failed:", err);
    const status = getErrorStatus(err);

    if (status === 503) {
      return jsonError(
        "We're experiencing high demand right now. Give it a moment and try again.",
        503
      );
    }
    return jsonError("Failed to generate questions. Please try again.", 500);
}

function jsonError(message: string, status: number) {
  const body: ApiError = { error: message };
  return NextResponse.json(body, { status });
}

function getErrorStatus(err: unknown): number | undefined {
  if (typeof err !== "object" || err === null) return undefined;
  const obj = err as Record<string, unknown>;
  if (typeof obj.status === "number") return obj.status;
  return undefined;
}

// Narrow runtime check — the model usually behaves but we can't trust it 100%.
function isValidQuestion(q: unknown): q is InterviewQuestion {
  if (typeof q !== "object" || q === null) return false;
  const obj = q as Record<string, unknown>;
  return (
    typeof obj.category === "string" &&
    typeof obj.question === "string" &&
    typeof obj.followUp === "string"
  );
}
}
