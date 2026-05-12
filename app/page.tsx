"use client";

import { useState } from "react";
import QuestionForm from "./components/QuestionForm";
import QuestionList from "./components/QuestionList";
import Loading from "./components/Loading";
import type {
  ApiError,
  GenerateRequest,
  GenerateResponse,
  InterviewQuestion,
} from "@/lib/types";

// Three discrete UI states is easier to reason about than juggling
// booleans like `loading`, `hasError`, `hasData`, which can lie to each other.
type ViewState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "success"; questions: InterviewQuestion[] };

export default function Home() {
  const [view, setView] = useState<ViewState>({ kind: "idle" });

  async function handleGenerate(input: GenerateRequest) {
    setView({ kind: "loading" });
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as ApiError | null;
        setView({
          kind: "error",
          message: data?.error ?? `Request failed with status ${res.status}.`,
        });
        return;
      }

      const data: GenerateResponse = await res.json();
      setView({ kind: "success", questions: data.questions });
    } catch (err) {
      // Network failure, DNS issue, user offline, etc.
      console.error(err);
      setView({
        kind: "error",
        message: "Network error — check your connection and try again.",
      });
    }
  }

  return (
    <main className="min-h-screen px-5 py-12 sm:py-16">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <p className="text-xs uppercase tracking-[0.18em] text-muted mb-3">
            Prep Buddy
          </p>
          <h1 className="font-display text-5xl sm:text-6xl leading-[0.95] mb-3">
            Interview Prep Queries
            
          </h1>
          <p className="text-muted max-w-md">
            Access open-ended interview questions for any role with common follow up queries.
          </p>
        </header>

        <section className="mb-8">
          <QuestionForm
            onSubmit={handleGenerate}
            isLoading={view.kind === "loading"}
          />
        </section>

        <section>
          {view.kind === "loading" && <Loading />}

          {view.kind === "error" && (
            <div
              role="alert"
              className="card border-rose-300 bg-rose-50 text-rose-900"
            >
              <p className="font-medium mb-1">Something went wrong</p>
              <p className="text-sm">{view.message}</p>
            </div>
          )}

          {view.kind === "success" && <QuestionList questions={view.questions} />}
        </section>

        <footer className="mt-16 pt-6 border-t border-line text-xs text-muted">
          @ 2026 Prep Buddy.
        </footer>
      </div>
    </main>
  );
}
