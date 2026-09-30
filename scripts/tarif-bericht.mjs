// Baut docs/praesentation/tarif-inventur.html aus den zwei Messungen:
//   research/healthcheck/data/tarif-inventur.json  (HTML: sichtbar/meta/json-ld/insel)
//   research/healthcheck/data/tarif-gerendert.json (Chromium: was der Besucher wirklich sieht)
// und ordnet jede Fundstelle einer Quellzeile in src/ zu (Textsuche, keine Annahme).
//
//   node scripts/tarif-bericht.mjs
//
// Zahlen im Bericht kommen aus den JSON-Dateien. Von Hand stehen nur Urteil und Erklärung.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const inv = JSON.parse(readFileSync(join(ROOT, 'research/healthcheck/data/tarif-inventur.json'), 'utf8'));
const ger = JSON.parse(readFileSync(join(ROOT, 'research/healthcheck/data/tarif-gerendert.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ── Quellzeilen ─────────────────────────────────────────────────────────────
const dateien = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? dateien(p) : /\.(tsx?|astro|md|mjs)$/.test(n) ? [p] : []; });
const zeilen = dateien(join(ROOT, 'src')).flatMap((p) => readFileSync(p, 'utf8').split('\n').map((t, i) => ({ datei: relative(ROOT, p), nr: i + 1, t: t.replace(/\s+/g, ' ') })));
// Welche Dateien eine Seite speist — zuerst dort suchen, sonst trifft gleicher Wortlaut
// die falsche Datei (Hero und Badge sagen beide „60% über Tarif“).
const bevorzugt = (pfad) => pfad === '/' ? /pages\/index|sections\/home/ : pfad.startsWith('/berlin') ? /berlin/ : pfad.startsWith('/quiz') ? /quiz/ : pfad.startsWith('/blog') ? /content\/blog|pages\/blog/ : pfad.startsWith('/jobs') ? /jobsData|pages\/jobs/ : /./;
// Jobseiten teilen sich Wortlaut: nur im Block des eigenen Slugs suchen.
const jobBlock = (pfad) => {
  const slug = pfad.split('/').filter(Boolean)[1];
  const start = zeilen.findIndex((z) => z.datei.endsWith('jobsData.ts') && z.t.includes(`slug: "${slug}"`) && !z.t.includes("shortTitle"));
  return start < 0 ? null : [zeilen[start].nr, zeilen[start].nr + 45];
};
const quelle = (kontext, zahl, pfad) => {
  const k = kontext.replace(/^…|…$/g, '').replace(/\s+/g, ' ');
  const m = k.match(new RegExp(zahl.replace('+', '\\+?').replace(/\d+/g, (d) => d).replace('%', '\\s?%')));
  const pos = m ? m.index : 0, len = m ? m[0].length : zahl.length;
  const pref = bevorzugt(pfad);
  const block = pfad.startsWith('/jobs') ? jobBlock(pfad) : null;
  const eigene = zeilen.filter((z) => pref.test(z.datei) && (!block || !z.datei.endsWith('jobsData.ts') || (z.nr >= block[0] && z.nr <= block[1])));
  const ganz = k.trim();
  // Erst in den Dateien der Seite suchen, dann überall. Je Kreis zuerst die ganze Fundstelle
  // als String-Literal (trennt „60% über Tarif“ von „bis zu 60% über Tarif“), dann Fenster.
  for (const kandidaten of [eigene, zeilen]) {
    const exakt = kandidaten.find((z) => z.t.includes(`"${ganz}"`) || z.t.trim() === ganz);
    if (exakt) return `${exakt.datei}:${exakt.nr}`;
    for (const [l, r] of [[40, 30], [25, 20], [15, 12], [8, 10]]) {
      const s = k.slice(Math.max(0, pos - l), pos + len + r).trim();
      if (s.length < 10) continue;
      const t = kandidaten.find((z) => z.t.includes(s));
      if (t) return `${t.datei}:${t.nr}`;
    }
  }
  // Aus Vorlage zusammengesetzt: „Außertariflich {b.diff} über Tarif“
  if (/Außertariflich \+\d+% über Tarif/.test(k)) {
    const t = zeilen.find((z) => z.datei.endsWith('BerlinBerufeTabs.tsx') && z.t.includes(`diff: "${zahl}"`));
    if (t) return `${t.datei}:${t.nr} (+ Z. 131)`;
  }
  return null;
};

// ── Zeilen der Haupttabelle ────────────────────────────────────────────────
const gerendert = new Map(ger.seiten.map((s) => [s.pfad, s]));
const SICHTBAR = { sichtbar: 'auf der Seite', meta: 'Google-Ergebnis / Teilen-Vorschau', 'json-ld': 'nur Google-Daten (unsichtbar)', insel: 'nur Quelltext (unsichtbar)' };
const reihen = [];
for (const s of inv.seiten.filter((x) => x.fundstellen?.length)) {
  const g = gerendert.get(s.pfad);
  const gText = (g?.fundstellen || []).map((f) => f.umfeld).join(' ');
  const gesehen = new Set();
  for (const f of s.fundstellen) {
    let text = f.kontext.replace(/^…|…$/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const i = text.indexOf(f.zahl.replace('+', ''));
    if (text.length > 150) text = (i > 70 ? '…' + text.slice(i - 70, i + 80).replace(/^\S*\s/, '') : text.slice(0, i + 80)) + '…';
    else if (/^…/.test(f.kontext)) text = '…' + text.replace(/^\S*\s/, '');
    const art = f.schicht === 'meta' ? (f.kontext.match(/^\[(\w+(?::\w+)?)\]/)?.[1] || 'meta') : null;
    if (art && /^(og|twitter):/.test(art)) continue; // Dubletten von title/description
    const key = f.schicht + f.zahl + text.slice(-60);
    if (gesehen.has(key)) continue; gesehen.add(key);
    let wo = SICHTBAR[f.schicht];
    if (f.schicht === 'sichtbar' && /^\s*…?Pflegejobs Berlin \|/.test(text)) continue; // <title> im Body-Text
    if (f.schicht === 'sichtbar' && g && !gText.replace(/(\d)\s%/g, '$1%').includes(f.zahl.replace('+', ''))) wo = 'im HTML, im Browser nicht gefunden';
    if (art) wo = art === 'title' ? 'Seitentitel (Google, Browser-Tab)' : 'Google-Beschreibung';
    reihen.push({ pfad: s.pfad, zahl: f.zahl, bezug: f.bezug, text: text.replace(/^\[\w+\] /, ''), wo, quelle: quelle(f.kontext.replace(/^\[\w+(?::\w+)?\] /, ''), f.zahl, s.pfad) });
  }
}
// Dieselbe Quellzeile auf derselben Seite in mehreren Schichten = EINE Zeile mit allen Orten
const zusammen = [];
for (const r of reihen) {
  const z = r.quelle && zusammen.find((x) => x.pfad === r.pfad && x.quelle === r.quelle && x.zahl.replace('+', '') === r.zahl.replace('+', ''));
  if (!z) { zusammen.push({ ...r, woListe: [r.wo] }); continue; }
  if (!z.woListe.includes(r.wo)) z.woListe.push(r.wo);
  if (r.wo === 'auf der Seite' && z.wo !== 'auf der Seite') { z.text = r.text; z.wo = r.wo; }
}
reihen.length = 0;
for (const z of zusammen) {
  const ordnung = ['Seitentitel (Google, Browser-Tab)', 'Google-Beschreibung', 'auf der Seite', 'nur Google-Daten (unsichtbar)', 'nur Quelltext (unsichtbar)', 'im HTML, im Browser nicht gefunden'];
  z.woListe.sort((a, b) => ordnung.indexOf(a) - ordnung.indexOf(b));
  z.wo = z.woListe[0];
  z.woAlle = z.woListe.join(' + ');
  reihen.push(z);
}
// Stellen, die erst nach Interaktion erscheinen (aus der Quelle, im Browser durchgeklickt bzw. nicht erreichbar)
const tabs = gerendert.get('/berlin/pflege-zeitarbeit/')?.tabs || [];
for (const t of tabs.filter((t) => /^= \+\d+%$/.test(t.zeile))) {
  reihen.push({ pfad: '/berlin/pflege-zeitarbeit/', zahl: t.zahl, bezug: 'Festanstellung/Durchschnitt', text: `Gehaltsvergleich, Reiter „${t.tab}“: ${t.umfeld.replace(/\s+/g, ' ').split('*')[0].trim()}`, wo: 'nach Klick auf Reiter', quelle: 'src/components/berlin/GehaltsSplit.tsx:7-12' });
}
const bt = readFileSync(join(ROOT, 'src/components/berlin/BerlinBerufeTabs.tsx'), 'utf8').split('\n');
bt.forEach((z, i) => { const m = z.match(/diff: "(\+\d+%)"/); const lab = bt[i - 2]?.match(/label: "([^"]+)"/)?.[1]; if (m && m[1] !== '+38%') reihen.push({ pfad: '/berlin/pflege-zeitarbeit/', zahl: m[1], bezug: 'Tarif', text: `Berufe-Reiter „${lab}“: Außertariflich ${m[1]} über Tarif`, wo: 'nach Klick auf Reiter', quelle: `src/components/berlin/BerlinBerufeTabs.tsx:${i + 1}` }); });
const qp = readFileSync(join(ROOT, 'src/lib/quizProfil.ts'), 'utf8').split('\n');
qp.forEach((z, i) => { if (/60%/.test(z)) reihen.push({ pfad: '/quiz (Ergebnis GKP / AP)', zahl: '60%', bezug: 'Tarif', text: z.trim().replace(/^[^:]+: /, '').replace(/\\n/g, ' ').replace(/[",\[\]]/g, '').slice(0, 120), wo: 'nach dem Quiz', quelle: `src/lib/quizProfil.ts:${i + 1}` }); });
reihen.push({ pfad: '/pflegeleasing-berlin', zahl: '60%', bezug: 'Tarif', text: 'Kennzahl „60% – Über Tariflohn möglich“ wird übergeben, aber von der Komponente nicht angezeigt', wo: 'nur Quelltext (unsichtbar)', quelle: 'src/pages/pflegeleasing-berlin.astro:23 → AdsLandingSection.tsx:41' });

// Sortierung: Startseite, Landingpages, Berlin, Jobs, Quiz, Blog
const rang = (p) => p === '/' ? 0 : /^\/(pflegeleasing|zeitarbeit|pflege-jobs|kranken)/.test(p) ? 1 : p.startsWith('/berlin') ? 2 : p.startsWith('/jobs') ? 3 : p.startsWith('/quiz') ? 4 : p.startsWith('/blog') ? 5 : 6;
const woRang = (w) => ['Seitentitel (Google, Browser-Tab)', 'Google-Beschreibung', 'auf der Seite', 'nach Klick auf Reiter', 'nach dem Quiz'].indexOf(w) + 1 || 9;
reihen.sort((a, b) => rang(a.pfad) - rang(b.pfad) || a.pfad.localeCompare(b.pfad) || woRang(a.wo) - woRang(b.wo));

// ── Kennzahlen (gemessen) ──────────────────────────────────────────────────
const sichtbarAuf = (re) => ger.seiten.filter((s) => (s.fundstellen || []).some((f) => re.test(f.zahl))).map((s) => s.pfad);
const k = {
  seiten: inv.seitenGesamt,
  mit60sichtbar: sichtbarAuf(/^\+?60%$/).length,
  mit60gesamt: new Set(reihen.filter((r) => r.zahl.replace('+', '') === '60%').map((r) => r.pfad)).size,
  mit38: new Set(reihen.filter((r) => /38%/.test(r.zahl)).map((r) => r.pfad)).size,
  stellen60: reihen.filter((r) => r.zahl.replace('+', '') === '60%').length,
  stellen38: reihen.filter((r) => /38%/.test(r.zahl)).length,
  andere: [...new Set(reihen.map((r) => r.zahl.replace('+', '')).filter((z) => !['60%', '38%'].includes(z)))].join(' · '),
  unsichtbar: reihen.filter((r) => /unsichtbar/.test(r.wo)).length,
  ohneQuelle: reihen.filter((r) => !r.quelle).length,
};
const datum = new Date(inv.gemessen).toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Berlin' });

const bezugChip = (b) => b === 'Tarif' ? '<span class="chip tarif">Tarif</span>' : b.startsWith('Fest') ? '<span class="chip fest">Festanst. Ø</span>' : '<span class="chip ohne">ohne</span>';
const woChip = (w) => `<span class="wo ${/unsichtbar|nicht gefunden/.test(w) ? 'still' : /Klick|Quiz/.test(w) ? 'klick' : /Google|Seitentitel/.test(w) ? 'google' : 'sicht'}">${esc(w)}</span>`;
const tabelle = reihen.map((r) => `<tr><td class="pfad">${esc(r.pfad)}</td><td>${esc(r.text)}</td><td class="zahl">${esc(r.zahl)}</td><td>${bezugChip(r.bezug)}</td><td>${(r.woAlle || r.wo).split(" + ").map(woChip).join("<br>")}</td><td class="q">${esc((r.quelle || '–').replace(/^src\/(components\/)?/, '').replace(/ → AdsLandingSection/, ' → Ads…Section'))}</td></tr>`).join('\n');

// Nachrechnung GehaltsSplit (aus der Quelle gelesen, nicht abgetippt)
const gs = [...readFileSync(join(ROOT, 'src/components/berlin/GehaltsSplit.tsx'), 'utf8').matchAll(/label: "([^"]+)",\s*festanstellung: \[(\d+), (\d+)\], persos: \[(\d+), (\d+)\], diff: (\d+)/g)]
  .map(([, l, f1, f2, p1, p2, d]) => ({ l, f1: +f1, f2: +f2, p1: +p1, p2: +p2, d: +d }));
const pz = (a, b) => Math.round((a / b - 1) * 100);
const eur = (n) => n.toLocaleString('de-DE') + ' €';
const nachrechnung = gs.map((g) => `<tr><td>${g.l}</td><td>${eur(g.f1)}–${eur(g.f2)}</td><td>${eur(g.p1)}–${eur(g.p2)}</td><td class="zahl">+${g.d} %</td><td>+${pz(g.p2, g.f2)} %</td><td>+${pz(g.p1, g.f1)} %</td><td>+${pz(g.p2, g.f1)} %</td></tr>`).join('\n');

const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<title>Tarif-Zahlen auf persos-personal.de</title>
<style>
/*SCHRIFTEN*/
@page { size: A4; margin: 16mm 15mm 18mm; }
:root { --ink:#0f1f33; --mute:#5b6b80; --line:#dbe3ec; --blau:#1d5fbf; --orange:#e8742a; --rot:#b42318; --gruen:#1f7a4d; --gelb:#9a6700; }
* { box-sizing: border-box; }
body { margin:0; font: 9.6pt/1.5 "DM Sans", Helvetica, Arial, sans-serif; color: var(--ink); background:#fff; }
h1,h2,h3 { font-family:"Plus Jakarta Sans", Helvetica, Arial, sans-serif; line-height:1.2; margin:0; }
h1 { font-size: 24pt; font-weight:800; letter-spacing:-.01em; }
h2 { font-size: 14pt; font-weight:800; margin: 0 0 8px; }
h3 { font-size: 10.5pt; font-weight:700; margin: 12px 0 4px; }
p { margin: 0 0 7px; }
.kicker { font-size:8pt; letter-spacing:.14em; text-transform:uppercase; color:var(--blau); font-weight:700; margin-bottom:6px; }
.stand { color:var(--mute); margin-top:6px; }
.antwort { border-left:4px solid var(--orange); background:#fff7f0; padding:12px 16px; margin:16px 0; font-size:10.4pt; }
.antwort p:last-child { margin:0; }
.band { display:grid; grid-template-columns: repeat(4, 1fr); gap:8px; margin: 14px 0 18px; }
.kz { border:1px solid var(--line); border-radius:8px; padding:9px 11px; }
.kz b { display:block; font:800 17pt/1.1 "Plus Jakarta Sans", sans-serif; }
.kz span { font-size:8pt; color:var(--mute); }
section { margin-top: 18px; }
.neu { break-before: page; }
table { width:100%; border-collapse:collapse; font-size:8pt; }
table.fund { table-layout:fixed; }
table.fund td, table.fund th { overflow-wrap:anywhere; }
th { text-align:left; font-weight:700; color:var(--mute); border-bottom:1.5px solid var(--ink); padding:4px 5px; font-size:7.4pt; text-transform:uppercase; letter-spacing:.05em; }
td { border-bottom:1px solid var(--line); padding:4px 5px; vertical-align:top; }
tr { break-inside: avoid; }
td.pfad { font-weight:700; font-size:7.6pt; }
td.zahl { font-weight:800; white-space:nowrap; }
td.q { font-family: ui-monospace, Menlo, monospace; font-size:6.8pt; color:var(--mute); }
.chip { display:inline-block; border-radius:4px; padding:0 5px; font-size:7pt; font-weight:700; white-space:nowrap; }
.chip.tarif { background:#fde7d8; color:#8a3b0c; } .chip.fest { background:#dcebfb; color:#123f7a; } .chip.ohne { background:#eef1f5; color:var(--mute); }
.wo { font-size:7.2pt; } .wo.still { color:var(--mute); font-style:italic; } .wo.klick { color:var(--gelb); } .wo.google { color:var(--blau); }
figure { margin: 10px 0 14px; break-inside: avoid; }
figure img { width:100%; border:1px solid var(--line); border-radius:6px; display:block; }
figcaption { font-size:8pt; color:var(--mute); margin-top:4px; }
.zwei { display:grid; grid-template-columns: 1fr 1fr; gap:12px; }
.entscheidung { border:2px solid var(--rot); border-radius:8px; padding:12px 14px; margin-top:12px; break-inside: avoid; }
.entscheidung .kicker { color:var(--rot); }
.hinweis { color:var(--mute); font-size:8.4pt; }
ol, ul { margin: 0 0 8px; padding-left: 18px; } li { margin-bottom: 3px; }
code { font-family: ui-monospace, Menlo, monospace; font-size: 8pt; background:#f2f5f9; padding:0 3px; border-radius:3px; }
</style></head><body>

<div class="kicker">Persos Personal Services · Website-Prüfung</div>
<h1>Tarif-Zahlen auf der Website:<br>wo 38 % steht, wo 60 % steht und warum</h1>
<p class="stand">Gemessen am ${esc(datum)} an der Live-Seite ${esc(inv.basis.replace('https://', ''))} (${k.seiten} Seiten), abgeglichen mit dem Quellcode.</p>

<div class="antwort">
<p><b>Kurz: Die beiden Zahlen messen verschiedene Dinge, heißen aber beide „über Tarif“.</b></p>
<p><b>60 %</b> ist die Standardaussage der ganzen Website: Startseite, Google-Titel, alle Fachpflege-Jobseiten, Quiz, Blog. Eine Rechnung dazu steht nirgends auf der Seite.</p>
<p><b>38 %</b> steht nur auf der Seite <b>/berlin/pflege-zeitarbeit</b>. Dort vergleicht ein Gehaltsrechner Persos mit dem <b>Durchschnitt Berliner Festanstellungen</b> (laut Fußnote „aus Stellenanzeigen“), nicht mit dem Tarif. Ein Reiter weiter oben übernimmt dieselbe Zahl und schreibt „Außertariflich +38 % über Tarif“ daneben. Das ist falsch beschriftet. Dieselbe Seite nennt in ihrer Google-Beschreibung außerdem „bis zu 60 % über Tarif“.</p>
</div>

<div class="band">
  <div class="kz"><b>${k.mit60sichtbar}</b><span>Seiten zeigen „60 %“ sichtbar</span></div>
  <div class="kz"><b>${k.mit60gesamt}</b><span>Seiten/Stellen mit „60 %“ inkl. Google-Daten, Quiz, Quelltext</span></div>
  <div class="kz"><b>${k.mit38}</b><span>Seite mit „38 %“ (${k.stellen38} Stellen)</span></div>
  <div class="kz"><b>${k.stellen60}</b><span>einzelne Fundstellen mit „60 %“</span></div>
</div>

<section>
<h2>Warum zwei Zahlen?</h2>
<div class="zwei">
<figure><img src="../tarif-inventur/startseite-hero-60-ueber-tarif.png"><figcaption>Startseite, erster Bildschirm: „bis zu 60 % über Tarif“.</figcaption></figure>
<figure><img src="../tarif-inventur/startseite-badges-60-ueber-tarif.png"><figcaption>Startseite, Benefits: hier <b>ohne</b> „bis zu“, also „60 % über Tarif“ als feste Aussage.</figcaption></figure>
</div>
<div class="zwei">
<figure><img src="../tarif-inventur/berlin-gehaltsvergleich-festanstellung.png"><figcaption>/berlin/pflege-zeitarbeit, Gehaltsvergleich: „+38 %“ gegenüber <b>Festanstellung (Berlin Ø)</b>. Der Bezug ist hier richtig benannt.</figcaption></figure>
<figure><img src="../tarif-inventur/berlin-berufe-tabs-38-ueber-tarif.png"><figcaption>Dieselbe Seite, Berufe-Reiter: dieselben 38 %, jetzt beschriftet als <b>„Außertariflich +38 % über Tarif“</b>. Hier entsteht der Widerspruch.</figcaption></figure>
</div>

<h3>Die Prozentwerte im Gehaltsvergleich lassen sich nicht nachrechnen</h3>
<p>Die Prozentzahlen sind von Hand in den Code eingetragen (<code>GehaltsSplit.tsx:7-12</code>) und nicht aus den gezeigten Euro-Beträgen berechnet. Nachgerechnet:</p>
<table><thead><tr><th>Beruf</th><th>Festanstellung Ø</th><th>Persos</th><th>angezeigt</th><th>oben / oben</th><th>unten / unten</th><th>Persos max. / Festanst. min.</th></tr></thead><tbody>
${nachrechnung}
</tbody></table>
<p class="hinweis">Keine Rechenweise ergibt die angezeigten Werte durchgehend. Am nächsten an „bis zu 60 %“ kommt nur der Vergleich „höchstes Persos-Gehalt gegen niedrigstes Festanstellungs-Gehalt“ (letzte Spalte). Das ist eine Vermutung, woher die 60 % stammen könnten, kein Beleg. Eine Rechnung gegen den <b>Tarif</b> (TV GVP) steht nirgends im Code.</p>

<h3>Wie es dazu kam (Git-Geschichte)</h3>
<ul>
<li><b>60 %</b> stand schon im ersten Stand der Website (Commit <code>e92471d</code>, 06.04.2026) und wurde am 08.04. in zwei Blogartikel übernommen (<code>ab42a4c</code>).</li>
<li><b>38 %</b> kam am 11.04.2026 mit der neuen Seite /berlin/pflege-zeitarbeit (<code>2ac192d</code>). Dieselbe Änderung setzte in deren Google-Beschreibung „bis zu 60 % über Tarif“, und damit stehen seitdem beide Zahlen auf einer Seite.</li>
<li>Am 12.04. hieß eine Änderung „Quiz komplett ohne Gehaltsversprechen“ (<code>1c76b18</code>). Die Quiz-Ergebnisse für GKP und Altenpflege sagen trotzdem weiter „bis zu 60 % über Tariflohn“.</li>
</ul>
</section>

<section class="neu">
<h2>Alle Fundstellen, Seite für Seite</h2>
<p class="hinweis">Spalte „Wo sichtbar“: <span class="wo sicht">auf der Seite</span> = im Browser gesehen · <span class="wo google">Seitentitel / Google-Beschreibung</span> = erscheint in der Google-Suche und im Browser-Tab · <span class="wo klick">nach Klick / nach dem Quiz</span> = erst nach einer Aktion · <span class="wo still">unsichtbar</span> = steht im Seitencode (Google liest es, Besucher nicht). „Bezug“ = womit die Zahl laut Text verglichen wird.</p>
<table class="fund"><colgroup><col style="width:19%"><col style="width:33%"><col style="width:7%"><col style="width:11%"><col style="width:12%"><col style="width:18%"></colgroup><thead><tr><th>Seite</th><th>Wortlaut (Ausschnitt)</th><th>Zahl</th><th>Bezug</th><th>Wo sichtbar</th><th>Quelle im Code</th></tr></thead><tbody>
${tabelle}
</tbody></table>
<p class="hinweis">Weitere Prozentwerte mit Gehaltsbezug: ${esc(k.andere)}. Das sind Zuschlagssätze und Spannen im Blog („30–60 % mehr“ = Vergleich mit Festanstellung) und die Werte der anderen Berufe im Berliner Gehaltsvergleich.
${k.ohneQuelle ? `${k.ohneQuelle} Fundstellen ließen sich keiner Quellzeile zuordnen (–).` : 'Jede Fundstelle ist einer Quellzeile zugeordnet.'}</p>
<figure style="max-width:80%"><img src="../tarif-inventur/job-fgkp-its-60-ueber-tarif.png"><figcaption>Beispiel Jobseite /jobs/fgkp-its: „bis zu 60 % über Tarif“ in „Was wir bieten“. Gleich aufgebaut auf 15 Jobseiten.</figcaption></figure>
</section>

<section class="neu">
<h2>Nebenfrage: „leistungsgerechte Entlohnung mit freier Dienstwahlmöglichkeiten“</h2>
<p><b>Dieser Satz steht nicht auf der Website und auch nirgends im Code.</b> Durchsucht wurden:</p>
<ul>
<li>alle ${k.seiten} Live-Seiten (Text, Google-Titel und -Beschreibung, Google-Daten, Quelltext): <b>0 Treffer</b> für „leistungsgerecht“, „Entlohnung“ oder „Dienstwahlmöglichkeit“;</li>
<li>der Quellcode auf <b>allen</b> Branches und die gesamte Git-Geschichte: 0 Treffer. Auf der Seite gibt es nur „Bezahlung nicht leistungsgerecht“ als Antwort im Quiz und „100 % frei – Dienstwahl“ als Benefit-Kachel;</li>
<li>die Projektunterlagen und die Websuche nach dem genauen Wortlaut: 0 Treffer.</li>
</ul>
<p><b>Wo er dann herkommt:</b> Der Satz ist eine Formulierung in der Sie-Form, und die Website duzt durchgehend. Er stammt also sehr wahrscheinlich aus einer Quelle, die ich nicht einsehen kann:</p>
<ol>
<li><b>Google-Ads-Konto</b>: Anzeigentext, Beschreibung oder Asset (am wahrscheinlichsten, da er als „Anzeigentext“ gemeldet wurde);</li>
<li>Stellenanzeigen auf Portalen (Indeed, StepStone, Arbeitsagentur) oder das Google-Unternehmensprofil;</li>
<li>automatisch erzeugte Anzeigentexte von Google Ads.</li>
</ol>
<p><b>Der Grammatikfehler ist echt:</b> „mit freier Dienstwahlmöglichkeiten“ passt nicht zusammen, weil Einzahl und Mehrzahl gemischt sind. Richtig wäre einer dieser Vorschläge:</p>
<ul>
<li>„Wir bieten Ihnen eine leistungsgerechte Entlohnung mit <b>freier Dienstwahl</b>.“ (kürzeste Fassung)</li>
<li>„… mit <b>freien Dienstwahlmöglichkeiten</b>.“ / „… mit <b>freier Wahl Ihrer Dienste</b>.“</li>
</ul>
<p class="hinweis">Zur Einordnung im Ads-Konto: Unter Kampagnen → Anzeigen und Assets nach „leistungsgerecht“ filtern. Bei automatisch erzeugten Assets steht „Automatisch erstellt“ in der Quelle.</p>
</section>

<section>
<div class="entscheidung">
<div class="kicker">Offene Entscheidung des Inhabers</div>
<h2 style="font-size:12pt">Welche Zahl gilt, und gegenüber was?</h2>
<p>Eine Werbeaussage „bis zu X % über Tarif“ muss belegbar sein. Das gilt besonders für eine Zahl, die im Google-Titel und in jeder Anzeige steht. Aktuell stehen zwei Zahlen mit zwei verschiedenen Bezügen nebeneinander, und für keine liegt im Projekt eine Rechnung vor.</p>
<p><b>Empfehlung:</b> Eine Zahl, ein Bezug, eine Fußnote mit Rechenweg. Etwa: „bis zu X % über dem TV-GVP-Tariflohn (Beispiel: GKP, Entgeltgruppe …, inkl. …)“. Dafür wird nur <b>ein Beispiel-Gehalt aus der Lohnabrechnung</b> gebraucht, das die Höchstzahl belegt. Danach passen wir alle ${k.stellen60 + k.stellen38} Stellen in einem Zug an, auch das falsch beschriftete „+38 % über Tarif“ auf der Berlin-Seite.</p>
</div>
<p class="hinweis" style="margin-top:14px">Messwerkzeuge im Repo: <code>scripts/tarif-inventur.mjs</code> (HTML aller Seiten) · <code>scripts/tarif-gerendert.mjs</code> (echter Browser, Reiter durchgeklickt) · <code>scripts/tarif-bericht.mjs</code> (dieser Bericht). Rohdaten: <code>research/healthcheck/data/tarif-*.json</code>. An der Website selbst wurde nichts geändert.</p>
</section>
</body></html>`;

writeFileSync(join(ROOT, 'docs/praesentation/tarif-inventur.html'), html);
console.log(`  ${reihen.length} Zeilen · 60 % sichtbar auf ${k.mit60sichtbar} Seiten, gesamt ${k.mit60gesamt} · 38 % auf ${k.mit38} · ohne Quelle ${k.ohneQuelle}`);
