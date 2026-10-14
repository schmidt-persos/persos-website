// Meldet die Stellenseiten an die Google Indexing API (URL_UPDATED).
// Google erlaubt die API ausdruecklich nur fuer Seiten mit JobPosting oder BroadcastEvent
// (developers.google.com/search/apis/indexing-api/v3/quickstart) — deshalb nur /jobs/<slug>/.
//
//   node scripts/google-indexing.mjs            Trockenlauf (Standard): zeigt die URLs, sendet nichts
//   node scripts/google-indexing.mjs --senden   meldet wirklich — NUR nach dem Deploy und mit Owner-Wort
//
// Zugang: JSON-Schluessel eines Google-Cloud-Dienstkontos mit aktivierter „Web Search Indexing API".
// Das Dienstkonto muss in der Search Console INHABER der www- oder Domain-Property sein.
// Der Schluessel liegt nie im Repo, sondern im macOS-Schluesselbund:
//   security add-generic-password -s persos-indexing-sa -a persos -w "$(cat dienstkonto.json)"
// Kontingent: 200 Meldungen pro Tag (Standard); wir melden 33.

import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createSign } from 'node:crypto';

const SENDEN = process.argv.includes('--senden');

if (!existsSync('dist/sitemap-0.xml')) { console.error('dist/sitemap-0.xml fehlt — erst bauen (npm run build).'); process.exit(1); }
const urls = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => /^\/jobs\/[a-z0-9-]+\/$/.test(new URL(u).pathname));

console.log(`Google Indexing API — ${SENDEN ? 'SENDEN' : 'Trockenlauf'} · ${urls.length} Stellen-URLs`);
for (const u of urls) console.log('  ' + u);
if (!SENDEN) { console.log('\nNichts gesendet. Mit --senden wirklich melden (nur nach dem Deploy).'); process.exit(0); }

let konto;
try {
  konto = JSON.parse(execFileSync('security', ['find-generic-password', '-s', 'persos-indexing-sa', '-w'], { encoding: 'utf8' }));
} catch {
  console.error('Kein Dienstkonto im Schluesselbund (Eintrag „persos-indexing-sa"). Siehe Kopf dieser Datei.');
  process.exit(1);
}

// Zugriffstoken per signiertem JWT (OAuth 2.0 fuer Dienstkonten), ohne Fremdpaket.
const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const jetzt = Math.floor(Date.now() / 1000);
const kopf = b64({ alg: 'RS256', typ: 'JWT' });
const inhalt = b64({ iss: konto.client_email, scope: 'https://www.googleapis.com/auth/indexing', aud: 'https://oauth2.googleapis.com/token', iat: jetzt, exp: jetzt + 3600 });
const signatur = createSign('RSA-SHA256').update(`${kopf}.${inhalt}`).sign(konto.private_key).toString('base64url');
const tokenAntwort = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${kopf}.${inhalt}.${signatur}` }),
});
if (!tokenAntwort.ok) { console.error(`Token abgelehnt: ${tokenAntwort.status} ${await tokenAntwort.text()}`); process.exit(1); }
const { access_token } = await tokenAntwort.json();

let fehler = 0;
for (const url of urls) {
  const r = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${access_token}` },
    body: JSON.stringify({ url, type: 'URL_UPDATED' }),
  });
  if (!r.ok) fehler++;
  console.log(`${r.ok ? 'ok ' : 'FEHLER'} ${r.status} ${url}${r.ok ? '' : ' — ' + (await r.text()).slice(0, 200)}`);
}
console.log(`\n${urls.length - fehler}/${urls.length} gemeldet.`);
process.exit(fehler ? 1 : 0);
