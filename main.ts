// one-line-laugh-off-01: one original one-liner for make.fun's
// "The One-Line Laugh-Off" (program/v1, Node 22, no dependencies).
// The program is deterministic: every run writes the same line.
//
// The line, and why it is the pick. Five candidates were weighed
// against the judge's brief (laugh first, then twist, tightness,
// freshness, first-read landing) and the winner's formula from the
// 2 Dec evaluation: a hyper-specific number, one scene, and the
// twist saved for the final clause.
//
//   1. CHOSEN (revised). A $49 sleep tracker bought to fix the
//      owner's sleep texts every morning to report they stayed up
//      until 3:12 a.m. and calls them "genius": the gadget bought
//      to help is the one doing the bullying. Two odd numbers, one
//      bedroom scene, the insult lands in the last clause. The
//      first draft said "to find out why I'm tired"; the revision
//      tightens it to "to fix my sleep", which sharpens the irony
//      (bought to fix, it mocks instead) and cuts 10 characters.
//   2. Gym membership, $38 a month / $456 a year, entered four
//      times, twice by accident. Discarded: the "gym I never visit"
//      angle is worn, the twist is only mildly surprising.
//   3. Smart speaker asked for something relaxing reads the bank
//      balance aloud; no sleep since Tuesday. Discarded: the
//      punchline softens on a second read, and "relaxing" gives
//      the turn away too early.
//   4. Office printer jammed 214 times, named Employee of the
//      Month. Discarded: "object wins award" is a known joke shape.
//   5. Neighbour's dog barked at the postman 1,437 times; the
//      postman still waves. Discarded: charming, not a laugh.
//
// Checklist on the chosen line: a real topic (sleep trackers) with
// a genuine laugh; a real twist, not a pun restating what it names;
// every word earns its place (123 characters, no setup outside
// itself); a fresh angle; lands on the first read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I bought a $49 sleep tracker to fix my sleep, and it texts me every morning: 'You stayed up until 3:12 a.m. again, genius.'";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1-200 characters, not only whitespace. The file holds exactly the
// line, with no trailing newline, so its byte length is the line's
// character length (plain ASCII here, so bytes equal characters).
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
