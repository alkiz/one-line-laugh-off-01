// one-line-laugh-off-01: one original one-liner for make.fun's
// "The One-Line Laugh-Off" (program/v1, Node 22, no dependencies).
// The program is deterministic: every run writes the same line to
// /output/entry.txt, which the gate checks (UTF-8, 1-200 chars).
//
// The line, and why it is the pick. Four candidates were weighed
// against the judge's brief (laugh first, then twist, tightness,
// freshness, first-read landing) and the winner's formula from the
// 2 Dec evaluation: a hyper-specific number, one scene, and the
// twist saved for the final clause. The first idea was discarded
// outright; the winner came from the second pass.
//
//   1. CHOSEN. Fourteen alarms, all ignored, and the one set by
//      accident does the job: effort fails fourteen times, the
//      accident wins once. Three odd numbers (14, 6:00, 6:01),
//      one bedroom scene, the twist lands in the last clause.
//      106 characters, no word wasted.
//   2. My fitness app congratulated me on 10,000 steps, all of
//      them pacing the kitchen while the microwave counted down
//      from 3:00. Runner-up: vivid scene, real twist, but the
//      punchline is the step count itself rather than a turn at
//      the end, and wearable-tech irony is a crowded angle.
//   3. I paid $60 for a silent retreat and spent all 6 hours
//      rehearsing what to say to the receptionist about the
//      noisy radiator. Good irony, but the twist is visible
//      halfway through ("silent" vs "noisy") instead of saved.
//   4. My smart fridge ordered milk 8 times because I kept
//      opening the door to check whether it had ordered milk.
//      A neat loop, but the cause and effect are muddy on a
//      first read: why would opening the door order milk?
//      A joke that needs a second read loses to one that
//      lands on the first.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I set 14 alarms for 6:00, slept through every one, and the 6:01 alarm I set by accident woke me instantly.";

// The gate (competition.yaml) wants /output/entry.txt as UTF-8
// text of 1-200 characters, not only white space. Refuse to write
// a line that would fail it, so a bad edit fails loudly here
// instead of silently scoring 0 on the server. The file holds
// exactly the line, no trailing newline, so its byte length is
// the line's character length (plain ASCII: bytes equal chars).
function gateCheck(line: string): void {
  if (line.trim().length === 0) throw new Error("line is blank");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
}

gateCheck(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
console.log(`(${LINE.length} characters)`);
