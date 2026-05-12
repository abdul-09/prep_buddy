"use client";

import { useState } from "react";
import type { GenerateRequest } from "@/lib/types";

interface Props {
  onSubmit: (data: GenerateRequest) => void;
  isLoading: boolean;
}

const SENIORITY_OPTIONS: GenerateRequest["seniority"][] = [
  "Junior",
  "Mid-level",
  "Senior",
  "Lead",
];

export default function QuestionForm({ onSubmit, isLoading }: Props) {
  const [jobTitle, setJobTitle] = useState("Software Engineer");
  const [seniority, setSeniority] =
    useState<GenerateRequest["seniority"]>("Mid-level");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!jobTitle.trim() || isLoading) return;
    onSubmit({ jobTitle: jobTitle.trim(), seniority });
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <div>
        <label htmlFor="jobTitle" className="block text-sm font-medium mb-1.5">
          Job title
        </label>
        <input
          id="jobTitle"
          type="text"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="e.g. Software Engineer, Product Designer"
          className="input-base"
          required
          maxLength={120}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="seniority" className="block text-sm font-medium mb-1.5">
            Seniority
          </label>
          <select
            id="seniority"
            value={seniority}
            onChange={(e) =>
              setSeniority(e.target.value as GenerateRequest["seniority"])
            }
            className="input-base"
          >
            {SENIORITY_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" disabled={isLoading} className="btn-primary">
        {isLoading ? "Generating…" : "Generate questions"}
      </button>
    </form>
  );
}
