/**
 * Treiber der Seitwaerts-Buehne "Weg des Geldes" (RgGeldweg.astro).
 *
 * Der Zustand kommt aus der LAGE, nicht aus dem Ueberqueren (Skill stacking-scroll,
 * LESELINIE.md): IntersectionObserver weckt nur, gerechnet wird rAF-gedrosselt aus
 * getBoundingClientRect. So stimmt der Takt auch nach Sprung, Anker oder Neuladen.
 * Kein animation-timeline (Safari/Firefox, CLAUDE.md "Reichweite vor Eleganz").
 *
 * Fortschritt p (0..1) ueber den Lauf; Takte: -1 Eintritt, 0..n-1 Saetze, n Finale.
 * Innerhalb eines Takts haelt die Kamera die erste Haelfte (Lesezeit) und faehrt
 * in der zweiten zur naechsten Einstellung. Bewegt wird nur transform.
 */

export type Kamera = { x: number; s: number; f: number };
export type Einstellung = 'eintritt' | 'ventil' | 'fristen' | 'einrichtung' | 'schloss' | 'ganz';

/** x = Blickpunkt in Stationsabstaenden, s = Zoom (0 = Gesamtbild), f = Fuellung der Linie */
const EINSTELLUNG: Record<Einstellung, Kamera> = {
  eintritt: { x: 0.35, s: 1, f: 0.55 },
  ventil: { x: 1.5, s: 1.25, f: 1.5 },
  fristen: { x: 1.5, s: 1.25, f: 1.5 },
  einrichtung: { x: 2, s: 1.15, f: 2 },
  schloss: { x: 2.6, s: 1.2, f: 3 },
  ganz: { x: 1.5, s: 0, f: 3 },
};

/** Strecken der Linie: [von, bis] in Stationsabstaenden */
const STRECKEN: [number, number][] = [[0, 1], [1, 1.5], [1.5, 2], [2, 3]];

const klemm = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const weich = (t: number) => t * t * (3 - 2 * t);

export function seitwaerts(s: HTMLElement, kameras: Einstellung[]): void {
  const lauf = s.querySelector<HTMLElement>('.rg-gw__lauf');
  const rahmen = s.querySelector<HTMLElement>('.rg-gw__rahmen');
  const buehne = s.querySelector<HTMLElement>('.rg-gw__buehne');
  const spur = s.querySelector<HTMLElement>('.rg-gw__spur');
  const fuellungen = [...s.querySelectorAll<HTMLElement>('.rg-gw__fuellung')];
  if (!lauf || !rahmen || !buehne || !spur || fuellungen.length !== STRECKEN.length) return;

  // Einstellungen je Takt: Eintritt, ein Satz je Takt, Finale = letzte Satz-Einstellung
  const folge: Kamera[] = [EINSTELLUNG.eintritt, ...kameras.map((k) => EINSTELLUNG[k])];
  const takte = kameras.length + 1; // Saetze + Finale
  let abstand = 0; // px je Stationsabstand
  let gesamt = 1; // Zoom fuer das Gesamtbild
  let schmal = false;
  let letzterTakt = '';
  let laeuft = false;

  const messen = () => {
    // --S ist ein CSS-Ausdruck (min(...)), getComputedStyle loest ihn nicht auf:
    // deshalb am gerenderten Abstand zweier Stationen messen.
    const st = spur.querySelectorAll<HTMLElement>('.rg-gw__station');
    abstand = st.length > 1 ? st[1].offsetLeft - st[0].offsetLeft : spur.offsetWidth / 3;
    const rand = Math.min(96, buehne.clientWidth * 0.08);
    // Gesamtbild: Kette von Station 0 bis 3 plus eine Stationsbreite passt in die Buehne
    gesamt = klemm((buehne.clientWidth - 2 * rand) / (3 * abstand + 150), 0.3, 1);
    // Auf dem Handy waere die ganze Kette unlesbar klein (gemessen: Schrift ~8 px).
    // Dort zeigt das "Gesamtbild" den Kern: Pflegeversicherung, Ventil, Einrichtung.
    schmal = buehne.clientWidth < 768;
    if (schmal) gesamt = 0.62;
  };

  const rechne = () => {
    laeuft = false;
    const r = lauf.getBoundingClientRect();
    const weg = r.height - rahmen.offsetHeight;
    const p = weg > 0 ? klemm(-r.top / weg) : 0;
    // Takt -1 .. takte-1 (letzter = Finale)
    const pos = p * (takte + 1) - 1;
    const t = Math.min(takte - 1, Math.floor(pos));
    const frac = pos - Math.floor(pos);

    const i = t + 1; // Index in folge (0 = Eintritt)
    const a = folge[Math.min(i, folge.length - 1)];
    const b = folge[Math.min(i + 1, folge.length - 1)];
    const e = t >= takte - 1 ? 0 : weich(klemm((frac - 0.5) / 0.5));
    // Auf dem Handy nicht ueber 1 zoomen: die Fristen braeuchten sonst mehr Hoehe
    const zoom = (k: Kamera) => (k.s ? (schmal ? Math.min(1, k.s) : k.s) : gesamt);
    const zoomA = zoom(a);
    const zoomB = zoom(b);
    const x = a.x + (b.x - a.x) * e;
    const z = zoomA + (zoomB - zoomA) * e;
    const f = a.f + (b.f - a.f) * e;

    spur.style.transform = `translate3d(${(-x * abstand * z).toFixed(1)}px,0,0) scale(${z.toFixed(4)})`;
    STRECKEN.forEach(([von, bis], k) => {
      fuellungen[k].style.transform = `scaleX(${klemm((f - von) / (bis - von)).toFixed(4)})`;
    });

    const takt = String(t);
    if (takt !== letzterTakt) {
      letzterTakt = takt;
      s.dataset.takt = takt;
    }
  };

  const anstossen = () => {
    if (laeuft) return;
    laeuft = true;
    requestAnimationFrame(rechne);
  };

  let wach = false;
  new IntersectionObserver(([e]) => {
    wach = e.isIntersecting;
    if (wach) anstossen();
  }, { rootMargin: '20% 0px' }).observe(lauf);

  addEventListener('scroll', () => wach && anstossen(), { passive: true });
  addEventListener('resize', () => { messen(); anstossen(); });

  s.classList.add('ist-js');
  messen();
  rechne();
}
