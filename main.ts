// The Funniest Lazy One-Liner — make.fun entry
// Writes one original joke about being lazy to /output/entry.txt.
// Node 22, stdlib only. No network, no secrets, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I told my gym I'd be back after the holidays — that was three holidays ago, and now they send me birthday cards.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only
// whitespace, and a single line about being lazy.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${chars.length} characters to ${join(outDir, "entry.txt")}`);
