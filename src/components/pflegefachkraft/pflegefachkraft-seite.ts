/**
 * Das einzige Seiten-Skript der Seite Pflegefachkraft Berlin, ohne React.
 *
 * 1. Einblenden: [data-pfk-reveal] bekommt .is-sichtbar, sobald es ins Bild
 *    kommt. Die Klasse .pfk-js auf <html> schaltet das Verstecken erst ein,
 *    wenn dieses Skript laeuft; ohne JS ist alles sofort sichtbar.
 * 2. Dienstplan-Widget und Einsatzorte-Leiste: bekommen beim Einblenden .is-an und
 *    spielen ihre Animation auch dann ab, wenn sie beim Laden schon im Bild stehen.
 * 3. "So einfach geht's": prozessTreiber() unten (Desktop einmaliger Ablauf,
 *    Handy Zustand aus der Scroll-Lage).
 * 4. Sternchen: jeder [data-pfk-stern]-Knopf oeffnet das globale Hinweis-Fenster ueber dasselbe
 *    Event wie <PayAsterisk>; die Variante steht im Knopf (vergleichswert-pfk, Owner 16.10.2026).
 * 5. #lohnbausteine in der Adresse oeffnet den Aufklapper „Mehr zur Vergütung – die Lohnbausteine".
 *
 * IntersectionObserver statt CSS-Scroll-Zeitachse: laeuft heute in Safari und
 * Firefox (CLAUDE.md "Reichweite vor Eleganz").
 */
const wurzel = document.documentElement;
const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!ruhig && 'IntersectionObserver' in window) {
  wurzel.classList.add('pfk-js');
  const ANIMIERT = '[data-pfk-plan], [data-pfk-orte]';

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-sichtbar');
        if (el.matches(ANIMIERT)) el.classList.add('is-an');
        beobachter.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  document
    .querySelectorAll(`[data-pfk-reveal], ${ANIMIERT}`)
    .forEach((el) => {
      // Was beim Laden schon im Bild ist, erscheint ohne Animation.
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) {
        el.classList.add('is-sichtbar');
        // Das Widget darf trotzdem animieren: es ist der Effekt.
        if (el.matches(ANIMIERT)) {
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
  const variante = (ziel as HTMLElement).dataset.pfkStern ?? 'gesamt';
  window.dispatchEvent(new CustomEvent('persos:pay-disclaimer', { detail: { variante } }));
});

const lohnbausteineOeffnen = () => {
  if (location.hash !== '#lohnbausteine') return;
  const aufklapper = document.getElementById('lohnbausteine');
  if (aufklapper instanceof HTMLDetailsElement) aufklapper.open = true;
};
lohnbausteineOeffnen();
window.addEventListener('hashchange', lohnbausteineOeffnen);
// Owner 28.10.2026: „Info zum Bruttovergleichswert“ oeffnet den Aufklapper auch, wenn #lohnbausteine schon in der Adresse steht.
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement | null)?.closest?.('a[href="#lohnbausteine"]')) return;
  const aufklapper = document.getElementById('lohnbausteine');
  if (!(aufklapper instanceof HTMLDetailsElement)) return;
  e.preventDefault();
  aufklapper.open = true;
  if (location.hash !== '#lohnbausteine') history.pushState(null, '', '#lohnbausteine');
  aufklapper.scrollIntoView({ block: 'start' });
});

/**
 * "So einfach geht's".
 *
 * Desktop (ab 1024 px): Sobald die Buehne zu gut einem Drittel im Bild ist, faehrt die
 * Linie in 1,9 s von links nach rechts (CSS-Transition auf --pfk-f), und jeder Schritt
 * wird in dem Moment aktiv, in dem die Linie seine Mitte erreicht: i/3 der Laufzeit.
 * Einmalig.
 *
 * Handy: Zustand aus der LAGE (Skill stacking-scroll, LESELINIE.md). Der
 * IntersectionObserver ist nur der Wecker; solange die Buehne im Bild ist, rechnet ein
 * passiver, rAF-gedrosselter Scroll-Hoerer: Linie = Anteil der Strecke zwischen erstem
 * und letztem Knoten, der ueber der Leselinie (60 % Fensterhoehe) liegt; ein Schritt ist
 * an, sobald seine Knotenmitte die Leselinie erreicht hat. So bleibt nach einem Sprung
 * (Anker, Neuladen) nie ein falscher Zustand stehen.
 *
 * Ohne Treiber (kein JS, reduzierte Bewegung) fehlt .ist-js: alles steht im Endzustand.
 */
function prozessTreiber(buehne: HTMLElement) {
  const schritte = [...buehne.querySelectorAll<HTMLElement>('.pfk-prozess__schritt')];
  if (!schritte.length) return;
  const desktop = window.matchMedia('(min-width: 1024px)');
  const LAUFZEIT = 1900;
  let abgespielt = false;
  let aktiv = false;
  let wartet = false;

  const setze = (f: number, an: (i: number) => boolean) => {
    buehne.style.setProperty('--pfk-f', f.toFixed(3));
    schritte.forEach((el, i) => el.classList.toggle('ist-an', an(i)));
  };

  const knotenMitte = (el: HTMLElement) => {
    const ring = el.querySelector<HTMLElement>('.pfk-prozess__ring');
    const r = (ring ?? el).getBoundingClientRect();
    return r.top + r.height / 2;
  };

  const rechneHandy = () => {
    const linie = window.innerHeight * 0.6;
    const erster = knotenMitte(schritte[0]);
    const letzter = knotenMitte(schritte[schritte.length - 1]);
    const f = Math.min(1, Math.max(0, (linie - erster) / Math.max(1, letzter - erster)));
    setze(f, (i) => knotenMitte(schritte[i]) <= linie);
  };

  const abspielen = () => {
    if (abgespielt) return;
    abgespielt = true;
    buehne.style.setProperty('--pfk-f', '1');
    schritte.forEach((el, i) => {
      window.setTimeout(() => el.classList.add('ist-an'), (i / (schritte.length - 1)) * LAUFZEIT);
    });
  };

  const modus = () => {
    if (desktop.matches) {
      if (abgespielt) setze(1, () => true);
      else setze(0, () => false);
    } else {
      rechneHandy();
    }
  };

  buehne.classList.add('ist-js');
  modus();

  new IntersectionObserver(
    (eintraege) => {
      const e = eintraege[0];
      aktiv = e.isIntersecting;
      if (desktop.matches && e.intersectionRatio >= 0.35) abspielen();
      if (!desktop.matches) rechneHandy();
    },
    { threshold: [0, 0.35] },
  ).observe(buehne);

  window.addEventListener(
    'scroll',
    () => {
      if (!aktiv || wartet || desktop.matches) return;
      wartet = true;
      requestAnimationFrame(() => {
        wartet = false;
        rechneHandy();
      });
    },
    { passive: true },
  );
  desktop.addEventListener('change', modus);
}

if (!ruhig && 'IntersectionObserver' in window) {
  document.querySelectorAll<HTMLElement>('[data-pfk-prozess]').forEach(prozessTreiber);
}
