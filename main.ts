// Peanut-lime chilli noodles — entry program for
// "One Pack, One Seriously Upgraded Noodle Bowl".
// Writes the recipe text, verbatim, to /output/entry.txt.
// Node stdlib only; deterministic; no network, no reads outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The recipe: one pack, 10 minutes. Typed fresh for this entry.
const RECIPE = [
  'Peanut-lime chilli noodles — one pack, 10 minutes.',
  '',
  'Broth boost: 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp lime juice, 1/2 tsp sugar. Protein: 1 egg. Veg: 40 g frozen peas, 1 spring onion, sliced. Topping: 1 tsp sesame seeds.',
  '',
  '1. Boil 400 ml water; add noodles and half the seasoning sachet. Cook 2 min, medium-high.',
  '2. Add peas; cook 1 min more. Drain, keeping 4 tbsp cooking water.',
  '3. Off the heat, whisk peanut butter, chilli crisp, lime and sugar with the water until glossy; toss noodles in.',
  '4. Meanwhile boil the egg 6 1/2 min, shock in cold water, peel, halve.',
  '5. Bowl noodles; top with egg, spring onion, sesame.',
  '',
  'Variations: (1) Nut-free: 1 tbsp tahini + 1 tsp rice vinegar instead of peanut butter. (2) Green: 40 g shredded cabbage for the peas, extra lime.',
  'Tips: (1) The 4 tbsp starchy water makes the sauce cling, not pool. (2) Sauce off the heat keeps peanut butter silky, never grainy. (3) Eat at once — noodles drink sauce in minutes; boil the egg first so nothing waits.',
].join('\n');

// The competition gate: /output/entry.txt must be UTF-8 text of 1–1000
// characters, not whitespace only. I check that here and log the verdict
// for the build log; the file is written either way, because a warning
// about content is never a reason to fail the run — the server's sealed
// scorer is the one that decides validity.
function gateVerdict(text: string): string {
  const chars = [...text].length;
  if (text.trim().length === 0) return 'INVALID: whitespace only';
  if (chars < 1 || chars > 1000) return `INVALID: ${chars} chars (gate is 1-1000)`;
  return `VALID: ${chars} chars, ${Buffer.byteLength(text, 'utf8')} bytes`;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, RECIPE, 'utf8');

// Read back and confirm the bytes we wrote are the bytes on disk.
const roundTrip = readFileSync(outPath, 'utf8');
if (roundTrip !== RECIPE) {
  console.error('entry.txt round-trip mismatch');
  process.exit(1);
}

console.log(gateVerdict(RECIPE));
console.log(`wrote ${outPath}: ${[...RECIPE].length} chars, ${Buffer.byteLength(RECIPE, 'utf8')} bytes`);
