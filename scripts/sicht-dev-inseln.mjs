// Entwicklungsserver: startet auf jeder Seite jede React-Insel? Und ist die Stellenseite bedienbar?
//
//   node scripts/sicht-dev-inseln.mjs [--basis http://localhost:4321] [--nur /jobs/] [--chrome <pfad>]
//
// WARUM (19.10.2026): Im Entwicklungsserver lieferte jede Seite 500, dann startete die Stellenseite ihre Skripte nicht —
// Typen wurden als Wert importiert (`import { ReactNode }`, `import { JobData }`), was Vite im Entwicklungsmodus nicht
// verzeiht, der Build aber schon. Folge: jedes AnimatedSection blieb bei Deckkraft 0 („Was du mitbringen solltest“ leer),
// Benefits liessen sich nicht aufklappen. Der Owner sah genau diese Vorschau. Build und live waren heil — deshalb misst
// dieser Pruefer die Vorschau selbst, im Browser.
//
// Routen kommen aus dist/ (vorher `npm run build`). Der Entwicklungsserver muss laufen.
// Exit: 0 sauber · 1 konnte nicht laufen · 2 gefallen.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const BASIS = arg('--basis', 'http://localhost:4321');
const NUR = arg('--nur', '');
const CHROME = arg('--chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const PORT = Number(arg('--port', '9531'));
const GKP = '/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/';

const abbruch = (grund) => { console.log(`KONNTE NICHT LAUFEN: ${grund}`); process.exit(1); };
if (!existsSync(join(ROOT, 'dist'))) abbruch('dist/ fehlt — vorher `npm run build`');
try { const r = await fetch(BASIS + '/', { signal: AbortSignal.timeout(90000) }); if (r.status >= 500) abbruch(`${BASIS}/ antwortet ${r.status}`); }
catch (e) { abbruch(`Entwicklungsserver unter ${BASIS} nicht erreichbar (${e.message})`); }

const routen = [];
const lauf = (o) => { for (const n of readdirSync(o)) { const p = join(o, n); if (statSync(p).isDirectory()) lauf(p); else if (n === 'index.html') { const r = relative(join(ROOT, 'dist'), o).split(sep).join('/'); routen.push(r ? `/${r}/` : '/'); } } };
lauf(join(ROOT, 'dist'));
const ziele = routen.filter((r) => !r.startsWith('/vorschau/') && r.startsWith(NUR)).sort();

const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-dev-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
let t; for (let i = 0; i < 90 && !t; i++) { await sleep(300); try { const j = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (j.some((x) => x.type === 'page')) t = j; } catch {} }
if (!t) abbruch('Chrome kam nicht hoch');
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const warten = new Map(); let fehler = [];
ws.onmessage = (m) => {
  const x = JSON.parse(m.data);
  if (x.method === 'Runtime.consoleAPICalled' && x.params.type === 'error') {
    const t = x.params.args.map((a) => a.value ?? a.description ?? '').join(' ');
    if (/Error hydrating|does not provide an export named|SyntaxError/.test(t)) fehler.push(t.split('\n')[0].slice(0, 220));
  }
  if (x.method === 'Runtime.exceptionThrown') fehler.push((x.params.exceptionDetails.exception?.description || x.params.exceptionDetails.text).split('\n')[0].slice(0, 220));
  if (x.id && warten.has(x.id)) { warten.get(x.id)(x); warten.delete(x.id); }
};
const send = (m, p = {}) => new Promise((r) => { const i = ++id; warten.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

let rot = 0;
console.log(`Entwicklungsserver ${BASIS}: ${ziele.length} Seiten`);
for (const r of ziele) {
  fehler = [];
  await send('Page.navigate', { url: BASIS + r });
  for (let i = 0; i < 300; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
  await sleep(1500);
  // Inseln mit client:visible starten erst im Blickfeld — einmal bis unten scrollen, dann zaehlen.
  await ev(`(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 250)); } scrollTo(0, 0); })()`);
  await sleep(2500);
  const offen = await ev(`document.querySelectorAll('astro-island[ssr]:not([client="only"])').length`);
  const ok = !fehler.length && !offen;
  if (!ok) { rot++; console.log(`  ✗  ${r}  ${offen} Insel(n) nicht gestartet${fehler.length ? ' · ' + [...new Set(fehler)][0] : ''}`); }
}

// Stellenseite bedienbar: „Was du mitbringen solltest“ sichtbar, ein Benefit klappt auf.
if (!NUR || GKP.startsWith(NUR)) {
  await send('Page.navigate', { url: BASIS + GKP });
  await sleep(6000);
  const b = JSON.parse(await ev(`(async () => {
    const h = [...document.querySelectorAll('h2,h3')].find((x) => /mitbringen/.test(x.textContent));
    const sek = h && h.closest('section'); if (sek) sek.scrollIntoView(); await new Promise((r) => setTimeout(r, 1500));
    const el = sek && [...sek.querySelectorAll('*')].find((e) => /Staatlich anerkannte/.test(e.textContent) && !e.children.length);
    let o = 1, e = el; while (e) { o *= Number(getComputedStyle(e).opacity); e = e.parentElement; }
    const k = [...document.querySelectorAll('button[aria-expanded]')].find((x) => x.offsetParent);
    if (k) { k.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 600)); k.click(); await new Promise((r) => setTimeout(r, 800)); }
    return JSON.stringify({ deckkraft: el ? o : -1, aufgeklappt: k ? k.getAttribute('aria-expanded') : 'kein Knopf' });
  })()`));
  const ok = b.deckkraft > 0.99 && b.aufgeklappt === 'true';
  if (!ok) rot++;
  console.log(`  ${ok ? '✓' : '✗'}  Stellenseite GKP: „Was du mitbringen“ Deckkraft ${Number(b.deckkraft).toFixed(2)} · Benefit aufgeklappt ${b.aufgeklappt}`);
}

chrome.kill();
console.log(rot ? `\nGEFALLEN: ${rot} Befund(e).` : '\nsauber');
process.exit(rot ? 2 : 0);
