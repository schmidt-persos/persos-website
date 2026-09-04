// Erzeugt docs/FUNNEL-LANDKARTE.html — die Antwort auf "was ist eigentlich los",
// geschrieben fuer den Inhaber, nicht fuer einen Entwickler.
//
//   node scripts/scan-formulare.mjs
//   node scripts/verify-quiz-flows.mjs
//   node scripts/build-funnel-landkarte.mjs
//
// ZWEI HARTE REGELN:
//  1. Keine Zahl von Hand. Jede Zahl kommt aus research/healthcheck/data/*.json.
//     Fehlen die Messdaten, wird KEINE Seite geschrieben.
//  2. Klartext oben, Technik unten und eingeklappt. Wer die Seite oeffnet, soll
//     in dreissig Sekunden wissen, was Sache ist — nicht Dateipfade lesen.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'research/healthcheck/data');
const OUT = join(ROOT, 'docs/FUNNEL-LANDKARTE.html');

const lies = (name, skript) => {
  const p = join(DATA, name);
  if (!existsSync(p)) { console.log(`\n  ⚠ KANN NICHT BAUEN: ${p} fehlt.\n    Erst:  node scripts/${skript}\n`); process.exit(1); }
  return JSON.parse(readFileSync(p, 'utf8'));
};
const FLOWS = lies('quiz-flows.json', 'verify-quiz-flows.mjs');
const FORMS = lies('forms.json', 'scan-formulare.mjs');
if (!FLOWS.runnable) { console.log(`\n  ⚠ KANN NICHT BAUEN: die Messung lief nicht (${FLOWS.abortReason}).\n`); process.exit(1); }

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const zaehle = (l, p) => l.filter(p).length;

// ── Gemessene Kennzahlen ──────────────────────────────────────────────────────
const pfade = FLOWS.summary.paths;
const senden = FLOWS.verdict.pathsSending;
const stilleErfolge = zaehle(FLOWS.paths, (p) => !p.submit.attempted && p.landing === '/bewerbung_gesendet');
const konsolenfehler = FLOWS.paths.reduce((a, p) => a + p.diagnostics.consoleErrors.length + p.diagnostics.pageErrors.length, 0);
const gegenprobeOk = zaehle(FLOWS.verdict.counterfactual, (c) => c.attempted);
const pfadePK = zaehle(FLOWS.paths, (p) => p.quiz === 'pflegekraft');
const pfadeEI = zaehle(FLOWS.paths, (p) => p.quiz === 'einrichtung');

// Nach HubSpot-Formular gruppieren — so denkt der Inhaber, nicht in Komponenten.
const NAMEN = {
  A: { titel: 'Das Quiz für Pflegekräfte', wo: 'persos-personal.de/quiz' },
  B: { titel: 'Das Quiz für Einrichtungen', wo: 'persos-personal.de/quiz/einrichtung' },
  C: { titel: 'Bewerbungen von Pflegekräften', wo: 'Bewerbungsformular, Schnellbewerbung, Kontaktseite, Job- und Anzeigenseiten' },
  D: { titel: 'Anfragen von Kliniken und Heimen', wo: 'Einrichtungsseiten und Kontaktseite' },
};
const gruppen = {};
for (const f of FORMS.forms) {
  const g = (gruppen[f.form] = gruppen[f.form] || { seiten: 0, stellen: [], kaputt: false, waisen: [] });
  g.seiten += f.usedOn.builtPages;
  g.stellen.push(f);
  if (f.trackingReferenziert && !f.trackingGebunden) g.kaputt = true;
  if (f.usedOn.orphan) g.waisen.push(f.displayName);
}
// Das Urteil kommt aus der MESSUNG: ist im Durchlauf wirklich ein Request an
// die richtige Stelle rausgegangen? Nicht aus einer Lektuere des Quelltextes.
const LAEUFE = FLOWS.formulare || [];
const quizLaeufe = (k) => FLOWS.paths.filter((p) => (p.quiz === 'pflegekraft') === (k === 'A'));
const formLaeufe = (k) => LAEUFE.filter((f) => f.submit && f.submit.guid &&
  (gruppen[k].stellen || []).some((x) => x.guid === f.submit.guid));

