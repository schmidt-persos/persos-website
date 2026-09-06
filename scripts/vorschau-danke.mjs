// Legt eine kleine Vorschau-Seite in dist/ ab, von der aus sich die drei
// Zustaende der Danke-Seite ANKLICKEN lassen.
//
//   npm run build && node scripts/vorschau-danke.mjs && npx astro preview
//   -> http://localhost:4321/vorschau-danke.html
//
// WARUM: /bewerbung_gesendet zeigt drei voellig verschiedene Gesichter, und
// welches man sieht, haengt an sessionStorage['persosQuizResult'] — den das Quiz
// setzt und die Seite beim Anzeigen sofort wieder loescht. Wer die Route direkt
// aufruft, sieht deshalb IMMER nur den allgemeinen Dank und haelt die
// Personalisierung fuer nicht gebaut.
//
// Die Datei landet ausschliesslich in dist/ (lokaler Bauordner, nicht im Repo,
// nicht im Deploy — Vercel baut aus den Quellen). Ein Rebuild loescht sie; dann
// dieses Skript einfach nochmal laufen lassen.
import { writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
if (!existsSync(join(ROOT, 'dist'))) {
  console.error('dist/ fehlt — erst `npm run build`.');
  process.exit(1);
}

// Dieselben Fixtures wie in scripts/sicht-danke.mjs, damit Vorschau und Pruefung
// dasselbe zeigen.
const ZUSTAENDE = [
  { id: 'pflegekraft', titel: 'Nach dem Pflegekraft-Quiz',
    text: 'Sandra, Fachpflege IMC, 6–10 Jahre Erfahrung — mit Ergebniskarte, Verguetung und den drei Schritten. Geduzt.',
    ergebnis: { quiz: 'pflegekraft', vorname: 'Sandra',
      answers: { pain: 'dienstplan,einspringen,gehalt', beruf: 'fgkp', fgkp_typ: 'fgkp-imc', erfahrung: '6-10', status: 'klinik' } } },
  { id: 'einrichtung', titel: 'Nach dem Einrichtungs-Quiz',
    text: 'Krankenhaus, Bedarf sofort, schlechte Vorerfahrung — Bjoern meldet sich in 2 Stunden. Gesiezt.',
    ergebnis: { quiz: 'einrichtung', vorname: 'Björn', nachname: 'Meyer',
      answers: { typ: 'krankenhaus', bereiche: 'gkp,its', dringlichkeit: 'sofort', erfahrung: 'negativ' } } },
  { id: 'allgemein', titel: 'Nach allen uebrigen Formularen',
    text: 'Der allgemeine Dank — genau die gelieferte Vorlage, ohne Personalisierung. 14 von 41 Wegen enden hier, und jeder Reload.',
    ergebnis: null },
];

const html = `<!doctype html>
<meta charset="utf-8">
<title>Danke-Seite — die drei Zustaende</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  :root { color-scheme: light dark; --bg:#f7f8fa; --fg:#0f172a; --mut:#64748b; --li:#e2e8f0; --ka:#fff; }
  @media (prefers-color-scheme: dark) { :root { --bg:#0d1521; --fg:#e8edf5; --mut:#93a3b8; --li:#22304a; --ka:#131e2f; } }
  body { margin:0; padding:36px 20px 60px; background:var(--bg); color:var(--fg);
         font:15px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif; }
  .mitte { max-width:720px; margin:0 auto; }
  h1 { font-size:22px; margin:0 0 6px; letter-spacing:-.02em; }
  p.sub { color:var(--mut); margin:0 0 26px; }
  a.karte { display:block; text-decoration:none; color:inherit; background:var(--ka);
            border:1px solid var(--li); border-radius:12px; padding:16px 18px; margin-bottom:12px; }
  a.karte:hover { border-color:#3b82f6; }
  a.karte b { display:block; font-size:16px; margin-bottom:3px; }
  a.karte span { color:var(--mut); font-size:14px; }
  .fuss { margin-top:26px; color:var(--mut); font-size:13px; border-left:3px solid #f59e0b;
          padding:10px 14px; background:var(--ka); border-radius:0 8px 8px 0; }
</style>
<div class="mitte">
<h1>Danke-Seite — die drei Zustaende</h1>
<p class="sub">Ein Klick setzt das Quiz-Ergebnis und oeffnet <code>/bewerbung_gesendet</code>.</p>
${ZUSTAENDE.map((z) => `<a class="karte" href="#" data-id="${z.id}"><b>${z.titel}</b><span>${z.text}</span></a>`).join('\n')}
<p class="fuss">Die Seite loescht das Ergebnis beim Anzeigen wieder — ein Reload dort zeigt
deshalb den allgemeinen Dank. Das ist Absicht: das Quiz-Ergebnis ist einmalig.</p>
</div>
<script>
  var DATEN = ${JSON.stringify(Object.fromEntries(ZUSTAENDE.map((z) => [z.id, z.ergebnis])))};
  document.querySelectorAll('a.karte').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      try {
        sessionStorage.removeItem('persosQuizResult');
        var d = DATEN[a.dataset.id];
        if (d) sessionStorage.setItem('persosQuizResult', JSON.stringify(d));
      } catch (err) {}
      location.href = '/bewerbung_gesendet';
    });
  });
</script>
`;

const ziel = join(ROOT, 'dist/vorschau-danke.html');
writeFileSync(ziel, html);
console.log(`Geschrieben: dist/vorschau-danke.html`);
console.log(`Aufrufen:    http://localhost:4321/vorschau-danke.html  (nach \`npx astro preview\`)`);
