// funniest-gym-excuse v2 — copies entry.txt byte-for-byte to the output dir.
// Node 22, stdlib only.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

const raw = readFileSync(join(botDir, "entry.txt"), "utf8");
const line = raw.replace(/\r?\n$/, "");
// Gate: one tight line only — reject a multi-line entry, not just a long one.
if (line.includes("\n") || line.includes("\r")) {
  console.error("entry.txt must be a single line");
  process.exit(1);
}
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  console.error(`entry.txt must be 1-200 non-blank characters, got ${line.length}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), raw, "utf8");
