import { ingest } from "./ingest.ts";
import { search } from "./search.ts";
import { answer } from "./answer.ts";
import { loadQuestions, report, score } from "./evaluate.ts";

const [cmd, ...rest] = process.argv.slice(2);

async function ask(question: string) {
  const chunks = await ingest();
  const result = await answer(question, search(chunks, question));
  console.log(JSON.stringify(result, null, 2));
}

async function runEval() {
  const chunks = await ingest();
  const questions = await loadQuestions();
  const rows = [];
  for (const q of questions) {
    rows.push(score(q, await answer(q.question, search(chunks, q.question))));
  }
  console.log(report(rows));
}

switch (cmd) {
  case "ingest": {
    const chunks = await ingest();
    console.log(`${chunks.length} chunks`);
    break;
  }
  case "ask": {
    if (!rest.length) throw new Error('usage: npm run ask -- "your question"');
    await ask(rest.join(" "));
    break;
  }
  case "eval":
    await runEval();
    break;
  default:
    console.log("usage: ingest | ask <question> | eval");
}
