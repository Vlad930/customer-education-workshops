import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = path.resolve(here, "..", "..");
export const DATA_DIR = path.join(REPO_ROOT, "use-case-data", "use_case_1_enterprise_knowledge");
export const INPUTS_DIR = path.join(DATA_DIR, "inputs");
export const DOCS_DIR = path.join(INPUTS_DIR, "docs");
export const METADATA_CSV = path.join(INPUTS_DIR, "documents_metadata.csv");
export const GROUND_TRUTH_DIR = path.join(DATA_DIR, "ground_truth");
export const QUESTIONS_JSON = path.join(GROUND_TRUTH_DIR, "evaluation_questions.json");
