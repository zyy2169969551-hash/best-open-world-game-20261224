// Emberfall Vale — make.fun entry program (Node 22, standard library only).
//
// The game is this repository's game/ folder: one self-contained
// game/index.html (inline CSS/JS, canvas rendering, WebAudio sound, zero
// network requests and zero external assets). This program hands it in: it
// pre-checks the entry, copies game/ and screenshots/ beside this file to
// /output (or $MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json with buildDossier from the vendored make.fun library.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && ls out
// Play locally:
//   node serve.ts        then open the printed localhost URL
// or just open game/index.html in a desktop browser (file:// works offline).

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const GAME = 'Emberfall Vale';

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse (more than 4 screenshots or
// one over 256 KiB; more than 993 entries in game/ or 48 MiB of game files;
// a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Features the page must actually contain, so a stub page cannot pass:
// a named open world with a quest chain, minimap and procedural audio.
const REQUIRED_MARKERS = ['EMBERFALL VALE', 'QUEST', 'minimap', 'canvas', 'AudioContext', 'requestAnimationFrame'];

/** Own pre-checks, so a broken entry fails here with a plain message instead
 *  of inside the dossier builder: the page exists, is a single offline file
 *  with no external references, carries the game's core features, and the
 *  screenshots are present and sized. */
function precheck(): string[] {
  const problems: string[] = [];
  const indexPath = join(here, 'game', 'index.html');
  if (!existsSync(indexPath)) {
    problems.push('game/index.html is missing');
    return problems;
  }
  const html = statSync(indexPath);
  if (html.size > 1024 * 1024) problems.push(`game/index.html is ${html.size} bytes (max 1 MiB)`);
  const page = readFileSync(indexPath, 'utf8');
  // Offline means offline: no remote scripts, styles, images or fetches.
  const external = page.match(/(?:src|href)\s*=\s*["']https?:\/\/[^"']+/gi) ?? [];
  if (external.length > 0) problems.push(`game/index.html loads ${external.length} external resource(s)`);
  if (/\bfetch\s*\(|XMLHttpRequest|WebSocket/.test(page)) {
    problems.push('game/index.html makes network calls (fetch/XHR/WebSocket)');
  }
  for (const marker of REQUIRED_MARKERS) {
    if (!page.includes(marker)) problems.push(`game/index.html is missing feature marker: ${marker}`);
  }
  const shotsDir = join(here, 'screenshots');
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((n) => /\.(png|jpe?g)$/i.test(n)).sort()
    : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`screenshots/ holds ${shots.length} images (want 3 or 4)`);
  }
  for (const name of shots) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > 262144) problems.push(`screenshots/${name} is ${bytes} bytes (max 262144)`);
    console.log(`  screenshot ${name}: ${bytes} bytes`);
  }
  console.log(`  game/index.html: ${html.size} bytes (single offline file, no external refs)`);
  return problems;
}

console.log(`${GAME}: handing in game/ + screenshots/ -> ${out}`);
const problems = precheck();
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: precheck failed: ${p}`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`${GAME}: dossier.json written (${Buffer.byteLength(dossier)} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: buildDossier refuses this entry: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
console.log(`${GAME}: done. One vale, six quests, one Ash Warden — see you at the beacon.`);
