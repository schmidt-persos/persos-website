// Liest die GA4-Exporte vom 27.09.2026 (PDF, Zeitraum 1. April bis 27. September)
// und schreibt Besucher, Besuche, Seitenaufrufe, Kanaele und Einstiegsseiten.
//
//   node scripts/bericht-ga4-traffic.mjs
//   → research/healthcheck/data/ga4-traffic.json
//
// Quelle: research/healthcheck/data/ga4-export-2026-09-27/*.pdf (vom Owner exportiert).
// Gelesen mit pdftotext (poppler). Gegenprobe mit zwei verschiedenen Berichten:
// Besuche aus "Traffic acquisition" = Besuche aus "Landing page", Besucher aus
// "Pages and screens" = Besucher aus "Landing page". Weicht eines ab, bricht das
// Skript ab, statt eine falsch gelesene Zahl weiterzugeben.
//
// Drei Zustaende: 0 sauber · 1 konnte nicht laufen · 2 Gegenprobe rot.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'research/healthcheck/data/ga4-export-2026-09-27');
const ZIEL = join(ROOT, 'research/healthcheck/data/ga4-traffic.json');

function text(datei) {
  try { return execFileSync('pdftotext', ['-layout', join(DIR, datei), '-'], { encoding: 'utf8' }); }
  catch (e) { console.error(`⚠ KONNTE NICHT LAUFEN: ${datei}: ${e.message}`); process.exit(1); }
}
const n = (s) => Number(String(s).replace(/,/g, ''));
const zeilen = (t) => t.split('\n').map((z) => z.trim()).filter(Boolean);
// Summenzeile: steht direkt vor der Zeile "Total". NICHT "erste Zahlenzeile" –
// die Achsenbeschriftung des Diagramms ("05  12  19 …") sieht genauso aus.
function summe(t) {
  const z = zeilen(t); const i = z.indexOf('Total');
  const s = z[i - 1];
  if (i < 1 || !/^[\d,]+\s{2,}[\d,]+/.test(s)) { console.error('⚠ KONNTE NICHT LAUFEN: keine Summenzeile vor "Total"'); process.exit(1); }
  return s.split(/\s{2,}/);
}
// Tabellenzeilen: "<nr>  <name>  <zahl> (<anteil>%) ..."
function reihen(t) {
  return zeilen(t).map((x) => x.match(/^(\d{1,2})\s{2,}(.+?)\s{2,}([\d,]+) \(([\d.]+)%\)\s+(.*)$/)).filter(Boolean)
    .map(([, nr, name, wert, , rest]) => ({ nr: +nr, name: name.trim(), wert: n(wert), rest: rest.split(/\s{2,}/) }));
}

const kanal = text('traffic-acquisition-channel.pdf');
const kanalSumme = summe(kanal);
const kanaele = reihen(kanal).map((r) => ({ kanal: r.name, besuche: r.wert, aktive_besuche: n(r.rest[0].split(' ')[0]) }));

const nutzer = text('user-acquisition-channel.pdf');
const nutzerSumme = summe(nutzer);

const seiten = text('pages-and-screens-2.pdf');
const seitenSumme = summe(seiten);
const seitenTop = reihen(seiten).map((r) => ({ seite: r.name, aufrufe: r.wert, besucher: n(r.rest[0].split(' ')[0]) }));
const seitenGesamt = Number(seiten.match(/1-10 of (\d+)/)?.[1]);

const einstieg = text('landing-page.pdf');
const einstiegSumme = summe(einstieg);
const einstiegTop = reihen(einstieg).map((r) => ({ seite: r.name, besuche: r.wert, besucher: n(r.rest[0].split(' ')[0]) }));
const einstiegGesamt = Number(einstieg.match(/1-10 of (\d+)/)?.[1]);

// Alle 99 Seiten (Export mit 250 Zeilen je Seite), Schraegstrich-Varianten zusammengelegt.
const alle = text('pages-and-screens-alle.pdf');
const sek = (t) => { const m = t.match(/(?:(\d+)m)?\s*(?:(\d+)s)?/); return (+(m[1] ?? 0)) * 60 + (+(m[2] ?? 0)); };
const alleZeilen = reihen(alle).map((r) => ({ seite: r.name.replace(/\/$/, '') || '/', aufrufe: r.wert, besucher: n(r.rest[0].split(' ')[0]), sek: sek(r.rest[2]) }));
const alleGesamt = Number(alle.match(/1-(\d+) of (\d+)/)?.[2]);
// Berufsgruppe der Seite. Hilfskraft vor Fachkraft pruefen (pflegefachassistent).
const GRUPPE_SEITE = [
  ['Stellen für Hilfskräfte', /pflegehelfer|sitzwache|aph-kph|pflegefachassistent|stationsassistent|wachkoma/],
  ['Stellen für Fachkräfte', /^\/(jobs|recruiting)\/.*(gkp|gkkp|altenpfleger|ota|imc|intensiv|fgkp|krankenschwester|krankenpfleger|its)/],
  ['Stellen für andere Berufe', /rettung|sozialassistent|mfa|notfallsanit|buchhaltung|intern-bei|disposition/],
  ['Anzeigenseiten', /^\/(zeitarbeit-pflege-berlin|pflegeleasing-berlin|krankenschwester-berlin|krankenpfleger-berlin|pflege-jobs-berlin)$/],
  ['Seiten für Einrichtungen', /^\/(einrichtungen|entleiher-kunden|coachings)/],
];
const gruppen = {};
for (const z of alleZeilen) {
  const g = GRUPPE_SEITE.find(([, re]) => re.test(z.seite))?.[0] ?? 'Allgemeine Seiten';
  gruppen[g] ??= { aufrufe: 0, besucher: 0, _sekB: 0, seiten: new Set() };
  const x = gruppen[g]; x.aufrufe += z.aufrufe; x.besucher += z.besucher; x._sekB += z.sek * z.besucher; x.seiten.add(z.seite);
}
const seitenGruppen = Object.fromEntries(Object.entries(gruppen).map(([g, x]) => [g, { aufrufe: x.aufrufe, besucher_summe: x.besucher, sek_je_besucher: Math.round(x._sekB / x.besucher), seiten: [...x.seiten] }]));

