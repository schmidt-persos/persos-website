// Baut die Freigabe-Seite fuer den Auftraggeber: je Massnahme Vorher | Nachher.
//   node docs/werkzeuge/vorher-nachher/freigabe.mjs <bilder-ordner-relativ-zu-docs> <seo-vorher.json> <seo-nachher.json> <ausgabe.html>
// Bilder: <ordner>/vorher/*.png und <ordner>/nachher/*.png (aufnahmen.mjs).
// SEO-Texte: Ausgabe von scripts/seo-texte-liste.mjs gegen live (vorher) und dist (nachher).
// Selbsttragend: kein CDN, keine externe Schrift, hell und dunkel lesbar.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const [BILDER, SEO_ALT, SEO_NEU, AUS] = process.argv.slice(2);
const DOCS = dirname(AUS);
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Aufnahmen kommen als PNG; im Repo liegen sie als WebP (ein Bruchteil der Groesse).
const bild = (stand, datei, alt) => {
  const webp = `${BILDER}/${stand}/${datei.replace(/\.png$/, '.webp')}`;
  const rel = existsSync(join(DOCS, webp)) ? webp : `${BILDER}/${stand}/${datei}`;
  if (!existsSync(join(DOCS, rel))) return `<div class="fehlt">Bild fehlt: ${esc(rel)}</div>`;
  return `<a href="${esc(rel)}" target="_blank"><img src="${esc(rel)}" alt="${esc(alt)}" loading="lazy"></a>`;
};
const paar = (titel, datei, geraet) => `
  <div class="paar ${geraet}">
    <figure><figcaption><span class="tag alt">Vorher · ${geraet === 'handy' ? 'Handy' : 'Computer'}</span></figcaption>${bild('vorher', datei, `${titel} vorher`)}</figure>
    <figure><figcaption><span class="tag neu">Nachher · ${geraet === 'handy' ? 'Handy' : 'Computer'}</span></figcaption>${bild('nachher', datei, `${titel} nachher`)}</figure>
  </div>`;
const entscheidung = (nr) => `
  <div class="entscheidung" role="group" aria-label="Entscheidung ${nr}">
    <strong>Ihre Entscheidung zu ${nr}:</strong>
    <label><input type="radio" name="e${nr}"> Ja, so umsetzen</label>
    <label><input type="radio" name="e${nr}"> Nein</label>
    <label><input type="radio" name="e${nr}"> Ja, mit Änderung:</label>
    <input type="text" class="aenderung" placeholder="Änderung hier notieren">
  </div>`;

// ---- Google-Treffer alt/neu
const lies = (f) => JSON.parse(readFileSync(f, 'utf8'));
const alt = new Map(lies(SEO_ALT).map((x) => [x.pfad.replace(/\/?$/, '/'), x]));
const neu = lies(SEO_NEU).map((x) => ({ ...x, pfad: x.pfad.replace(/\/?$/, '/') }));
const geaendert = neu.filter((n) => { const a = alt.get(n.pfad); return a && (a.title !== n.title || a.description !== n.description); });
const treffer = (x, klasse) => `
  <div class="treffer ${klasse}">
    <div class="url">persos-personal.de${esc(x.pfad)}</div>
    <div class="titel">${esc(x.title)}</div>
    <div class="beschr">${esc(x.description)}</div>
    <div class="mass">${x.title.length} / ${x.description.length} Zeichen</div>
  </div>`;
const trefferZeilen = geaendert.map((n) => {
  const a = alt.get(n.pfad);
  return `<div class="tpaar"><div><span class="tag alt">Heute bei Google</span>${treffer(a, 'alt')}</div><div><span class="tag neu">Vorschlag</span>${treffer(n, 'neu')}</div></div>`;
}).join('\n');
const titelGeaendert = geaendert.filter((n) => alt.get(n.pfad).title !== n.title).length;
const beschrGeaendert = geaendert.filter((n) => alt.get(n.pfad).description !== n.description).length;
const abgeschnittenAlt = [...alt.values()].filter((x) => /…/.test(x.title)).length;
const abgeschnittenNeu = neu.filter((x) => /…/.test(x.title)).length;

