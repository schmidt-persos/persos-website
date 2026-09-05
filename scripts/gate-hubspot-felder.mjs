// Vergleicht, was die Website sendet, mit dem, was die HubSpot-Formulare kennen.
//
//   node scripts/gate-hubspot-felder.mjs        (Token aus .env oder Umgebung)
//
// WARUM ES DIESEN PRUEFER GIBT — er ist die Lehre aus einem ganzen verlorenen Tag:
// Die Formulare in HubSpot und der Code der Website sprachen nicht dieselbe
// Sprache. Der Code sendete "berufsgruppe", das Formular kannte nur "quiz_beruf".
// Er sendete "company", das Formular kannte "name". Bei einem Formular kamen
// 7 von 11 Feldern nicht an.
//
// UND DAS SCHLIMMSTE DARAN: Es faellt nach aussen NICHT auf. Gemessen am
// 05.09.2026 — ein frei erfundener Feldname liefert HTTP 200:
//     {"name":"zz_gibt_es_nicht_a7x","value":"x"}   ->   200 {"inlineMessage":""}
// HubSpot nimmt die Sendung an und verwirft das Feld still. Es gibt keine
// Fehlermeldung, keinen Logeintrag, nichts. Der Lead kommt an, die Angabe fehlt.
//
// Deshalb reicht es nicht, den Absendeweg zu pruefen. Man muss die Gegenseite
// fragen, was sie ueberhaupt entgegennimmt.
//
// Drei Zustaende: 0 deckungsgleich · 1 konnte nicht laufen · 2 Abweichung.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORTAL = '26928242';

// Token aus der Umgebung oder aus .env (die in .gitignore steht).
let TOKEN = process.env.HUBSPOT_TOKEN || '';
if (!TOKEN && existsSync(join(ROOT, '.env'))) {
  const m = readFileSync(join(ROOT, '.env'), 'utf8').match(/^HUBSPOT_TOKEN=(.+)$/m);
  if (m) TOKEN = m[1].trim();
}
if (!TOKEN) {
  console.log('\n  ⚠ KONNTE NICHT LAUFEN: kein HUBSPOT_TOKEN.');
  console.log('    In .env hinterlegen (steht in .gitignore) oder als Umgebungsvariable setzen.');
  console.log('    Die Private App braucht nur den Bereich `forms` — keinen Zugriff auf Kontakte.\n');
  process.exit(1);
}

const GUIDS = {
  '18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506': 'Form A — Quiz Pflegekraft',
  '089ecfce-67be-4ecd-9008-287cb4c5ac28': 'Form B — Quiz Einrichtung',
  'd071da07-8431-47a8-a70a-176478604cd4': 'Form C — Bewerbung',
  'fad830ff-ff58-476b-a8e1-d1ea87babf3d': 'Form D — Einrichtung',
};

let res;
try {
  res = await fetch(`https://api.hubapi.com/marketing/v3/forms?limit=100`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
} catch (e) {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: HubSpot nicht erreichbar (${e.message}).\n`);
  process.exit(1);
}
if (!res.ok) {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: HubSpot antwortete ${res.status}.`);
  if (res.status === 403) console.log('    Fehlt der Bereich `forms` in der Private App?');
  console.log('');
  process.exit(1);
}
const daten = await res.json();

// Was die Formulare kennen
const kennt = {}, optionen = {}, captcha = {};
for (const f of daten.results || []) {
  if (!GUIDS[f.id]) continue;
  const s = new Set();
  for (const g of f.fieldGroups || []) for (const x of g.fields || []) {
    s.add(x.name);
    if (x.options && x.options.length) optionen[f.id + '/' + x.name] = x.options.map((o) => o.value);
  }
  kennt[f.id] = s;
  captcha[f.id] = !!(f.configuration && f.configuration.recaptchaEnabled);
}

// Was der Code sendet — aus dem letzten Prueflauf, nicht aus einer Kopie hier.
const messP = join(ROOT, 'research/healthcheck/data/quiz-flows.json');
if (!existsSync(messP)) {
  console.log('\n  ⚠ KONNTE NICHT LAUFEN: research/healthcheck/data/quiz-flows.json fehlt.');
  console.log('    Erst: npm run verify:formulare\n');
  process.exit(1);
}
const flows = JSON.parse(readFileSync(messP, 'utf8'));
if (flows.runnable === false) {
  console.log('\n  ⚠ KONNTE NICHT LAUFEN: der letzte Prueflauf lief nicht durch.\n');
  process.exit(1);
}
const sendet = {};
for (const p of [...(flows.paths || []), ...(flows.formulare || [])]) {
  const g = p.submit && p.submit.guid;
  if (!g || sendet[g]) continue;
  sendet[g] = (p.submit.fields || []).map((x) => x.name);
}

