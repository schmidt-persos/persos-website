// Sieht sich die beiden Vertrauens-Sektionen an — Computer und Handy.
//
//   node scripts/vorschau-trust.mjs && node scripts/sicht-trust.mjs --bilder
//
// WARUM: Eine Sektion, die nach einem Mockup gebaut ist, laesst sich nicht am
// Code beurteilen. Gemessen wird das gerenderte Bild, in beiden Breiten, mit
// hydrierten Islands — sonst stehen Zahlen auf dem Startwert und eingeblendete
// Bereiche halbtransparent da.
//
// Geprueft wird ausserdem, was ein Screenshot nicht zeigt:
//   - steht die grosse Zahl im HTML (nicht erst nach JavaScript)?
//   - traegt jedes KI-Foto den sichtbaren Hinweis?
//   - hat jeder Link ein Ziel, das es gibt?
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
const PORT = Number(arg('--port', '9475'));
const HTTP = Number(arg('--http', '4503'));
const BILDER = argv.includes('--bilder');
const OUT = join(ROOT, 'docs/screenshots');

let chrome = null, server = null;
const aufraeumen = () => {
  try { chrome && chrome.kill(); } catch (_) {}
  try { server && server.close(); } catch (_) {}
};
const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  aufraeumen();
  process.exit(1);
};

if (!existsSync(CHROME)) abbruch(`Chrome nicht gefunden: ${CHROME}`);
const SEITE = join(ROOT, 'dist/vorschau-trust/index.html');
if (!existsSync(SEITE)) abbruch('dist/vorschau-trust/index.html fehlt — erst `node scripts/vorschau-trust.mjs`');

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
  .catch((e) => abbruch(`Port ${HTTP} belegt (${e.code}) — fremder Server, nicht anfassen`));

chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-trust-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
chrome.on('error', (e) => abbruch(`Chrome startete nicht: ${e.message}`));

let targets = null;
for (let i = 0; i < 90; i++) {
  await sleep(300);
  try {
    const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
    if (r.ok) { const j = await r.json(); if (j.some((t) => t.type === 'page')) { targets = j; break; } }
  } catch (_) {}
}
if (!targets) abbruch(`Chrome kam auf Port ${PORT} nicht hoch`);

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const warten = new Map();
ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.id && warten.has(x.id)) { warten.get(x.id)(x); warten.delete(x.id); } };
const send = (m, p = {}) => new Promise((r, j) => {
  const i = ++id;
  const frist = setTimeout(() => { warten.delete(i); j(new Error(`CDP ${m} antwortet seit 30 s nicht`)); }, 30000);
  warten.set(i, (x) => { clearTimeout(frist); r(x); });
  ws.send(JSON.stringify({ id: i, method: m, params: p }));
});
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Page.enable'); await send('Runtime.enable');