const stand = new Date().toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Berlin' });

const MASSNAHMEN = [
  { nr: 1, titel: 'Knopf „Unsere Services“ funktioniert', stufe: 'klein sichtbar', wo: '/einrichtungen/',
    satz: 'Heute passiert beim Klick auf „Unsere Services“ nichts – das Sprungziel gibt es nicht. Nachher springt die Seite zu Ihren Leistungen (Arbeitnehmerüberlassung). Text und Aussehen des Knopfs bleiben gleich.',
    bilder: [['c1-computer-nach-klick.png', 'computer'], ['c1-handy-nach-klick.png', 'handy']], hinweis: 'Gezeigt ist jeweils der Bildschirm <em>nach</em> dem Klick.' },
  { nr: 2, titel: 'OTA / OP-Schwester im Menü', stufe: 'klein sichtbar', wo: 'Hauptmenü „Pflegekräfte“ → Fachweiterbildung',
    satz: 'Die Stelle OTA / OP-Schwester war im Menü vorgesehen, fiel aber durch einen Datenfehler heraus. Sie hat bei Google 1.076 Einblendungen (Position 18,8) und ist die meistgesuchte Fachstelle ohne Menüplatz. Nachher steht sie in der Gruppe „Fachweiterbildung“.',
    bilder: [['c2-computer.png', 'computer'], ['c2-handy.png', 'handy']],
    hinweis: 'Nebenbefund, nicht geändert: Die Gruppe zeigt heute schon viele Stellen doppelt (z. B. „IMC“ und „FGKP IMC“ führen auf dieselbe Seite). Wenn Sie möchten, räumen wir die Liste in einem zweiten Schritt auf.' },
  { nr: 3, titel: 'Vergütung auf der OTA-Stelle (Ihr Text)', stufe: 'sichtbar, neuer Abschnitt', wo: '/jobs/job-als-ota-op-schwester/',
    satz: 'Direkt unter dem Kopfbereich: „Bis zu ca. 36,66 €*“ als rechnerischer Bruttovergleichswert, das kurze Sternchen (Zuschläge und Urlaubs-/Weihnachtsgeld nach GVP noch nicht enthalten) und ein Aufklapper „Wie setzt sich unsere Vergütung zusammen?“ mit 33,00 € tatsächlichem Lohn und der Rechnung. Einzige Änderung an Ihrem Text: „Rosa“ wurde zu „du“. Das bisherige Sternchen an anderen Stellen bleibt unverändert.',
    bilder: [['c6-computer-unter-hero.png', 'computer'], ['c6-handy-unter-hero.png', 'handy']],
    extra: ['c6-computer-aufgeklappt.png', 'c6-handy-aufgeklappt.png'] },
  { nr: 4, titel: 'Häufige Fragen sichtbar auf jeder Stelle', stufe: 'sichtbar, neuer Abschnitt', wo: 'alle 33 Stellenseiten, vor „Ähnliche Stellen“',
    satz: 'Die vier Fragen (Verdienst, Start, unbefristeter Vertrag, Dienstplan) stehen heute nur unsichtbar für Google im Code. Google verlangt, dass solche Inhalte auch auf der Seite stehen. Nachher sind sie aufklappbar sichtbar – Wortlaut unverändert, auch der Satz „Ein unbefristeter Vertrag ab Tag 1 ist möglich“.',
    bilder: [['c7-computer.png', 'computer'], ['c7-handy.png', 'handy']], hinweis: 'Beispiel: Gesundheits- und Krankenpfleger/in.' },
];

