// A Dog's One-Line Yelp Review (Node 22, standard library only).
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 143 characters, judged on its own. */
export const SENTENCE =
  "\u2605\u2605\u2605\u2605\u2606 The vet: great belly rubs, terrible snacks, and they keep calling my weigh-in a 'wellness journey' \u2014 I knocked over a plant on principle.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-namduong-dev1809-a-dog-s-one-line-yelp: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
