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
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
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
const kennt = {}, optionen = {}, captcha = {}, pflicht = {};
for (const f of daten.results || []) {
  if (!GUIDS[f.id]) continue;
  const s = new Set();
  const p = new Set();
  for (const g of f.fieldGroups || []) for (const x of g.fields || []) {
    s.add(x.name);
    // `required` steht in derselben Antwort und wurde bisher nicht gelesen.
    // Ein Pflichtfeld, das leer rausgeht, ist ein HTTP 400 — kein stiller
    // Verwurf. Belegt in research/healthcheck/data/pflichtfeld-beweis.json.
    if (x.required) p.add(x.name);
    if (x.options && x.options.length) optionen[f.id + '/' + x.name] = x.options.map((o) => o.value);
  }
  kennt[f.id] = s;
  pflicht[f.id] = p;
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
// FRISCHE: Bisher galt jede Messdatei, auch eine Monate alte. Ein Gate, das
// eine Messung von vor der Aenderung liest, ist gruen aus dem falschen Grund.
{
  const gemessen = Date.parse(flows.generatedAt || 0) || 0;
  let neuesteQuelle = 0, neueste = '';
  const stapel = [join(ROOT, 'src')];
  while (stapel.length) {
    const d = stapel.pop();
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const voll = join(d, e.name);
      if (e.isDirectory()) { stapel.push(voll); continue; }
      const m = statSync(voll).mtimeMs;
      if (m > neuesteQuelle) { neuesteQuelle = m; neueste = voll.replace(ROOT + '/', ''); }
    }
  }
  if (!gemessen) {
    console.log('\n  ⚠ KONNTE NICHT LAUFEN: die Messdatei hat keinen Zeitstempel.\n');
    process.exit(1);
  }
  if (neuesteQuelle > gemessen) {
    console.log('\n  ⚠ KONNTE NICHT LAUFEN: die Messung ist aelter als der Quelltext.');
    console.log(`    gemessen: ${new Date(gemessen).toISOString()}`);
    console.log(`    juenger : ${neueste}`);
    console.log('    Erst: npm run verify:formulare\n');
    process.exit(1);
  }
}
// Frueher stand hier `if (!g || sendet[g]) continue` — damit wurde je Formular
// nur der ERSTE Weg verglichen. Form C hat sechs. Jetzt: jeder Weg einzeln,
// und die Namensmenge je Formular ist die Vereinigung aller Wege.
const wege = [];
const sendet = {};
for (const p of [...(flows.paths || []), ...(flows.formulare || [])]) {
  const g = p.submit && p.submit.guid;
  if (!g) continue;
  const felder = p.submit.fields || [];
  wege.push({ id: p.id, label: p.label || p.id, guid: g, felder });
  if (!sendet[g]) sendet[g] = new Set();
  for (const x of felder) sendet[g].add(x.name);
}
for (const g of Object.keys(sendet)) sendet[g] = [...sendet[g]];

// Ein Feld, das in HubSpot schlicht fehlt, kann nur der Kontoinhaber anlegen.
// Das ist eine benannte Luecke, kein Codefehler — und ein Gate, das deswegen
// dauerhaft rot steht, wird nach der zweiten Woche ignoriert. Deshalb getrennt.
const NUR_IM_PORTAL_ANZULEGEN = new Set(['hs_google_click_id']);
let fehler = 0, ungeprueft = 0, ohneMesswert = 0, offeneLuecken = [];
console.log(`\n╔══ HubSpot-Felder: sendet die Website, was die Formulare kennen?`);
console.log(`╚══ ${Object.keys(GUIDS).length} Formulare, ausgelesen ueber die HubSpot-API\n`);

