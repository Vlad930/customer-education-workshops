import type { Answer, SearchResult } from "./types.ts";

// Owner: Answering. Answer only from the given results; every claim cites a doc_id; otherwise not_found.
export async function answer(_question: string, _results: SearchResult[]): Promise<Answer> {
  return { status: "not_found", answer: "not found", citations: [], conflicts: [] };
}
