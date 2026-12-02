// Late Line, Big Laugh — make.fun Mini entry
// Competition: u-adzinsyariif-late-line-big-laugh-5cda898d
// Writes one short, funny excuse for being late to work to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
const MAX_CHARS = 140;

// My entry: a straight-faced excuse with a twist at the end. Three beats:
// a believable setup (GPS reroute), an escalating list (parade, protest),
// then a punch that reframes the whole morning - the goose, the most absurd
// obstacle, was also the quickest part of it.
const ENTRY =
  "My GPS rerouted me through a parade, a protest, and a very confident goose - the goose was the fastest part of my morning.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be 1 to ${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Entry must not contain doubled spaces.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  // On the grader, MAKEFUN_OUTPUT_DIR points at /output; locally fall back
  // to a repo-relative output/ directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname, "output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
