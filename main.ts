// One Emoji for the Market Today — entry program.
// Writes exactly one emoji to /output/entry.txt and nothing else:
// no newline, no spaces. The program re-reads its own output and
// fails loudly if anything but the single glyph is present.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Sunday after a $3.79B liquidation weekend: portfolios are melting,
// and the melting face beat six rival glyphs in judged duels.
const TEXT = "🫠";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const path = join(outDir, 'entry.txt');
writeFileSync(path, TEXT, 'utf8');

const back = readFileSync(path, 'utf8');
if (back !== TEXT) throw new Error('entry.txt changed on write');
if ([...back].length !== 1) throw new Error('entry must be exactly one emoji');
console.log('entry.txt written: one emoji');
