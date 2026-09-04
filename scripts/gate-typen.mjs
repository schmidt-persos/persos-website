// Riegel gegen eine ganz bestimmte Fehlerklasse: einen Bezeichner, den es nicht gibt.
//
//   node scripts/gate-typen.mjs
//
// WARUM NUR EINE KLASSE UND NICHT DER GANZE TYPECHECK:
// Der volle Lauf meldet ueber hundert Befunde, die grosse Mehrheit aus den
// framer-motion-Typen. Ein Gate, das nie gruen werden kann, wird abgeschaltet
// und schuetzt dann gar nichts. TS2304 dagegen steht heute auf null und ist die
// Klasse, die den Ausfall im Quiz-Formular gefunden haette: dort wurde eine
// Variable gelesen, die in der Datei nie gebunden war. Der Fehler flog im try,
// ein leeres catch verschluckte ihn, und das Absenden wurde nie erreicht.
//
// Ein Bezeichner, den es nicht gibt, kommt hier nicht mehr durch.
//
// Drei Zustaende, nicht zwei:
//   0  gemessen und sauber
//   1  konnte nicht laufen (tsc fehlt, kein Ergebnis) — NICHT gruen
//   2  gemessen und gefallen
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TSC = join(ROOT, 'node_modules/.bin/tsc');

if (!existsSync(TSC)) {
  console.log('\n  ⚠ KONNTE NICHT LAUFEN: node_modules/.bin/tsc fehlt — erst `npm ci`.\n');
  process.exit(1);
}

let ausgabe = '';
try {
  execFileSync(TSC, ['--noEmit'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
} catch (e) {
  // tsc endet bei Befunden mit != 0 und schreibt sie nach stdout. Das ist der
  // Normalfall, kein Ausfall — ein Ausfall waere eine leere Ausgabe.
  ausgabe = String(e.stdout || '') + String(e.stderr || '');
  if (!ausgabe.trim()) {
    console.log('\n  ⚠ KONNTE NICHT LAUFEN: tsc lieferte keine Ausgabe.\n');
    process.exit(1);
  }
}

const treffer = ausgabe.split('\n').filter((z) => z.includes('error TS2304'));

console.log(`\n╔══ Typen-Gate: Bezeichner, die es nicht gibt (TS2304)`);
if (treffer.length === 0) {
  console.log('╚══ ✅ keine — sauber\n');
  process.exit(0);
}
console.log('╚══ ❌ gefunden:\n');
for (const z of treffer) console.log('   ' + z.trim());
console.log(`\n  ${treffer.length} Vorkommen. Jedes davon ist zur Laufzeit ein ReferenceError.`);
console.log('  Steht er in einem try mit leerem catch, faellt er nach aussen gar nicht auf.\n');
process.exit(2);
