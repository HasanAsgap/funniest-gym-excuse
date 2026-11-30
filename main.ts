// Funniest Gym Excuse — entry runner (v3).
// Reads entry.txt next to this file and copies it byte-for-byte into
// the make.fun output directory, after checking the contest gate:
// the excuse must be one line of 1-200 characters, never empty and
// never only whitespace.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, "entry.txt"), "utf8");

if (source.length === 0 || source.trim().length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}
if (source.length < 1 || source.length > 200) {
  console.error(`entry must be 1-200 characters, got ${source.length}`);
  process.exit(1);
}
// One line only: a newline anywhere inside the excuse means the
// entry is two lines, which the contest gate rejects.
if (source.includes("\n") || source.includes("\r")) {
  console.error("entry must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), source, "utf8");
console.log(`wrote ${source.length} characters to ${join(outDir, "entry.txt")}`);
