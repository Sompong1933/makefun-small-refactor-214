// Entry for make.fun "Small Refactor, 214 Files, One Line" bounty.
// Writes one commit message (one line, 1-140 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The numbers are the joke: a "small" refactor that touched 214 files,
// changed 9,412 lines, was reviewed by nobody, and was approved by its
// own author. Deadpan understatement, cheerful sign-off, zero admissions.
const ENTRY =
  "Small refactor: 214 files, 9,412 lines changed, 0 reviewers, 1 very confident author. All tests pass (the ones I ran). Ship it! 🚢";

function main() {
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) throw new Error("round-trip verification failed");
  console.log(`wrote ${back.length} chars to ${outPath}`);
  console.log(back);
}

main();
