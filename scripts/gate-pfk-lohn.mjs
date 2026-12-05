// Lohnangabe der Seite Pflegefachkraft (/pflegekraefte/pflegefachkraft/berlin/) — rechtssicher darstellen.
//
// WARUM (Owner 16.10.2026, Konzept ~/dev/persos-ideen/bau/pfk-lohnbausteine/): Die Seite warb mit „Bis zu ca. 33,05 €*
// pro Stunde“. Die Zahl liess sich nicht aufschluesseln, an der Zahl stand nur „pro Stunde“ (liest sich wie ein
// Stundenlohn), und der Gehaltsabschnitt nannte Zuschlaege als Baustein, obwohl sie laut Sternchentext NICHT enthalten
// sind. Dieser Pruefer haelt das Modell fest (Sheet 18.10., Text 19.10.2026): Tarif 20,27 € + aussertariflich 8,23 €
// = reguläre Bruttoverguetung 28,50 € + zusaetzlicher Netto-Vorteil (14 € ÷ 8 Std. = 1,75 € netto × 2 = 3,50 €)
// = rechnerischer Bruttovergleichswert 32,00 €. Das Sternchen steht am Begriff, die alten Woerter (VMA …) nirgends.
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

console.log('Lohnangabe Pflegefachkraft');

// (a) Rechnung: Tarif + aussertariflich = regulär; 1,75 netto × 2 = Vergleichswert; regulär + Vergleichswert = Summe = Hero.
// Owner 26.10.2026: die Herkunft der 1,75 € (pro Arbeitstag ÷ Stunden) steht nicht auf der Seite.
const daten = (name) => html.match(new RegExp(`data-lb-${name}="([\\d.,]+)"`))?.[1];
const regulaer = zahl(daten('qualifikation'));
const vma = zahl(daten('vergleich'));
const summe = zahl(daten('summe'));
const c = (n) => Math.round(n * 100);
punkt(c(zahl(daten('tarif')) + zahl(daten('ausser'))) === c(regulaer) && c(zahl(daten('netto'))) === 175 && c(zahl(daten('netto')) * zahl(daten('faktor'))) === c(vma),
  `Netto-Vorteil Schritt für Schritt: ${daten('tarif') ?? '—'} + ${daten('ausser') ?? '—'} = ${daten('qualifikation') ?? '—'} · ${daten('netto') ?? '—'} × ${daten('faktor') ?? '—'} = ${daten('vergleich') ?? '—'}`);