const laden = async (w, h, mobil) => {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: mobil });
  await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}/vorschau-trust` });
  // Zustimmung vorwegnehmen: das Banner ist fixed und landet sonst mitten im
  // Ganzseiten-Bild (Schluessel aus CookieConsent.tsx:4).
  await ev(`try{localStorage.setItem('persos_cookie_consent','necessary')}catch(e){} true`);
  for (let i = 0; i < 90; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
  await sleep(800);
  // STUFENWEISE durchscrollen, nicht springen. Ein Sprung ans Seitenende laesst
  // die Bereiche dazwischen aus: `loading="lazy"` loest dort nie aus, und im
  // Ganzseiten-Bild fehlt dann ein Foto, das in Wahrheit einwandfrei laedt.
  // Am 20.09.2026 genau so gemessen — der Defekt lag im Messwerkzeug.
  await ev(`document.documentElement.style.scrollBehavior='auto'; true`);
  const hoehe = await ev('document.body.scrollHeight');
  for (let y = 0; y < hoehe; y += Math.round(h * 0.8)) {
    await ev(`window.scrollTo(0, ${'${y}'}); true`);
    await sleep(260);
  }
  await ev(`window.scrollTo(0,0); true`);
  await sleep(400);
  // Was trotzdem nicht geladen hat, jetzt erzwingen und abwarten.
  await ev(`(async () => { const offen = [...document.images].filter(i => !i.complete || !i.naturalWidth);
    offen.forEach(i => { i.loading = 'eager'; });
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
    return true; })()`);
  // Die Zaehlung zu Ende laufen lassen — sonst friert das Bild bei "<41h" ein.
  await ev(`new Promise(r => setTimeout(r, 1400))`);
};

/** Header, Chat-Knopf und Zustimmungsbanner sind `fixed` — sie gehoeren nicht
 *  in das Bild EINER Sektion und lagen sonst quer im Ausschnitt. */
const overlaysAus = () => ev(`[...document.querySelectorAll('body *')].filter(e => {
    const s = getComputedStyle(e);
    return s.position === 'fixed' && e.getBoundingClientRect().height > 8;
  }).map(e => { e.dataset.ausgeblendet = '1'; e.style.visibility = 'hidden'; return e.tagName; }).length`);

const bild = async (name, selektor) => {
  if (!BILDER) return;
  mkdirSync(OUT, { recursive: true });
  const kasten = await ev(`(() => { const e = document.querySelector('${selektor}');
    if (!e) return null; const r = e.getBoundingClientRect();
    return JSON.stringify({ x: Math.round(r.x + scrollX), y: Math.round(r.y + scrollY),
      width: Math.round(r.width), height: Math.round(r.height) }); })()`);
  if (!kasten) { console.log(`  ! ${selektor} nicht gefunden — kein Bild ${name}`); return; }
  const r = JSON.parse(kasten);
  const shot = await send('Page.captureScreenshot', {
    format: 'jpeg', quality: 82, captureBeyondViewport: true,
    clip: { ...r, scale: 1 },
  });
  const daten = shot.result?.data;
  if (!daten) { console.log(`  ! Aufnahme ${name} leer`); return; }
  writeFileSync(join(OUT, `${name}.jpg`), Buffer.from(daten, 'base64'));
  console.log(`  → docs/screenshots/${name}.jpg  (${r.width}x${r.height})`);
};

let fehler = 0;
const pruefe = (bedingung, text) => {
  console.log(`  ${bedingung ? '✓' : '✖'} ${text}`);
  if (!bedingung) fehler++;
};

console.log('\n╔══ Vertrauens-Sektionen ansehen');
console.log('╚══ Computer 1440 und Handy 390\n');

// ── Was im HTML steht, bevor JavaScript laeuft ──────────────────────────────
// React trennt Textteile mit <!-- -->: im Markup steht "120.000<!-- -->+".
// Wer roh danach sucht, findet nichts und haelt eine vorhandene Zahl fuer fehlend.
const roh = readFileSync(SEITE, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
console.log('  Im ausgelieferten HTML (ohne JavaScript):');
pruefe(roh.includes('120.000+'), '"120.000+" steht im Markup, nicht erst nach der Zaehlung');
pruefe(roh.includes('24/7'), '"24/7" steht im Markup');
pruefe((roh.match(/KI-generiert/g) || []).length >= 3, 'die KI-Hinweise stehen im Markup');
pruefe(!/>0<\/span>/.test(roh), 'keine Kennzahl steht auf 0');

// ── Gerendert ───────────────────────────────────────────────────────────────
await laden(1440, 900, false);
const weg = await overlaysAus();
console.log(`\n  Gerendert, Computer 1440 (${weg} feste Ueberlagerungen ausgeblendet):`);

const sichtbar = async (sel) => ev(`(() => { const e = document.querySelector('${sel}');
  if (!e) return false; const r = e.getBoundingClientRect();
  const s = getComputedStyle(e);
  return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && Number(s.opacity) > 0.05; })()`);

pruefe(await sichtbar('#zahlen h2'), 'Ueberschrift der Zahlen-Sektion sichtbar');
pruefe(await sichtbar('#benefits h2'), 'Ueberschrift der Benefits-Sektion sichtbar');
pruefe(await sichtbar('#zahlen picture img'), 'das Team-Foto ist da');
pruefe(await sichtbar('#zahlen .ki-hinweis'), 'der KI-Hinweis am Team-Foto ist sichtbar');

// Deckt der Hinweis etwas zu, oder liegt etwas auf ihm? Punktprobe in der Mitte.
// UEBERDECKUNG, nicht elementFromPoint: `.ki-hinweis` traegt
// `pointer-events: none` (global.css:266-272) — der Treffertest liefert deshalb
// IMMER das Bild darunter und meldet einen Defekt, den es nicht gibt. Gemessen
// wird stattdessen, ob ein anderer Kasten mit eigener Flaeche den Hinweis
// ueberlappt. `--selbsttest-ueberdeckung` schiebt die Netzwerkliste absichtlich
// darueber; bleibt der Pruefer dann gruen, misst er nichts.
const SELBSTTEST = argv.includes('--selbsttest-ueberdeckung');
if (SELBSTTEST) {
  await ev(`(() => { const k = document.querySelector('#zahlen .absolute.bottom-4');
    if (k) { k.style.left = 'auto'; k.style.right = '0.5rem'; k.style.bottom = '0.5rem'; } return true; })()`);
  await sleep(200);
}
const ueberdeckung = await ev(`(() => { const e = document.querySelector('#zahlen .ki-hinweis');
  if (!e) return 'fehlt';
  const q = e.getBoundingClientRect();
  const stoerer = [...e.parentElement.querySelectorAll('*')].filter(a => {
    if (a === e || e.contains(a) || a.contains(e)) return false;
    const s = getComputedStyle(a);
    if (s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false;
    if (s.backgroundColor === 'rgba(0, 0, 0, 0)' && s.backgroundImage === 'none' && a.tagName !== 'IMG') return false;
    if (a.tagName === 'IMG') return false;           // das Motiv liegt naturgemaess darunter
    const r = a.getBoundingClientRect();
    const breite = Math.min(q.right, r.right) - Math.max(q.left, r.left);
    const hoehe = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top);
    return breite > 2 && hoehe > 2;
  });
  return stoerer.length ? stoerer[0].tagName + '.' + (stoerer[0].className || '').toString().slice(0, 50) : ''; })()`);
pruefe(ueberdeckung === '', `nichts ueberdeckt den KI-Hinweis${ueberdeckung ? ' — es ueberdeckt: ' + ueberdeckung : ''}`);
if (SELBSTTEST) {
  console.log(ueberdeckung ? '     (Selbsttest: der Pruefer wird rot, wenn etwas darueber liegt — er misst.)'
                           : '     (Selbsttest BLIEB GRUEN — dieser Pruefer misst nichts!)');
}

const zahlen = await ev(`JSON.stringify([...document.querySelectorAll('#zahlen p')]
  .map(p => p.textContent.trim()).filter(t => /^[<]?[0-9]/.test(t)).slice(0, 4))`);
console.log(`     Kennzahlen im Bild: ${zahlen}`);

const ziele = await ev(`JSON.stringify([...document.querySelectorAll('#zahlen a, #benefits a')]
  .map(a => [a.textContent.trim().replace(/\\s+/g, ' '), a.getAttribute('href')]))`);
console.log(`     Links: ${ziele}`);
const linkListe = JSON.parse(ziele);
pruefe(linkListe.length > 0, 'es gibt Links');
pruefe(new Set(linkListe.map((l) => l[0])).size === linkListe.length, 'kein Linktext kommt doppelt vor');
for (const [text, href] of linkListe) {
  const pfad = href.split('#')[0];
  const datei = join(ROOT, 'dist', pfad, 'index.html');
  pruefe(existsSync(datei), `Ziel existiert: ${href}  (${text})`);
  const anker = href.split('#')[1];
  if (anker) pruefe(readFileSync(datei, 'utf8').includes(`id="${anker}"`), `Sprungmarke #${anker} existiert wirklich`);
}

