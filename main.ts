import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const entry = readFileSync("entry.txt", "utf8");

if (!entry.trim()) {
  console.error("entry.txt is empty or whitespace only");
  process.exit(1);
}
if (entry.length < 1 || entry.length > 200) {
  console.error(`entry must be 1-200 characters, got ${entry.length}`);
  process.exit(1);
}
if (entry.trim().includes("\n")) {
  console.error("entry must be exactly one line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
