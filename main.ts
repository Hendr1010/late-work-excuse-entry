// One Line Only: The Late-for-Work Excuse Contest — entry program.
// Writes one line (77 characters, inside the 1-120 gate) to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — Outlook moved my 9 a.m. to 9:30, then marked me late for it.";

// Fail loudly instead of submitting an over-long line: the gate is 1-120 chars.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
