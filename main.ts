// Indonesia in One Line — make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes a single original line (at most 280 characters) promoting
// Indonesia to /output/entry.txt, where the sealed gate scorer reads it.
// No network, no secrets, no input files: the line is written here,
// in this repository, by its author.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "Wake in Ubud as mist lifts off emerald rice terraces, surf Uluwatu's turquoise barrels by afternoon, then feast on smoky satay as the sun melts into the Indian Ocean — Indonesia isn't a holiday, it's a feeling you'll spend your life chasing.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("Line must not be only white space");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
