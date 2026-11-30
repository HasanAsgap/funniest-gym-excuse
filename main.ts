// The Funniest Gym Excuse — main.ts (Node 22, standard library only).
// Reads the one-line excuse from entry.txt at the repository root and
// writes it verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt, where the gate
// and the judge read it. No network, no clock, no files outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = readFileSync(join(BOT_DIR, 'entry.txt'), 'utf8');

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), text, 'utf8');