const karten = MASSNAHMEN.map((m) => `
<section class="massnahme" id="m${m.nr}">
  <header><span class="nr">${m.nr}</span><div><h2>${esc(m.titel)}</h2><p class="meta">${esc(m.stufe)} · ${esc(m.wo)}</p></div></header>
  <p class="satz">${m.satz}</p>
  ${m.hinweis ? `<p class="hinweis">${m.hinweis}</p>` : ''}
  ${m.bilder.map(([d, g]) => paar(m.titel, d, g)).join('')}
  ${m.extra ? `<details class="mehr"><summary>Aufgeklappt ansehen (nur nachher)</summary><div class="paar">${m.extra.map((d) => `<figure><figcaption><span class="tag neu">Nachher</span></figcaption>${bild('nachher', d, m.titel)}</figure>`).join('')}</div></details>` : ''}
  ${entscheidung(m.nr)}
</section>`).join('\n');

const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PERSOS · Freigabe Vorher/Nachher</title>
<style>
:root{--bg:#f6f7f9;--karte:#fff;--text:#14202e;--leise:#5b6878;--linie:#dfe4ea;--alt:#9a3412;--altbg:#fff1e8;--neu:#166534;--neubg:#e9f8ee;--akzent:#1d5fa8}
@media (prefers-color-scheme:dark){:root{--bg:#0f141a;--karte:#18202a;--text:#e8edf3;--leise:#9aa7b6;--linie:#2b3644;--alt:#fdba74;--altbg:#3a2417;--neu:#86efac;--neubg:#17331f;--akzent:#7fb3ee}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
main{max-width:1180px;margin:0 auto;padding:32px 16px 80px}
h1{font-size:28px;margin:0 0 6px}h2{font-size:20px;margin:0}
.lead{color:var(--leise);margin:0 0 24px;max-width:780px}
.uebersicht{background:var(--karte);border:1px solid var(--linie);border-radius:14px;padding:18px 20px;margin-bottom:28px}
.uebersicht ol{margin:8px 0 0;padding-left:22px}.uebersicht li{margin:4px 0}.uebersicht a{color:var(--akzent)}
.uebersicht .klein{color:var(--leise);font-size:14px;margin:12px 0 0}
.massnahme{background:var(--karte);border:1px solid var(--linie);border-radius:16px;padding:22px;margin:0 0 28px}
.massnahme header{display:flex;gap:14px;align-items:flex-start;margin-bottom:10px}
.nr{flex:none;width:34px;height:34px;border-radius:50%;background:var(--akzent);color:#fff;display:grid;place-items:center;font-weight:700}
.meta{margin:2px 0 0;color:var(--leise);font-size:14px}.satz{margin:0 0 10px;max-width:860px}.hinweis{color:var(--leise);font-size:14px;margin:0 0 10px}
.paar{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:14px 0}
.paar.handy{grid-template-columns:repeat(2,minmax(0,300px));justify-content:start}
figure{margin:0}figcaption{margin-bottom:6px}
img{display:block;width:100%;height:auto;border:1px solid var(--linie);border-radius:10px;background:#fff}
.tag{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.02em;padding:3px 9px;border-radius:999px}
.tag.alt{color:var(--alt);background:var(--altbg)}.tag.neu{color:var(--neu);background:var(--neubg)}
.fehlt{padding:30px;border:1px dashed var(--linie);border-radius:10px;color:var(--leise);font-size:14px}
.entscheidung{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;border-top:1px solid var(--linie);padding-top:14px;margin-top:6px}
.entscheidung label{display:flex;gap:6px;align-items:center}.aenderung{flex:1 1 240px;padding:7px 10px;border:1px solid var(--linie);border-radius:8px;background:var(--bg);color:var(--text)}
details.mehr summary{cursor:pointer;color:var(--akzent);margin:6px 0}
.tpaar>div,figure{min-width:0}.treffer{overflow-wrap:anywhere}
.tpaar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;padding:14px 0;border-top:1px solid var(--linie)}
.treffer{margin-top:6px;padding:12px 14px;border:1px solid var(--linie);border-radius:10px;background:var(--bg)}
.treffer .url{font-size:13px;color:var(--leise)}.treffer .titel{font-size:19px;color:var(--akzent);margin:2px 0}
.treffer .beschr{font-size:14px}.treffer .mass{font-size:12px;color:var(--leise);margin-top:6px}
@media (max-width:760px){.paar,.tpaar{grid-template-columns:minmax(0,1fr)}.paar.handy{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style></head><body><main>
<h1>PERSOS – Vorschläge zur Freigabe</h1>
<p class="lead">Stand ${esc(stand)}. Nichts davon ist live. Links steht jeweils, wie es heute auf www.persos-personal.de aussieht, rechts der Vorschlag. Bitte je Punkt ankreuzen – „Nein“ ist genauso hilfreich wie „Ja“.</p>
<div class="uebersicht"><strong>Auf einen Blick</strong><ol>
${MASSNAHMEN.map((m) => `<li><a href="#m${m.nr}">${esc(m.titel)}</a> – ${esc(m.stufe)}</li>`).join('\n')}
<li><a href="#m5">Texte im Google-Ergebnis</a> – nur bei Google sichtbar, nicht auf der Seite (${titelGeaendert} Titel, ${beschrGeaendert} Beschreibungen)</li>
</ol>
<p class="klein">Bereits erledigt und für Besucher unsichtbar (ohne Bild): Alle Stellen stehen jetzt im Code des Menüs, damit Google sie findet; das geschätzte Einheitsgehalt 2.800–6.200 € für alle Stellen wurde aus den Google-Daten entfernt – Google erlaubt dort nur tatsächliche Gehälter.</p></div>
${karten}
<section class="massnahme" id="m5">
  <header><span class="nr">5</span><div><h2>Texte im Google-Ergebnis</h2><p class="meta">nur bei Google sichtbar · ${geaendert.length} Seiten</p></div></header>
  <p class="satz">Heute zeigt Google bei den Stellen Werbeslogans mit abgebrochenem Satz („…“), und ${abgeschnittenAlt} Titel sind mitten im Wort abgeschnitten (nachher: ${abgeschnittenNeu}). Vorschlag: ein klarer Satz – Beruf, Berlin, zwei bis drei Vorteile, die schon auf der jeweiligen Seite stehen. Keine neuen Versprechen, keine Zahlen. Die Sitzwache-Seite bleibt, sie läuft bei Google bereits sehr gut. Pflegeleasing: „Leasing“ statt nur „Arbeitnehmerüberlassung“ – danach suchen Einrichtungen rund 24-mal häufiger.</p>
  ${trefferZeilen}
  ${entscheidung(5)}
</section>
<section class="massnahme" id="fragen">
  <header><span class="nr">?</span><div><h2>Zwei kurze Rückfragen</h2><p class="meta">damit wir weitermachen können</p></div></header>
  <ol>
    <li>Gilt der Stundenlohn der Pflegefachkraft (27,75 €) auch für <strong>Altenpfleger/innen</strong> und <strong>Gesundheits- und Kinderkrankenpfleger/innen</strong>? Dann melden wir ihn auch für diese Stellen an Google. Heute steht er nur bei Gesundheits- und Krankenpfleger/in und Krankenschwester/-pfleger, OTA mit 33,00 €.</li>
    <li>Soll der Vergütungs-Block (Punkt 3) später auch auf weiteren Stellen stehen? Dafür bräuchten wir je Beruf dieselben Angaben wie bei OTA.</li>
  </ol>
  <div class="entscheidung"><strong>Antwort:</strong><input type="text" class="aenderung" placeholder="Antwort hier notieren"></div>
</section>
</main></body></html>`;
writeFileSync(AUS, html);
console.log(`geschrieben: ${AUS} · ${geaendert.length} geaenderte Google-Treffer`);
