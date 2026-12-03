// laughoff-01: writes one original one-liner to /output/entry.txt.
// Runtime: Node 22 (the grader runs Node 22). Plain TypeScript, no
// dependencies, fully deterministic — the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one specific scene, two odd numbers, and the twist in
// the final clause. The neighbour's rooster crows at 4:12 every
// morning, so the narrator teaches it some manners — and the apology
// comes in three languages before sunrise.
const LINE =
  "My neighbour's rooster crows at 4:12 every morning, so I taught it some manners — now it says sorry in 3 languages before sunrise.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, a single line, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
// A one-liner should read as one breath, not a paragraph: cap the words too.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 10 || WORDS > 40) {
  throw new Error(`entry line must be 10-40 words, got ${WORDS}`);
}
// The gate counts characters of the file; the file holds exactly LINE,
// no trailing newline, so the file length equals LINE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
