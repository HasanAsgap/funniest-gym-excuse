// funniest-gym-excuse v6 — copies entry.txt to the make.fun output dir.
// Node 22, stdlib only. Byte-for-byte copy; validates the 1-200 char gate.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const entry = readFileSync("entry.txt", "utf8");
if (entry.length < 1 || entry.length > 200) {
  console.error(`entry.txt must be 1-200 characters, got ${entry.length}`);
  process.exit(1);
}
if (entry.trim().length === 0) {
  console.error("entry.txt must not be empty or whitespace only");
  process.exit(1);
}
if (entry.replace(/\n$/, "").includes("\n")) {
  console.error("entry.txt must be exactly one line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
