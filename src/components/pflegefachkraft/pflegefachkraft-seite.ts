/**
 * Das einzige Seiten-Skript der Seite Pflegefachkraft Berlin, ohne React.
 *
 * 1. Einblenden: [data-pfk-reveal] bekommt .is-sichtbar, sobald es ins Bild
 *    kommt. Die Klasse .pfk-js auf <html> schaltet das Verstecken erst ein,
 *    wenn dieses Skript laeuft; ohne JS ist alles sofort sichtbar.
 * 2. Dienstplan-Widget: die Schalter kippen beim Einblenden (.is-an).
 * 3. Schritte: die Verbindungslinie zeichnet sich (.is-gezeichnet).
 * 4. Sternchen: jeder [data-pfk-stern]-Knopf oeffnet das globale Modal
 *    "Hinweis zur Gesamtverguetung" ueber dasselbe Event wie <PayAsterisk>.
 *
 * IntersectionObserver statt CSS-Scroll-Zeitachse: laeuft heute in Safari und
 * Firefox (CLAUDE.md "Reichweite vor Eleganz").
 */
const wurzel = document.documentElement;
const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!ruhig && 'IntersectionObserver' in window) {
  wurzel.classList.add('pfk-js');

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-sichtbar');
        if (el.hasAttribute('data-pfk-plan')) el.classList.add('is-an');
        if (el.hasAttribute('data-pfk-linie')) el.classList.add('is-gezeichnet');
        beobachter.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  document
    .querySelectorAll('[data-pfk-reveal], [data-pfk-plan], [data-pfk-linie]')
    .forEach((el) => {
      // Was beim Laden schon im Bild ist, erscheint ohne Animation.
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) {
        el.classList.add('is-sichtbar');
        // Widget und Linie duerfen trotzdem animieren: sie sind der Effekt.
        if (el.hasAttribute('data-pfk-plan') || el.hasAttribute('data-pfk-linie')) {
          requestAnimationFrame(() => requestAnimationFrame(() => beobachter.observe(el)));
        }
        return;
      }
      beobachter.observe(el);
    });
}

document.addEventListener('click', (ereignis) => {
  const ziel = (ereignis.target as HTMLElement | null)?.closest('[data-pfk-stern]');
  if (!ziel) return;
  ereignis.preventDefault();
  ereignis.stopPropagation();
  window.dispatchEvent(new CustomEvent('persos:pay-disclaimer'));
});
