import type { Chunk } from "./types.ts";

// Owner: Ingestion. Read DOCS_DIR and METADATA_CSV, return chunks that keep doc_id, version, supersedes.
export async function ingest(): Promise<Chunk[]> {
  return [];
}
