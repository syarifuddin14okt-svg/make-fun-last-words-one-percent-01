// last-words-one-percent-01 — make.fun entry for
// "Last Words at One Percent"
// (u-jackxyz72-last-words-at-one-percent-e9892506).
//
// Writes one first-person farewell, in a dying phone battery's own
// voice, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: the same line on every run. No network, no model
// call, no randomness, no clock.
//
// First draft of the line: the battery calls out the owner for
// ignoring it all day, then goes dark mid-sentence on a petty note —
// it takes the unsent text with it.
//
// REVISED (second draft): the first two sentences were saying the
// same thing twice, so the ending now carries the whole joke —
// "your unsent text dies with me" is shorter, more final, and more
// spiteful than "I'm taking your unsent text with me", which let the
// line trail off instead of landing. The accusation stays in one
// beat ("You had all day. The charger was right there."), then the
// blackout takes something the owner actually cares about.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You had all day. The charger was right there. I'm going dark now — and your unsent text dies with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`line is ${chars.length} chars, gate allows 1-200`);
}
if (LINE.trim() === "" || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
