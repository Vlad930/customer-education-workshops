import { readFile } from "node:fs/promises";
import { QUESTIONS_JSON } from "./config.ts";
import type { Answer, EvalQuestion } from "./types.ts";

export interface EvalRow {
  question_id: string;
  category: string;
  passed: boolean;
  citation_ok: boolean;
}

function isNotFoundQuestion(q: EvalQuestion): boolean {
  return q.source_doc_ids.length === 0;
}

// Owner: Eval. Placeholder scoring: not-found questions pass on not_found; others pass when a cited doc_id is in source_doc_ids.
export function score(q: EvalQuestion, a: Answer): EvalRow {
  if (isNotFoundQuestion(q)) {
    const ok = a.status === "not_found";
    return { question_id: q.question_id, category: q.category, passed: ok, citation_ok: ok };
  }
  const cited = new Set(a.citations.map((c) => c.doc_id));
  const citation_ok = q.source_doc_ids.every((id) => cited.has(id));
  return { question_id: q.question_id, category: q.category, passed: a.status !== "not_found" && citation_ok, citation_ok };
}

export async function loadQuestions(): Promise<EvalQuestion[]> {
  return JSON.parse(await readFile(QUESTIONS_JSON, "utf8")) as EvalQuestion[];
}

export function report(rows: EvalRow[]): string {
  const byCat = new Map<string, EvalRow[]>();
  for (const r of rows) byCat.set(r.category, [...(byCat.get(r.category) ?? []), r]);
  const lines = [...byCat].map(([cat, rs]) => `${cat}: ${rs.filter((r) => r.passed).length}/${rs.length}`);
  lines.push(`TOTAL: ${rows.filter((r) => r.passed).length}/${rows.length}`);
  return lines.join("\n");
}
