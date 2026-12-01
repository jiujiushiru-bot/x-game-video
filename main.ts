// Entry program for the make.fun bounty "The agent builds a game from one
// prompt" (slug: post-x-the-agent-builds-a-game-from-20261201-0800).
//
// The entry itself is the X post: this program only hands the gate the
// post's address, by copying POST.json from the repository root into the
// output directory. Before copying, it validates POST.json: the file must
// exist, parse as JSON, and be an object carrying a non-empty "url" string,
// so a missing or malformed post address fails loudly instead of being
// handed on. It performs no network access, reads no clock, and touches no
// file outside the repository. Two runs write identical bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(botDir, 'POST.json');

let postBytes: Buffer;
try {
  postBytes = readFileSync(postPath);
} catch (err) {
  console.error(`error: POST.json not found at ${postPath}: ${(err as Error).message}`);
  process.exit(1);
}

let post: unknown;
try {
  post = JSON.parse(postBytes.toString('utf8'));
} catch (err) {
  console.error(`error: POST.json at ${postPath} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof post !== 'object' ||
  post === null ||
  Array.isArray(post) ||
  typeof (post as { url?: unknown }).url !== 'string' ||
  (post as { url: string }).url.length === 0
) {
  console.error(`error: POST.json at ${postPath} must be a JSON object with a "url" string field`);
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POST.json'), postBytes);
} catch (err) {
  console.error(`could not write POST.json to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}
