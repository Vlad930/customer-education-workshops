# Knowledge Hub: Team Plan (Use Case 1)

Enterprise Knowledge and Document Intelligence Hub. Draft for team review; nothing here is final until agreed.

## Work split (6 people)

| # | Track | Owner | Owns | Delivers |
|---|-------|-------|------|----------|
| 1 | Data lead | Andres | Corpus and ground truth | Generates the synthetic data, runs `check.mjs`, reviews the 30 questions, the 3 conflicts and the 5 "not found" cases. |
| 2 | Ingestion | Petr | Parsing and chunking | Reads docs and `documents_metadata.csv`; emits chunks that keep `doc_id`, `version`, `supersedes`. |
| 3 | Retrieval | Mert | Index and search | Local or in-memory index, ranking that prefers newer versions, `search(query)`, mocked MCP-style search tool. |
| 4 | Answering | Budimir | Grounded generation | Prompt and `answer(question)`: cites `doc_id`, flags conflicts, returns "not found" instead of guessing. |
| 5 | Eval | Darja | Evaluation | Runner that scores the 30 questions by category and citation accuracy; writes the report; runs sweeps in cloud agents. |
| 6 | Interface and docs | Vladimir | UI, rules, demo | CLI or web UI, `.cursor/rules`, architecture doc, Milestone 3 demo script. |

## Decisions to agree first (about 30 minutes)

- [x] Stack: TypeScript (default; change only if the team objects)
- [x] Interface: CLI first, web UI later if time allows
- [ ] LLM for answer generation, and where its key lives (Cloud Agents secret)
- [x] Index: in-memory first; embedded store (e.g. SQLite) only if needed
- [x] Owner for each track above
- [x] Branching: feature branches, PRs into `main`, one reviewer each, no direct pushes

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

## First tasks (next 60 to 90 minutes)

- **Andres:** open the corpus PR into `main` (branch `cursor/enterprise-knowledge-corpus-61be`), run `check.mjs`, post the result.
- **Petr:** read the docs and `documents_metadata.csv`; output chunks with `doc_id`, `version`, `supersedes`.
- **Mert:** build `search(query, k)` over the chunks, in memory, preferring newer versions.
- **Budimir:** write the grounded-answer prompt and `answer()`; cite a `doc_id` or return `not_found`.
- **Darja:** load the 30 questions and score them; report pass rate by category, even with a dummy answerer.
- **Vladimir:** repo skeleton, `.cursor/rules`, a simple CLI; coordinate and unblock.

Check-in after about 90 minutes. Post what you have, even if rough. Anyone blocked posts in the channel.
