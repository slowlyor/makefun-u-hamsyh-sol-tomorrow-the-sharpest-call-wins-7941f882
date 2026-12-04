// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
// Deterministic, standard library only, no network.
// Writes exactly one file: /output/entry.txt
// The call is a fixed, authored text: a concrete forecast for tomorrow's
// SOL price, a market thesis with a real driver, and a checkable
// invalidation level. It is baked into the program so every run produces
// the identical entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $63-$66: the Dec 3 spike to $71.50 was sold into " +
  "$6.5B of capitulation volume and sellers are now defending $70, so the " +
  "bounce fades and the downtrend resumes. A daily close above $71.50 " +
  "invalidates this call.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: the entry must be 1-300 UTF-8 characters, not only whitespace,
  // and read as one or two sentences.
  const length = [...ENTRY].length;
  if (length < 1 || length > 300 || ENTRY.trim().length === 0) {
    throw new Error(`entry length ${length} is outside 1-300 characters`);
  }
  // Split only on sentence-ending punctuation followed by whitespace or
  // end of string, so decimals like $71.50 and $6.5B are not miscounted.
  const sentences = ENTRY.split(/[.!?]+(?=\s|$)/).filter(
    (s) => s.trim().length > 0,
  );
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`entry has ${sentences.length} sentences, expected 1-2`);
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
}

main();
