/**
 * Die drei Bildmotive der Vertrauens-Karten — als Vektor, nicht als Foto.
 *
 * WARUM NEU GEBAUT: Die Lieferung vom 19.09.2026 fuehrt A03 (Einrichtungen),
 * A04 (Telefon) und A05 (Abrechnung) als "created" mit Pfaden unter
 * lieferung/PERSOS_Assets/ — dieses Paket existiert auf der Platte nirgends.
 * Vorhanden waren nur die in die Uebersichts-HTML eingebetteten Vorschauen.
 * Nachgebaut nach diesen Vorschauen, und zwar als SVG statt WebP:
 *   - scharf auf jedem Display, statt drei Rastergroessen je Motiv
 *   - ~2 KB statt 30–58 KB
 *   - Farben aus den Projekt-Tokens, nicht in Pixel eingebrannt
 *   - kein Eintrag in bildherkunft.ts noetig (Vektor, kein Bild)
 * Taucht das Originalpaket auf, koennen diese drei getauscht werden.
 */
import type { SVGProps } from 'react';

type SceneProps = Omit<SVGProps<SVGSVGElement>, 'viewBox'>;

/* Die Flaechen der 2.5D-Bauten: Front hell, Seite dunkler, Dach dazwischen.
   Ohne diesen Unterschied wirken die Haeuser wie leere weisse Kaesten — genau
   so sahen sie am 20.09.2026 im ersten Bild aus. */
const FRONT = '#fff';
const SEITE = 'hsl(213 45% 90%)';
const DACH = 'hsl(213 55% 95%)';
const KANTE = 'hsl(var(--sky-200))';
const FENSTER = 'hsl(var(--sky-300))';

/**
 * Ein isometrischer Bau. x/y ist die vordere UNTERE Ecke, h die Hoehe, t die Tiefe.
 *
 * Alle Masse sind Zahlen, keine Strings: `x="28"` machte aus `x + 6` die
 * Zeichenkette "286", die Fenster landeten ausserhalb des Bildes und die
 * Haeuser blieben leer. Der Typpruefer nennt das TS2322.
 */
function Haus({ x, y, b, h, t, dach }: { x: number; y: number; b: number; h: number; t: number; dach?: string }) {
  const reihen = Math.max(2, Math.floor((h - 26) / 22));
  const spalten = b > 60 ? 3 : 2;
  const fensterB = (b - 14) / spalten - 6;
  const fensterH = 9;
  return (
    <g>
      {/* Seite */}
      <path d={`M${x + b} ${y} l${t} ${-t * 0.5} v${-h} l${-t} ${t * 0.5} Z`} fill={SEITE} stroke={KANTE} strokeWidth={1} />
      {/* Front */}
      <rect x={x} y={y - h} width={b} height={h} fill={FRONT} stroke={KANTE} strokeWidth={1} />
      {/* Dach */}
      <path d={`M${x} ${y - h} l${t} ${-t * 0.5} h${b} l${-t} ${t * 0.5} Z`} fill={dach ?? DACH} stroke={KANTE} strokeWidth={1} />
      {/* Fenster */}
      {Array.from({ length: reihen }).flatMap((_, r) =>
        Array.from({ length: spalten }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={x + 7 + c * ((b - 14) / spalten)}
            y={y - h + 10 + r * 22}
            width={fensterB}
            height={fensterH}
            rx={1.5}
            fill={FENSTER}
          />
        ))
      )}
      {/* Tuer */}
      <rect x={x + b / 2 - 6} y={y - 14} width={12} height={14} rx={1.5} fill={FENSTER} opacity={0.55} />
    </g>
  );
}

const Baum = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0c-5-2-7-9-4-15 2-4 4-7 4-9 0 2 2 5 4 9 3 6 1 13-4 15Z" fill="hsl(200 28% 76%)" />
    <rect x={-1} y={-1} width={2} height={6} fill="hsl(200 22% 66%)" />
  </g>
);

/**
 * A03 — die Einrichtungslandschaft. Drei Bauten, verbunden: das Netz ist der
 * Punkt der Karte, deshalb liegen die Linien VOR den Haeusern.
 */
export const FacilityNetwork = (props: SceneProps) => (
  <svg viewBox="0 0 360 200" fill="none" aria-hidden="true" focusable="false" {...props}>
    <ellipse cx={180} cy={176} rx={148} ry={13} fill="hsl(var(--sky-50))" />
    <Haus x={26} y={170} b={64} h={62} t={15} dach="hsl(24 45% 82%)" />
    <Haus x={142} y={170} b={76} h={112} t={17} />
    <Haus x={264} y={170} b={62} h={82} t={15} />
    <Baum x={112} y={172} s={1.1} />
    <Baum x={240} y={174} s={0.95} />
    <Baum x={340} y={170} s={1.05} />
    {/* Verbindungen */}
    <g stroke="hsl(var(--primary))" strokeWidth={1.6} strokeDasharray="5 5" opacity={0.8}>
      <path d="M58 118C92 84 130 80 170 66" />
      <path d="M190 64C232 68 266 80 294 96" />
    </g>
    <g fill="hsl(var(--primary))">
      <circle cx={58} cy={118} r={4} />
      <circle cx={180} cy={64} r={4.5} />
      <circle cx={294} cy={96} r={4} />
    </g>
    {/* Das Kreuz am mittleren Haus — Klinik, ohne Markenname */}
    <g transform="translate(180 96)">
      <rect x={-10} y={-10} width={20} height={20} rx={5.5} fill="hsl(var(--orange-500))" />
      <path d="M0 -5.5v11M-5.5 0h11" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    </g>
  </svg>
);

