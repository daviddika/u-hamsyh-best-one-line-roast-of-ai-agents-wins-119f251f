// Best One-Line Roast of AI Agents Wins — make.fun entry.
//
// Writes one single-sentence roast of overhyped AI agents to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The 'fully autonomous' AI agent finished its 47-step plan flawlessly, just as soon as a human clicked 'continue' 47 times.";

// The gate: UTF-8 text of 1 to 160 characters, not only whitespace,
// a single sentence on a single line. The roast targets the hype
// around "autonomous" agents, not chatbots in general.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
