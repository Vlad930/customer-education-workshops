# Knowledge Hub (Use Case 1)

Grounded Q&A with citations over the synthetic corpus in `use-case-data/use_case_1_enterprise_knowledge/`.
Team plan and owners: `docs/TEAM_PLAN.md`.

## Run

```bash
cd knowledge-hub
node src/cli.ts ingest
node src/cli.ts ask "What is the refund window?"
node src/cli.ts eval
```

Requires Node >= 22.18. `npm install` is only needed for `npm run typecheck`.

## Layout

| File | Owner | Purpose |
|---|---|---|
| `src/ingest.ts` | Petr | Parse docs and metadata into chunks |
| `src/search.ts` | Mert | In-memory index and ranking |
| `src/answer.ts` | Budimir | Grounded answer with citations or `not_found` |
| `src/evaluate.ts` | Darja | Scoring and report for the 30 questions |
| `src/cli.ts`, `.cursor/rules` | Vladimir | CLI and rules |
| `src/types.ts` | everyone | Shared contracts |

The corpus lives on branch `cursor/enterprise-knowledge-corpus-61be` until it is merged into `main`.
