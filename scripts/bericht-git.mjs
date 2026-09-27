// Belegt den geleisteten Umfang aus der Git-Geschichte (alle Branches).
//
//   node scripts/bericht-git.mjs  → research/healthcheck/data/arbeit-git.json
//
// Grenze, ehrlich benannt: Commits und Arbeitstage zeigen den UMFANG, nicht die
// Stunden. Recherche, Abstimmung und Pruefen ohne Commit tauchen hier nicht auf;
// die Stunden kommen deshalb als Owner-Angabe dazu (docs/bericht/eingaben.json).
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const zeilen = execFileSync('git', ['log', '--all', '--format=%H %ad', '--date=short'], { cwd: ROOT, encoding: 'utf8' })
  .trim().split('\n').map((z) => z.split(' '));
const monate = {};
for (const [, tag] of zeilen) {
  const m = tag.slice(0, 7);
  monate[m] ??= { commits: 0, tage: new Set() };
  monate[m].commits++;
  monate[m].tage.add(tag);
}
const tage = [...new Set(zeilen.map(([, t]) => t))].sort();
const aus = {
  erzeugt: new Date().toISOString(),
  quelle: 'git log --all (Repo athleticbmx-bot/persos-1)',
  commits: zeilen.length,
  arbeitstage: tage.length,
  erster_tag: tage[0],
  letzter_tag: tage.at(-1),
  monate: Object.fromEntries(Object.entries(monate).sort().map(([m, v]) => [m, { commits: v.commits, arbeitstage: v.tage.size }])),
};
writeFileSync(join(ROOT, 'research/healthcheck/data/arbeit-git.json'), JSON.stringify(aus, null, 2) + '\n');
console.log(`${aus.commits} Commits an ${aus.arbeitstage} Arbeitstagen, ${aus.erster_tag} bis ${aus.letzter_tag}`);
for (const [m, v] of Object.entries(aus.monate)) console.log(`  ${m}  ${String(v.commits).padStart(4)} Commits  ${String(v.arbeitstage).padStart(3)} Tage`);