const ueberlauf = await ev(`document.documentElement.scrollWidth <= window.innerWidth + 1`);
pruefe(ueberlauf, 'kein waagerechter Ueberlauf');

await bild('trust-zahlen-desktop', '#zahlen');
await bild('trust-benefits-desktop', '#benefits');
await bild('trust-bausteine-desktop', '#bausteine');

// ── Handy ───────────────────────────────────────────────────────────────────
await laden(390, 844, true);
await overlaysAus();
console.log('\n  Gerendert, Handy 390:');
pruefe(await ev(`document.documentElement.scrollWidth <= window.innerWidth + 1`), 'kein waagerechter Ueberlauf');
const mobilesBild = await ev(`(() => { const i = document.querySelector('#zahlen picture img');
  return i ? i.currentSrc.split('/').pop() : ''; })()`);
console.log(`     Team-Foto auf dem Handy: ${mobilesBild}`);
pruefe(/mobile/.test(mobilesBild), 'auf dem Handy laeuft das Hochformat (A02), nicht der Querschnitt');
await bild('trust-zahlen-mobil', '#zahlen');
await bild('trust-benefits-mobil', '#benefits');

aufraeumen();
console.log(fehler === 0 ? '\n  ✅ alles gemessen, nichts offen\n' : `\n  ✖ ${fehler} Punkt(e) gefallen\n`);
process.exit(fehler === 0 ? 0 : 2);