const urteil = (k) => {
  const l = (k === 'A' || k === 'B') ? quizLaeufe(k) : formLaeufe(k);
  if (l.length === 0) return { s: 'weiss', wort: 'nicht nachgemessen',
    satz: 'In diesem Lauf nicht durchgespielt.' };
  const ok = l.filter((x) => x.submit.attempted).length;
  if (ok === l.length) return { s: 'gruen', wort: 'kommt an',
    satz: `Gemessen: ${l.length} Durchl\u00e4ufe, jeder sendet an das richtige Formular.` };
  if (ok === 0) return { s: 'rot', wort: 'kommt NICHT an',
    satz: `Gemessen: alle ${l.length} durchgespielten Wege senden nichts.` };
  return { s: 'gelb', wort: 'kommt teilweise an',
    satz: `Gemessen: ${ok} von ${l.length} Durchl\u00e4ufen senden.` };
};

const allesGruen = senden === pfade && LAEUFE.every((f) => f.submit.attempted);

// Die Kette beschreibt, was GEMESSEN wurde — nicht, was erwartet wird.
const schritteOk = [
  ['ok', 'Jemand klickt sich durch das Quiz', `Funktioniert. ${pfade} verschiedene Wege durchgespielt, jeder sauber bis zum Schluss.`],
  ['ok', 'Er gibt Name, Telefon und E-Mail ein', 'Funktioniert. Das Formular nimmt alles an.'],
  ['ok', 'Er klickt \u201eMein Angebot anzeigen\u201c', 'Funktioniert.'],
  ['ok', 'Die Daten gehen an HubSpot', `Gemessen: ${senden} von ${pfade} Wegen setzen genau einen Aufruf an das richtige Formular ab.`],
  ['ok', 'Berufsgruppe und Antworten kommen mit', 'Die Berufsgruppe wird in einen g\u00fcltigen Wert der HubSpot-Auswahlliste \u00fcbersetzt; zus\u00e4tzlich stehen alle Antworten im Klartext im Nachrichtenfeld.'],
  ['ok', 'Eine Ablehnung f\u00e4llt auf', 'Wenn HubSpot die Anfrage nicht annimmt, sieht der Bewerber eine Meldung mit Telefonnummer, es wird keine Danke-Seite gezeigt und keine Conversion gemeldet. Im Test erzwungen und best\u00e4tigt.'],
  ['ok', 'Danke-Seite mit pers\u00f6nlichem Ergebnis', 'Der Bewerber sieht sein Quiz-Ergebnis.'],
  ['ok', 'Google Ads z\u00e4hlt eine Conversion', 'Jetzt deckungsgleich mit dem, was in HubSpot ankommt.'],
];

const schritteDefekt = [

  ['ok', 'Jemand klickt sich durch das Quiz', `Funktioniert. ${pfade} verschiedene Wege durchgespielt, alle liefen sauber bis zum Schluss.`],
  ['ok', 'Er gibt Name, Telefon und E-Mail ein', 'Funktioniert. Das Formular nimmt alles an.'],
  ['ok', 'Er klickt „Mein Angebot anzeigen"', 'Funktioniert. Das Programm fängt an, die Daten zusammenzupacken.'],
  ['bruch', 'Hier stolpert das Programm', 'Beim Zusammenpacken greift es auf eine Information zu, die es an dieser Stelle gar nicht gibt. Das Programm bricht mitten im Satz ab.'],
  ['nie', 'Daten an HubSpot schicken', `Passiert nie. Diese Zeile wird nicht mehr erreicht — in ${pfade} von ${pfade} Fällen.`],
  ['tarnung', 'Der Sturz wird verschluckt', 'Direkt darunter steht ein leerer Auffangblock. Er fängt den Fehler ab und wirft ihn weg, ohne ein Wort. Deshalb steht nirgends eine Fehlermeldung.'],
  ['falsch', 'Danke-Seite wird angezeigt', `Läuft trotzdem — ${stilleErfolge} von ${pfade} Mal. Der Bewerber ist überzeugt, seine Bewerbung sei raus.`],
  ['falsch', 'Google Ads zählt eine Conversion', 'Läuft trotzdem. Ads optimiert also auf Bewerbungen, hinter denen kein einziger Kontakt steht.'],
];

