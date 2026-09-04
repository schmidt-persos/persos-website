// Statische Inventur ALLER Formulare der Website.
//
//   node scripts/scan-formulare.mjs
//
// Beantwortet die Frage "welche Formulare gibt es noch und wo landet was" aus
// dem Quelltext statt aus dem Gedaechtnis. Ergebnis:
// research/healthcheck/data/forms.json — die Datenquelle der Funnel-Landkarte.
//
// FALLE, die das hier verhindert: ein Formular kann vollstaendig gebaut sein und
// trotzdem auf NULL Seiten stehen. Deshalb wird nicht nur gesucht, wer sendet,
// sondern ueber einen transitiven Import-Graph ab src/pages/ auch, wer ueberhaupt
// erreichbar ist. JobSidebarForm ist genau so ein Fall.
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'research/healthcheck/data/forms.json');

const GUIDS = {
  '18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506': { form: 'A', titel: 'Quiz Pflegekraft' },
  '089ecfce-67be-4ecd-9008-287cb4c5ac28': { form: 'B', titel: 'Quiz Einrichtung' },
  'd071da07-8431-47a8-a70a-176478604cd4': { form: 'C', titel: 'Bewerbung Fachkraft' },
  'fad830ff-ff58-476b-a8e1-d1ea87babf3d': { form: 'D', titel: 'Anfrage Einrichtung' },
};

const alleDateien = (dir, acc = []) => {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) alleDateien(p, acc);
    else if (/\.(astro|tsx|ts)$/.test(p)) acc.push(p);
  }
  return acc;
};
const DATEIEN = alleDateien(SRC);
const rel = (p) => relative(ROOT, p);

// ── Import-Graph, damit "auf welchen Seiten" gemessen und nicht geraten wird ──
const aufloesen = (vonDatei, spez) => {
  let basis;
  if (spez.startsWith('@/')) basis = join(SRC, spez.slice(2));
  else if (spez.startsWith('.')) basis = resolve(dirname(vonDatei), spez);
  else return null;
  for (const kand of [basis, basis + '.tsx', basis + '.ts', basis + '.astro', join(basis, 'index.tsx'), join(basis, 'index.ts')]) {
    if (existsSync(kand) && statSync(kand).isFile()) return kand;
  }
  return null;
};
const graph = new Map();
for (const f of DATEIEN) {
  const src = readFileSync(f, 'utf8');
  const ziele = new Set();
  for (const m of src.matchAll(/(?:from|import)\s*["']([^"']+)["']/g)) {
    const z = aufloesen(f, m[1]);
    if (z) ziele.add(z);
  }
  graph.set(f, ziele);
}
const SEITEN = DATEIEN.filter((f) => f.startsWith(join(SRC, 'pages')) && f.endsWith('.astro'));
const routeVon = (p) => '/' + relative(join(SRC, 'pages'), p).replace(/\.astro$/, '').replace(/\/index$/, '').replace(/^index$/, '');

// Von jeder Seite aus transitiv absteigen und merken, welche Datei sie erreicht.
const erreichtVon = new Map();
for (const seite of SEITEN) {
  const gesehen = new Set(); const stapel = [seite];
  while (stapel.length) {
    const cur = stapel.pop();
    if (gesehen.has(cur)) continue;
    gesehen.add(cur);
    for (const z of (graph.get(cur) || [])) stapel.push(z);
  }
  for (const d of gesehen) {
    if (!erreichtVon.has(d)) erreichtVon.set(d, new Set());
    erreichtVon.get(d).add(routeVon(seite));
  }
}

// ── Gebaute Seiten je Route zaehlen (dynamische Routen ergeben viele) ────────
const htmlUnter = (dir, acc = []) => {
  if (!existsSync(dir)) return acc;
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) htmlUnter(p, acc);
    else if (n === 'index.html') acc.push('/' + relative(DIST, dirname(p)));
  }
  return acc;
};
const GEBAUT = htmlUnter(DIST);
const gebautFuer = (route) => {
  if (route.includes('[')) {
    const praefix = route.split('[')[0].replace(/\/$/, '');
    return GEBAUT.filter((g) => g.startsWith(praefix + '/')).length;
  }
  return GEBAUT.filter((g) => g === route || g === route.replace(/\/$/, '')).length;
};

// ── Die Sender finden ─────────────────────────────────────────────────────────
const forms = [];
let hsErwaehnungen = 0;
for (const f of DATEIEN) {
  const src = readFileSync(f, 'utf8');
  const treffer = [...src.matchAll(/api\.hsforms\.com\/submissions\/v3\/integration\/submit\/(\d+)\/([0-9a-f-]{36})/g)];
  hsErwaehnungen += (src.match(/api\.hsforms\.com\/submissions/g) || []).length;
  if (!treffer.length) continue;

  for (const m of treffer) {
    const [, portal, guid] = m;
    // Feldnamen aus dem fields-Array nach diesem fetch-Aufruf.
    const ab = src.slice(m.index, m.index + 2600);
    const felder = [...ab.matchAll(/\{\s*name:\s*"([a-z_0-9]+)"/g)].map((x) => x[1]);
    const formIdM = ab.match(/form_id:\s*"([a-z_0-9]+)"/);
    const routen = [...(erreichtVon.get(f) || [])].sort();
    forms.push({
      component: rel(f),
      displayName: rel(f).split('/').pop().replace(/\.(tsx|astro|ts)$/, ''),
      portalId: portal,
      guid,
      form: GUIDS[guid]?.form ?? '?',
      formTitel: GUIDS[guid]?.titel ?? 'unbekannt',
      fields: [...new Set(felder)],
      // Der Kern: sendet die Datei ueberhaupt, oder greift sie auf eine Bindung
      // zu, die es in ihr gar nicht gibt?
      trackingReferenziert: /tracking\.gclid/.test(ab),
      trackingGebunden: /useTrackingParams\s*\(\s*\)/.test(src),
      berufsgruppeNoteGenutzt: /berufsgruppeNote\s*\(/.test(src),
      pruefResponseOk: /\.ok\b|res(ponse)?\.status/.test(ab),
      formId: formIdM ? formIdM[1] : null,
      usedOn: { routes: routen, builtPages: routen.reduce((a, r) => a + gebautFuer(r), 0), orphan: routen.length === 0 },
    });
  }
}

// Deckungspruefung: lieber "unvollstaendig" sagen als still untertreiben.
const complete = forms.length === hsErwaehnungen;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({
  schemaVersion: 1, generatedAt: new Date().toISOString(),
  runnable: complete, coverage: { hsformsMentions: hsErwaehnungen, parsed: forms.length, complete },
  guids: GUIDS, forms,
}, null, 2));

console.log(`\n  ${forms.length} Sende-Stellen gefunden (${hsErwaehnungen} hsforms-Erwaehnungen im Quelltext)`);
for (const f of forms) {
  const wo = f.usedOn.orphan ? 'NIRGENDS EINGEBUNDEN' : `${f.usedOn.routes.length} Route(n), ${f.usedOn.builtPages} Seiten`;
  const bind = f.trackingReferenziert && !f.trackingGebunden ? '  ⚠ tracking ohne Bindung' : '';
  console.log(`  Form ${f.form}  ${f.displayName.padEnd(24)} ${wo}${bind}`);
}
console.log(`\n  Deckung: ${complete ? 'vollstaendig' : 'UNVOLLSTAENDIG — Parser verfehlt etwas'}`);
console.log(`  → ${OUT}\n`);
process.exit(complete ? 0 : 1);
