// Goldene Regel Verguetung (Owner 19.10.2026): Wo ein Hoechstwert mit Sternchen steht, steht auf derselben Seite
// die genaue Zusammensetzung — jede Seite, 100 % akkurat.
//
// WARUM: Bis 3bc93fa hatte nur die Seite Pflegefachkraft die Lohnbausteine. Die Stellenseiten rechneten mit 3,59 €
// statt 3,50 € (GKP: 27,75 € + 3,59 € = 31,34 € bei beworbenen 30 €), Startseite, Berlin, /links und Blog zeigten
// Hoechstwerte ohne Zusammensetzung, und /links hatte Sternchen ohne Funktion.
//
// Die Werte unten sind das Owner-Sheet „Lohnbausteine – Detailansicht (fuer die Homepage)“ (Bildschirmfoto 18.10.2026),
// bewusst NICHT aus src/data/lohnbausteine.ts importiert: der Pruefer ist die unabhaengige Gegenprobe zur Datei.
// Tarif = GVP-Entgelttabelle ab 01.09.2026 (EG 2a 15,67 · EG 2b 16,08 · EG 5 20,27).
//
// Gelesen wird das ausgelieferte HTML (dist/), nie die Quelle. Mit --live die echte Adresse.
//   node scripts/gate-lohn-alle-seiten.mjs [--dist <ordner>] [--live]
// Exit: 0 sauber · 1 konnte nicht laufen · 2 gefallen (Vorflug-Konvention).

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const i = process.argv.indexOf('--dist');
const DIST = i > -1 ? process.argv[i + 1] : join(ROOT, 'dist');
const LIVE = process.argv.includes('--live');
const BASIS = 'https://www.persos-personal.de';

// Sheet-Zeilen. art "zulage": Tarif + Qualifikation; art "gesamt": Qualifikation ist die regulaere Gesamtverguetung,
// dazu der zusaetzliche Netto-Vorteil als rechnerischer Bruttovergleichswert: bis zu 14 € pro Arbeitstag ÷ 8 Stunden
// = 1,75 € netto × Faktor 2 = 3,50 € (Sheet „14 EUR × 0,25 = 3,50 EUR/h (1,75 EUR/h)“, Text 19.10.2026).
const SHEET = {
  ph: { tarif: 15.67, eg: '2a', qualifikation: 2.13, art: 'zulage', vma: 0, summe: 17.8 },
  aph: { tarif: 16.08, eg: '2b', qualifikation: 4.12, art: 'zulage', vma: 0, summe: 20.2 },
  // Sheet 28.10.2026 14:19: Pflegefachmann/-frau Qualifikation 24,50 €, Endlohn 28 € (vorher 23,50 € / 27 €).
  pfm: { tarif: 20.27, eg: '5', qualifikation: 24.5, art: 'gesamt', vma: 3.5, summe: 28 },
  gkp: { tarif: 20.27, eg: '5', qualifikation: 26.5, art: 'gesamt', vma: 3.5, summe: 30 },
  ap: { tarif: 20.27, eg: '5', qualifikation: 24.5, art: 'gesamt', vma: 3.5, summe: 28 },
  ks: { tarif: 20.27, eg: '5', qualifikation: 28.5, art: 'gesamt', vma: 3.5, summe: 32 },
  mfa: { tarif: 20.27, eg: '5', qualifikation: 26.5, art: 'gesamt', vma: 3.5, summe: 30 },
  ota: { tarif: 20.27, eg: '5', qualifikation: 31.5, art: 'gesamt', vma: 3.5, summe: 35 },
};
/** Owner 26.10.2026 (4-Augen): sichtbar nur 1,75 € netto pro Stunde × 2; die Herkunft (pro Arbeitstag ÷ Stunden) und die Regel
 *  dahinter stehen nirgends, auch nicht im Quelltext oder in den JS-Dateien. */
const NETTO = { stunde: 1.75, faktor: 2 };
const VERRAET = [/pro Arbeitstag/, /Abs\. 4a/, /Abwesenheit von mehr als/, /außerhalb der Wohnung/, /\d-Stunden-Dienst/, /÷ ?\d+ Stunden/, /data-lb-tag/];
/** Owner 26.10.2026: Punkt ② der Fachkraefte sagt, woraus der Betrag besteht. */
const PUNKT2_ZUSATZ = '(Tariflohn + außertariflicher Lohn)';
const PUNKT2_ALT = 'Vergütung nach Qualifikation und Berufserfahrung (außertariflich)';

