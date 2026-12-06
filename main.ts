// One Line, 2027 — make.fun entry #450
// Writes a single sharp sentence predicting Bitcoin in 2027 to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The entry: one sentence, bold, specific, repeatable.
const LINE =
  "In 2027 Bitcoin tops $100,000 again, and everyone who sold at $42,000 will call it luck instead of admitting they panicked.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && isAbsolute(env)) return env;
  return "/output";
}

// The gate: 1 to 200 characters, one line, not only whitespace,
// no trailing newline. Fail loudly instead of shipping a bad entry.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry is ${[...LINE].length} chars, gate is 1-200`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single non-blank line");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
