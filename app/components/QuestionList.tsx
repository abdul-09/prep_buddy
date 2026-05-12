import type { InterviewQuestion, QuestionCategory } from "@/lib/types";

interface Props {
  questions: InterviewQuestion[];
}


const categoryStyles: Record<QuestionCategory, string> = {
  Technical: "border-accent/40 bg-accentSoft text-accent",
  Behavioral: "border-amber-300 bg-amber-50 text-amber-800",
  Situational: "border-sky-300 bg-sky-50 text-sky-800",
  "Culture Fit": "border-rose-300 bg-rose-50 text-rose-800",
};

export default function QuestionList({ questions }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        questions generated.
      </p>
      <ol className="space-y-4">
        {questions.map((q, i) => (
          <li key={i} className="card">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-xs text-muted">Q{i + 1}</span>
              <span
                className={`pill ${
                  categoryStyles[q.category] ?? "border-line bg-paper text-muted"
                }`}
              >
                {q.category}
              </span>
            </div>

            <p className="text-xl font-bold text-accent mb-3">
              {q.question}
            </p>

            <div className="text-sm space-y-2">
              <p>
                <span className="text-yellow-300">Common follow up question: </span>
                <span className="text-ink/60">{q.followUp}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
