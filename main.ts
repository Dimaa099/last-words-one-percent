// Last Words at One Percent — for make.fun
// Writes the phone battery's last words at 1% to /output/entry.txt and
// validates the competition gate before writing: UTF-8 text, 1-200
// characters, one line, not only whitespace. Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spent my last 1% on this: your screen time today was 9 hours 41 minutes. I died doing the math.";

// Gate validation (mirrors the sealed scorer's checks).
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The output path is overridable for local testing (ENTRY_OUTPUT); the
// grader runs with no such variable, so it always writes /output/entry.txt.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const OUTPUT_DIR = OUTPUT_PATH.slice(0, OUTPUT_PATH.lastIndexOf("/")) || ".";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`wrote ${OUTPUT_PATH} (${LINE.length} chars)`);
