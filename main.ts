import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const entry = readFileSync("entry.txt", "utf8");

if (entry.trim().length === 0) {
  console.error("entry.txt is empty or whitespace only");
  process.exit(1);
}
if (entry.length < 1 || entry.length > 200) {
  console.error("entry.txt must be 1-200 characters, got " + entry.length);
  process.exit(1);
}
if (entry.includes("\n") || entry.includes("\r")) {
  console.error("entry.txt must be exactly one line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
console.log("wrote entry.txt (" + entry.length + " chars) to " + outDir);
