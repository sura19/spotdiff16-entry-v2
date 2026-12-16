// main.ts — hand-in program for The Lighthouse Keeper's Almanac, v2.
// Eight plates, 88 differences: the harbour plates grew denser,
// the found-ring slimmer, the score pop readable, and the cover
// plate is the dense kitchen shelf, mid-hunt with six still hidden.
// Copies game/ and screenshots/ beside this file into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere)
// and writes dossier.json with the kit's vendored buildDossier.
// Node 22 standard library only; runs twice with identical bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('game/index.html is missing beside main.ts; nothing to hand in');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });

const shotsDir = join(here, 'screenshots');
if (existsSync(shotsDir)) {
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// The gate's caps: only the text cap shapes the dossier bytes; the
// rest refuse an entry the scorer would refuse anyway.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
console.log('almanac v2 handed in: 8 plates, 88 differences, dossier written to ' + outDir);
