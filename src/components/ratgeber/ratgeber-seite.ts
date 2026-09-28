/**
 * Das einzige Seiten-Skript des Ratgebers /blog/pflegereform-pflegekraefte, ohne React.
 * Mit reduzierter Bewegung oder ohne IntersectionObserver bleibt alles statisch
 * lesbar (Endzustand), nichts klebt.
 */
import { seitwaerts, type Einstellung } from './seitwaerts';

const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!ruhig && 'IntersectionObserver' in window) {
  const gw = document.querySelector<HTMLElement>('[data-rg-geldweg]');
  if (gw) {
    const kameras = JSON.parse(gw.dataset.kameras || '[]') as Einstellung[];
    seitwaerts(gw, kameras);
  }
}
