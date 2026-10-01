// Zeilen zaehlen fuer docs/STATUS.html → research/healthcheck/data/zeilen.json
//
//   node docs/status/zeilen.mjs
//
// Eigener Code und Doku nur aus eingecheckten Dateien (git ls-files) — sonst
// zaehlt man dist/ und node_modules mit. Bibliotheken getrennt aus node_modules,
// MIT deren dist/ (dort liegt ihr Code). Owner-Vorgabe: beide Zahlen zeigen,
// ehrlich beschriftet (eigen · gesamt inkl. Bibliotheken) plus Doku.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CODE = new Set(['.ts', '.tsx', '.astro', '.js', '.mjs', '.cjs', '.css', '.jsx']);
const DOKU = new Set(['.md']);
const zeilen = (f) => { try { const t = readFileSync(f, 'utf8'); return t ? t.split('\n').length - (t.endsWith('\n') ? 1 : 0) : 0; } catch { return 0; } };

const dateien = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
let code = 0, codeDateien = 0, doku = 0, dokuDateien = 0;
for (const f of dateien) {
  const e = extname(f);
  if (CODE.has(e) && !f.startsWith('docs/')) { code += zeilen(join(ROOT, f)); codeDateien++; }
  else if (DOKU.has(e)) { doku += zeilen(join(ROOT, f)); dokuDateien++; }
}

let bib = 0, bibDateien = 0;
(function lauf(d) {
  let eintraege; try { eintraege = readdirSync(d, { withFileTypes: true }); } catch { return; }
  for (const e of eintraege) {
    const p = join(d, e.name);
    if (e.isSymbolicLink()) continue; // .bin-Verknuepfungen nicht doppelt zaehlen
    if (e.isDirectory()) lauf(p);
    else if (CODE.has(extname(e.name)) && !e.name.endsWith('.map')) { bib += zeilen(p); bibDateien++; }
  }
})(join(ROOT, 'node_modules'));

const daten = { erhoben: new Date().toISOString(), codeZeilen: code, codeDateien, dokuZeilen: doku, dokuDateien,
  bibliothekenZeilen: bib, bibliothekenDateien: bibDateien, gesamtMitBibliotheken: code + bib };
mkdirSync(join(ROOT, 'research', 'healthcheck', 'data'), { recursive: true });
writeFileSync(join(ROOT, 'research', 'healthcheck', 'data', 'zeilen.json'), JSON.stringify(daten, null, 2) + '\n');
console.log(daten);