for (const guid of Object.keys(GUIDS)) {
  const name = GUIDS[guid];
  if (!kennt[guid]) { console.log(`  ⚠ ${name}: im Portal nicht gefunden`); fehler++; continue; }
  if (!sendet[guid]) { console.log(`  ⊘ ${name}: kein Messwert — im letzten Lauf nicht befahren`); ohneMesswert++; continue; }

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

// ── Pflichtfelder: geht eines leer raus? ────────────────────────────────────
// Die Fehlerklasse, die kein anderes Gate faengt: ein Leerstring ist typkorrekt
// (gate-typen sieht ihn nicht), der Feldname ist zulaessig (die Namenspruefung
// oben sieht ihn nicht), und der Browser-Pruefstand erfindet die HubSpot-Antwort
// (also landet er trotzdem auf der Danke-Seite). Nur die echte Felddefinition
// weiss, dass HubSpot hier mit 400 abweist — und dann gibt es weder Bewerbung
// noch Conversion.
console.log(`\n  ── Pflichtfelder je Weg ──`);
let pflichtGeprueft = 0;
for (const w of wege) {
  const noetig = pflicht[w.guid];
  if (!noetig || !noetig.size) continue;
  const hat = new Map(w.felder.map((x) => [x.name, x.value]));
  const leer = [...noetig].filter((n) => {
    const v = hat.get(n);
    return v === undefined || String(v).trim() === '';
  });
  pflichtGeprueft++;
  if (leer.length) {
    fehler++;
    console.log(`  ❌ ${w.id} (${GUIDS[w.guid] || w.guid})`);
    for (const n of leer) {
      const fehltGanz = !hat.has(n);
      console.log(`       · Pflichtfeld "${n}" ${fehltGanz ? 'wird gar nicht gesendet' : 'geht LEER raus'}`);
    }
    console.log(`       HubSpot antwortet darauf 400 (REQUIRED_FIELD): keine Bewerbung, keine Conversion.`);
  }
}
if (!pflichtGeprueft) { console.log('  ⊘ kein Weg mit Pflichtfeldern im letzten Lauf'); ungeprueft++; }
else console.log(`  ${fehler ? '' : '✅ '}${pflichtGeprueft} Wege gegen die Pflichtfelder ihres Formulars geprueft`);

// ── Auswahlwerte generisch, ueber ALLE Formulare und Felder ─────────────────
// Bisher war das auf Form C / berufsgruppe fest verdrahtet. Stellt der Owner
// ein quiz_*-Feld von Freitext auf Auswahl um, war es vorher ungeprueft.
console.log(`\n  ── Gesendete Werte gegen die Optionslisten ──`);
let optGeprueft = 0;
for (const w of wege) {
  for (const x of w.felder) {
    const liste = optionen[w.guid + '/' + x.name];
    if (!liste) continue;
    const v = String(x.value == null ? '' : x.value);
    if (v === '') continue;            // leer faellt oben unter Pflichtfeld
    optGeprueft++;
    if (!liste.includes(v)) {
      fehler++;
      console.log(`  ❌ ${w.id}: "${x.name}" = ${JSON.stringify(v)}`);
      console.log(`       kennt die Auswahlliste nicht — HubSpot verwirft den Wert still (200).`);
    }
  }
}
if (!optGeprueft) { console.log('  ⊘ kein Auswahlfeld im letzten Lauf befahren'); ungeprueft++; }
else console.log(`  ✅ ${optGeprueft} Werte gegen ihre Optionsliste geprueft`);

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
if (ohneMesswert) {
  console.log(`  ⚠ KONNTE NICHT LAUFEN: ${ohneMesswert} von ${Object.keys(GUIDS).length} Formularen`);
  console.log(`    ohne Messwert. Ungeprueft ist keine Farbe — das ist kein Gruen.`);
  console.log(`    Erst: npm run verify:formulare (ohne --only)\n`);
  process.exit(1);
}
console.log(`  ✅ deckungsgleich${ungeprueft ? ` (${ungeprueft} Teilpruefung(en) ohne Messwert, siehe oben)` : ''}\n`);
