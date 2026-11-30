import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
const out = join(outDir, "entry.txt");

const text = readFileSync(src, "utf8");
if (text.length < 1 || text.length > 200) {
  console.error(`entry must be 1-200 characters, got ${text.length}`);
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error("entry must not be empty or whitespace only");
  process.exit(1);
}
if (text.replace(/\n$/, "").includes("\n")) {
  console.error("entry must be exactly one line");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(out, text);
console.log(`wrote ${out} (${text.length} chars)`);