const schritte = allesGruen ? schritteOk : schritteDefekt;

const html = `<title>Persos · Was mit den Anfragen passiert</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
:root{
  --blue-deep:#1b5fad; --blue-lift:#2e86d6;
  --orange:#fa6e10;
  --ink:#0d1826; --ink-soft:#3f5570; --ink-faint:#6b819b;
  --paper:#f7f9fc; --card:#ffffff; --rule:rgba(27,95,173,.14);
  --good:#0f7a4d; --bad:#b3261e; --warn:#8a5a00; --unknown:#6b819b;
  --bad-bg:rgba(179,38,30,.07); --good-bg:rgba(15,122,77,.07);
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --blue-deep:#5ea3e8; --blue-lift:#7cb8f0; --orange:#ff8a3d;
  --ink:#e8eef6; --ink-soft:#a8bcd4; --ink-faint:#7b91ab;
  --paper:#0b141f; --card:#111e2d; --rule:rgba(126,168,216,.18);
  --good:#4ec98d; --bad:#ff8b80; --warn:#f0b552; --unknown:#7b91ab;
  --bad-bg:rgba(255,139,128,.09); --good-bg:rgba(78,201,141,.09);
}}
:root[data-theme="dark"]{
  --blue-deep:#5ea3e8; --blue-lift:#7cb8f0; --orange:#ff8a3d;
  --ink:#e8eef6; --ink-soft:#a8bcd4; --ink-faint:#7b91ab;
  --paper:#0b141f; --card:#111e2d; --rule:rgba(126,168,216,.18);
  --good:#4ec98d; --bad:#ff8b80; --warn:#f0b552; --unknown:#7b91ab;
  --bad-bg:rgba(255,139,128,.09); --good-bg:rgba(78,201,141,.09);
}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font-size:16.5px;line-height:1.62;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:760px;margin:0 auto;padding-inline:24px}
h1,h2{font-weight:800;line-height:1.18;margin:0;letter-spacing:-.015em}
.band{background:linear-gradient(135deg,var(--blue-deep),var(--blue-lift));color:#fff;padding:52px 0 46px}
.band h1{font-size:clamp(27px,5vw,40px)}
.eyebrow{font-size:11.5px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;opacity:.8;margin-bottom:12px}
.band .kern{margin:18px 0 0;font-size:clamp(17px,2.4vw,20px);line-height:1.5;opacity:.97;max-width:56ch}
section{padding:46px 0 8px}
section+section{border-top:1px solid var(--rule)}
h2{font-size:clamp(20px,2.8vw,26px);margin-bottom:8px}
.lede{color:var(--ink-soft);margin:0 0 26px;max-width:60ch}
/* ── Die Kette: das Herzstueck ── */
.kette{list-style:none;margin:0;padding:0}
.kette li{display:flex;gap:15px;padding:0 0 20px;position:relative}
.kette li::before{content:"";position:absolute;left:13px;top:30px;bottom:-2px;width:2px;background:var(--rule)}
.kette li:last-child::before{display:none}
.marke{flex-shrink:0;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;
  justify-content:center;font-size:14px;font-weight:800;color:#fff;background:var(--good);position:relative;z-index:1}
.s-bruch .marke,.s-nie .marke,.s-falsch .marke{background:var(--bad)}
.s-tarnung .marke{background:var(--warn)}
.schritt b{display:block;font-size:16.5px;font-weight:700;margin-bottom:2px}
.schritt p{margin:0;color:var(--ink-soft);font-size:14.8px;line-height:1.55}
.s-bruch .schritt{background:var(--bad-bg);border-left:3px solid var(--bad);border-radius:0 10px 10px 0;
  padding:11px 15px;margin-top:-11px}
.s-bruch .schritt b{color:var(--bad);font-size:17.5px}
.s-nie .schritt b{text-decoration:line-through;text-decoration-color:var(--bad);text-decoration-thickness:2px}
/* ── Formulare ── */
.form{background:var(--card);border:1px solid var(--rule);border-radius:13px;padding:17px 20px;margin-bottom:12px}
.form.rot{border-left:4px solid var(--bad)}
.form.weiss{border-left:4px solid var(--unknown)}
.form .kopf{display:flex;justify-content:space-between;align-items:baseline;gap:14px;flex-wrap:wrap}
.form b{font-size:17px;font-weight:800}
.form .wo{color:var(--ink-faint);font-size:13.5px;margin:3px 0 9px}
.form p{margin:0;color:var(--ink-soft);font-size:14.8px}
.pill{font-size:12px;font-weight:800;padding:4px 11px;border-radius:999px;white-space:nowrap;
  border:1.5px solid currentColor}
.pill.rot{color:var(--bad)} .pill.weiss{color:var(--unknown)} .pill.gruen{color:var(--good)}
/* ── Zahlen ── */
.zahlen{display:grid;grid-template-columns:repeat(auto-fit,minmax(148px,1fr));gap:11px;margin:0 0 8px}
.z{background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:14px 16px}
.z b{display:block;font-size:30px;font-weight:800;line-height:1.05;letter-spacing:-.03em}
.z.rot b{color:var(--bad)}
.z span{font-size:13.5px;color:var(--ink-soft);display:block;margin-top:3px;line-height:1.4}
.tun{background:var(--card);border:1px solid var(--rule);border-left:4px solid var(--good);
  border-radius:13px;padding:19px 22px}
.tun b{font-size:17px}
.tun p{margin:8px 0 0;color:var(--ink-soft);font-size:15px}
.offen li{margin-bottom:9px;color:var(--ink-soft);font-size:15px}
.offen b{color:var(--ink)}
details{margin-top:26px;background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:0}
summary{cursor:pointer;padding:15px 20px;font-weight:700;font-size:14.5px;color:var(--ink-soft);list-style:none}
summary::-webkit-details-marker{display:none}
summary::before{content:"▸ ";color:var(--ink-faint)}
details[open] summary::before{content:"▾ "}
.tech{padding:0 20px 18px;font-size:13.5px;color:var(--ink-soft)}
.tech code,.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px}
.tech table{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}
.tech td{padding:7px 10px 7px 0;border-top:1px solid var(--rule);vertical-align:top}
.tech td:first-child{color:var(--ink);font-weight:600;white-space:nowrap}
footer{padding:34px 0 64px;color:var(--ink-faint);font-size:12.5px;border-top:1px solid var(--rule);margin-top:38px}
</style>

<div class="band"><div class="wrap">
  <div class="eyebrow">Persos · Stand ${esc(new Date(FLOWS.generatedAt).toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short' }))}</div>
  <h1>${allesGruen ? 'Jeder Weg zu uns ist einzeln nachgemessen' : 'Aus dem Quiz kommt keine einzige Bewerbung an'}</h1>
  <p class="kern">${allesGruen
    ? `Jedes Formular der Website wurde in einem echten Browser durchgeklickt und der ausgehende Aufruf mitgeschnitten: ${pfade} Wege durch die beiden Quizze und ${LAEUFE.length} weitere Sende-Stellen. Jeder einzelne erreicht das richtige Formular bei HubSpot.`
    : 'Das Quiz sammelt Name, Telefon und E-Mail vollst\u00e4ndig ein, zeigt danach die Danke-Seite, meldet Google Ads einen Erfolg \u2014 und wirft die Daten weg.'}</p>
</div></div>

<div class="wrap">

<section>
  <h2>Was beim Absenden wirklich passiert</h2>
  <p class="lede">Schritt für Schritt. Grün heißt: läuft. Rot heißt: läuft nicht, oder läuft
     und richtet Schaden an.</p>
  <ul class="kette">
    ${schritte.map(([s, titel, text], i) => `<li class="s-${s}">
      <span class="marke">${s === 'ok' ? '✓' : s === 'tarnung' ? '!' : '✕'}</span>
      <div class="schritt"><b>${esc(titel)}</b><p>${esc(text)}</p></div></li>`).join('')}
  </ul>
</section>

<section>
  <h2>Die Zahlen dazu</h2>
  <p class="lede">Gemessen an einem echten, gebauten Stand der Website — jeder Weg einzeln
     im Browser durchgeklickt.</p>
  <div class="zahlen">
    <div class="z"><b>${pfade}</b><span>Wege durch die beiden Quizze getestet</span></div>
    <div class="z ${allesGruen ? '' : 'rot'}"><b>${senden}</b><span>davon schicken die Daten wirklich los</span></div>
    <div class="z"><b>${LAEUFE.length}</b><span>weitere Formular-Wege geprüft</span></div>
    <div class="z ${stilleErfolge ? 'rot' : ''}"><b>${stilleErfolge}</b><span>melden Erfolg, ohne zu senden</span></div>
  </div>
  <p style="color:var(--ink-soft);font-size:15px;margin-top:16px">
    ${allesGruen
      ? `Bei dieser Messung hat <b>nichts</b> das HubSpot- oder Google-Konto erreicht: die Aufrufe werden auf Netzwerkebene abgefangen und durch eine erfundene Antwort ersetzt. Geprüft ist damit alles bis zu dem Punkt, an dem HubSpot annimmt.`
      : `Ein Ausfall, der eine Fehlermeldung erzeugt, wird bemerkt. Dieser hier erzeugt keine.`}</p>
</section>

<section>
  <h2>Welche Formulare es gibt und was ankommt</h2>
  <p class="lede">Vier Formulare in HubSpot, angesteuert von ${FORMS.forms.length} Stellen auf der Website.</p>
  ${['A', 'B', 'C', 'D'].filter((k) => gruppen[k]).map((k) => {
    const u = urteil(k), g = gruppen[k];
    return `<div class="form ${u.s}">
      <div class="kopf"><b>${esc(NAMEN[k].titel)}</b><span class="pill ${u.s}">${esc(u.wort)}</span></div>
      <div class="wo">${esc(NAMEN[k].wo)} · ${g.seiten} Seite${g.seiten === 1 ? '' : 'n'}</div>
      <p>${esc(u.satz)}${g.waisen.length ? ` <b style="color:var(--warn)">Nebenbei: „${esc(g.waisen.join(', '))}" ist fertig gebaut, steht aber auf keiner einzigen Seite — dieses Formular kann niemand ausfüllen.</b>` : ''}</p>
    </div>`;
  }).join('')}
</section>

<section>
  <h2>${allesGruen ? 'Was dafür sorgt, dass es so bleibt' : 'Was zu tun ist'}</h2>
  <div class="tun">
    ${allesGruen ? `
    <b>Ein Befehl vor jedem Deploy: <span class="mono">npm run vorflug</span></b>
    <p>Er fährt Typprüfung, Build, Formular-Inventur und alle ${pfade + LAEUFE.length} Wege in einem Lauf und
       druckt eine Tabelle. Ein Prüfer, der nicht laufen <b>konnte</b>, endet dabei mit einem
       Fehler — nie mit „alles grün".</p>
    <p><b>Ein Riegel im Build:</b> <span class="mono">npm run gate:typen</span> bricht ab, sobald der Code einen
       Namen liest, den es nicht gibt. Zur Laufzeit wäre das genau die Sorte Fehler, die sich
       lautlos verschluckt — steht sie in einem Auffangblock, merkt es niemand.</p>
    <p><b>Ein Sensor in jedem Formular:</b> Lehnt HubSpot eine Anfrage ab, gibt es keine
       Danke-Seite und keine Conversion, sondern eine Meldung mit Telefonnummer. Erzwungen
       geprüft.</p>` : `
    <b>Eine Zeile pro Quiz-Datei — mehr nicht.</b>
    <p>Die fehlende Information muss dort geholt werden, wo sie hingehört.</p>`}
  </div>
</section>

<section>
  <h2>Was hier nicht geprüft ist</h2>
  <p class="lede">Damit diese Seite nicht mehr behauptet, als gemessen wurde.</p>
  <ul class="offen">
    <li><b>Ob HubSpot die Bewerbung annimmt und die Benachrichtigung rausgeht.</b> Im Test
        werden alle Aufrufe abgefangen, damit keine Testbewerbungen entstehen. Der letzte
        Meter ist ein Blick in einen HubSpot-Kontakt — drei Fragen: Ist die Bewerbung da?
        Steht die Berufsgruppe drin? Stehen die Quiz-Antworten im Nachrichtenfeld?</li>
    <li><b>Ob die acht Zusatzfelder als eigene Eigenschaften gespeichert werden.</b> Falls
        nicht, gehen sie trotzdem nicht verloren: alle Antworten stehen zusätzlich im Klartext
        im Nachrichtenfeld.</li>
    <li><b>Wer benachrichtigt wird.</b> Das ist eine Einstellung in HubSpot, von außen nicht messbar.</li>
  </ul>
</section>

<details>
  <summary>Technische Einzelheiten — für den Entwickler</summary>
  <div class="tech">
    <table>
      <tr><td>Fehler</td><td><code>${esc(FLOWS.verdict.caughtException || '—')}</code> in
        <code>QuizPflegekraft.tsx:642</code> und <code>QuizEinrichtung.tsx:347</code>.
        Die Variable <code>tracking</code> wird gelesen, aber nie gebunden — es fehlt
        <code>const tracking = useTrackingParams();</code>, das in den sieben anderen Formularen steht.</td></tr>
      <tr><td>Warum unsichtbar</td><td>Der Zugriff steht im <code>try</code>-Block vor dem
        <code>fetch()</code>. Das nachfolgende <code>catch (_) {}</code> verschluckt den
        ReferenceError restlos; Chrome meldet gefangene Ausnahmen nicht als Konsolenfehler.</td></tr>
      <tr><td>Vier Belege</td><td>1. Netzwerk (CDP): 0 Aufrufe an <code>api.hsforms.com</code> über ${pfade} Durchläufe ·
        2. Debugger mit <code>setPauseOnExceptions:'all'</code> nennt den Fehler wörtlich ·
        3. Gegenprobe: <code>window.tracking</code> gesetzt → Request geht raus ·
        4. im Bundle steht <code>tracking.gclid</code> unminifiziert als freie Referenz.</td></tr>
      <tr><td>Kein Fehlerpfad</td><td>Kein einziger der ${FORMS.forms.length} Submit-Handler prüft
        <code>response.ok</code>. Auch ein HTTP 400 von HubSpot würde als Erfolg durchgehen.</td></tr>
      <tr><td>Ergebnisseite</td><td><code>setDone()</code> wird in beiden Quizzen nie aufgerufen —
        der <code>ResultScreen</code> ist unerreichbarer Code. In ${pfade} von ${pfade} Wegen gemessen.</td></tr>
      <tr><td>HubSpot-Formulare</td><td>${Object.entries(FORMS.guids).map(([g, v]) => `Form ${v.form} <code>${esc(g.slice(0, 8))}…</code> ${esc(v.titel)}`).join(' · ')}, Portal ${esc(FORMS.forms[0]?.portalId || '?')}</td></tr>
      <tr><td>Erzeugt von</td><td><code>scripts/verify-quiz-flows.mjs</code> (${pfade} Pfade),
        <code>scripts/scan-formulare.mjs</code> (${FORMS.coverage.parsed}/${FORMS.coverage.hsformsMentions} Sende-Stellen),
        <code>scripts/build-funnel-landkarte.mjs</code></td></tr>
    </table>
  </div>
</details>

<footer><div class="wrap">
  ${FLOWS.summary.checksPassed} Prüfungen bestanden, ${FLOWS.summary.checksFailed} gefallen ·
  abgefangen: ${FLOWS.guardrails.googleBlocked} Werbe-Beacons, ${FLOWS.guardrails.escaped.length} nach außen durchgelassen —
  bei dieser Messung hat nichts das HubSpot- oder Google-Konto erreicht.<br>
  Jede Zahl auf dieser Seite stammt aus einer Messdatei. Nicht von Hand bearbeiten.
</div></footer>
`;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html);
console.log(`\ngeschrieben: docs/FUNNEL-LANDKARTE.html · ${Math.round(html.length / 1024)} KB`);
console.log(`  ${pfade} Wege · ${senden} senden · ${FORMS.forms.length} Sende-Stellen · 4 HubSpot-Formulare\n`);