/** Soll-Liste (Konzept 19.10.2026): welche Seite welche Rechnung zeigen muss — keine fehlt, keine kommt dazu. */
const SOLL = {
  // Owner 28.10.2026: die Startseite rechnet mit Krankenschwester/-pfleger (32 €), nicht mit dem hoechsten Wert (OTA 35 €).
  '/': ['ks'],
  '/berlin/pflege-zeitarbeit/': ['gkp', 'ap', 'ks', 'ota', 'aph', 'ph'],
  '/links/': ['gkp', 'ap', 'aph'],
  '/pflegekraefte/pflegefachkraft/berlin/': ['ks'],
  '/blog/gehalt-gesundheits-krankenpfleger-berlin/': ['gkp'],
  '/blog/gkp-gehalt-berlin-2025/': ['gkp'],
  '/blog/wunschdienstplan-pflege-zeitarbeit/': ['gkp'],
  '/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/': ['gkp'],
  '/jobs/job-als-krankenschwester-und-krankenpfleger/': ['ks'],
  '/jobs/job-als-examinierte-altenpfleger-in-ap/': ['ap'],
  '/jobs/job-als-ota-op-schwester/': ['ota'],
  '/jobs/medizinische-fachangestellte-mfa/': ['mfa'],
  '/jobs/job-als-alten-und-krankenpflegehelfer-in-aph-kph/': ['aph'],
  '/jobs/job-als-pflegefachassistent-in/': ['aph'],
  '/jobs/job-als-rettungssanitaeter-in/': ['aph'],
  '/jobs/job-als-sozialassistent-in/': ['aph'],
  '/jobs/job-als-stationsassistent-in-stat/': ['aph'],
  '/jobs/job-als-pflegehelfer-in-ph/': ['ph'],
  '/jobs/job-als-einzelbetreuer-in-sitzwache/': ['ph'],
  ...Object.fromEntries(['geriatrie', 'gerontopsychiatrie', 'imc', 'its', 'neurologie-rehabilitation', 'notfallpflege', 'onkologie', 'op-pflege',
    'palliativ-hospiz', 'psychiatrie', 'rehabilitation-langzeit', 'stroke-unit'].map((n) => [`/jobs/fgkp-${n}/`, ['ks']])),
};

/** Preissperre (Owner 19.10.2026: „Wir ändern nicht wieder Preise im Titel“): beworbene Hoechstwerte je Seite und jede
 *  Ueberschrift/jeder Titel mit Preis, Stand 19.10.2026 (= live, gemessen gegen persos-personal.de; Berlin zeigt im
 *  Zweig zusaetzlich die 17,80 € der Pflegehilfe). Aendert sich hier etwas, entscheidet der Owner — nie nebenbei. */
const PREIS_UEBERSCHRIFTEN = { '/': 'Pflege-Jobs in Berlin – bis zu 32 € /Std.' };
const PREISE = Object.fromEntries(Object.entries(SOLL).map(([r, g]) => [r, [...new Set(g.map((x) => ({ ph: 1780, aph: 2020, pfm: 2800, gkp: 3000, ap: 2800, ks: 3200, mfa: 3000, ota: 3500 })[x]))].sort((a, b) => a - b)]));

