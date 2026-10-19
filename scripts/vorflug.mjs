// Ein Befehl, der alles faehrt, was vor einem Deploy geprueft gehoert.
//
//   npm run vorflug
//
// WARUM EIN SAMMELBEFEHL: Sechs einzelne Aufrufe werden entweder unvollstaendig
// oder mehrfach gemacht. Hier laeuft die Runde EINMAL, auf dem Stand, der
// ausgeliefert wird, und druckt eine Tabelle.
//
// DREI ZUSTAENDE, NICHT ZWEI — und der wichtigste ist der mittlere:
//   gemessen und sauber      → 0
//   KONNTE NICHT LAUFEN      → 1   niemand weiss, was der Pruefer gesagt haette
//   gemessen und gefallen    → 2
// Ein Pruefer, der nicht laufen konnte, ist UNGEPRUEFT — nicht gruen. Ein
// Prueflauf, der das verwechselt, meldet "alles gruen" und meint "nichts gemessen".
//
// Ein roter Build bricht sofort ab. Sonst messen alle folgenden Pruefer den
// alten Ausgabestand und werden gruen.
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCHRITTE = [
  { name: 'Typen-Gate',       cmd: 'node', args: ['scripts/gate-typen.mjs'],       abbruchBeiRot: true },
  { name: 'Build',            cmd: 'npm',  args: ['run', 'build'],                 abbruchBeiRot: true },
  // Alte Adressen, noindex in der Sitemap. Stand ein halbes Jahr unbemerkt
  // live, weil keiner der Pruefer SEO sah. Apex 308 nur mit --live.
  { name: 'SEO (Adressen, Sitemap)', cmd: 'node', args: ['scripts/gate-seo.mjs'] },
  // Seite Pflegefachkraft: Lohnangabe rechtssicher (Owner 16.10.2026) — Rechnung geht auf,
  // Einordnung an jeder Zahl, Lohnbausteine im Aufklapper, Zuschlaege nie als Teil der Zahl.
  { name: 'Lohnangabe Pflegefachkraft', cmd: 'node', args: ['scripts/gate-pfk-lohn.mjs'] },
  // Goldene Regel (Owner 19.10.2026): jeder Hoechstwert mit Sternchen hat auf derselben Seite seine Zusammensetzung,
  // jede Rechnung = Owner-Sheet, kein Sternchen ohne Hinweis-Fenster.
  { name: 'Lohn auf allen Seiten', cmd: 'node', args: ['scripts/gate-lohn-alle-seiten.mjs'] },
  // Quiz-Ergebnis und Danke-Seite entstehen erst im Browser: Rechnung, Sternchen am Begriff, keine alten Woerter (Konzept 19.10.2026).
  { name: 'Lohn in Quiz und Danke-Seite', cmd: 'node', args: ['scripts/gate-lohn-quiz.mjs'] },
  { name: 'Formular-Inventur',cmd: 'node', args: ['scripts/scan-formulare.mjs'] },
  // Jedes Bild muss eine Herkunft haben. Ohne diesen Schritt haengt die
  // KI-Kennzeichnung daran, dass jemand daran denkt.
  { name: 'Bildherkunft',     cmd: 'node', args: ['scripts/gate-bildherkunft.mjs'] },
  { name: 'Alle Formular-Flows', cmd: 'node', args: ['scripts/verify-quiz-flows.mjs'] },
  { name: 'HubSpot-Felder',   cmd: 'node', args: ['scripts/gate-hubspot-felder.mjs'] },
  // Lief bisher NUR im Waechter. Lokal gruen hiess damit nicht, dass der
  // Pruefstand ueberhaupt jede Sende-Stelle betritt — genau die Luecke, an der
  // der Vorgaenger gescheitert ist.
  { name: 'Deckung des Pruefstands', cmd: 'node', args: ['scripts/gate-deckung.mjs'] },
  // Der erste Moment auf den fuenf bezahlten Landingpages: liegt etwas ueber
  // Hero und CTA? Ohne Bilder — die schreibt `npm run sicht:ads` auf Zuruf.
  { name: 'Erster Moment (Ads-LPs)', cmd: 'node', args: ['scripts/sicht-ads-lp.mjs'] },
  // Die Danke-Seite hat drei Gesichter, man sieht immer nur eines. Ohne diesen
  // Schritt prueft man beim Entwickeln eines und behauptet die anderen zwei.
  { name: 'Danke-Seite (3 Zustaende)', cmd: 'node', args: ['scripts/sicht-danke.mjs'] },
  { name: 'Funnel-Landkarte', cmd: 'node', args: ['scripts/build-funnel-landkarte.mjs'] },
];

const ergebnisse = [];
let abgebrochen = null;

for (const s of SCHRITTE) {
  if (abgebrochen) { ergebnisse.push({ ...s, zustand: 'nicht gelaufen', code: null }); continue; }
  process.stdout.write(`\n▶ ${s.name} …\n`);
  const r = spawnSync(s.cmd, s.args, { cwd: ROOT, stdio: 'inherit' });
  const code = r.status;
  const zustand = code === 0 ? 'sauber' : code === 1 ? 'KONNTE NICHT LAUFEN' : 'gefallen';
  ergebnisse.push({ ...s, zustand, code });
  if (code !== 0 && s.abbruchBeiRot) abgebrochen = { name: s.name, code };
}

console.log('\n\n╔════════════════════════════════════════════════════════════');
console.log('║  Vorflug — alles, was vor einem Deploy geprueft gehoert');
console.log('╚════════════════════════════════════════════════════════════\n');
for (const e of ergebnisse) {
  const z = { 'sauber': '✅ sauber', 'gefallen': '❌ gefallen',
              'KONNTE NICHT LAUFEN': '⚠  KONNTE NICHT LAUFEN', 'nicht gelaufen': '⊘  nicht gelaufen' }[e.zustand];
  console.log('  ' + e.name.padEnd(26) + z + (e.code === null ? '' : `   (Code ${e.code})`));
}

if (abgebrochen) {
  console.log(`\n  ABGEBROCHEN nach "${abgebrochen.name}". Alles danach ist UNGEPRUEFT,`);
  console.log('  nicht gruen — ein Pruefer auf einem roten Build misst den alten Stand.\n');
  // Frueher endete jeder Abbruch mit 1 = "konnte nicht laufen". Ein GEFUNDENER
  // Befund (Code 2) wurde damit zum Werkzeugproblem umetikettiert — ausgerechnet
  // an der Stelle, fuer die es die drei Zustaende gibt. Der Grund bleibt jetzt
  // erhalten.
  process.exit(abgebrochen.code === 2 ? 2 : 1);
}
const nichtGelaufen = ergebnisse.filter((e) => e.zustand === 'KONNTE NICHT LAUFEN');
const gefallen = ergebnisse.filter((e) => e.zustand === 'gefallen');
if (nichtGelaufen.length) {
  console.log(`\n  ${nichtGelaufen.length} Pruefer KONNTE NICHT LAUFEN. Das ist nicht gruen —`);
  console.log('  niemand weiss, was er gesagt haette.\n');
  process.exit(1);
}
if (gefallen.length) { console.log(`\n  ${gefallen.length} Pruefer gefallen. NICHT deployen.\n`); process.exit(2); }
console.log('\n  Alles gemessen und sauber. Deployen.\n');
