// Prueft, dass die fuenf Anzeigen-Seiten denselben Inhalt zeigen wie live.
//
//   node scripts/pruefe-anzeigen-wie-live.mjs            dist/ gegen www.persos-personal.de
//   node scripts/pruefe-anzeigen-wie-live.mjs --vorher <ordner>   live gegen eine gespeicherte Fassung
//   node scripts/pruefe-anzeigen-wie-live.mjs --speichern <ordner> live-Text in <ordner> sichern
//
// WARUM: Owner 14.10.2026 — die Anzeigen-Seiten gehen NICHT in der neuen Fassung online
// (30/32 € wie heute, das Ads-Konto bleibt unveraendert). Menue, Logo und Fusszeile sind auf
// allen Seiten gleich und duerfen sich aendern; alles dazwischen muss gleich bleiben.
// Nach dem Livegang beweist --vorher <ordner> (vorher mit --speichern gesichert), dass live
// wirklich nichts anders geworden ist.
//
// Drei Zustaende: 0 gleich · 1 konnte nicht laufen · 2 Abweichung.
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const WWW = 'https://www.persos-personal.de';
const SEITEN = ['/pflege-jobs-berlin/', '/zeitarbeit-pflege-berlin/', '/pflegeleasing-berlin/', '/krankenschwester-berlin/', '/krankenpfleger-berlin/'];
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const VORHER = arg('--vorher');
const SPEICHERN = arg('--speichern');

const abbruch = (g) => { console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${g}\n`); process.exit(1); };

// Gemeinsamer Inhalt wie Menue und Fusszeile: die Berufs-Reiter (BerufsgruppenTabs) stehen auf
// allen Fachkraefte-Seiten. Seit SEO Welle A stehen ALLE Reiter im HTML (sichtbar bleibt nur der
// aktive), und entfernte Stellen (14.10.2026) fallen dort heraus. Ihre Berufsnamen zaehlen deshalb
// nicht als Seiteninhalt — aus der heutigen Datei UND aus dem Live-Stand gelesen.
const REITER = new Set();
for (const quelle of [
  () => readFileSync(join(ROOT, 'src/components/fachkraefte/BerufsgruppenTabs.tsx'), 'utf8'),
  () => execFileSync('git', ['-C', ROOT, 'show', 'origin/main:src/components/fachkraefte/BerufsgruppenTabs.tsx'], { encoding: 'utf8' }),
]) {
  let text;
  try { text = quelle(); } catch (e) { abbruch(`BerufsgruppenTabs nicht lesbar: ${e.message}`); }
  for (const m of text.matchAll(/title:\s*"([^"]+)"/g)) REITER.add(m[1]);
}

// Sichtbarer Text zwischen Kopf und Fusszeile, als Liste von Textstuecken.
function stuecke(html) {
  // Den Reiter-Abschnitt als Ganzes ausblenden: eine <section>, die mindestens drei Berufsnamen
  // der Reiter traegt. (Pro Berufskarte stehen dort auch „Berlin · Zeitarbeit", „KI-generiert"
  // und je Reiter ein Bewerben-Knopf — alles gemeinsamer Inhalt.)
  html = html.replace(/<section\b[\s\S]*?<\/section>/gi, (block) => {
    let treffer = 0;
    for (const t of REITER) if (block.includes(t.replace(/&/g, '&amp;')) || block.includes(t)) { if (++treffer >= 3) return ' '; }
    return block;
  });
  const ohne = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ');
  return ohne
    .split(/<[^>]+>/)
    .map((t) => t.replace(/&nbsp;|&#160;| /g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, ' ').trim())
    .filter((t) => t && t !== '*' && !REITER.has(t));
}

async function live(pfad) {
  try {
    const r = await fetch(WWW + pfad, { headers: { 'user-agent': 'persos-anzeigen-pruefer/1.0' }, signal: AbortSignal.timeout(15000) });
    if (r.status !== 200) abbruch(`${pfad} live → HTTP ${r.status}`);
    return await r.text();
  } catch (e) { abbruch(`${pfad}: ${e.message}`); }
}
function lokal(pfad) {
  const f = join(ROOT, 'dist', pfad.slice(1), 'index.html');
  if (!existsSync(f)) abbruch(`${f} fehlt — vorher npm run build.`);
  return readFileSync(f, 'utf8');
}

// Erste Abweichung per laengster gemeinsamer Teilfolge (die Listen sind klein).
function unterschiede(a, b) {
  const n = a.length, m = b.length;
  const t = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const raus = [], rein = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) raus.push(a[i++]); else rein.push(b[j++]);
  }
  while (i < n) raus.push(a[i++]);
  while (j < m) rein.push(b[j++]);
  return { raus, rein };
}

let abweichungen = 0;
if (SPEICHERN) mkdirSync(SPEICHERN, { recursive: true });
console.log(`Anzeigen-Seiten wie live — ${VORHER ? `live gegen ${VORHER}` : SPEICHERN ? `live sichern nach ${SPEICHERN}` : 'dist/ gegen live'}`);
for (const pfad of SEITEN) {
  const name = pfad.replace(/\//g, '') + '.txt';
  const istLive = stuecke(await live(pfad));
  if (SPEICHERN) { writeFileSync(join(SPEICHERN, name), istLive.join('\n') + '\n'); console.log(`  ✓ ${pfad} gesichert (${istLive.length} Textstuecke)`); continue; }
  let soll;
  if (VORHER) {
    const f = join(VORHER, name);
    if (!existsSync(f)) abbruch(`${f} fehlt — vorher mit --speichern sichern.`);
    soll = readFileSync(f, 'utf8').split('\n').filter((t) => t && !REITER.has(t));
  } else soll = istLive;
  const ist = VORHER ? istLive : stuecke(lokal(pfad));
  const { raus, rein } = unterschiede(soll, ist);
  const ok = !raus.length && !rein.length;
  if (!ok) abweichungen++;
  console.log(`  ${ok ? '✅' : '❌'} ${pfad}${ok ? '' : ` — ${raus.length} fehlen, ${rein.length} neu`}`);
  for (const x of raus.slice(0, 4)) console.log(`       − ${x.slice(0, 110)}`);
  for (const x of rein.slice(0, 4)) console.log(`       + ${x.slice(0, 110)}`);
}
if (SPEICHERN) process.exit(0);
console.log(abweichungen ? `\n❌ ${abweichungen} Seite(n) weichen ab.` : '\n✅ Alle 5 Anzeigen-Seiten zeigen denselben Inhalt wie live.');
process.exit(abweichungen ? 2 : 0);
