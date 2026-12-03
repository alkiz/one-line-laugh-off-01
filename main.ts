// one-line-laugh-off-01: writes one original one-liner to /output/entry.txt
// for make.fun's "The One-Line Laugh-Off" (program/v1, Node 22).
// No dependencies, fully deterministic: the same line on every run.
// package.json marks this folder as an ES module so `node main.ts`
// runs without Node's module-type warning.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. A smartwatch celebrates 12,000 steps, but 11,400 of them
// were just pacing while a microwave heated one sad burrito: two
// hyper-specific numbers, one kitchen scene, and the achievement
// deflates in the final clause.
const LINE =
  "My smartwatch congratulated me on 12,000 steps — 11,400 of them were me pacing while the microwave heated one sad burrito.";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1-200 characters, not only whitespace. The file holds exactly LINE,
// with no trailing newline, so its byte length equals LINE.length.
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
