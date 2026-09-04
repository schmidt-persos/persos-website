// Rendert docs/FUNNEL-LANDKARTE.html hell UND dunkel und legt die Bilder
// unter docs/screenshots/ ab. Eine Seite, die niemand angesehen hat, ist
// ungeprueft — auch wenn der Generator gruen war.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'file://' + join(ROOT, 'docs/FUNNEL-LANDKARTE.html');
const OUTDIR = join(ROOT, 'docs/screenshots');
const PORT = 9471;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

mkdirSync(OUTDIR, { recursive: true });
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-sicht-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });

let targets = null;
for (let i = 0; i < 40; i++) { await sleep(300); try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); break; } catch (_) {} }
if (!targets) { console.log('Chrome kam nicht hoch'); process.exit(1); }

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.id && pend.has(x.id)) { pend.get(x.id)(x); pend.delete(x.id); } };
const send = (m, p = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });

await send('Page.enable'); await send('Runtime.enable');
for (const schema of ['light', 'dark']) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: schema }] });
  await send('Emulation.setDeviceMetricsOverride', { width: 1180, height: 1400, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: FILE });
  await sleep(1800);
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  const buf = Buffer.from(shot.result.data, 'base64');
  writeFileSync(join(OUTDIR, `funnel-landkarte-${schema}.png`), buf);
  console.log(`  ${schema.padEnd(6)} → docs/screenshots/funnel-landkarte-${schema}.png (${Math.round(buf.length / 1024)} KB)`);
}
ws.close(); chrome.kill();
