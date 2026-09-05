// Prueft, ob der Pruefstand ueberhaupt jede Sende-Stelle betritt.
//
//   node scripts/gate-deckung.mjs
//
// WARUM ES DIESES GATE GIBT — es ist die Lehre aus dem teuersten Ausfall des
// Projekts: Der bestehende Funnel-Test war monatelang gruen, waehrend aus beiden
// Quizzen kein einziger Lead ankam. Er war nicht falsch gebaut. Er hat die
// defekte Stelle nur nie betreten.
//
// Ein Pruefstand mit einer fest eingetragenen Liste von Wegen hat diese Luecke
// eingebaut: ein elftes Formular ist erst geprueft, wenn jemand daran denkt, es
// einzutragen. Dieses Gate nimmt das aus den Haenden der Aufmerksamkeit:
//
//   Inventur (kennt ALLE Sende-Stellen aus dem Import-Graph)
//     gegen
//   Prueflauf (kennt die tatsaechlich befahrenen Wege)
//
// Sobald eine Sende-Stelle existiert, die kein Weg befaehrt, wird es rot.
//
// Drei Zustaende: 0 gedeckt · 1 konnte nicht laufen · 2 Luecke gefunden.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'research/healthcheck/data');

const lies = (name, wodurch) => {
  const p = join(DATA, name);
  if (!existsSync(p)) {
    console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${name} fehlt — erst \`${wodurch}\`.\n`);
    process.exit(1);
  }
  const j = JSON.parse(readFileSync(p, 'utf8'));
  if (j.runnable === false) {
    console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${name} stammt aus einem Lauf, der nicht durchlief.\n`);
    process.exit(1);
  }
  return j;
};

const FORMS = lies('forms.json', 'node scripts/scan-formulare.mjs');
const FLOWS = lies('quiz-flows.json', 'npm run verify:formulare');

// Welche Sende-Stellen gibt es? (ohne Waisen — die kann kein Automat bedienen)
const stellen = FORMS.forms.filter((f) => !f.usedOn.orphan);
const waisen = FORMS.forms.filter((f) => f.usedOn.orphan);

// Welche GUIDs hat der Prueflauf tatsaechlich angesprochen?
const befahren = new Set();
for (const p of [...(FLOWS.paths || []), ...(FLOWS.formulare || [])]) {
  if (p.submit && p.submit.guid) befahren.add(p.submit.guid);
}

// Und welche Komponenten? Die Weg-Ids tragen den Namen nicht, deshalb wird ueber
// die GUID gedeckt UND zusaetzlich gezaehlt, ob je Ziel-Formular mindestens so
// viele Wege gefahren wurden wie es Sende-Stellen gibt.
const jeGuid = {};
for (const f of stellen) (jeGuid[f.guid] = jeGuid[f.guid] || []).push(f.displayName);
const wegeJeGuid = {};
for (const p of [...(FLOWS.paths || []), ...(FLOWS.formulare || [])]) {
  if (p.submit && p.submit.guid) wegeJeGuid[p.submit.guid] = (wegeJeGuid[p.submit.guid] || 0) + 1;
}

let luecken = 0;
console.log(`\n╔══ Deckungs-Gate: betritt der Pruefstand jede Sende-Stelle?`);
console.log(`╚══ ${stellen.length} eingebundene Sende-Stellen · ${befahren.size} Ziel-Formulare befahren\n`);

for (const guid of Object.keys(jeGuid)) {
  const namen = jeGuid[guid];
  const wege = wegeJeGuid[guid] || 0;
  const ok = wege >= namen.length;
  if (!ok) luecken++;
  const kurz = guid.slice(0, 8);
  console.log(`  ${ok ? '✅' : '❌'} ${kurz}…  ${String(namen.length).padStart(2)} Sende-Stelle(n), ${String(wege).padStart(2)} Weg(e)   ${namen.join(', ')}`);
}

for (const w of waisen) {
  console.log(`  ⊘ ${w.displayName} — auf keiner Seite eingebunden, ueber die Oberflaeche nicht erreichbar`);
}

if (!FORMS.coverage.complete) {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: die Inventur ist unvollstaendig`);
  console.log(`    (${FORMS.coverage.parsed} von ${FORMS.coverage.hsformsMentions} Sende-Stellen erfasst).`);
  console.log(`    Lieber "unvollstaendig" sagen als still untertreiben.\n`);
  process.exit(1);
}

if (luecken) {
  console.log(`\n  ❌ ${luecken} Ziel-Formular(e) werden von weniger Wegen befahren als es`);
  console.log(`     Sende-Stellen gibt. Ein Pruefer, der die Stelle nicht betritt, wird gruen —`);
  console.log(`     und genau daran ist der Vorgaenger gescheitert.`);
  console.log(`     Fehlende Wege in FORMULARE bzw. PATHS in scripts/verify-quiz-flows.mjs ergaenzen.\n`);
  process.exit(2);
}
console.log(`\n  ✅ jede eingebundene Sende-Stelle wird befahren\n`);
