# Demo script (Milestone 3)

About 5 minutes. Use questions from the frozen demo set in `eval/demo-set.json`. Expected answers are in `ground_truth/evaluation_questions.json`. Check each one against the live output before the demo.

## Setup (before the audience arrives)

```bash
cd knowledge-hub
node src/cli.ts ingest        # confirm "80 documents" and the chunk count
node src/cli.ts eval          # have the latest report ready to show
```

## 1. The problem (30 seconds)

"Thousands of documents, hours lost searching. We built an assistant that answers with a citation for every claim, and says 'not found' when the answer isn't there."

## 2. A simple lookup (Q-001)

Ask: *What clock times define the required core block for employees without an approved exception?*

Expect: **10:00 to 15:00 Marrowick Time**, citing DOC-001.
Point out: the 08:00 to 18:00 standard day is nearby, and it still picks the right one.

## 3. A multi-document answer (Q-015)

Ask: *What is the annual pre-discount list-price value of the Harrow Creek Water renewal that starts 1 June 2026?*

Expect: **$161,280** (210 seats x $64 x 12), citing DOC-039 and DOC-040.
Point out: two documents, one calculation, both cited.

## 4. An outdated document (Q-023)

Ask: *As of 8 December 2026, how many paid-time-off hours may an employee carry into the next year?*

Expect: **16 hours**, from the newer standard (v4.0, 2026-09-02) that supersedes the older one (40 hours). Cites DOC-036 and names DOC-014 as superseded.
Point out: it uses the newest version and says why.

## 5. A real conflict (Q-025)

Ask: *What lodging cap applies when an implementation consultant stays more than 90 minutes from the nearer office?*

Expect: status **conflict**. It cites DOC-028 (Finance) and DOC-048 (Implementation) and does not pick a winner.
Point out: the system flags the disagreement and sends the reader back to people who can decide.

## 6. "Not found" (Q-026)

Ask: *What is the employer 401(k) match?*

Expect: **not found**, with no citations and no guess.
Point out: this is what stops it fabricating.

## 7. Results (1 minute)

Show the eval report: pass rate overall and by category, and citation accuracy. State the demo-set result (target: at least 10 of 12).

## 8. The reusable pattern (30 seconds)

Show `.cursor/rules/knowledge-hub.mdc` and the chunk and answer formats in `ARCHITECTURE.md`. "To use a new corpus: point ingest at it, keep the rules, re-run eval."

## If something fails live

- A wrong answer: show the cited source and say what the eval report shows.
- The CLI or model errors: show the last saved eval report.
- Offer a question from the audience, and say you'll be checking its citation live.
