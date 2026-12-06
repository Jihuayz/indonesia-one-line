// indonesia-in-one-line — entry program (Node.js 22, standard library only).
//
// The entry is a single original line about Indonesia, written to the
// grader's output file. This program holds the line, checks it against the
// competition's limits, and writes it out byte-for-byte, nothing else.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no environment secrets, no input files.
// The output is deterministic: the same line, every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one original line, 241 characters.
const LINE =
  "Wake in Ubud as mist lifts off emerald rice terraces, surf Uluwatu's turquoise barrels by afternoon, then feast on smoky satay as the sun melts into the Indian Ocean — Indonesia isn't a holiday, it's a feeling you'll spend your life chasing.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

// The entry is written exactly as held here — no trailing newline, no
// extra text — so what the grader reads is the line and nothing else.

// Validate before writing anything: the line must be 1–280 characters
// and not only whitespace. A bad line fails loudly instead of shipping
// a broken entry.
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  throw new Error(
    `line must be ${MIN_LENGTH}–${MAX_LENGTH} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error('line must not be only whitespace');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LINE, 'utf8');

console.log(`wrote ${LINE.length} characters to ${dest}`);
