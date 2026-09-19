import { useEffect, useRef, useState } from 'react';

/**
 * Eine Kennzahl, die SOFORT dasteht — und danach erst hochzaehlt.
 *
 * WARUM NICHT AnimatedCounter: Der startet bei 0 (AnimatedCounter.tsx:11). Im
 * ausgelieferten HTML steht deshalb "0 Schichten besetzt", und dabei bleibt es
 * ohne JavaScript, im Crawler-Snapshot und bis zur Hydration. Eine Zahl, die
 * nur Besucher mit ausgefuehrtem JavaScript sehen, ist keine Aussage, sondern
 * ein Effekt. Hier steht der Zielwert im Markup; die Zaehlung ist die Zugabe.
 *
 * Kein Hydration-Sprung: Server und erster Client-Render zeigen denselben Wert.
 * Bei "Bewegung reduzieren" passiert gar nichts.
 */
interface TrustCounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  /** Anteil, ab dem gezaehlt wird. 0.85 = die letzten 15 Prozent laufen sichtbar. */
  ab?: number;
  dauer?: number;
  className?: string;
}

export default function TrustCounter({
  end,
  prefix = '',
  suffix = '',
  ab = 0.85,
  dauer = 900,
  className = '',
}: TrustCounterProps) {
  const [wert, setWert] = useState(end);
  const ref = useRef<HTMLSpanElement>(null);
  const gelaufen = useRef(false);

  useEffect(() => {
    const sanft = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (sanft || !ref.current) return;

    const start = Math.floor(end * ab);
    const beobachter = new IntersectionObserver(
      ([eintrag]) => {
        if (!eintrag.isIntersecting || gelaufen.current) return;
        gelaufen.current = true;
        const t0 = performance.now();
        const tick = (jetzt: number) => {
          const p = Math.min((jetzt - t0) / dauer, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setWert(Math.floor(start + (end - start) * eased));
          if (p < 1) requestAnimationFrame(tick);
          else setWert(end);
        };
        setWert(start);
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    beobachter.observe(ref.current);
    return () => beobachter.disconnect();
  }, [end, ab, dauer]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {wert.toLocaleString('de-DE')}
      {suffix}
    </span>
  );
}