/** Hoechstwerte mit Sternchen laut Sheet (alle ausser Pflegehelfer 17,80 €) — fuer diese muss die Zusammensetzung auf der Seite stehen. */
const MIT_STERN = new Set(Object.entries(SHEET).filter(([k]) => k !== 'ph').map(([, z]) => cent(z.summe)));
const VERBOTEN = ['3,59 €', '1,79 €', '36,66', '33,05'];
/** Fachkraft-Hoechstwerte (Vergleichswert mit VMA) und Helfer-Hoechstwerte (echter Lohn) laut Sheet. */
const FACHKRAFT = new Set(Object.values(SHEET).filter((z) => z.art === 'gesamt').map((z) => cent(z.summe)));
const HELFER = new Set(Object.values(SHEET).filter((z) => z.art === 'zulage').map((z) => cent(z.summe)));
/** Sternchentexte: Fachkraefte Text 19.10.2026 (Ueberschrift + Beispiel), Helfer Owner 19.10.2026 (echter Lohn). */
const STERN_FACHKRAFT = 'Wie berechnet sich der rechnerische Bruttovergleichswert?';
const STERN_BEISPIEL = 'Ein zusätzlicher Netto-Vorteil von 1,75 € pro Stunde entspricht';
/** Text 19.10.2026: diese Woerter stehen auf keiner Seite. */
const ALTE_WOERTER = /Verpflegung\w*|\bVMA\b|Mehraufwand/g;
/** Zuschlaege-Text (Owner 28.10.2026, „Zusätzliche Leistungen – on top!“); steht je Aufklapper genau einmal (Owner 20.10.2026: nichts doppelt). */
const ZUSCHLAEGE = 'Nacht-, Sonn- und Feiertagszuschläge werden bei entsprechenden Einsätzen zusätzlich nach den geltenden Regelungen vergütet';
/** Owner 28.10.2026 (Foto 4): Inhalt der Fachkraft-Rechnung. */
const RECHNUNG_SOLL = ['Tatsächlicher Bruttolohn pro Stunde', 'Möglicher Netto-Vorteil', 'Abhängig von den gesetzlichen Voraussetzungen', 'Vereinfachte rechnerische Vergleichsgröße', 'Rechnerischer Bruttovergleichswert des Netto-Vorteils', 'Keine zusätzliche Bruttoauszahlung', 'Rechnerischer Gesamtvergleichswert', 'reguläre Bruttovergütung + 3,50 € rechnerischer Bruttovergleichswert des Netto-Vorteils'];
/** Text 26.10.2026: Ergaenzung im Schluss des Sternchentexts und die zwei neuen Abschnitte im Aufklapper. */
const STERN_SCHLUSS_NEU = 'stellt keine Garantie für einen bestimmten individuellen Netto-Vorteil dar';
const MEHR_TITEL = 'Und es kommt noch mehr dazu:';
const EINKOMMEN_TITEL = 'Dein Einkommen, transparent und individuell:';

