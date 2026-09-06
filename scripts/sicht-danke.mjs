// Zeigt die Danke-Seite in ALLEN drei Zustaenden und prueft die Pruefstands-Anker.
//
//   node scripts/sicht-danke.mjs [--bilder] [--chrome <pfad>]
//
// WARUM: /bewerbung_gesendet hat drei voellig verschiedene Gesichter — nach dem
// Pflegekraft-Quiz, nach dem Einrichtungs-Quiz und nach allen uebrigen 14
// Formularen. Man sieht immer nur eines davon, und zwar genau einmal (das Quiz-
// Ergebnis wird beim Lesen geloescht). Ohne dieses Skript prueft man beim
// Entwickeln zwangslaeufig nur einen Zustand und behauptet die anderen zwei.
//
// Zusaetzlich der harte Teil: verify-quiz-flows.mjs sucht im sichtbaren Text
// nach "Dein persoenliches Ergebnis" bzw. "Ihre Anfrage". Wer die Ueberschriften
// umformuliert, macht den Pruefer blind. Hier faellt das sofort auf.
//
// Drei Zustaende: 0 gemessen und sauber · 1 konnte nicht laufen · 2 gefallen.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const CHROME = arg('--chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const PORT = Number(arg('--port', '9473'));
const HTTP = Number(arg('--http', '4502'));
const BILDER = argv.includes('--bilder');
const OUT = join(ROOT, 'docs/screenshots');
// Aufnahme als JPEG, nicht als PNG: Vollseiten-Bilder einer 3300 px hohen
// Seite sind als PNG rund ein Megabyte. Bei jedem Lauf werden sechs davon neu
// geschrieben — das Repo waechst dann pro Sitzung um sechs Megabyte, ohne dass
// die Bilder besser waeren. Zum Ansehen reicht JPEG 82 bei einem Zehntel.

let chrome = null, server = null;
const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  try { chrome && chrome.kill(); } catch (_) {}
  try { server && server.close(); } catch (_) {}
  process.exit(1);
};

if (!existsSync(CHROME)) abbruch(`Chrome nicht gefunden: ${CHROME}`);
if (!existsSync(join(ROOT, 'dist/bewerbung_gesendet/index.html'))) abbruch('dist/ fehlt — erst `npm run build`');

const TYPEN = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
server = createServer((req, res) => {
  let f = join(ROOT, 'dist', decodeURIComponent(req.url.split('?')[0]));
  if (!extname(f)) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404); res.end('nicht da'); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r, j) => { server.on('error', j); server.listen(HTTP, '127.0.0.1', r); })
  .catch((e) => abbruch(`Port ${HTTP} belegt (${e.code})`));

chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-danke-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
chrome.on('error', (e) => abbruch(`Chrome startete nicht: ${e.message}`));

let targets = null;
for (let i = 0; i < 90; i++) {
  await sleep(300);
  try { const r = await fetch(`http://127.0.0.1:${PORT}/json/list`); if (r.ok) { const j = await r.json(); if (j.some((t) => t.type === 'page')) { targets = j; break; } } } catch (_) {}
}
if (!targets) abbruch(`Chrome kam auf Port ${PORT} nicht hoch`);

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const warten = new Map();
ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.id && warten.has(x.id)) { warten.get(x.id)(x); warten.delete(x.id); } };
const send = (m, p = {}) => new Promise((r, j) => {
  const i = ++id;
  // Ein CDP-Aufruf, der nie antwortet, hing hier frueher unbegrenzt: Node auf
  // 0 % CPU, kein Zeichen, kein Exitcode. Ein Pruefer, der nicht laufen KONNTE,
  // muss mit einem Fehler enden — nie stumm haengen.
  const frist = setTimeout(() => { warten.delete(i); j(new Error(`CDP ${m} antwortet seit 30 s nicht`)); }, 30000);
  warten.set(i, (x) => { clearTimeout(frist); r(x); });
  ws.send(JSON.stringify({ id: i, method: m, params: p }));
});
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Page.enable'); await send('Runtime.enable');
const viewport = (w, h, dpr, mobile) =>
  send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile });
