/**
 * Die handschriftlichen Randnotizen aus dem Mockup.
 *
 * WARUM NICHT DIE GELIEFERTEN SVGs (U06/U07): Beide sind automatisch
 * nachgezeichnete Rastergrafiken — ein einziger <path> mit 28 bzw. 31 KB. Bei
 * U07 hat die Nachzeichnung die Buchstaben zerlegt: aus "Mehr als ein Job. Dein
 * naechster Schritt." wird sichtbar "Mehr als ew. Job. / Deir roechster Schrit!".
 * Am 19.09.2026 angesehen, nicht vermutet.
 *
 * Hier steht deshalb echter Text in Caveat (im Projekt bereits geladen,
 * global.css:8-10). Vorteile: lesbar, skalierbar, uebersetzbar, ~200 Byte,
 * waechst mit der Schriftgroesse des Nutzers mit.
 *
 * Der Text ist Zierde neben einer Aussage, die die Karte ohnehin macht —
 * deshalb aria-hidden. Er traegt keine Information allein.
 */
export interface HandwritingProps {
  /** Eine Zeile je Eintrag. Umbrueche werden nicht geraten. */
  lines: readonly string[];
  /** Neigung in Grad. Zwischen -6 und 6, sonst wirkt es wie ein Fehler. */
  tilt?: number;
  /** Der orange Schwung unter der letzten Zeile. */
  swoosh?: boolean;
  className?: string;
}

export default function Handwriting({ lines, tilt = -3, swoosh = false, className = '' }: HandwritingProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none font-script text-[hsl(var(--primary))] ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block leading-[1.15] whitespace-nowrap">
          {line}
        </span>
      ))}
      {swoosh && (
        <svg viewBox="0 0 120 12" className="mt-1 h-[10px] w-full" fill="none" focusable="false">
          <path
            d="M2 9C28 4 72 1 118 3"
            stroke="hsl(var(--orange-500))"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
