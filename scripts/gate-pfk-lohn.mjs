// Lohnangabe der Seite Pflegefachmann/-frau (/pflegekraefte/pflegefachkraft/berlin/) — rechtssicher darstellen.
//
// WARUM (Owner 16.10.2026, Konzept ~/dev/persos-ideen/bau/pfk-lohnbausteine/): Die Seite warb mit „Bis zu ca. 33,05 €*
// pro Stunde“. Die Zahl liess sich nicht aufschluesseln, an der Zahl stand nur „pro Stunde“ (liest sich wie ein
// Stundenlohn), und der Gehaltsabschnitt nannte Zuschlaege als Baustein, obwohl sie laut Sternchentext NICHT enthalten
// sind. Dieser Pruefer haelt das Owner-Modell fest: reguläre Bruttoverguetung bis zu 28,50 € + interner Vergleichswert
// fuer moeglichen VMA bis zu 3,50 € = rechnerischer Bruttovergleichswert 32,00 €.
//
// Gelesen wird das ausgelieferte HTML (dist/), nie die Quelle.
//   node scripts/gate-pfk-lohn.mjs [--dist <ordner>]
// Exit: 0 sauber · 1 konnte nicht laufen · 2 gefallen (Vorflug-Konvention).

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const i = process.argv.indexOf('--dist');
const DIST = i > -1 ? process.argv[i + 1] : join(ROOT, 'dist');
const DATEI = join(DIST, 'pflegekraefte', 'pflegefachkraft', 'berlin', 'index.html');

if (!existsSync(DATEI)) {
  console.log(`KONNTE NICHT LAUFEN: ${DATEI} fehlt — vorher \`npm run build\`.`);
  process.exit(1);
}

const html = readFileSync(DATEI, 'utf8');
const ohneSkripte = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
const text = ohneSkripte.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ');

const fehler = [];
const punkt = (ok, satz) => { console.log(`  ${ok ? '✓' : '✗'}  ${satz}`); if (!ok) fehler.push(satz); };
const zahl = (s) => (s == null ? NaN : Number(String(s).replace(/\./g, '').replace(',', '.')));

console.log('Lohnangabe Pflegefachmann/-frau');

// (a) Rechnung: regulär + VMA-Vergleichswert = Summe, und die Summe ist die Zahl im Hero.
const daten = (name) => html.match(new RegExp(`data-lb-${name}="([\\d.,]+)"`))?.[1];
const regulaer = zahl(daten('regulaer'));
const vma = zahl(daten('vma'));
const summe = zahl(daten('summe'));
// Runde 2 (16.10.): der Lohn-Satz im Hero traegt seinen Betrag als data-lb-hero; geprueft wird auch, dass er sichtbar dasteht.
const heroP = ohneSkripte.match(/<p[^>]*data-lb-hero="([\d.,]+)"[^>]*>([\s\S]*?)<\/p>/);
const heroSichtbar = (heroP?.[2] ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
const hero = heroP && heroSichtbar.includes(`${heroP[1]} €`) ? zahl(heroP[1]) : NaN;
punkt(Number.isFinite(regulaer) && Number.isFinite(vma) && Math.round((regulaer + vma) * 100) === Math.round(summe * 100),
  `Rechenbeispiel geht auf: ${daten('regulaer') ?? '—'} + ${daten('vma') ?? '—'} = ${daten('summe') ?? '—'}`);
punkt(Number.isFinite(hero) && Math.round(hero * 100) === Math.round(summe * 100),
  `Hero-Zahl = Summe des Rechenbeispiels (Hero ${Number.isFinite(hero) ? hero.toFixed(2) : 'fehlt'})`);

// (b) Jede Lohnzahl ist der Vergleichswert, die alte Zahl ist weg.
punkt(!/33,05/.test(text), `„33,05“ steht nicht auf der Seite (${(text.match(/33,05/g) ?? []).length}×)`);
punkt(!/Bis zu ca\./i.test(text), '„Bis zu ca.“ steht nicht auf der Seite');

// (c) Jede Stelle „bis zu 32,00 €“ hat ein Sternchen und in der Naehe die Einordnung.
const stellen = [...text.matchAll(/bis zu 32,00 €/gi)];
const ohneEinordnung = stellen.filter((m) => {
  const umfeld = text.slice(m.index, m.index + 120);
  return !/^bis zu 32,00 € ?\*/i.test(umfeld) || !/Bruttovergleichswert/i.test(umfeld);
});
punkt(stellen.length >= 4 && !ohneEinordnung.length,
  `„Bis zu 32,00 €*“ mit „Bruttovergleichswert“ in der Nähe (${stellen.length} Stellen, ohne: ${ohneEinordnung.length})`);

// (d) Lohnbausteine zum Aufklappen, alle Owner-Werte darin.
const aufklapper = ohneSkripte.match(/<details[^>]*id="lohnbausteine"[\s\S]*?<\/details>/)?.[0] ?? '';
const aufText = aufklapper.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ');
punkt(!!aufklapper, 'Aufklapper #lohnbausteine vorhanden');
const werte = ['20,27 €', '28,50 €', '14 €', '3,50 €', '32,00 €'];
const fehlend = werte.filter((w) => !aufText.includes(w));
punkt(!!aufklapper && !fehlend.length, `Owner-Werte im Aufklapper (fehlend: ${fehlend.join(' · ') || '0'})`);
punkt(/Entgeltgruppe 5/.test(aufText) && /personaldienstleister\.de/.test(aufklapper), 'Tarif mit Entgeltgruppe und Quelle');
punkt(/Mehr zur Vergütung/.test(aufText), 'Knopf „Mehr zur Vergütung – die Lohnbausteine“');

// (e) Sternchentext steht sichtbar im Gehaltsabschnitt.
punkt(/Die Berechnung berücksichtigt neben der regulären Bruttovergütung einen internen rechnerischen Vergleichswert/.test(text),
  'Sternchentext sichtbar auf der Seite');

// (f) Kein Satz, der Zuschlaege als Teil der Zahl erscheinen laesst.
const saetze = text.split(/(?<=[.!?])\s+/).filter((s) => /\d{2},\d{2} ?€/.test(s) && /Zuschl/.test(s));
const irrefuehrend = saetze.filter((s) => !/zusätzlich|nicht enthalten/i.test(s));
punkt(!irrefuehrend.length, `Zuschläge nie als Teil der Zahl (${irrefuehrend.length} Sätze${irrefuehrend.length ? ': ' + irrefuehrend[0].slice(0, 90) : ''})`);

if (fehler.length) {
  console.log(`\nGEFALLEN: ${fehler.length} Befund(e).`);
  process.exit(2);
}
console.log('\nsauber');
