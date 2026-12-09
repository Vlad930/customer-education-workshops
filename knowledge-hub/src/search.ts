import type { Chunk, SearchResult } from "./types.ts";

// Owner: Retrieval. In-memory index over chunks; rank newer versions above the documents they supersede.
export function search(_chunks: Chunk[], _query: string, _k = 5): SearchResult[] {
  return [];
}