await viewport(430, 932, 2, true);

const goto = async (pfad) => {
  await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}${pfad}` });
  // Die Zustimmung vorwegnehmen: das Banner ist `fixed` und landet im
  // Ganzseiten-Bild mitten im Inhalt — es verdeckte die 24-Stunden-Karte.
  // Der Schluessel steht in src/components/shared/CookieConsent.tsx:4.
  await ev(`try{localStorage.setItem('persos_cookie_consent','necessary')}catch(e){} true`);
  for (let i = 0; i < 90; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
  await sleep(700);            // React-Island: Hydration + der eine useEffect
  // Einmal durchscrollen und zurueck. AnimatedSection blendet ueber einen
  // IntersectionObserver ein — was nie im Sichtfeld war, steht im Ganzseiten-Bild
  // halbtransparent da und sieht aus wie ein Defekt. Der Nutzer sieht das nie.
  // Weiches Scrollen abschalten: global steht `scroll-behavior: smooth`
  // (global.css:124). Sonst ist der Weg zurueck nach oben noch unterwegs, wenn
  // gemessen wird — auf den langen Quiz-Zustaenden lag der KI-Hinweis dann
  // "ausserhalb", ohne dass an der Seite irgendetwas falsch war.
  await ev(`document.documentElement.style.scrollBehavior = 'auto'; true`);
  await ev(`window.scrollTo(0, document.body.scrollHeight); true`);
  await sleep(900);
  await ev(`window.scrollTo(0, 0); true`);
  await sleep(400);
};

// Die drei Gesichter. `vorher` legt genau das ab, was die Quizze ablegen —
// abgeschrieben aus QuizPflegekraft.tsx:695 bzw. QuizEinrichtung.tsx:386.
const ZUSTAENDE = [
  {
    id: 'quiz-pflegekraft', name: 'nach dem Pflegekraft-Quiz',
    erwartet: /Dein persönliches Ergebnis/i, anrede: /persönlich bei dir/i, falscheAnrede: /persönlich bei Ihnen/i,
    ergebnis: { quiz: 'pflegekraft', vorname: 'Sandra',
      answers: { pain: 'dienstplan,einspringen,gehalt', beruf: 'fgkp', fgkp_typ: 'fgkp-imc', erfahrung: '6-10', status: 'klinik' } },
  },
  {
    id: 'quiz-einrichtung', name: 'nach dem Einrichtungs-Quiz',
    erwartet: /Ihre Anfrage/i, anrede: /persönlich bei Ihnen/i, falscheAnrede: /persönlich bei dir/i,
    ergebnis: { quiz: 'einrichtung', vorname: 'Björn', nachname: 'Meyer',
      answers: { typ: 'krankenhaus', bereiche: 'gkp,its', dringlichkeit: 'sofort', erfahrung: 'negativ' } },
  },
  { id: 'allgemein', name: 'nach allen uebrigen Formularen', erwartet: /Vielen Dank/i,
    anrede: /persönlich bei dir/i, falscheAnrede: /persönlich bei Ihnen/i, ergebnis: null },
];

let fails = 0;
if (BILDER) mkdirSync(OUT, { recursive: true });
console.log(`\n╔══ Danke-Seite in allen drei Zustaenden`);
console.log(`╚══ gegen den gebauten Stand, mobil 430x932\n`);

for (const z of ZUSTAENDE) {
  await goto('/');
  await ev(`try{sessionStorage.clear()}catch(e){} true`);
  if (z.ergebnis) {
    await ev(`try{sessionStorage.setItem('persosQuizResult', ${JSON.stringify(JSON.stringify(z.ergebnis))})}catch(e){} true`);
  }
  await goto('/bewerbung_gesendet');

  const text = await ev(`document.body.innerText || ''`);
  const ankerDa = z.erwartet.test(text || '');
  // Der Loader darf hier nie laufen (Conversion-Seite) und der Floating-CTA ist
  // eine Sackgasse — beides gehoert geprueft, nicht angenommen.
  const loader = await ev(`!!document.getElementById('site-loader')`);
  const floating = await ev(`!![...document.querySelectorAll('a,button')].find(function(x){
    var r=x.getBoundingClientRect(); return /bewerben/i.test(x.textContent||'') && getComputedStyle(x).position==='fixed' && r.width>0; })`);
  const leer = (text || '').trim().length < 120;
  // Der reduzierte Rahmen: BaseLayout laesst Header und Footer auf dieser Seite
  // weg (OHNE_SEITENRAHMEN), die Seite bringt eigene mit. Ein Tippfehler in der
  // Pfadliste faellt sonst niemandem auf — die Seite saehe nur wieder aus wie
  // vorher. Gegenprobe auf einer normalen Seite steht weiter unten.
  const grosserHeader = await ev(`!!document.getElementById('main-header')`);
  // Der KI-Hinweis am Hero-Foto. Nicht zaehlen, sondern nachsehen, ob er an
  // seiner eigenen Stelle obenauf liegt — im Beschnitt der Blobform landet ein
  // falsch platzierter Hinweis ausserhalb der sichtbaren Flaeche.
  const kiHero = await ev(`(function(){
    var e=document.querySelector('.danke-foto .ki-hinweis'); if(!e) return 'fehlt';
    var r=e.getBoundingClientRect();
    if(r.width===0||r.height===0) return 'ohne Groesse';
    if(r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth) return 'ausserhalb';
    var t=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2);
    return (t && t.closest('.danke-foto-huelle')) ? 'sichtbar' : 'verdeckt';
  })()`);

  // Anrede: Pflegekraefte werden geduzt, Einrichtungen gesiezt. Beide Fassungen
  // stehen im Markup, eine ist per CSS ausgeblendet — innerText sieht nur die
  // sichtbare. Beide Richtungen, sonst wuesste man nicht, ob die Pruefung greift.
  const anredeOk = z.anrede.test(text || '') && !z.falscheAnrede.test(text || '');

  const ok = ankerDa && !loader && !floating && !leer && !grosserHeader && kiHero === 'sichtbar' && anredeOk;
  if (!ok) fails++;
  console.log(`  ${ok ? '✅' : '❌'} ${z.name.padEnd(34)} Anker ${ankerDa ? 'da' : 'FEHLT'} · Loader ${loader ? 'DA' : 'weg'} · Floating-CTA ${floating ? 'DA' : 'weg'} · Website-Header ${grosserHeader ? 'DA' : 'weg'} · KI-Hinweis ${kiHero} · Anrede ${anredeOk ? 'stimmt' : 'FALSCH'} · ${(text || '').trim().length} Zeichen`);
  if (!ankerDa) console.log(`       erwartet im sichtbaren Text: ${z.erwartet}`);

  if (BILDER) {
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82, captureBeyondViewport: true });
    writeFileSync(join(OUT, `danke-${z.id}.jpg`), Buffer.from(shot.result.data, 'base64'));
  }
}

// Dieselben drei Zustaende noch einmal auf Desktopbreite — die Blobform, die
// zweispaltige Aufteilung und der Wellen-Trenner sehen dort voellig anders aus
// als mobil. Nur Bilder: die Pruefungen sind oben schon gelaufen.
if (BILDER) {
  await viewport(1440, 1000, 1, false);
  for (const z of ZUSTAENDE) {
    await goto('/');
    await ev(`try{sessionStorage.clear()}catch(e){} true`);
    if (z.ergebnis) {
      await ev(`try{sessionStorage.setItem('persosQuizResult', ${JSON.stringify(JSON.stringify(z.ergebnis))})}catch(e){} true`);
    }
    await goto('/bewerbung_gesendet');
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82, captureBeyondViewport: true });
    writeFileSync(join(OUT, `danke-${z.id}-desktop.jpg`), Buffer.from(shot.result.data, 'base64'));
  }
  await viewport(430, 932, 2, true);
}

// Gegenprobe zum reduzierten Rahmen: auf einer normalen Seite MUSS der
// Website-Header stehen. Ohne diese Richtung wuesste man nicht, ob die Pruefung
// oben ueberhaupt je etwas findet.
await goto('/pflegekraefte');
const headerNormal = await ev(`!!document.getElementById('main-header')`);
if (!headerNormal) fails++;
console.log(`  ${headerNormal ? '✅' : '❌'} Gegenprobe /pflegekraefte          Website-Header ${headerNormal ? 'da' : 'FEHLT'} — nur die Danke-Seite laesst ihn weg`);

// Und der KI-Hinweis dort, wo er hingehoert: auf einem KI-Job-Hero.
//
// FALLE, die hier einen Anlauf gekostet hat: `querySelectorAll('.ki-hinweis')`
// zaehlt Knoten im DOM — auf den Job-Seiten laeuft aber noch der Intro-Loader
// und legt sich 1,5 s als weisser Vollbild-Overlay darueber. Die Messung war
// gruen und der Screenshot zeigte das Logo. Geprueft wird deshalb, ob der
// Hinweis an seiner eigenen Stelle auch WIRKLICH obenauf liegt.
await goto('/jobs/fgkp-its');
await sleep(1800);                                   // Intro-Loader ausblenden lassen
const hinweise = await ev(`document.querySelectorAll('.ki-hinweis').length`);
const hinweisText = await ev(`(document.querySelector('.ki-hinweis')||{}).textContent||''`);
const sichtbar = await ev(`(function(){
  var e=document.querySelector('.ki-hinweis'); if(!e) return 'kein Hinweis im DOM';
  var r=e.getBoundingClientRect();
  if(r.width===0||r.bottom<=0||r.top>=innerHeight) return 'nicht im Blickfeld';
  // pointer-events:none am Hinweis -> elementFromPoint liefert das, was DARUNTER
  // liegt. Verdeckt ist er, wenn dort etwas steht, das nicht sein Bildcontainer ist.
  var t=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2);
  if(t && (t.id==='site-loader' || t.closest('#site-loader'))) return 'vom Intro-Loader verdeckt';
  return 'sichtbar';
})()`);
const okKi = hinweise >= 1 && /KI/i.test(hinweisText) && sichtbar === 'sichtbar';
if (!okKi) fails++;
console.log(`  ${okKi ? '✅' : '❌'} KI-Hinweis auf /jobs/fgkp-its       ${hinweise}x im DOM, Text "${hinweisText}", ${sichtbar}`);
if (BILDER) {
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
  writeFileSync(join(OUT, 'ki-hinweis-jobseite.jpg'), Buffer.from(shot.result.data, 'base64'));
}

// Gegenprobe: auf einem Team-Foto (echte Person) darf KEIN Hinweis stehen.
await goto('/ueber-uns');
const falschPositiv = await ev(`document.querySelectorAll('.ki-hinweis').length`);
const okGegen = falschPositiv === 0;
if (!okGegen) fails++;
console.log(`  ${okGegen ? '✅' : '❌'} Gegenprobe /ueber-uns              ${falschPositiv} Hinweis(e) — echte Fotos duerfen keinen tragen`);

console.log(BILDER ? `\n  Screenshots: docs/screenshots/danke-*.jpg (mobil) und danke-*-desktop.jpg` : `\n  (Screenshots mit --bilder)`);
console.log(fails === 0 ? '\n  ✅ alle drei Zustaende stimmen, Anker stehen\n' : `\n  ❌ ${fails} Befund(e)\n`);
try { ws.close(); } catch (_) {}
chrome.kill(); server.close();
process.exit(fails === 0 ? 0 : 2);
