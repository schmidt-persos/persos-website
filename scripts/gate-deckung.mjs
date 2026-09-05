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

// Und welche Komponenten? Frueher wurde hier GEZAEHLT: "je Ziel-Formular
// mindestens so viele Wege wie Sende-Stellen". Das ist zu schwach — Form C hat
// vier Sende-Stellen und sechs Wege; sechs Wege auf DIESELBE Komponente haetten
// die Bedingung ebenso erfuellt, waehrend QuickApplyModal nie angefasst wird.
// Genau die Luecke, gegen die dieses Gate gebaut wurde, blieb damit offen.
//
// Jetzt benennt jeder Weg in verify-quiz-flows.mjs ausdruecklich, WELCHE
// Komponente er befaehrt (`deckt`). Verglichen wird Komponente gegen Komponente,
// je Ziel-Formular — KontaktPage gibt es zweimal, einmal je Formular.
const schluessel = (name, guid) => `${name}@${guid}`;

const soll = new Map();
for (const f of stellen) soll.set(schluessel(f.displayName, f.guid), f);

const ist = new Map();
let ohneAngabe = 0;
for (const p of [...(FLOWS.paths || []), ...(FLOWS.formulare || [])]) {
  const g = p.submit && p.submit.guid;
  if (!g) continue;
  if (!p.deckt) { ohneAngabe++; continue; }
  const k = schluessel(p.deckt, g);
  if (!ist.has(k)) ist.set(k, []);
  ist.get(k).push(p.id);
}

let luecken = 0;
console.log(`\n╔══ Deckungs-Gate: betritt der Pruefstand jede Sende-Stelle?`);
console.log(`╚══ ${soll.size} eingebundene Sende-Stellen · ${ist.size} Komponente/Formular-Paare befahren\n`);

for (const [k, f] of [...soll.entries()].sort()) {
  const wege = ist.get(k) || [];
  const ok = wege.length > 0;
  if (!ok) luecken++;
  console.log(`  ${ok ? '✅' : '❌'} ${f.displayName.padEnd(22)} ${f.guid.slice(0, 8)}…  ${String(wege.length).padStart(2)} Weg(e)   ${wege.slice(0, 4).join(', ')}${wege.length > 4 ? ' …' : ''}`);
}

// Ein Weg OHNE Deckungsangabe ist kein Beleg — er zaehlt fuer nichts und wird
// benannt, statt still unter den Tisch zu fallen.
if (ohneAngabe) {
  console.log(`\n  ⚠ ${ohneAngabe} Weg(e) ohne \`deckt\`-Angabe — sie decken nichts ab.`);
  console.log(`    In scripts/verify-quiz-flows.mjs am Weg \`deckt: '<Komponente>'\` ergaenzen.`);
}

// Gegenrichtung: eine Deckungsangabe, die auf keine Sende-Stelle passt, ist ein
// Tippfehler — und wuerde sonst als erfuellte Deckung durchgehen.
for (const [k, wege] of ist.entries()) {
  if (soll.has(k)) continue;
  luecken++;
  console.log(`  ❌ ${k} — kein solcher Eintrag in der Inventur (Tippfehler in \`deckt\`?)  ${wege.join(', ')}`);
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
  console.log(`\n  ❌ ${luecken} Sende-Stelle(n) werden von keinem Weg befahren.`);
  console.log(`     Ein Pruefer, der die Stelle nicht betritt, wird gruen —`);
  console.log(`     und genau daran ist der Vorgaenger gescheitert.`);
  console.log(`     Fehlende Wege in FORMULARE bzw. PATHS in scripts/verify-quiz-flows.mjs ergaenzen.\n`);
  process.exit(2);
}
console.log(`\n  ✅ jede eingebundene Sende-Stelle wird befahren\n`);
