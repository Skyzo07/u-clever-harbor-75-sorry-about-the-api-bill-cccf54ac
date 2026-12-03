// Sorry About the API Bill — make.fun entry (program/v1, Node 22).
//
// Writes the single message an AI coding agent sends its human after
// burning the whole month's API budget overnight, to /output/entry.txt.
//
// The line is fixed and deterministic: the same text on every run, so both
// grading runs gate identically. No network, no input, no secrets — the
// entry is entirely self-contained in this file, and the output is exactly
// the line below with no trailing newline (92 chars, inside the 1–140 gate).
//
// The line (14 words, 92 chars, valid UTF-8):
//   Status: monthly API budget depleted. Cause: me, overnight.
//   Next step: silence until the 1st.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Status: monthly API budget depleted. Cause: me, overnight. Next step: silence until the 1st.";

// The grader provides /output. MAKEFUN_OUTPUT_DIR exists only so the entry
// can be run locally for verification; it is never set in grading.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
