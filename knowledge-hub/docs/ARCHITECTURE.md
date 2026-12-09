# Architecture

One-page summary of how the Knowledge Hub works. The decisions come from `PROJECT_PLAN.md` and `TEAM_PLAN.md`. Items marked **to confirm** depend on PRs that are not merged yet.

## Flow

```
inputs/docs/*.md + documents_metadata.csv
        |  ingest (Petr)
        v
   chunks (one per markdown section, with metadata)
        |  search (Mert)
        v
   top-k chunks with scores, newer versions ranked first
        |  answer (Budimir)
        v
   { status, answer, citations, conflicts }
        |  evaluate (Darja)
        v
   pass rate by category + citation accuracy
```

The CLI (`node src/cli.ts ask "<question>"`) runs ingest, search and answer. `eval` runs the full pipeline over the 30 questions. The app reads only `inputs/`. Only the eval code reads `ground_truth/`.

## Data

- 80 Markdown documents about the fictional company Brambleford Relay and its product Kilnline.
- `documents_metadata.csv` gives `doc_id`, title, type, owner, team, date, version and `supersedes` for each document.
- Document types: policy, product spec, meeting notes, FAQ, release notes. The index keeps this `type` and does not invent another taxonomy.

## Chunking

- Split on markdown headings.
- Each chunk carries `chunk_id` (for example `DOC-012#2`), `doc_id`, `section`, `version`, `date`, `supersedes`, `type` and `text`.

## Index and search

- In-memory index, rebuilt at start-up. No hosted vector database. An embedded store (for example SQLite) is only for later if a full run cannot be repeated reliably in process.
- `search(query, k)` returns chunks with a score. When one document `supersedes` another, the newer one ranks above the older one.

## Answers and citations

Every answer has this shape:

```json
{
  "status": "answered | not_found | conflict",
  "answer": "...",
  "citations": [{ "doc_id": "DOC-036", "section": "Carryover", "quote": "..." }],
  "conflicts": ["DOC-036", "DOC-014"]
}
```

- Each claim cites a `doc_id`, a `section` and a short verbatim quote from a retrieved chunk.
- If the retrieved chunks do not support an answer, the status is `not_found` and nothing is guessed.

## Conflicts and outdated documents

- **Marked conflict** (the newer row's `supersedes` points at the older document): answer from the newer document, and name the older one as superseded.
- **Unmarked conflict** (two teams disagree, no `supersedes` link): return status `conflict`, cite both documents, and do not pick a winner.

## Evaluation

- 30 questions: 14 single-document, 8 multi-hop, 3 contradiction, 5 unanswerable (correct answer: not found).
- Scoring is strict: a missing or wrong citation, a guessed fact or a winner picked on the unmarked conflict is a miss.
- A frozen 12-question demo set lives in `eval/demo-set.json` (status "proposed" until Darja freezes it). The target is at least 10 of 12.

## Refresh

The index is a derived artifact. When a document or metadata row changes, re-run ingest from `inputs/`. Nothing is edited by hand.

## Constraints

- Synthetic corpus only. No external or sensitive data and no live web calls.
- Nothing under `ledgerly/` changes.

## To confirm

- Ingest, search and answer are not merged into `main` yet (PR #3, PR #6, and Budimir's branch). Module names and the exact CLI wiring may change when they land.
- Which LLM generates answers, and where its key is stored.
