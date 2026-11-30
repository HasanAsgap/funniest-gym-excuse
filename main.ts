// The Funniest Gym Excuse — main.ts (Node 22, standard library only).
// Reads the one-line excuse from entry.txt at the repository root and
// writes it verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt, where the gate
// and the judge read it. No network, no clock, no files outside the repo.
//
// Gate validation (added in revision 2): the excuse must be a single
// non-empty line of 1-200 characters. If entry.txt is empty, only
// whitespace, or longer than 200 characters, the program refuses with
// a non-zero exit instead of silently shipping an invalid entry.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = readFileSync(join(BOT_DIR, 'entry.txt'), 'utf8');
const line = text.replace(/\r?\n$/, '');

if (line.trim().length === 0) {
  console.error('entry.txt is empty or whitespace-only');
  process.exit(1);
}
if (line.length > 200) {
  console.error(`entry.txt is ${line.length} characters, over the 200-character gate`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), text, 'utf8');