function cent(n) { return Math.round(n * 100); }
const zahl = (s) => (s == null ? NaN : Number(String(s).replace(/\./g, '').replace(',', '.')));
const sichtbar = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<template[\s\S]*?<\/template>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;|&#160;| /g, ' ')
    .replace(/&#x2F;|&#47;/g, '/')
    .replace(/\s+/g, ' ');

function seitenAusDist() {
  const liste = [];
  const lauf = (ordner) => {
    for (const name of readdirSync(ordner)) {
      const pfad = join(ordner, name);
      if (statSync(pfad).isDirectory()) lauf(pfad);
      else if (name === 'index.html') liste.push(pfad);
    }
  };
  lauf(DIST);
  return liste.map((datei) => {
    const rel = relative(DIST, dirname(datei)).split(sep).join('/');
    return { route: rel ? `/${rel}/` : '/', datei };
  });
}

if (!existsSync(DIST)) {
  console.log(`KONNTE NICHT LAUFEN: ${DIST} fehlt — vorher \`npm run build\`.`);
  process.exit(1);
}

const seiten = seitenAusDist().filter((s) => !s.route.startsWith('/vorschau/'));
// Ohne Seiten (leeres dist/ nach rotem Build) ist nichts gemessen — nie „sauber“ melden.
if (!seiten.length) {
  console.log(`KONNTE NICHT LAUFEN: keine Seiten in ${DIST} — Build pruefen.`);
  process.exit(1);
}
const fehler = [];
const befund = (route, satz) => fehler.push(`${route}  ${satz}`);

console.log(`Lohn auf allen Seiten (${LIVE ? 'live ' + BASIS : 'dist'}, ${seiten.length} Seiten)`);

for (const { route, datei } of seiten) {
  let html;
  if (LIVE) {
    try {
      const r = await fetch(BASIS + route, { redirect: 'follow' });
      if (!r.ok) { befund(route, `live HTTP ${r.status}`); continue; }
      html = await r.text();
    } catch (e) {
      console.log(`KONNTE NICHT LAUFEN: ${BASIS + route} — ${e.message}`);
      process.exit(1);
    }
  } else {
    html = readFileSync(datei, 'utf8');
  }
  const text = sichtbar(html);

  // (1) Jeder Hoechstwert „bis zu X €“ mit Sternchen hat auf derselben Seite eine Rechnung mit Summe X.
  const summen = new Set([...html.matchAll(/data-lb-summe="([\d.,]+)"/g)].map((m) => cent(zahl(m[1]))));
  const hoechst = new Set(
    [...text.matchAll(/bis zu (\d{1,2}(?:,\d{2})?) ?€/gi)]
      .map((m) => cent(zahl(m[1])))
      .filter((c) => MIT_STERN.has(c)),
  );
  for (const c of hoechst) {
    if (!summen.has(c)) befund(route, `„bis zu ${(c / 100).toLocaleString('de-DE', { minimumFractionDigits: 2 })} €“ ohne Zusammensetzung (kein data-lb-summe)`);
  }

  // (2) Jede Rechnung eines Gruppen-Aufklappers geht auf und stimmt mit dem Sheet.
  for (const m of html.matchAll(/<table[^>]*data-lb-gruppe="([a-z]+)"[^>]*>([\s\S]*?)<\/table>/g)) {
    const tag = m[0].slice(0, m[0].indexOf('>') + 1);
    const wert = (name) => zahl(tag.match(new RegExp(`data-lb-${name}="([\\d.,]+)"`))?.[1]);
    const g = SHEET[m[1]];
    if (!g) { befund(route, `unbekannte Gruppe „${m[1]}“`); continue; }
    const tarif = wert('tarif'), q = wert('qualifikation'), summe = wert('summe');
    const vergleich = g.art === 'gesamt' ? wert('vergleich') : 0;
    const gerechnet = g.art === 'zulage' ? tarif + q : q + vergleich;
    if (cent(tarif) !== cent(g.tarif)) befund(route, `${m[1]}: Tarif ${tarif} ≠ Sheet ${g.tarif}`);
    if (cent(q) !== cent(g.qualifikation)) befund(route, `${m[1]}: Qualifikation ${q} ≠ Sheet ${g.qualifikation}`);
    if (g.art === 'gesamt') {
      // (12) Netto-Vorteil Schritt fuer Schritt: aussertariflich = Qualifikation − Tarif, 1,75 netto × 2 = 3,50.
      const ausser = wert('ausser'), netto = wert('netto'), faktor = wert('faktor');
      if (cent(ausser) !== cent(g.qualifikation - g.tarif)) befund(route, `${m[1]}: außertariflich ${ausser} ≠ ${(g.qualifikation - g.tarif).toFixed(2)}`);
      if (cent(netto) !== cent(NETTO.stunde) || faktor !== NETTO.faktor) befund(route, `${m[1]}: Netto-Vorteil ${netto} × ${faktor} statt 1,75 × 2`);
      if (cent(vergleich) !== cent(g.vma) || cent(netto * faktor) !== cent(vergleich)) befund(route, `${m[1]}: Vergleichswert ${vergleich} ≠ 1,75 × 2 = 3,50`);
    }
    if (cent(summe) !== cent(g.summe)) befund(route, `${m[1]}: Summe ${summe} ≠ Sheet ${g.summe}`);
    if (cent(gerechnet) !== cent(summe)) befund(route, `${m[1]}: Rechnung geht nicht auf (${gerechnet.toFixed(2)} ≠ ${summe})`);
    const tabText = sichtbar(m[2]);
    const fmt = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const zeigen = g.art === 'zulage' ? [g.tarif, g.qualifikation, g.summe]
      : [g.tarif, g.qualifikation - g.tarif, g.qualifikation, NETTO.stunde, g.vma, g.summe];
    const fehlt = zeigen.filter((n) => !tabText.includes(fmt(n)));
    // Owner 28.10.2026 (Foto 4): Inhalt der Fachkraft-Rechnung wortgleich.
    if (g.art === 'gesamt') {
      const rund = sichtbar(m[0]);
      const fehltText = RECHNUNG_SOLL.filter((t) => !rund.toLowerCase().includes(t.toLowerCase()));
      if (fehltText.length) befund(route, `${m[1]}: Rechnung ohne „${fehltText.join('“, „')}“ (Foto 4)`);
    }
    // Owner 28.10.2026: die Zeile mit 1,75 € heisst nur „bis zu“.
    if (g.art === 'gesamt' && !/ZUSÄTZLICHER NETTO-VORTEIL|Zusätzlicher Netto-Vorteil/.test(tabText)) befund(route, `${m[1]}: Bereichskopf „Zusätzlicher Netto-Vorteil“ fehlt`);
    if (g.art === 'gesamt' && /Netto-Vorteil pro Stunde/.test(tabText)) befund(route, `${m[1]}: Rechnungszeile heißt noch „Netto-Vorteil pro Stunde (bis zu)“ statt „bis zu“`);
    if (fehlt.length) befund(route, `${m[1]}: sichtbar fehlt ${fehlt.map(fmt).join(' · ')} in der Rechnung`);
  }

  // (3) Kein Sternchen nach einer €-Zahl ohne Funktion (Owner 14.10.: Sternchen = immer das Hinweis-Fenster).
  const ohneKnoepfe = html.replace(/<button[^>]*data-(?:pay|pfk)-stern[^>]*>\s*\*\s*<\/button>/g, ' ');
  const tot = [...sichtbar(ohneKnoepfe).matchAll(/\d ?€(?:\/h|\/Std\.)? ?\*/g)];
  if (tot.length) befund(route, `${tot.length} Sternchen ohne Hinweis-Fenster (z. B. „${tot[0][0]}“)`);

  // (4) Alte, falsche Zahlen.
  for (const v of VERBOTEN) if (text.includes(v)) befund(route, `veraltete Zahl „${v}“`);

  // Runde 2 (Owner 19.10.2026): auf jeder Seite mit Hoechstsatz Zahl · Einordnung · Sternchen, Verguetung oben (8).
  // (5) Einordnung direkt an der Zahl: Fachkraft-Werte „rechnerischer Bruttovergleichswert“; Helfer-Werte sind echter Lohn
  // (16,08 + 4,12 bzw. 15,67 + 2,13, ohne VMA) → „brutto pro Stunde“ und nie „Vergleichswert“.
  for (const m of text.matchAll(/bis zu (\d{1,2}(?:,\d{2})?) ?€/gi)) {
    const c = cent(zahl(m[1]));
    const danach = text.slice(m.index, m.index + 100);
    if (FACHKRAFT.has(c) && !/rechnerische[rn]? Bruttovergleichswert/i.test(danach)) befund(route, `„${m[0]}“ ohne „rechnerischer Bruttovergleichswert“ an der Zahl`);
    if (HELFER.has(c) && (!/brutto pro St(?:unde|d\.)/.test(danach) || /Vergleichswert/i.test(danach.slice(0, 70)))) befund(route, `„${m[0]}“: Helfer-Lohn braucht „brutto pro Stunde“, kein „Vergleichswert“`);
  }

  // Owner 20.10.2026 (Vorgabe GF 14.10.): Summe oben, darunter EIN Knopf „Mehr zur Vergütung – die Lohnbausteine“, erst nach
  // dem Klick Erklaerung + Zusammensetzung — nichts davon offen daneben (die alte Fassung mit Karte, Saeule und offenem
  // Sternchentext liegt in der Sicherung lohn-runde3-block). Lohn-Aufklapper = <details> mit einer Rechnung (data-lb-summe).
  const werteAufSeite = new Set([...text.matchAll(/bis zu (\d{1,2}(?:,\d{2})?) ?€/gi)].map((m) => cent(zahl(m[1]))));
  const lohnAufklapper = [...html.matchAll(/<details\b[\s\S]*?<\/details>/g)].map((m) => m[0]).filter((d) => d.includes('data-lb-summe'));
  const draussen = sichtbar(html.replace(/<details\b[\s\S]*?<\/details>/g, ' '));

  // (6) Der Fachkraft-Sternchentext (Text 19.10.2026, Titel + Beispiel) steht im Lohn-Aufklapper und nie offen ausserhalb.
  if ([...werteAufSeite].some((c) => FACHKRAFT.has(c)) && !lohnAufklapper.some((d) => { const t = sichtbar(d); return t.includes(STERN_FACHKRAFT) && t.includes(STERN_BEISPIEL); }))
    befund(route, 'Sternchentext „Wie berechnet sich …?“ mit Beispiel 1,75 € fehlt im Aufklapper');
  if (draussen.includes(STERN_FACHKRAFT) || draussen.includes(STERN_BEISPIEL)) befund(route, 'Sternchentext steht offen außerhalb des Aufklappers (doppelt)');

  // (14) Kein offener Block: keine Karte mit Sternchentext, keine Saeule ① ② ③; der Zuschlaege-Satz je Aufklapper genau einmal;
  // /links ein Knopf fuer alle Karten.
  const block = html.match(/class="[^"]*\b(va__karte|va__saeule|va__stern-text|pfk-ver__saeule|pfk-ver__stern-text)\b/);
  if (block) befund(route, `offener Block „${block[1]}“ neben dem Aufklapper`);
  for (const d of lohnAufklapper) {
    const n = sichtbar(d).split(ZUSCHLAEGE).length - 1;
    if (n !== 1) befund(route, `Zuschläge-Satz ${n}× in einem Aufklapper (soll 1×)`);
  }
  if (route === '/links/' && lohnAufklapper.length !== 1) befund(route, `${lohnAufklapper.length} Lohn-Aufklapper (soll einer für alle Karten)`);

  // (15) Fuer Google lesbar: Text im ausgelieferten HTML, Frage und Zusammensetzung als echte Ueberschriften, Sprungadresse.
  for (const d of lohnAufklapper) {
    const h3 = [...d.matchAll(/<h3\b[\s\S]*?<\/h3>/g)].map((m) => sichtbar(m[0]));
    if (sichtbar(d).includes(STERN_FACHKRAFT) && !h3.some((h) => h.includes(STERN_FACHKRAFT))) befund(route, '„Wie berechnet sich …?“ im Aufklapper ist keine Überschrift (h3)');
    if (!h3.some((h) => /So setz(t|en) sich/.test(h))) befund(route, '„So setzt sich … zusammen“ im Aufklapper ist keine Überschrift (h3)');
  }
  if (lohnAufklapper.length && (html.match(/<details[^>]*id="lohnbausteine"/g) ?? []).length !== 1) befund(route, 'Sprungadresse #lohnbausteine fehlt oder doppelt');

  // Text 26.10.2026 (Owner: oben erklaeren, unten ergaenzen; 1:1 aus dem Owner-Text).
  for (const d of lohnAufklapper) {
    const t = sichtbar(d);
    const h4 = [...d.matchAll(/<h4\b[\s\S]*?<\/h4>/g)].map((m) => sichtbar(m[0]).trim());
    const ueberschriften = [...d.matchAll(/<h[34]\b[\s\S]*?<\/h[34]>/g)].map((m) => sichtbar(m[0]).trim());
    const fachkraft = d.includes('data-lb-vergleich');
    // (16) Der neue Schluss steht im Sternchentext.
    if (t.includes(STERN_FACHKRAFT) && !t.includes(STERN_SCHLUSS_NEU)) befund(route, 'Sternchentext ohne „… stellt keine Garantie für einen bestimmten individuellen Netto-Vorteil dar“ (Text 26.10.)');
    // (17) „Und es kommt noch mehr dazu:“ ersetzt „Weitere Benefits“ (Fachkraefte), ohne 50-€-Betrag.
    if (fachkraft && h4.filter((h) => h === MEHR_TITEL).length !== 1) befund(route, `„${MEHR_TITEL}“ ${h4.filter((h) => h === MEHR_TITEL).length}× als Überschrift (soll 1×)`);
    if (fachkraft && /Weitere Benefits(?: \(Fachkräfte\))? ?:/.test(t)) befund(route, '„Weitere Benefits“ der Fachkräfte steht noch (ersetzt durch „Und es kommt noch mehr dazu:“)');
    if (/bis zu 50 € im Monat/.test(t)) befund(route, '„bis zu 50 € im Monat“ steht noch (Owner 26.10.: nur der neue Text)');
    // (18) „Dein Einkommen, transparent und individuell:“ genau einmal, als letzte Ueberschrift.
    const n = h4.filter((h) => h === EINKOMMEN_TITEL).length;
    if (n !== 1) befund(route, `„${EINKOMMEN_TITEL}“ ${n}× als Überschrift (soll 1×)`);
    else if (ueberschriften.at(-1) !== EINKOMMEN_TITEL) befund(route, `„${EINKOMMEN_TITEL}“ ist nicht die letzte Überschrift im Aufklapper`);
  }

  // (7) Das Sternchen an einer Zahl oeffnet den passenden Hinweis.
  if (/data-pay-stern="vergleichswert"/.test(html)) befund(route, 'alter Hinweis „vergleichswert“ (GF-OTA-Fussnote) noch verlinkt');
  for (const m of html.matchAll(/data-pay-stern="([a-z-]+)"/g)) {
    const tagAnfang = html.lastIndexOf('<', m.index);
    const vorher = sichtbar(html.slice(Math.max(0, tagAnfang - 600), tagAnfang)).slice(-40);
    const z = vorher.match(/(\d{1,2}(?:,\d{2})?) ?€(?:\/h|\/Std\.)? ?$/);
    if (!z) continue;
    const c = cent(zahl(z[1]));
    if (FACHKRAFT.has(c)) befund(route, `Sternchen an der Zahl ${z[0].trim()} statt am Begriff „Bruttovergleichswert“`);
    if (HELFER.has(c) && m[1] !== 'lohn-helfer') befund(route, `Sternchen an ${z[0].trim()} öffnet „${m[1]}“ statt „lohn-helfer“`);
  }

  // (19) Owner 26.10.2026: keine Herleitung der 1,75 € und keine Regel dahinter — weder sichtbar noch im Quelltext.
  for (const muster of VERRAET) if (muster.test(html)) befund(route, `Herleitung des Netto-Vorteils im Seitenquelltext (${muster})`);
  // (20) Fachkraft-Punkt ②: „(Tariflohn + außertariflicher Lohn)“ am Betrag, nie „(außertariflich)“ direkt neben 28,50 €.
  for (const d of lohnAufklapper.filter((x) => x.includes('data-lb-vergleich'))) {
    const t = sichtbar(d);
    if (!t.includes(PUNKT2_ZUSATZ)) befund(route, `Punkt ② ohne „${PUNKT2_ZUSATZ}“`);
    if (!t.includes('Vergütung pro Stunde')) befund(route, 'Rechenbeispiel ohne „Vergütung pro Stunde“ (Foto 2)');
    if (t.includes(PUNKT2_ALT)) befund(route, `Punkt ② noch mit „(außertariflich)“ in der Überschrift`);
  }
  // (21) Owner 26.10.2026: Betriebliche Altersvorsorge nie ohne „Entgeltumwandlung“; Owner 28.10.2026: nur
  // „Betriebliche Altersvorsorge (möglich im Rahmen einer Entgeltumwandlung)“, kein „Vorsorge fürs Alter …“ daneben.
  if (/Vorsorge fürs Alter/.test(text)) befund(route, '„Vorsorge fürs Alter …“ steht noch (Owner 28.10.: nur Klammer mit Entgeltumwandlung)');
  for (const m of text.matchAll(/Altersvorsorge/g)) {
    if (!/Entgeltumwandlung/.test(text.slice(m.index, m.index + 140))) befund(route, '„Altersvorsorge“ ohne „… im Rahmen einer Entgeltumwandlung“');
  }

  // (23) Owner 28.10.2026: im geoeffneten Teil steht nach „Weniger anzeigen“ keine Bezugszeile „Vergütung …“ mehr.
  for (const d of lohnAufklapper) {
    const nach = sichtbar(d).split('Weniger anzeigen')[1]?.trim() ?? '';
    if (/^Vergütung\b/.test(nach)) befund(route, `Bezugszeile im Aufklapper („${nach.slice(0, 50)}…“)`);
  }

  // (22) Owner 28.10.2026: unter der Fachkraft-Lohnzeile im Kopf genau ein Link „Info zum Bruttovergleichswert“ auf #lohnbausteine
  // (Startseite, Fachkraft-Stellen, Seite Pflegefachkraft).
  const einzel = SOLL[route]?.length === 1 ? SHEET[SOLL[route][0]] : null;
  if (route === '/' || route === '/pflegekraefte/pflegefachkraft/berlin/' || (route.startsWith('/jobs/') && einzel?.art === 'gesamt')) {
    const info = [...html.matchAll(/<a\b[^>]*href="#lohnbausteine"[^>]*>[\s\S]*?<\/a>/g)].filter((m) => sichtbar(m[0]).includes('Info zum Bruttovergleichswert'));
    if (info.length !== 1) befund(route, `Link „Info zum Bruttovergleichswert“ ${info.length}× (soll 1× unter der Lohnzeile)`);
  }

  // (10) Text 19.10.2026: „Verpflegungspauschale“, „VMA“, „Verpflegungsmehraufwand“ stehen auf keiner Seite.
  const alt = text.match(ALTE_WOERTER);
  if (alt) befund(route, `${alt.length}× alte Wörter sichtbar („${alt[0]}“)`);

  // (11) Text 19.10.2026: jedes Fachkraft-Sternchen steht am Begriff „Bruttovergleichswert“, nicht an der Zahl.
  for (const m of html.matchAll(/data-(?:pay|pfk)-stern="vergleichswert-pfk"/g)) {
    const tagAnfang = html.lastIndexOf('<', m.index);
    const vorher = sichtbar(html.slice(Math.max(0, tagAnfang - 600), tagAnfang)).trimEnd();
    if (!/Bruttovergleichswert$/.test(vorher)) befund(route, `Fachkraft-Sternchen nicht am Begriff („…${vorher.slice(-30)}*“)`);
  }

  // (9) Soll-Liste: genau die Rechnungen dieser Seite, keine fehlt, keine kommt dazu.
  const gruppen = [...new Set([...html.matchAll(/data-lb-gruppe="([a-z]+)"/g)].map((m) => m[1]))].sort();
  const soll = [...(SOLL[route] ?? [])].sort();
  if (gruppen.join() !== soll.join()) befund(route, `Rechnungen ${gruppen.join(', ') || '–'} ≠ Soll ${soll.join(', ') || '–'}`);

  // (13) Preissperre: beworbene Hoechstwerte und Ueberschriften mit Preis wie am 19.10.2026.
  const preise = [...new Set([...text.matchAll(/bis zu (\d{1,2}(?:,\d{2})?) ?€/gi)].map((m) => cent(zahl(m[1]))).filter((c) => MIT_STERN.has(c) || c === 1780))].sort((a, b) => a - b);
  const sollPreise = PREISE[route] ?? [];
  if (preise.join() !== sollPreise.join()) befund(route, `Preissperre: Höchstwerte ${preise.map((c) => c / 100).join(' · ') || '–'} ≠ Stand 19.10. ${sollPreise.map((c) => c / 100).join(' · ') || '–'}`);
  const ueberschriften = [(html.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1], (html.match(/<h1[\s\S]*?<\/h1>/) ?? [])[0]]
    .map((x) => sichtbar(x ?? '').replace(/\*/g, '').replace(/\s+/g, ' ').trim()).filter((x) => /€/.test(x));
  for (const u of ueberschriften) if (u !== PREIS_UEBERSCHRIFTEN[route]) befund(route, `Preissperre: Überschrift „${u}“ ≠ Stand 19.10. „${PREIS_UEBERSCHRIFTEN[route] ?? '(ohne Preis)'}“`);
  if (PREIS_UEBERSCHRIFTEN[route] && !ueberschriften.length) befund(route, 'Preissperre: Überschrift mit Preis fehlt');

  // (8) Lage des Abschnitts: Stellen direkt nach dem Hero, Startseite direkt unter der 35-€-Karte, Blog vor dem Text.
  if (hoechst.size || werteAufSeite.has(1780)) {
    const v = html.indexOf('id="verguetung"');
    const aufklapper = html.indexOf('data-lb-summe');
    if (v < 0) befund(route, 'kein Abschnitt id="verguetung"');
    else {
      if (aufklapper < v) befund(route, 'Lohnbausteine stehen nicht im Abschnitt #verguetung');
      const vor = (marke) => { const i = html.indexOf(marke); return i < 0 || v < i; };
      const nach = (marke) => { const i = html.indexOf(marke); return i >= 0 && v > i; };
      if (route.startsWith('/jobs/') && !vor('Deine Vorteile bei Persos')) befund(route, '#verguetung steht nicht direkt nach dem Hero');
      if (route === '/' && !(nach('Top-Bezahlung') && vor('Alle Leistungen für Pflegekräfte'))) befund(route, '#verguetung steht nicht unter der 35-€-Karte');
      if (route.startsWith('/blog/') && !vor('class="blog-prose"')) befund(route, '#verguetung steht nicht vor dem Artikeltext');
    }
  }
}

// (19) auch in den ausgelieferten JS-Dateien (Inseln tragen ihre Texte mit).
if (!LIVE) {
  const astro = join(DIST, '_astro');
  for (const name of existsSync(astro) ? readdirSync(astro).filter((n) => n.endsWith('.js')) : []) {
    const js = readFileSync(join(astro, name), 'utf8');
    for (const muster of VERRAET) if (muster.test(js)) befund(`/_astro/${name}`, `Herleitung des Netto-Vorteils in der JS-Datei (${muster})`);
  }
}

const proSeite = new Map();
for (const f of fehler) {
  const r = f.split('  ')[0];
  proSeite.set(r, (proSeite.get(r) ?? 0) + 1);
}
if (fehler.length) {
  for (const f of fehler) console.log(`  ✗  ${f}`);
  console.log(`\nGEFALLEN: ${fehler.length} Befund(e) auf ${proSeite.size} Seite(n).`);
  process.exit(2);
}
console.log('  ✓  jede Seite: Hoechstwert mit Zusammensetzung, Rechnung = Sheet (mit Netto-Vorteil), Soll-Liste, Sternchen am Begriff, keine alten Woerter, Preise wie am 19.10.');
console.log('\nsauber');
