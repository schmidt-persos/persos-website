// Meldet die Stellenseiten per IndexNow an Bing (Copilot/ChatGPT-Suche), Yandex, Seznam u. a.
// Google nutzt IndexNow nicht — dafuer scripts/google-indexing.mjs.
//
//   node scripts/indexnow.mjs            Trockenlauf: zeigt, was gemeldet wuerde (Standard)
//   node scripts/indexnow.mjs --senden   meldet wirklich — NUR nach dem Deploy und mit Owner-Wort
//
// Die URL-Liste kommt aus der gebauten Sitemap (dist/), also genau die Seiten, die ausgeliefert werden.
// Der Schluessel liegt als public/<schluessel>.txt und ist damit unter www…/<schluessel>.txt erreichbar
// (Pflicht laut indexnow.org: Schluessel-Datei im Wurzelverzeichnis der Domain).

import { readFileSync, readdirSync, existsSync } from 'node:fs';

const HOST = 'www.persos-personal.de';
const SENDEN = process.argv.includes('--senden');

const schluesselDatei = readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!schluesselDatei) { console.error('Kein IndexNow-Schluessel in public/ (<32 hex>.txt).'); process.exit(1); }
const key = readFileSync(`public/${schluesselDatei}`, 'utf8').trim();
if (`${key}.txt` !== schluesselDatei) { console.error('Schluessel-Datei enthaelt nicht ihren eigenen Namen.'); process.exit(1); }

if (!existsSync('dist/sitemap-0.xml')) { console.error('dist/sitemap-0.xml fehlt — erst bauen (npm run build).'); process.exit(1); }
const urls = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => new URL(u).pathname.startsWith('/jobs/'));
urls.push(`https://${HOST}/sitemap-index.xml`);
// Dazu (14.10.2026): die Berufsseite Pflegefachkraft und die entfernten Adressen — fuer sie meldet
// IndexNow die Aenderung, die Suchmaschine sieht dann die dauerhafte Weiterleitung (src/data/entfernteSeiten.ts).
const weitere = ['/pflegekraefte/pflegefachkraft/berlin/'];
if (existsSync('src/data/entfernteSeiten.ts')) {
  for (const m of readFileSync('src/data/entfernteSeiten.ts', 'utf8').matchAll(/^\s+"(\/[^"]+)":/gm)) weitere.push(m[1].endsWith('/') ? m[1] : m[1] + '/');
}
for (const pfad of weitere) { const u = `https://${HOST}${pfad}`; if (!urls.includes(u)) urls.push(u); }

console.log(`IndexNow — ${SENDEN ? 'SENDEN' : 'Trockenlauf'} · ${urls.length} URLs · Schluessel ${key.slice(0, 6)}…`);
for (const u of urls) console.log('  ' + u);

if (!SENDEN) { console.log('\nNichts gesendet. Mit --senden wirklich melden (nur nach dem Deploy).'); process.exit(0); }

// Vor dem Senden pruefen, dass der Schluessel live erreichbar ist — sonst lehnt IndexNow mit 403 ab.
const probe = await fetch(`https://${HOST}/${key}.txt`);
if (!probe.ok || (await probe.text()).trim() !== key) { console.error(`Schluessel live nicht erreichbar (${probe.status}). Erst deployen.`); process.exit(1); }

const antwort = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls }),
});
console.log(`Antwort: ${antwort.status} ${antwort.statusText}`);
process.exit(antwort.status === 200 || antwort.status === 202 ? 0 : 1);
