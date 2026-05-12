// Shared types between the API route and the client.
// Keeping these in one file means the contract is in one place.

export type QuestionCategory =
  | "Technical"
  | "Behavioral"
  | "Situational"
  | "Culture Fit";

export interface InterviewQuestion {
  category: QuestionCategory;
  question: string;
  rationale: string;
  followUp: string;
}

export interface GenerateRequest {
  jobTitle: string;
  seniority: "Junior" | "Mid-level" | "Senior" | "Lead";
}

export interface GenerateResponse {
  questions: InterviewQuestion[];
}

export interface ApiError {
  error: string;
}