// Ein Feld, das in HubSpot schlicht fehlt, kann nur der Kontoinhaber anlegen.
// Das ist eine benannte Luecke, kein Codefehler — und ein Gate, das deswegen
// dauerhaft rot steht, wird nach der zweiten Woche ignoriert. Deshalb getrennt.
const NUR_IM_PORTAL_ANZULEGEN = new Set(['hs_google_click_id']);
let fehler = 0, ungeprueft = 0, offeneLuecken = [];
console.log(`\n╔══ HubSpot-Felder: sendet die Website, was die Formulare kennen?`);
console.log(`╚══ ${Object.keys(GUIDS).length} Formulare, ausgelesen ueber die HubSpot-API\n`);

for (const guid of Object.keys(GUIDS)) {
  const name = GUIDS[guid];
  if (!kennt[guid]) { console.log(`  ⚠ ${name}: im Portal nicht gefunden`); fehler++; continue; }
  if (!sendet[guid]) { console.log(`  ⊘ ${name}: kein Messwert — im letzten Lauf nicht befahren`); ungeprueft++; continue; }

  const verworfen = sendet[guid].filter((n) => !kennt[guid].has(n));
  const echt = verworfen.filter((n) => !NUR_IM_PORTAL_ANZULEGEN.has(n));
  const luecke = verworfen.filter((n) => NUR_IM_PORTAL_ANZULEGEN.has(n));
  const ok = echt.length === 0;
  if (!ok) fehler++;
  for (const l of luecke) offeneLuecken.push(`${name}: ${l}`);
  console.log(`  ${ok ? (luecke.length ? '⚠' : '✅') : '❌'} ${name}`);
  console.log(`     sendet ${sendet[guid].length}, Formular kennt ${kennt[guid].size}`);
  if (echt.length) {
    console.log(`     WIRD STILL VERWORFEN (HubSpot antwortet trotzdem 200):`);
    for (const v of echt) console.log(`       · ${v}`);
  }
  if (captcha[guid]) {
    console.log(`     ❌ reCAPTCHA ist AKTIV — weist jede Sendung der Website ab`);
    fehler++;
  }
}

// Die Auswahlwerte Zeichen fuer Zeichen. Ein Komma statt eines Schraegstrichs
// genuegt, damit die Angabe nicht ankommt.
const src = readFileSync(join(ROOT, 'src/lib/berufsgruppen.ts'), 'utf8');
const block = src.slice(src.indexOf('export const BERUFSGRUPPEN'), src.indexOf('] as const'));
const code = [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const hub = optionen['d071da07-8431-47a8-a70a-176478604cd4/berufsgruppe'];

console.log(`\n  ── Auswahlwerte "berufsgruppe" (Form C) ──`);
if (!hub) {
  console.log('  ⊘ Formular hat dort keine Optionsliste — nicht vergleichbar');
  ungeprueft++;
} else {
  const fehlend = code.filter((c) => !hub.includes(c));
  const ok = fehlend.length === 0;
  if (!ok) fehler++;
  console.log(`  ${ok ? '✅' : '❌'} ${code.length} im Code, ${hub.length} in HubSpot`);
  for (const f of fehlend) console.log(`       · Code sendet, HubSpot kennt nicht: "${f}"`);
}

if (offeneLuecken.length) {
  console.log(`\n  ── Offen, nur im HubSpot-Portal zu beheben ──`);
  for (const l of offeneLuecken) console.log(`  ⚠ ${l}`);
  console.log(`     Feld im Formular als verstecktes Feld erganzen, dann kommt es an.`);
  console.log(`     Solange es fehlt, bleibt die Zuordnung bezahlter Klicks tot.`);
}

console.log('');
if (fehler) {
  console.log(`  ${fehler} Abweichung(en). Jede davon bedeutet: die Angabe kommt nicht an,`);
  console.log(`  und HubSpot meldet trotzdem Erfolg.\n`);
  process.exit(2);
}
console.log(`  ✅ deckungsgleich${ungeprueft ? ` (${ungeprueft} ungeprueft, siehe oben)` : ''}\n`);