// Geraete aus der Tech-Uebersicht (GA4 rundet dort ab 1.000 auf "1.8K").
const tech = text('tech-overview.pdf');
const geraet = (name) => { const m = tech.match(new RegExp(`web / ${name}\\s+([\\d.,]+K?)`)); return m ? m[1] : null; };
const kZahl = (v) => (v?.endsWith('K') ? Math.round(parseFloat(v) * 1000) : n(v));
const geraete = { handy: kZahl(geraet('mobile')), handy_gerundet: geraet('mobile')?.endsWith('K') ?? false, computer: kZahl(geraet('desktop')), tablet: kZahl(geraet('tablet')) };

const w = {
  besuche: n(kanalSumme[0]), aktive_besuche: n(kanalSumme[1]), aktiv_quote_prozent: Number(kanalSumme[2].replace('%', '')),
  dauer_je_besuch: kanalSumme[3],
  besucher: n(seitenSumme[1]), seitenaufrufe: n(seitenSumme[0]),
  nutzer_gesamt: n(nutzerSumme[0]), neue_besucher: n(nutzerSumme[1]), wiederkehrende: n(nutzerSumme[2]),
};

let rot = false;
// GA4 rechnet Summen naeherungsweise; die Zeilensumme darf bis 0,5 % abweichen.
const probe = (name, a, b, toleranz = 0) => { const ok = Math.abs(a - b) <= b * toleranz; console.log(`${ok ? '✓' : '❌'} ${name}: ${a} = ${b}`); if (!ok) rot = true; };
probe('Besuche Kanaele = Besuche Einstiegsseiten', w.besuche, n(einstiegSumme[0]));
probe('Besucher Seiten = Besucher Einstiegsseiten', w.besucher, n(einstiegSumme[1]));
probe('Seitenliste vollstaendig', alleZeilen.length, alleGesamt);
probe('Summe aller Seitenaufrufe = Gesamtaufrufe', alleZeilen.reduce((a, z) => a + z.aufrufe, 0), n(summe(alle)[0]), 0.005);
if (!geraete.handy || !geraete.computer) { console.error('⚠ KONNTE NICHT LAUFEN: Geraete nicht gefunden'); process.exit(1); }
probe('Summe der Kanalzeilen = Gesamtbesuche', kanaele.reduce((a, k) => a + k.besuche, 0), w.besuche, 0.005);
if (rot) { console.error('❌ Gegenprobe rot, nichts geschrieben.'); process.exit(2); }

const aus = {
  erzeugt: new Date().toISOString(), zeitraum: '2026-04-01 bis 2026-09-27',
  quelle: 'GA4-Exporte (PDF) in research/healthcheck/data/ga4-export-2026-09-27',
  hinweis: 'Seiten und Einstiegsseiten: nur die ersten 10 Zeilen des Exports',
  gesamt: w, kanaele,
  seiten: { gesamt_zeilen: seitenGesamt, top: seitenTop },
  einstiegsseiten: { gesamt_zeilen: einstiegGesamt, top: einstiegTop },
  seiten_gruppen: seitenGruppen, geraete,
  hinweis_gruppen: 'besucher_summe = Summe der Besucher je Seite (ein Besucher mehrerer Seiten zaehlt mehrfach); sek_je_besucher = aktive Zeit je Besucher, nach Besuchern gewichtet',
};
writeFileSync(ZIEL, JSON.stringify(aus, null, 2) + '\n');
console.log(w, geraete);
for (const [g, x] of Object.entries(seitenGruppen)) console.log(`  ${g.padEnd(28)} ${String(x.aufrufe).padStart(5)} Aufrufe ${String(x.sek_je_besucher).padStart(4)} s  (${x.seiten.length} Seiten)`);
for (const k of kanaele) console.log(`  ${k.kanal.padEnd(16)} ${k.besuche}`);
console.log(`→ ${ZIEL.replace(ROOT + '/', '')}`);