punkt(!/pro Arbeitstag|Abs\. 4a|Abwesenheit von mehr als|außerhalb der Wohnung|÷ ?\d+ Stunden|data-lb-tag/.test(html), 'keine Herleitung der 1,75 € im Seitenquelltext');
// Runde 2 (16.10.): der Lohn-Satz im Hero traegt seinen Betrag als data-lb-hero; geprueft wird auch, dass er sichtbar dasteht.
const heroP = ohneSkripte.match(/<p[^>]*data-lb-hero="([\d.,]+)"[^>]*>([\s\S]*?)<\/p>/);
const heroSichtbar = (heroP?.[2] ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
const hero = heroP && heroSichtbar.includes(`${heroP[1]} €`) ? zahl(heroP[1]) : NaN;
punkt(Number.isFinite(regulaer) && Number.isFinite(vma) && Math.round((regulaer + vma) * 100) === Math.round(summe * 100),
  `Rechenbeispiel geht auf: ${daten('qualifikation') ?? '—'} + ${daten('vergleich') ?? '—'} = ${daten('summe') ?? '—'}`);
punkt(Number.isFinite(hero) && Math.round(hero * 100) === Math.round(summe * 100),
  `Hero-Zahl = Summe des Rechenbeispiels (Hero ${Number.isFinite(hero) ? hero.toFixed(2) : 'fehlt'})`);

// (b) Jede Lohnzahl ist der Vergleichswert, die alte Zahl ist weg.
punkt(!/33,05/.test(text), `„33,05“ steht nicht auf der Seite (${(text.match(/33,05/g) ?? []).length}×)`);
punkt(!/Bis zu ca\./i.test(text), '„Bis zu ca.“ steht nicht auf der Seite');

// (c) Jede Stelle „bis zu 32,00 €“ hat in der Naehe „Bruttovergleichswert*“ — das Sternchen am Begriff, nie an der Zahl (Text 19.10.).
const stellen = [...text.matchAll(/bis zu 32,00 €/gi)];
const ohneEinordnung = stellen.filter((m) => {
  const umfeld = text.slice(m.index, m.index + 120);
  return /^bis zu 32,00 € ?\*/i.test(umfeld) || !/Bruttovergleichswert ?\*/i.test(umfeld);
});
punkt(stellen.length >= 4 && !ohneEinordnung.length,
  `„Bis zu 32,00 € … Bruttovergleichswert*“, Sternchen am Begriff (${stellen.length} Stellen, falsch: ${ohneEinordnung.length})`);

// (d) Lohnbausteine zum Aufklappen, alle Owner-Werte darin.
const aufklapper = ohneSkripte.match(/<details[^>]*id="lohnbausteine"[\s\S]*?<\/details>/)?.[0] ?? '';
const aufText = aufklapper.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ');
punkt(!!aufklapper, 'Aufklapper #lohnbausteine vorhanden');
const werte = ['20,27', '8,23', '28,50', '1,75', '3,50', '32,00'];
const fehlend = werte.filter((w) => !aufText.includes(w));
punkt(!!aufklapper && !fehlend.length, `Owner-Werte im Aufklapper (fehlend: ${fehlend.join(' · ') || '0'})`);
punkt(/Entgeltgruppe 5/.test(aufText) && /personaldienstleister\.de/.test(aufklapper), 'Tarif mit Entgeltgruppe und Quelle');
punkt(/Mehr zur Vergütung/.test(aufText), 'Knopf „Mehr zur Vergütung – die Lohnbausteine“');

// (e) Owner 20.10.2026: Summe oben, ein Knopf, erst dann Erklaerung + Zusammensetzung. Der Sternchentext (Text 19.10.)
// steht im Aufklapper, nie offen daneben (Karte mit Sternchentext und Saeule: Sicherung lohn-runde3-block); alte Woerter nirgends.
punkt(/Wie berechnet sich der rechnerische Bruttovergleichswert\?/.test(aufText) && /Ein zusätzlicher Netto-Vorteil von 1,75 € pro Stunde entspricht/.test(aufText),
  'Sternchentext „Wie berechnet sich …?“ mit Beispiel im Aufklapper');
const draussen = ohneSkripte.replace(/<details[\s\S]*?<\/details>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ');
punkt(!/Wie berechnet sich der rechnerische Bruttovergleichswert\?|Ein zusätzlicher Netto-Vorteil von 1,75 €/.test(draussen) && !/pfk-ver__(saeule|stern-text)/.test(html),
  'kein offener Block: Sternchentext und Säule nicht außerhalb des Aufklappers');
const alt = text.match(/Verpflegung\w*|\bVMA\b|Mehraufwand/g) ?? [];
punkt(!alt.length, `keine alten Wörter (Verpflegung…/VMA/Mehraufwand: ${alt.length}×)`);

// (f) Kein Satz, der Zuschlaege als Teil der Zahl erscheinen laesst.
const saetze = text.split(/(?<=[.!?])\s+/).filter((s) => /\d{2},\d{2} ?€/.test(s) && /Zuschl/.test(s));
const irrefuehrend = saetze.filter((s) => !/zusätzlich|nicht enthalten/i.test(s));
punkt(!irrefuehrend.length, `Zuschläge nie als Teil der Zahl (${irrefuehrend.length} Sätze${irrefuehrend.length ? ': ' + irrefuehrend[0].slice(0, 90) : ''})`);

if (fehler.length) {
  console.log(`\nGEFALLEN: ${fehler.length} Befund(e).`);
  process.exit(2);
}
console.log('\nsauber');
