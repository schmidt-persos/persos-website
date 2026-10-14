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
 * 4. Sternchen: jeder [data-pfk-stern]-Knopf oeffnet das globale Modal
 *    "Hinweis zur Gesamtverguetung" ueber dasselbe Event wie <PayAsterisk>.
 * 5. Verguetungs-Buehne: verguetungsBuehne() unten (leselinie.ts + Zaehler).
 *
 * IntersectionObserver statt CSS-Scroll-Zeitachse: laeuft heute in Safari und
 * Firefox (CLAUDE.md "Reichweite vor Eleganz").
 */
import { leselinie } from './leselinie';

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
  const variante = (ziel as HTMLElement).dataset.pfkStern === 'vergleichswert' ? 'vergleichswert' : 'gesamt';
  window.dispatchEvent(new CustomEvent('persos:pay-disclaimer', { detail: { variante } }));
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

/**
 * Verguetungs-Buehne (Runde 3): leselinie() setzt data-takt, der Zaehler laeuft im
 * Callback. Ziel 0 bis Takt 2, ab Takt 3 die 60; rAF mit ease-out, auch rueckwaerts.
 * Laeuft auch bei reduzierter Bewegung (die Zustaende wechseln, nur ohne Uebergang,
 * die Zahl springt). Ohne JS: Endzustand aus dem Markup (60, volle Saeule).
 */
function verguetungsBuehne(s: HTMLElement) {
  const ziffer = s.querySelector<HTMLElement>('[data-pfk-ziffer]');
  const ziel = Number(ziffer?.dataset.ziel ?? 60);
  let jetzt = 0;
  let lauf = 0;
  const zeige = (n: number) => { if (ziffer) ziffer.textContent = String(Math.round(n)); };
  // verzug: Variante B zaehlt erst, wenn der Kreis offen ist (Konzept B-E06; 450 + 700 ms: steht nach 1,15 s, der Takt-Pruefer misst bei 1,3 s)
  const zaehle = (bis: number, verzug = 0) => {
    cancelAnimationFrame(lauf);
    if (ruhig) { jetzt = bis; zeige(bis); return; }
    const von = jetzt;
    const start = performance.now() + verzug;
    const dauer = s.dataset.variante === 'film' ? 700 : 900;
    const schritt = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / dauer));
      jetzt = von + (bis - von) * (1 - Math.pow(1 - p, 3));
      zeige(jetzt);
      if (p < 1) lauf = requestAnimationFrame(schritt);
    };
    lauf = requestAnimationFrame(schritt);
  };
  // Runde 4, Takt 4 "Dein Paket": der Punkt (Listenzeile an der Leselinie) legt
  // seine Karte nach vorn. --j steuert im CSS die Stapellage aller Karten;
  // in Takt 5 liegen alle hinten (--j = 4), vor Takt 4 warten alle (--j = -1).
  const karten = [...s.querySelectorAll<HTMLElement>('.pfk-vb__karte')];
  // Lohn-Buehne B (09.10.2026): dieselbe Logik fuer die Zeilen der Paket-Karte, Zaehler steht dort ein zweites Mal
  const zeilen = [...s.querySelectorAll<HTMLElement>('.pfk-vb__zeile')];
  const nrn = [...s.querySelectorAll<HTMLElement>('[data-pfk-extra-nr]')];
  const paket = (takt: number, punkt: number | '') => {
    const j = takt === 4 ? (punkt === '' ? 0 : punkt) : takt > 4 ? karten.length - 1 : -1;
    s.style.setProperty('--j', String(j));
    karten.forEach((k, i) => k.classList.toggle('ist-vorn', takt === 4 && i === j));
    zeilen.forEach((z, i) => {
      z.classList.toggle('ist-vorn', takt === 4 && i === j);
      // erledigte Zeilen behalten ihr fertiges Symbol (sonst stuende z. B. die Urlaub-Sonne nur als Kreis da)
      z.classList.toggle('ist-erreicht', (takt === 4 && i < (j as number)) || takt > 4);
    });
    if (j >= 0) nrn.forEach((nr) => { nr.textContent = String(j + 1); });
  };
  if (s.dataset.variante === 'film') punktFlug(s);
  zeige(0);
  leselinie(s, {
    schritt: '.pfk-vb__schritt',
    punkt: '.pfk-vb__extra',
    rahmen: '.pfk-vb__rahmen',
    handy: '(max-width: 1099.98px)',
    // Lohn-Buehne 09.10.2026: --t je Bild fuer Licht und Kamera, nie bei reduzierter Bewegung
    fluss: !ruhig,
    wechsel: (takt, punkt) => {
      zaehle(takt >= 3 ? ziel : 0, takt >= 3 && s.dataset.variante === 'film' ? 450 : 0);
      paket(takt, punkt);
    },
  });
}

/**
 * Lohn-Buehne B „Lohn-Film“ (09.10.2026, Konzept B-E02): der orange Satzpunkt der Ueberschrift fliegt einmal
 * in die Buehne und landet am Anfang der Lohnleiste. x und y laufen mit verschiedenen Kurven (aussen x, innen y),
 * das ergibt einen Bogen. Gemessen wird beim Ausloesen (Buehne zu 30 % im Bild). Steht der Satzpunkt dann nicht
 * im Fenster (Neuladen, Sprung per Anker) oder ist Takt 0 schon erreicht, erscheint der Punkt ohne Flug.
 */
function punktFlug(s: HTMLElement) {
  const quelle = s.querySelector<HTMLElement>('.pfk-vb__satzpunkt');
  const x = s.querySelector<HTMLElement>('.pfk-vb__punkt-x');
  const rahmen = s.querySelector<HTMLElement>('.pfk-vb__rahmen');
  if (!quelle || !x || !rahmen) return;
  if (ruhig || !('IntersectionObserver' in window)) { s.classList.add('ist-geflogen', 'ohne-flug'); return; }
  const io = new IntersectionObserver((eintraege) => {
    if (!eintraege.some((e) => e.isIntersecting)) return;
    io.disconnect();
    const q = quelle.getBoundingClientRect();
    const z = x.getBoundingClientRect();
    if (q.bottom > 0 && q.top < innerHeight && s.dataset.takt === '-1') {
      x.style.setProperty('--von-x', `${Math.round(q.left + q.width / 2 - (z.left + z.width / 2))}px`);
      x.style.setProperty('--von-y', `${Math.round(q.top + q.height * 0.7 - (z.top + z.height / 2))}px`);
      s.classList.add('ist-am-start'); // ohne Uebergang an die Stelle des Satzpunkts
      void x.offsetWidth; // Stil festschreiben, dann losfliegen
      requestAnimationFrame(() => {
        s.classList.remove('ist-am-start');
        s.classList.add('ist-geflogen');
      });
    } else {
      s.classList.add('ist-geflogen', 'ohne-flug');
    }
  }, { threshold: 0.3 });
  io.observe(rahmen);
}

document.querySelectorAll<HTMLElement>('[data-pfk-verg]').forEach(verguetungsBuehne);
