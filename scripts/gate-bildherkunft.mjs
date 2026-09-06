// Haelt src/assets/ und src/data/bildherkunft.ts deckungsgleich.
//
//   node scripts/gate-bildherkunft.mjs
//
// WARUM ES DIESES GATE GIBT: Die Kennzeichnung von KI-Bildern haengt sonst an
// der Aufmerksamkeit. Wer ein Bild hinzufuegt und den Eintrag vergisst, liefert
// ein ungekennzeichnetes Bild aus — und niemand merkt es, weil nichts rot wird.
// Genau dieselbe Klasse wie ein Formular, das kein Pruefer betritt.
//
// Es prueft BEIDE Richtungen:
//   Datei ohne Eintrag   -> ungekennzeichnet ausgeliefert
//   Eintrag ohne Datei   -> die Liste beschreibt etwas, das es nicht gibt
//                           (und /bildnachweis zeigt eine Leiche)
//
// Drei Zustaende: 0 deckungsgleich · 1 konnte nicht laufen · 2 Luecke gefunden.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = join(ROOT, 'src/assets');
const QUELLE = join(ROOT, 'src/data/bildherkunft.ts');
const BILD = new Set(['.webp', '.png', '.jpg', '.jpeg', '.avif']);

const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  process.exit(1);
};

if (!existsSync(ASSETS)) abbruch('src/assets fehlt');
if (!existsSync(QUELLE)) abbruch('src/data/bildherkunft.ts fehlt');

// Dateien einsammeln — Schluessel ist der Name ohne Endung, weil Astro beim
// Bauen einen Hash anhaengt und der Dateiname das einzig Stabile ist.
const dateien = new Map();          // stem -> [relative Pfade]
const stapel = [ASSETS];
while (stapel.length) {
  const d = stapel.pop();
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const voll = join(d, e.name);
    if (e.isDirectory()) { stapel.push(voll); continue; }
    if (!BILD.has(extname(e.name).toLowerCase())) continue;
    const stem = basename(e.name, extname(e.name));
    if (!dateien.has(stem)) dateien.set(stem, []);
    dateien.get(stem).push(voll.replace(ROOT + '/', ''));
  }
}
if (dateien.size === 0) abbruch('kein einziges Bild unter src/assets gefunden — misst das hier das Richtige?');

// Die Liste lesen. Bewusst per Regex statt per Import: dieses Skript soll ohne
// Build und ohne TypeScript-Werkzeug laufen.
const src = readFileSync(QUELLE, 'utf8');
const start = src.indexOf('export const BILDHERKUNFT');
const ende = src.indexOf('\n};', start);
if (start < 0 || ende < 0) abbruch('BILDHERKUNFT nicht gefunden — Struktur der Datei geaendert?');
const block = src.slice(start, ende);

const eintraege = new Map();        // stem -> herkunft
// FALLE, die dieses Gate im ersten Lauf selbst produziert hat: ein Eintrag darf
// umbrochen sein — `ki(\n  "..."\n)`. Ein Muster, das "ki(" und den Text in
// DERSELBEN Zeile erwartet, meldet dann eine Luecke, die es nicht gibt. Ein
// Befund, der einer bekannten Tatsache widerspricht, ist zuerst ein Verdacht
// gegen das Messwerkzeug — deshalb \s* statt Zeilenende-Annahme.
for (const m of block.matchAll(/"([^"]+)":\s*(?:ki\(\s*"|\{\s*herkunft:\s*"([a-z-]+)")/g)) {
  eintraege.set(m[1], m[2] || 'ki-foto');
}
if (eintraege.size === 0) abbruch('keine Eintraege gelesen — der Parser misst das Falsche');

const ERLAUBT = new Set(['ki-foto', 'ki-illustration', 'gekauft', 'eigenes-foto', 'logo', 'unklar']);

let fehler = 0;
console.log(`\n╔══ Bildherkunft: ist jedes Bild zugeordnet?`);
console.log(`╚══ ${dateien.size} Bildnamen unter src/assets · ${eintraege.size} Eintraege in der Liste\n`);

const ohneEintrag = [...dateien.keys()].filter((s) => !eintraege.has(s)).sort();
const ohneDatei = [...eintraege.keys()].filter((s) => !dateien.has(s)).sort();
const falscheArt = [...eintraege.entries()].filter(([, h]) => !ERLAUBT.has(h));

if (ohneEintrag.length) {
  fehler += ohneEintrag.length;
  console.log(`  ❌ ${ohneEintrag.length} Bild(er) OHNE Eintrag — sie wuerden ungekennzeichnet ausgeliefert:`);
  for (const s of ohneEintrag) console.log(`       · ${dateien.get(s).join(', ')}`);
  console.log(`     In src/data/bildherkunft.ts eintragen. Im Zweifel "unklar" — nicht raten.`);
}
if (ohneDatei.length) {
  fehler += ohneDatei.length;
  console.log(`  ❌ ${ohneDatei.length} Eintrag/Eintraege OHNE Datei:`);
  for (const s of ohneDatei) console.log(`       · ${s}`);
}
if (falscheArt.length) {
  fehler += falscheArt.length;
  console.log(`  ❌ unbekannte Herkunftsart:`);
  for (const [s, h] of falscheArt) console.log(`       · ${s}: "${h}"`);
}

// Bilanz — auch im gruenen Fall, damit man sieht, WORUEBER geurteilt wurde.
const je = {};
for (const h of eintraege.values()) je[h] = (je[h] || 0) + 1;
console.log(`  Verteilung: ${Object.keys(je).sort().map((k) => `${k} ${je[k]}`).join(' · ')}`);
if (je['ki-foto']) console.log(`  ${je['ki-foto']} Bild(er) bekommen den sichtbaren Hinweis "KI-generiert".`);
if (je['unklar']) {
  console.log(`  ⚠ ${je['unklar']} Bild(er) auf "unklar" — Herkunft noch vom Owner zu bestaetigen.`);
  console.log(`    Das ist kein Fehler, aber auch keine Auskunft. Sie stehen so auf /bildnachweis.`);
}

console.log('');
if (fehler) {
  console.log(`  ${fehler} Abweichung(en). Ein Bild ohne Eintrag wird ungekennzeichnet ausgeliefert.\n`);
  process.exit(2);
}
console.log(`  ✅ jedes Bild ist zugeordnet\n`);
