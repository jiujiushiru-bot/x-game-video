// Entry program for the make.fun bounty "The agent builds a game from one
// prompt" (slug: post-x-the-agent-builds-a-game-from-20261201-0800).
//
// The entry itself is the X post: this program only hands the gate the
// post's address, by copying POST.json from the repository root into the
// output directory. It performs no network access, reads no clock, and
// touches no file outside the repository. Two runs write identical bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(outputDir, { recursive: true });
  const postJson = readFileSync(join(botDir, 'POST.json'));
  writeFileSync(join(outputDir, 'POST.json'), postJson);
} catch (err) {
  console.error(`could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
