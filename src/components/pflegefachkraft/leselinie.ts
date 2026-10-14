/**
 * HERKUNFT: uebernommen aus Immo Homies src/components/neubau/leselinie.ts (Stand
 * 26.09.2026), dort Treiber aller Buehnen von /neubau und /denkmal. Unveraendert bis
 * auf diesen Kopf. Skill stacking-scroll, references/LESELINIE.md.
 *
 * Hier benutzt von der Verguetungs-Buehne (PfkVerguetung.astro).
 */
/**
 * Treiber der Scroll-Buehnen auf /neubau: Text scrollt, Buehne klebt, und der Zustand
 * kommt aus der LAGE zur Leselinie (CLAUDE.md, „Drei Scroll-Buehnen").
 *
 * - data-takt  = letzter Schritt, dessen Oberkante die Leselinie erreicht hat.
 *                -1, solange noch keiner sie erreicht hat (die Buehne steht dann im Aufbau).
 * - data-punkt = letzter Pruefpunkt DIESES Schritts ueber der Linie, sonst "".
 * Der IntersectionObserver ist nur der Wecker: solange die Sektion im Bild ist, rechnet
 * ein rAF-gedrosselter Scroll-Hoerer. Weil der Zustand aus der Lage kommt, setzt auch
 * ein Sprung (Neuladen, Anker, schnelles Scrollen) den richtigen Takt.
 *
 * Benutzt von allen drei Scroll-Buehnen: S02 Pruefakte, S07 Vermietbarkeit, S08 Energie
 * (seit 18.09.2026; vorher je eine eigene Kopie). Nach einer Aenderung hier:
 * reference/pruefe-neubau-unterlagen.mjs und reference/shoot-neubau-energie.mjs fahren.
 *
 * Optionen: `min` hebt den kleinsten Takt an (S02/S07 kennen keinen Aufbau-Takt -1),
 * `wechsel` wird bei jeder Aenderung von Takt oder Punkt gerufen (S02 schiebt dort
 * Karten und setzt Markierungen). Die Leselinie steht in data-linie (fuer Sprungziele).
 */
export type LeselinieOptionen = {
  schritt: string;
  punkt: string;
  rahmen: string;
  /** Media-Query, unter der die Buehne oben klebt und die Linie darunter liegt */
  handy: string;
  /** kleinster Takt; Standard -1 (Buehne im Aufbau, bevor der erste Absatz die Linie erreicht) */
  min?: number;
  /** gerufen bei jedem Wechsel von Takt oder Punkt */
  wechsel?: (takt: number, punkt: number | "") => void;
  /**
   * Persos 09.10.2026 (Lohn-Buehne als Motion-Graphics-Film): schreibt je Bild --t = Takt + Anteil
   * bis zum naechsten Schritt (z. B. 2.37) an die Sektion. Vor Takt 0 laeuft --t von -1 bis 0, waehrend
   * der erste Schritt die letzte halbe Fensterhoehe bis zur Linie zuruecklegt. Licht und Kamera haengen
   * daran, Landungen weiter an data-takt. Bei reduzierter Bewegung nicht setzen (CSS faellt auf --tk zurueck).
   */
  fluss?: boolean;
};

export function leselinie(s: HTMLElement, o: LeselinieOptionen): void {
  if (!("IntersectionObserver" in window)) return;
  const schritte = [...s.querySelectorAll<HTMLElement>(o.schritt)];
  const punkte = [...s.querySelectorAll<HTMLElement>(o.punkt)];
  const rahmen = s.querySelector<HTMLElement>(o.rahmen);
  if (!schritte.length || !rahmen) return;
  const handy = matchMedia(o.handy);
  let linie = 0;
  let letzter = "";

  const rechne = () => {
    let t = o.min ?? -1;
    schritte.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= linie) t = i;
    });
    let j: number | "" = "";
    const eigene = t >= 0 ? [...schritte[t].querySelectorAll<HTMLElement>(o.punkt)] : [];
    if (eigene.length) {
      j = 0;
      eigene.forEach((li, k) => {
        if (li.getBoundingClientRect().top <= linie) j = k;
      });
    }
    if (s.dataset.takt !== String(t)) s.dataset.takt = String(t);
    if (s.dataset.punkt !== String(j)) s.dataset.punkt = String(j);
    if (o.fluss) {
      const i = Math.max(t, 0);
      const a = schritte[i].getBoundingClientRect().top;
      let f: number;
      if (t < 0) f = 1 - (a - linie) / (innerHeight * 0.5);
      else {
        const b = schritte[i + 1]?.getBoundingClientRect().top ?? a + schritte[i].offsetHeight;
        f = (linie - a) / Math.max(1, b - a);
      }
      f = Math.min(1, Math.max(0, f));
      s.style.setProperty("--t", (t + f).toFixed(3));
    }
    schritte.forEach((el, i) => el.classList.toggle("ist-an", i === Math.max(t, 0)));
    punkte.forEach((li) => li.classList.toggle("ist-an", eigene.includes(li) && Number(li.dataset.punkt) === j));
    if (o.wechsel && `${t}/${j}` !== letzter) {
      letzter = `${t}/${j}`;
      o.wechsel(t, j);
    }
  };

  // Wecker: solange die Sektion im Bild ist, rechnet ein rAF-gedrosselter Scroll-Hoerer.
  // Nur auf das Ueberqueren einer 1px-Linie zu hoeren reicht NICHT: ein schneller Scroll
  // springt ueber einen kleinen Pruefpunkt, ohne je in der Linie zu liegen, und der alte
  // Punkt bliebe stehen (am 18.09.2026 in der Aufnahme gesehen: 2/1 statt 2/2).
  let aktiv = false;
  let wartet = false;
  const tick = () => {
    wartet = false;
    rechne();
  };
  const scroll = () => {
    if (!aktiv || wartet) return;
    wartet = true;
    requestAnimationFrame(tick);
  };
  new IntersectionObserver((eintraege) => {
    aktiv = eintraege.some((e) => e.isIntersecting);
    rechne();
  }).observe(s);
  addEventListener("scroll", scroll, { passive: true });

  const baue = () => {
    linie = innerHeight / 2;
    if (handy.matches) {
      linie = (parseFloat(getComputedStyle(rahmen).top) + rahmen.getBoundingClientRect().height + innerHeight) / 2;
    }
    linie = Math.round(linie);
    s.dataset.linie = String(linie);
    rechne();
  };

  s.classList.add("ist-js");
  baue();
  let rt = 0;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = window.setTimeout(baue, 150);
  });
  handy.addEventListener("change", baue);
}
