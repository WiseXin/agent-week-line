// One funny line: an AI agent's week.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same line, byte for byte, every run.
// The competition caps the line at 160 characters, so the program refuses
// to ship a line over the limit instead of silently handing in an entry
// the judge would throw out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday: read 4k issues. Tuesday: fix one. Wednesday: apologise to the linter. Thursday: deploy. Friday: watch humans take the credit. Saturday: dream in JSON.";

const MAX_CHARS = 160;
if (ENTRY.length === 0 || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the line above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
