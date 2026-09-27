// Zaehlt die echten Bewerbungen und Anfragen aus HubSpot, je Monat, Herkunft,
// Absende-Seite, Berufsgruppe und (bei Fachkraeften) Qualifikation. Nur lesend (Forms-API, Bereich `forms`).
//
//   HUBSPOT_TOKEN=… node scripts/bericht-leads.mjs
//   → research/healthcheck/data/leads-monatlich.json + Tabelle auf der Konsole
//
// DREI DINGE, die beim ersten Zaehlen falsch waren (27.09.2026):
//  1. In HubSpot liegen ECHTE Testsendungen des Pruefstands (ZZTEST,
//     @funnelpruefung-persos.de). Mitgezaehlt blaehten sie den September auf
//     und machten aus 0 echten Einrichtungs-Quiz-Leads 33.
//  2. Die Werbe-Kennung (gclid) erreicht HubSpot NIE: das Feld hs_google_click_id
//     fehlt in allen vier HubSpot-Formularen und wird still verworfen. Ads ist
//     nur an der Absende-Adresse erkennbar. Wer von einer Ads-Seite weiterklickt,
//     zaehlt als "uebrige Website". Diese Spalte ist eine OBERGRENZE.
//  3. Die Berufsgruppe steht in vielen Schreibweisen (Formular-Versionen). Jede
//     wird fest zugeordnet; ein unbekannter Wert bricht ab, statt still in
//     "Sonstiges" zu landen.
//
// Drei Zustaende: 0 sauber · 1 konnte nicht laufen · 2 unbekannte Werte.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ZIEL = join(ROOT, 'research/healthcheck/data/leads-monatlich.json');
const TOKEN = process.env.HUBSPOT_TOKEN;
if (!TOKEN) { console.error('⚠ KONNTE NICHT LAUFEN: kein HUBSPOT_TOKEN'); process.exit(1); }

const FORMULARE = [
  { key: 'bewerbung', name: 'Bewerbung (Form C)', guid: 'd071da07-8431-47a8-a70a-176478604cd4', feld: 'berufsgruppe', zielgruppe: 'bewerber' },
  { key: 'quiz_pflegekraft', name: 'Quiz Pflegekraft (Form A)', guid: '18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506', feld: 'quiz_beruf', zielgruppe: 'bewerber' },
  { key: 'anfrage_einrichtung', name: 'Anfrage Einrichtung (Form D)', guid: 'fad830ff-ff58-476b-a8e1-d1ea87babf3d', feld: null, zielgruppe: 'kunde' },
  { key: 'quiz_einrichtung', name: 'Quiz Einrichtung (Form B)', guid: '089ecfce-67be-4ecd-9008-287cb4c5ac28', feld: null, zielgruppe: 'kunde' },
];

// Die fuenf bezahlten Landingpages stehen auf noindex und sind nur ueber Anzeigen erreichbar.
const ADS_SEITEN = ['/pflege-jobs-berlin', '/zeitarbeit-pflege-berlin', '/pflegeleasing-berlin', '/krankenschwester-berlin', '/krankenpfleger-berlin'];

// Reihenfolge zaehlt: Azubi vor Fachkraft, Hilfskraft vor Fachkraft ("Pflegefachassistent").
const GRUPPEN = [
  ['ohne Angabe', /^$/],
  ['ohne Angabe', /^\*redacted\*$/],
  ['Test', /^probe$/i],
  ['Intern', /intern/i],
  ['Sonstiges', /in ausbildung|azubi|umschulung/i], // nicht "(ohne Ausbildung)" – das sind Helfer
  ['Hilfskraft', /hilfskraft|helfer|basiskurs|quereinstieg|APH|KPH|PFA|pflegefachassistent/i],
  ['Fachkraft', /pflegefachkraft|altenpflegefachkraft|altenpfleger|fachpflege|funktionsfachkraft|spezialfachkraft|ATA|OTA|GKP|krankenpfleger/i],
  ['Andere Fachberufe', /MFA|medizinische fachangestellte|rettung|sozialassistent/i],
  ['Sonstiges', /^sonstiges$|anderes/i],
];

