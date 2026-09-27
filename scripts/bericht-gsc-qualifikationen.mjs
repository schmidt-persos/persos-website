// Zaehlt die Search-Console-Suchbegriffe der Bewerber-Gruppen Fachkraft und
// Spezialisierung je Qualifikation (Pflegefachkraft, Altenpflege, Kinderkranken-
// pflege, Intensiv/Anaesthesie, OP/OTA, weitere Fachgebiete).
//
//   node scripts/bericht-gsc-qualifikationen.mjs
//   → research/healthcheck/data/gsc-qualifikationen.json
//
// Die Gruppenregeln kommen aus docs/bericht/research/gsc-gruppen.json (Feld
// `regeln`, erste passende Regel gewinnt, Ausnahme 5a fuer B2B). Das Skript
// rechnet die Gruppen erst NACH und bricht ab, wenn Fachkraft oder
// Spezialisierung nicht exakt die Summen der Datei treffen: dann misst es etwas
// anderes als der Bericht.
//
// Drei Zustaende: 0 sauber · 1 konnte nicht laufen · 2 Summen weichen ab.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CSV = join(ROOT, 'research/healthcheck/data/gsc-export-2026-09-20/Suchanfragen.csv');
const GRUPPEN = join(ROOT, 'docs/bericht/research/gsc-gruppen.json');
const ZIEL = join(ROOT, 'research/healthcheck/data/gsc-qualifikationen.json');

let text, gg;
try { text = readFileSync(CSV, 'utf8'); gg = JSON.parse(readFileSync(GRUPPEN, 'utf8')); }
catch (e) { console.error(`⚠ KONNTE NICHT LAUFEN: ${e.message}`); process.exit(1); }

// CSV mit Anfuehrungszeichen und Zeilenumbruechen darin (elf Begriffe haben welche).
function csv(t) {
  const zeilen = []; let feld = ''; let zeile = []; let q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"' && t[i + 1] === '"') { feld += '"'; i++; } else if (c === '"') q = false; else feld += c; }
    else if (c === '"') q = true;
    else if (c === ',') { zeile.push(feld); feld = ''; }
    else if (c === '\n') { zeile.push(feld); zeilen.push(zeile); zeile = []; feld = ''; }
    else if (c !== '\r') feld += c;
  }
  if (feld || zeile.length) { zeile.push(feld); zeilen.push(zeile); }
  return zeilen;
}

const begriffe = csv(text).slice(1).filter((z) => z.length >= 5).map(([q, k, i, , p]) => ({ q: q.toLowerCase(), k: +k, i: +i, p: +p }));
const R = Object.fromEntries(Object.entries(gg.regeln).map(([n, re]) => [n, new RegExp(re, 'i')]));
const BEWERBERWORT = new RegExp(gg.regel_bewerbersignal_schlaegt_b2b, 'i');
const HAUPT = { rauschen: 'Sonstiges', ki_fanout: 'Sonstiges', marke: 'Marke', fremdmarke: 'Sonstiges', b2b: 'Kunden/B2B', ausbildung: 'Sonstiges', spezialisierung: 'Spezialisierung', hilfskraft: 'Hilfskraft', fachkraft: 'Fachkraft' };

function gruppe(q) {
  for (const n of Object.keys(gg.regeln)) {
    if (!R[n].test(q)) continue;
    if (n === 'b2b' && BEWERBERWORT.test(q)) continue;
    return HAUPT[n] ?? 'Sonstiges';
  }
  return 'Sonstiges';
}

// Qualifikation innerhalb der beiden Bewerber-Gruppen. Reihenfolge zaehlt.
const QUALI = [
  ['OP-Pflege, OTA, ATA', /op[ -]?schwester|operationsschwester|\bop[ -]personal|\bop pflege|op-fachkraft|\bota\b|\bata\b/i],
  ['Intensiv, IMC, Anästhesie', /anästhesie|anaesthesie|\bits\b|intensiv|\bimc\b|beatmung/i],
  ['Weitere Fachgebiete', null], // Rest der Gruppe Spezialisierung
  ['Kinderkrankenpflege', /\bgkkp\b|kinderkranken|säuglingsschwester/i],
  ['Altenpflege', /altenpfleg/i],
  ['Pflegefachkraft, Krankenpflege', /pflegefachkraft|pflegefachm|pflegefachfrau|examinier|\bgkp\b|krankenschwester|krankenpfleger|gesundheits/i],
  ['Pflege allgemein, ohne Beruf', null], // Rest der Gruppe Fachkraft
];

const summe = { Fachkraft: { begriffe: 0, impressionen: 0, klicks: 0 }, Spezialisierung: { begriffe: 0, impressionen: 0, klicks: 0 } };
const quali = Object.fromEntries(QUALI.map(([n]) => [n, { begriffe: 0, impressionen: 0, klicks: 0, _posI: 0, beispiele: [] }]));
for (const b of begriffe) {
  const g = gruppe(b.q);
  if (!summe[g]) continue;
  summe[g].begriffe++; summe[g].impressionen += b.i; summe[g].klicks += b.k;
  let n;
  if (g === 'Spezialisierung') n = QUALI.slice(0, 2).find(([, re]) => re.test(b.q))?.[0] ?? 'Weitere Fachgebiete';
  else n = QUALI.slice(3, 6).find(([, re]) => re.test(b.q))?.[0] ?? 'Pflege allgemein, ohne Beruf';
  const x = quali[n];
  x.begriffe++; x.impressionen += b.i; x.klicks += b.k; x._posI += b.p * b.i;
  x.beispiele.push([b.q, b.i]);
}

let abweichung = false;
for (const g of ['Fachkraft', 'Spezialisierung']) {
  const soll = gg.gruppen[g]; const ist = summe[g];
  const ok = soll.begriffe === ist.begriffe && soll.impressionen === ist.impressionen && soll.klicks === ist.klicks;
  console.log(`${ok ? '✓' : '❌'} ${g}: ${ist.begriffe}/${ist.impressionen}/${ist.klicks} (Datei ${soll.begriffe}/${soll.impressionen}/${soll.klicks})`);
  if (!ok) abweichung = true;
}
if (abweichung) { console.error('❌ Gruppensummen weichen von gsc-gruppen.json ab. Nichts geschrieben.'); process.exit(2); }

const aus = {};
for (const [n, x] of Object.entries(quali)) {
  aus[n] = { begriffe: x.begriffe, impressionen: x.impressionen, klicks: x.klicks, pos_gewichtet: x.impressionen ? Math.round((x._posI / x.impressionen) * 10) / 10 : null, top: x.beispiele.sort((a, b) => b[1] - a[1]).slice(0, 5).map(([q]) => q) };
  console.log(`  ${n.padEnd(32)} ${String(x.begriffe).padStart(4)} Begriffe ${String(x.impressionen).padStart(6)} angezeigt ${String(x.klicks).padStart(3)} Klicks  Platz ${aus[n].pos_gewichtet}`);
}
writeFileSync(ZIEL, JSON.stringify({ erzeugt: new Date().toISOString(), quelle: 'Search Console, Export 2026-09-20 (18.03.–17.09.2026), Gruppenregeln aus docs/bericht/research/gsc-gruppen.json', gruppen_geprueft: summe, qualifikationen: aus }, null, 2) + '\n');
console.log(`→ ${ZIEL.replace(ROOT + '/', '')}`);
