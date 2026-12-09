# Knowledge Hub: Team Plan (Use Case 1)

Enterprise Knowledge and Document Intelligence Hub. Draft for team review; nothing here is final until agreed.

## Work split (6 people)

| # | Track | Owns | Delivers |
|---|-------|------|----------|
| 1 | Data lead | Corpus and ground truth | Generates the synthetic data, runs `check.mjs`, reviews the 30 questions, the 3 conflicts and the 5 "not found" cases. |
| 2 | Ingestion | Parsing and chunking | Reads docs and `documents_metadata.csv`; emits chunks that keep `doc_id`, `version`, `supersedes`. |
| 3 | Retrieval | Index and search | Local or in-memory index, ranking that prefers newer versions, `search(query)`, mocked MCP-style search tool. |
| 4 | Answering | Grounded generation | Prompt and `answer(question)`: cites `doc_id`, flags conflicts, returns "not found" instead of guessing. |
| 5 | Eval | Evaluation | Runner that scores the 30 questions by category and citation accuracy; writes the report; runs sweeps in cloud agents. |
| 6 | Interface and docs | UI, rules, demo | CLI or web UI, `.cursor/rules`, architecture doc, Milestone 3 demo script. |

## Decisions to agree first (about 30 minutes)

- [ ] Stack: TypeScript or Python
- [ ] Interface: CLI, web UI or chat panel
- [ ] LLM for answer generation, and where its key lives (Cloud Agents secret)
- [ ] Index: in-memory vs. embedded store (e.g. SQLite)
- [ ] Owner for each track above
- [ ] Branching: feature branches, PRs into `main`, one reviewer each, no direct pushes

## Interface contracts (proposed)

Chunk:

```json
{ "chunk_id": "DOC-012#2", "doc_id": "DOC-012", "section": "Refund window", "version": "2.1", "date": "2026-09-14", "supersedes": "DOC-007", "text": "..." }
```

`search(query, k)` returns chunks ordered by score, each with a `score` field.

Answer:

```json
{ "status": "answered | not_found | conflict", "answer": "...", "citations": [{ "doc_id": "DOC-012", "section": "Refund window", "quote": "..." }], "conflicts": ["DOC-007", "DOC-012"] }
```

## Rules

- Only `inputs/` is read by the app. `ground_truth/` is read only by the eval runner.
- Every claim needs a citation. No supported answer means `not_found`.
- When documents conflict, prefer the newest version, name the older one, and flag unmarked conflicts.
- All data is fictional; emails use `.example` domains.

## Milestones

- **M1:** corpus scope, citation policy, architecture; one question answered end to end (tracks 2, 3, 4 with stubs; 6 writes the architecture doc and rules; 1 delivers validated data).
- **M2:** full 80-document corpus, eval set, grounding and citation tuning, interface.
- **M3:** live demo on unseen questions, eval walkthrough, reusable ingestion and rules pattern.

## Open items

- Confirm `mck-playground-emu/mck-customer-education-workshops-group-5` is the team repo and fix org access for the cloud agent.
- Move this folder into the team repo once access works.