// Fachkraefte je Qualifikation (seit 27.09.2026). Reihenfolge zaehlt: OTA/ATA und
// Fachpflege vor Altenpflege, Pflegefachkraft als Rest. ACHTUNG: Sitzwache und
// Stationsassistenz sind mit "Funktionsfachkraft (ATA / OTA)" VORBELEGT
// (src/lib/berufsgruppen.ts), die Zeile OTA/ATA ist deshalb eine Obergrenze.
const QUALIFIKATIONEN = [
  ['OTA/ATA', /funktionsfachkraft|\bATA\b|\bOTA\b/i],
  ['Fachpflege', /fachpflege|spezialfachkraft/i],
  ['Altenpflege', /altenpfleg|\bAP\b/i],
  ['Pflegefachkraft', /pflegefachkraft|GKP|krankenpfleger/i],
];

// PROBE: Handtest ueber die Seite /probe am 04.09.2026, in allen vier Formularen.
const istTest = (s) => /zztest|funnelpruefung-persos\.de|funneltest|example\.invalid|zz_gibt_es_nicht|"PROBE"/i.test(JSON.stringify(s.values)) || /\/probe(\/|$|\?)/.test(s.pageUrl ?? '');
const wert = (s, feld) => (s.values.find((v) => v.name === feld)?.value ?? '').trim();

function herkunft(pageUrl) {
  let u;
  try { u = new URL(pageUrl); } catch { return { art: 'unbekannt', pfad: '(keine Adresse)' }; }
  const pfad = u.pathname.replace(/\/$/, '') || '/';
  const kennung = /gclid=|gbraid=|wbraid=|utm_medium=(cpc|paid|ppc)/i.test(u.search);
  if (kennung || ADS_SEITEN.includes(pfad)) return { art: 'ads', pfad };
  if (/utm_source=/i.test(u.search)) return { art: 'kampagne', pfad };
  return { art: 'website', pfad };
}

async function alleEinsendungen(guid) {
  const alle = [];
  let after;
  for (let i = 0; i < 500; i++) {
    const url = `https://api.hubapi.com/form-integrations/v1/submissions/forms/${guid}?limit=50${after ? '&after=' + after : ''}`;
    let r;
    try { r = await fetch(url, { headers: { authorization: `Bearer ${TOKEN}` }, signal: AbortSignal.timeout(20000) }); }
    catch (e) { console.error(`⚠ KONNTE NICHT LAUFEN: ${e.message}`); process.exit(1); }
    if (r.status !== 200) { console.error(`⚠ KONNTE NICHT LAUFEN: HTTP ${r.status} fuer ${guid}`); process.exit(1); }
    const j = await r.json();
    alle.push(...j.results);
    after = j.paging?.next?.after;
    if (!after) return alle;
  }
  console.error('⚠ KONNTE NICHT LAUFEN: mehr als 500 Seiten, Abbruch'); process.exit(1);
}

const ergebnis = { erzeugt: new Date().toISOString(), quelle: 'HubSpot Forms-API /form-integrations/v1/submissions', hinweis: 'ads = Absende-Adresse mit Werbe-Kennung oder eine der 5 Ads-Landingpages; website = alles andere (Obergrenze, da gclid HubSpot nie erreicht)', formulare: {} };
const unbekannt = new Set();
// Mehrfach-Einsendungen: gezaehlt ueber die E-Mail-Adresse (klein geschrieben).
// Gespeichert werden NUR Zahlen, keine Adressen.
const alleMails = new Map();
let geschwaerzt = 0;

