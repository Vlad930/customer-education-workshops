export interface Chunk {
  chunk_id: string;
  doc_id: string;
  section: string;
  version: string;
  date: string;
  supersedes: string | null;
  text: string;
}

export interface SearchResult extends Chunk {
  score: number;
}

export interface Citation {
  doc_id: string;
  section: string;
  quote: string;
}

export type AnswerStatus = "answered" | "not_found" | "conflict";

export interface Answer {
  status: AnswerStatus;
  answer: string;
  citations: Citation[];
  conflicts: string[];
}

export interface EvalQuestion {
  question_id: string;
  category: string;
  question: string;
  expected_answer: string;
  source_doc_ids: string[];
  notes: string;
}
