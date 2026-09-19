// Baut die Vorschau der beiden Vertrauens-Sektionen — OHNE dass eine Route
// dafuer im Repo liegt.
//
//   node scripts/vorschau-trust.mjs            # bauen
//   node scripts/vorschau-trust.mjs --nur-kopieren   # Seite einhaengen, Build selbst fahren
//
// WARUM SO: Die Sektionen sollen ansehbar sein, aber nichts davon darf
// veroeffentlicht werden. Laege unter src/pages/ eine Datei, waere sie beim
// naechsten Push Teil des Deploys — noIndex hin oder her, erreichbar ist
// erreichbar. Deshalb liegt die Seite als Vorlage in scripts/ und wird nur
// fuer die Dauer des Builds nach src/pages/vorschau-trust.astro kopiert.
// Danach ist sie wieder weg; das Ergebnis steht nur in dist/.
//
// Drei Zustaende: 0 gebaut · 1 konnte nicht laufen · 2 Build gefallen.
import { copyFileSync, existsSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VORLAGE = join(ROOT, 'scripts/vorschau-trust-seite.astro');
const ZIEL = join(ROOT, 'src/pages/vorschau-trust.astro');
const NUR_KOPIEREN = process.argv.includes('--nur-kopieren');

const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  process.exit(1);
};

if (!existsSync(VORLAGE)) abbruch('scripts/vorschau-trust-seite.astro fehlt');
if (existsSync(ZIEL)) abbruch(`${ZIEL} liegt schon da — bitte erst pruefen und entfernen`);

copyFileSync(VORLAGE, ZIEL);
console.log('  Vorschau-Seite eingehaengt: src/pages/vorschau-trust.astro');

if (NUR_KOPIEREN) {
  console.log('  --nur-kopieren: Build selbst fahren, danach die Datei WIEDER LOESCHEN.');
  process.exit(0);
}

let code = 0;
try {
  const bau = spawnSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
  code = bau.status ?? 1;
} finally {
  // Auch wenn der Build faellt: die Datei darf nicht liegenbleiben.
  rmSync(ZIEL, { force: true });
  console.log('  Vorschau-Seite wieder entfernt (src/pages ist unveraendert).');
}

if (code !== 0) {
  console.log('\n  ✖ Build gefallen — keine Vorschau.\n');
  process.exit(2);
}

const seite = join(ROOT, 'dist/vorschau-trust/index.html');
if (!existsSync(seite)) abbruch('dist/vorschau-trust/index.html fehlt trotz gruenem Build');

console.log(`\n  ✅ Vorschau gebaut: dist/vorschau-trust/index.html`);
console.log('     Ansehen:  node scripts/sicht-trust.mjs --bilder\n');
