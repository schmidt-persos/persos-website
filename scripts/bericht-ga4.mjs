// Liest den GA4-Export "Pages and screens" (PDF, gefiltert auf /bewerbung_gesendet,
// zweite Spalte Session source / medium) und schreibt die Herkunft der
// abgeschlossenen Bewerbungen und Anfragen als JSON.
//
//   node scripts/bericht-ga4.mjs [pdf]
//   → research/healthcheck/data/ga4-danke-herkunft.json
//
// WARUM DIE DANKE-SEITE: GA4 hat fuer PERSOS keine Key events. Nach jedem
// erfolgreichen Absenden leitet die Website auf /bewerbung_gesendet weiter; ein
// Aufruf dieser Seite ist deshalb der Messpunkt. Gegenprobe 27.09.2026: 550
// Aufrufe gegen 546 echte HubSpot-Einsendungen im selben Zeitraum.
//
// GRENZE: Der PDF-Export enthaelt nur die sichtbare Tabellenseite (10 Zeilen).
// Der Rest (Gesamt minus Summe der Zeilen) wird ausgewiesen, nicht geschaetzt.
//
// Drei Zustaende: 0 sauber · 1 konnte nicht laufen · 2 Datei passt nicht.
import { execFileSync } from 'node:child_process';
import { writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PDF = process.argv[2] ?? join(ROOT, 'research/healthcheck/data/ga4-danke-seite-herkunft-2026-04-01-bis-09-27.pdf');
if (!existsSync(PDF)) { console.error(`⚠ KONNTE NICHT LAUFEN: ${PDF} fehlt`); process.exit(1); }

let text;
try { text = execFileSync('pdftotext', ['-layout', PDF, '-'], { encoding: 'utf8' }); }
catch { console.error('⚠ KONNTE NICHT LAUFEN: pdftotext fehlt (brew install poppler)'); process.exit(1); }

const zeitraum = text.match(/([A-Z][a-z]{2} \d+ - [A-Z][a-z]{2} \d+, \d{4})/)?.[1];
if (!/search\s+bewerbung_gesendet/.test(text) || !/Session source \/ medium/.test(text)) {
  console.error('❌ Export ist nicht auf /bewerbung_gesendet mit Session source / medium gefiltert'); process.exit(2);
}
const zahl = (s) => Number(s.replace(/,/g, ''));
// Gesamtzeile: erste Zeile mit Views und Active users direkt nach dem Tabellenkopf
const gesamt = text.match(/Total revenue[\s\S]*?\n\s*([\d,]+)\s+([\d,]+)\s+[\d.]+/);
const zeilen = [...text.matchAll(/^\s*\d+\s+\/bewerbung_gesendet\s+(.+?)\s{2,}(?:warning_amber\s+)?([\d,]+) \([\d.]+%\)\s+([\d,]+) \(/gm)]
  .map((m) => ({ quelle: m[1].replace(/\s+warning_amber$/, '').trim(), aufrufe: zahl(m[2]), personen: zahl(m[3]) }));
if (!gesamt || zeilen.length === 0) { console.error('❌ Tabelle nicht lesbar'); process.exit(2); }

const GRUPPE = (q) =>
  /google \/ cpc|adwords \/ ppc|\/ cpc|\/ ppc/.test(q) ? 'Google Ads'
  : /^\(direct\)/.test(q) ? 'Direktaufruf'
  : /^google \/ organic/.test(q) ? 'Google-Suche'
  : /google_jobs/.test(q) ? 'Google-Stellenkasten'
  : /organic|chatgpt|perplexity|gemini/.test(q) ? 'Andere Suchmaschinen und KI'
  : /tagassistant/.test(q) ? 'Test (Google Tag Assistant)'
  : 'nicht zuordenbar';
const gruppen = {};
for (const z of zeilen) {
  const g = GRUPPE(z.quelle);
  gruppen[g] ??= { aufrufe: 0, personen: 0, quellen: [] };
  gruppen[g].aufrufe += z.aufrufe; gruppen[g].personen += z.personen; gruppen[g].quellen.push(z.quelle);
}
const gesamtAufrufe = zahl(gesamt[1]);
const summe = zeilen.reduce((a, z) => a + z.aufrufe, 0);
const aus = {
  erzeugt: new Date().toISOString(), quelle: PDF.replace(ROOT + '/', ''), zeitraum,
  gesamt: { aufrufe: gesamtAufrufe, personen: zahl(gesamt[2]) },
  nicht_im_export: { aufrufe: gesamtAufrufe - summe },
  gruppen, zeilen,
};
writeFileSync(join(ROOT, 'research/healthcheck/data/ga4-danke-herkunft.json'), JSON.stringify(aus, null, 2) + '\n');
console.log(`GA4 ${zeitraum}: ${gesamtAufrufe} Aufrufe der Danke-Seite, ${zeilen.length} Zeilen gelesen, ${aus.nicht_im_export.aufrufe} nicht im Export`);
for (const [g, v] of Object.entries(gruppen)) console.log(`  ${g.padEnd(30)} ${String(v.aufrufe).padStart(4)} Aufrufe  ${String(v.personen).padStart(4)} Personen`);