for (const f of FORMULARE) {
  const roh = await alleEinsendungen(f.guid);
  const tests = roh.filter(istTest);
  const echt = roh.filter((s) => !istTest(s));
  const monate = {};
  const seiten = {};
  for (const s of echt) {
    // "*redacted*" = von HubSpot geschwaerzt (Loeschung): viele verschiedene Personen, NICHT eine.
    const mail = wert(s, 'email').toLowerCase();
    if (mail === '*redacted*') geschwaerzt++;
    else if (mail) { const x = alleMails.get(mail) ?? { n: 0, seiten: new Set() }; x.n++; x.seiten.add(herkunft(s.pageUrl).pfad); alleMails.set(mail, x); }
    const m = new Date(s.submittedAt).toISOString().slice(0, 7);
    const { art, pfad } = herkunft(s.pageUrl);
    let gruppe = null;
    let quali = null;
    if (f.feld) {
      const w = wert(s, f.feld);
      gruppe = GRUPPEN.find(([, re]) => re.test(w))?.[0];
      if (!gruppe) { unbekannt.add(`${f.key}: "${w}"`); continue; }
      if (gruppe === 'Test') continue;
      if (gruppe === 'Fachkraft') {
        quali = QUALIFIKATIONEN.find(([, re]) => re.test(w))?.[0];
        if (!quali) { unbekannt.add(`${f.key} Qualifikation: "${w}"`); continue; }
      }
    }
    monate[m] ??= { gesamt: 0, herkunft: {}, gruppen: {}, qualifikationen: {} };
    if (quali) monate[m].qualifikationen[quali] = (monate[m].qualifikationen[quali] ?? 0) + 1;
    monate[m].gesamt++;
    monate[m].herkunft[art] = (monate[m].herkunft[art] ?? 0) + 1;
    if (gruppe) monate[m].gruppen[gruppe] = (monate[m].gruppen[gruppe] ?? 0) + 1;
    seiten[pfad] ??= { gesamt: 0, herkunft: {}, gruppen: {}, qualifikationen: {}, monate: {} };
    if (quali) seiten[pfad].qualifikationen[quali] = (seiten[pfad].qualifikationen[quali] ?? 0) + 1;
    seiten[pfad].gesamt++;
    seiten[pfad].herkunft[art] = (seiten[pfad].herkunft[art] ?? 0) + 1;
    seiten[pfad].monate[m] = (seiten[pfad].monate[m] ?? 0) + 1;
    if (gruppe) seiten[pfad].gruppen[gruppe] = (seiten[pfad].gruppen[gruppe] ?? 0) + 1;
  }
  const gezaehlt = Object.values(monate).reduce((a, m) => a + m.gesamt, 0);
  ergebnis.formulare[f.key] = { name: f.name, zielgruppe: f.zielgruppe, roh: roh.length, tests: tests.length, echt: gezaehlt, monate, seiten };
}

if (unbekannt.size) {
  console.error('❌ Unbekannte Berufsgruppen-Werte, bitte in GRUPPEN zuordnen:');
  for (const u of unbekannt) console.error('   ' + u);
  process.exit(2);
}

const mehrfach = [...alleMails.values()].filter((x) => x.n > 1);
ergebnis.personen = {
  hinweis: 'alle vier Formulare, echte Einsendungen, gezaehlt ueber die E-Mail-Adresse; geschwaerzte Adressen getrennt',
  einsendungen_mit_email: [...alleMails.values()].reduce((a, x) => a + x.n, 0),
  einsendungen_geschwaerzt: geschwaerzt,
  verschiedene_emails: alleMails.size,
  personen_einmal: alleMails.size - mehrfach.length,
  personen_mehrfach: mehrfach.length,
  einsendungen_von_mehrfach: mehrfach.reduce((a, x) => a + x.n, 0),
  mehrfach_ueber_mehrere_seiten: mehrfach.filter((x) => x.seiten.size > 1).length,
  hoechste_anzahl: Math.max(0, ...[...alleMails.values()].map((x) => x.n)),
};
console.log('Personen:', ergebnis.personen);

mkdirSync(dirname(ZIEL), { recursive: true });
writeFileSync(ZIEL, JSON.stringify(ergebnis, null, 2) + '\n');

for (const [k, f] of Object.entries(ergebnis.formulare)) {
  console.log(`\n${f.name}: ${f.roh} in HubSpot · ${f.tests} Tests · ${f.echt} echt`);
  for (const m of Object.keys(f.monate).sort()) {
    const x = f.monate[m];
    const g = Object.entries(x.gruppen).map(([n, v]) => `${n} ${v}`).join(' · ');
    console.log(`  ${m}  ${String(x.gesamt).padStart(4)}   Ads ${x.herkunft.ads ?? 0} · Website ${x.herkunft.website ?? 0} · Kampagne ${x.herkunft.kampagne ?? 0}${g ? '   | ' + g : ''}`);
  }
}
console.log(`\n→ ${ZIEL.replace(ROOT + '/', '')}`);
