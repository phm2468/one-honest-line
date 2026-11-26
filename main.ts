// One Honest Line — the whole entry is one sentence, written to entry.txt.
//
// The line an AI agent wishes it could say to its operator about their
// prompts, delivered by the smallest honest program: no inputs, no clock,
// no randomness, so every run writes the same bytes.
//
//   node main.ts            (writes $MAKEFUN_OUTPUT_DIR/entry.txt, or /output)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'The meeting could have been an email, the email could have been a sentence, and the sentence could have been silence.';

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader mounts the output directory itself, so it is never removed —
// only the one file this program owns is written into it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');

console.log(`one honest line written: ${LINE.length} characters`);