/**
 * A04 — das Telefon der Hotline. Tag und Nacht am selben Geraet: das ist die
 * Aussage "rund um die Uhr", und sie steht im Bild statt nur im Text.
 */
export const PhoneScene = (props: SceneProps) => (
  <svg viewBox="0 0 220 260" fill="none" aria-hidden="true" focusable="false" {...props}>
    <circle cx="52" cy="54" r="26" fill="hsl(var(--orange-50))" />
    <g stroke="hsl(var(--orange-500))" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="52" cy="54" r="11" fill="hsl(var(--orange-400))" stroke="none" />
      <path d="M52 34v-7M52 81v-7M32 54h-7M79 54h-7M38 40l-5-5M71 70l-5-5M66 40l5-5M38 68l-5 5" />
    </g>
    <path d="M186 40a22 22 0 1 1-25-21 18 18 0 0 0 25 21Z" fill="hsl(var(--sky-200))" />
    <g transform="rotate(-8 110 150)">
      <rect x="58" y="60" width="104" height="180" rx="20" fill="hsl(var(--sky-900))" />
      <rect x="64" y="66" width="92" height="168" rx="15" fill="hsl(var(--primary))" />
      <rect x="64" y="66" width="92" height="168" rx="15" fill="url(#phoneGlas)" />
      <rect x="94" y="72" width="32" height="5" rx="2.5" fill="hsl(var(--sky-900))" opacity=".5" />
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity=".95">
        <path d="M92 140v-6a18 18 0 0 1 36 0v6M128 146v3a7 7 0 0 1-7 7h-6" />
        <rect x="86" y="138" width="9" height="15" rx="4.5" />
        <rect x="125" y="138" width="9" height="15" rx="4.5" />
      </g>
    </g>
    <defs>
      <linearGradient id="phoneGlas" x1="64" y1="66" x2="156" y2="234" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fff" stopOpacity=".38" />
        <stop offset=".55" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * A05 — Abrechnung und Ausweis. Die Zeilen sind bewusst Balken und keine
 * Zahlen: eine erfundene Gehaltsabrechnung waere eine Aussage ueber Geld,
 * die niemand belegen kann.
 */
export const PayrollScene = (props: SceneProps) => (
  <svg viewBox="0 0 240 280" fill="none" aria-hidden="true" focusable="false" {...props}>
    <g transform="rotate(-5 120 130)">
      <rect x="44" y="18" width="150" height="196" rx="12" fill="#fff" stroke={KANTE} />
      <rect x="62" y="40" width="72" height="7" rx="3.5" fill="hsl(var(--primary))" />
      <rect x="62" y="54" width="110" height="5" rx="2.5" fill={KANTE} />
      <path d="M62 72h114" stroke={KANTE} />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <rect x="62" y={86 + i * 17} width={62 - (i % 3) * 10} height="5" rx="2.5" fill="hsl(var(--sky-200))" opacity=".75" />
          <rect x="142" y={86 + i * 17} width="34" height="5" rx="2.5" fill="hsl(var(--sky-200))" opacity=".55" />
        </g>
      ))}
      <rect x="62" y="192" width="88" height="10" rx="5" fill="hsl(var(--sky-50))" />
    </g>
    {/* Ausweis mit Clip */}
    <g transform="rotate(4 120 230)">
      <rect x="54" y="186" width="34" height="18" rx="4" fill="hsl(210 15% 72%)" />
      <rect x="62" y="190" width="18" height="24" rx="3" fill="hsl(210 12% 86%)" stroke="hsl(210 12% 70%)" />
      <rect x="34" y="206" width="172" height="62" rx="10" fill="#fff" stroke={KANTE} />
      <path d="M34 232h172v26a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10Z" fill="hsl(var(--primary))" />
      <circle cx="62" cy="222" r="10" fill="hsl(var(--sky-100))" />
      <rect x="82" y="215" width="58" height="6" rx="3" fill="hsl(var(--sky-200))" />
      <rect x="82" y="226" width="40" height="5" rx="2.5" fill="hsl(var(--sky-100))" />
    </g>
    {/* Muenzen: das Plus an der Verguetung, ohne Betrag */}
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(190 ${252 - i * 11})`}>
          <ellipse cx="0" cy="0" rx="26" ry="9" fill="hsl(var(--orange-400))" />
          <ellipse cx="0" cy="-3" rx="26" ry="9" fill="hsl(33 100% 78%)" stroke="hsl(var(--orange-500))" strokeWidth="1" />
        </g>
      ))}
    </g>
  </svg>
);
