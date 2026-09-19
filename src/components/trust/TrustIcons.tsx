/**
 * Die Zeichen der Vertrauens-Sektionen — alle in EINER Datei.
 *
 * Herkunft: Asset-Lieferung vom 19.09.2026, Einheiten I01–I08. Geliefert wurden
 * nur die acht SVG-Dateien; die dazugehoerigen Komponenten (CareTeamIcon.tsx,
 * MicroSymbols.tsx) fehlten im Paket, obwohl die UI-Bausteine sie importieren.
 * Sie sind hier nachgebaut: gleiche Pfade, gleiches viewBox, currentColor.
 *
 * Warum eine Datei und nicht acht: Die Icons sind zusammen ~3 KB. Acht Module
 * mit je einem Export kosten mehr Zeilen Import als sie an Uebersicht bringen.
 */
import type { SVGProps } from "react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "fill" | "stroke">;

/** Gemeinsame Huelle: 40x40, Linien in currentColor, dekorativ. */
const Icon = ({ size = 40, children, ...rest }: IconProps & { size?: number; children: React.ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 40 40"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

/** I01 — Team und Pflege. */
export const CareTeamIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <circle cx="12.5" cy="11" r="4" />
    <circle cx="27.5" cy="11" r="4" />
    <path d="M5.5 33v-8a7 7 0 0 1 14 0v8M20.5 33v-8a7 7 0 0 1 14 0v8" />
    <path d="m9 19 3.5 4 3.5-4m8 0 3.5 4 3.5-4M17 28q3-3 6 0" />
  </Icon>
);

/** I02 — Einrichtungen und Netzwerk. */
export const FacilitiesIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <rect x="5.5" y="12" width="11" height="21" rx="1.7" />
    <rect x="23.5" y="6" width="11" height="27" rx="1.7" />
    <path d="M9.5 17h3m-3 5h3m-3 5h3m15-15h3m-3 5h3m-3 5h3m-3 5h3M16.5 28h7" />
  </Icon>
);

/** I03 — Besetzungszeit. */
export const PlacementIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <path d="M30.2 16A12 12 0 1 0 31 25" />
    <path d="M19 12v8l5 3M29 10v7h6m-6 0 5-5" />
  </Icon>
);

/** I04 — Persoenliche Hotline. */
export const HotlineIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <path d="M7 23v-4a13 13 0 0 1 26 0v4M33 27v2a5 5 0 0 1-5 5h-5" />
    <rect x="5.5" y="19" width="6.5" height="11" rx="3.2" />
    <rect x="28" y="19" width="6.5" height="11" rx="3.2" />
    <rect x="18" y="31.5" width="6" height="3" rx="1.5" />
  </Icon>
);

/** I05 — Verguetung. */
export const PayIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <path d="M22 34H8.5A2.5 2.5 0 0 1 6 31.5v-23A2.5 2.5 0 0 1 8.5 6H24l6 6v6M24 6v7h6M11 16h8m-8 5h5" />
    <path d="M34 24.5c-1.1-1.4-2.5-2-4.1-2-3.2 0-5.4 2.6-5.4 6s2.2 6 5.4 6c1.6 0 3-.6 4.1-2M22 27h9m-9 3.2h8" />
  </Icon>
);

/** I06 — Nacht und besondere Dienste. */
export const PremiumsIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <path d="M18.2 5.8A9.2 9.2 0 1 0 18.6 23 9 9 0 0 1 18.2 5.8Z" />
    <rect x="22" y="20" width="13" height="14" rx="2" />
    <path d="M25 18v4m7-4v4m-10 4h13M26 30h1m4 0h1" />
  </Icon>
);

/** I07 — Wunschdienstplan. */
export const ScheduleIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <rect x="6" y="9" width="28" height="25" rx="3" />
    <path d="M13 5v8m14-8v8M6 17h28M12 23h3m-3 6h3m4-6h3" />
    <path d="m22.5 29 3 3 5.5-6" />
  </Icon>
);

/** I08 — Sonderzahlungen. */
export const SpecialPaymentsIcon = (p: IconProps & { size?: number }) => (
  <Icon {...p}>
    <rect x="6" y="11" width="28" height="23" rx="3" />
    <path d="M12 7v7m16-7v7M6 18h28M20 11c-6 0-7-6-3-6 2 0 3 3.5 3 6Zm0 0c6 0 7-6 3-6-2 0-3 3.5-3 6Z" />
    <rect x="12" y="24" width="5" height="5" rx="1" />
    <rect x="23" y="24" width="5" height="5" rx="1" />
  </Icon>
);

/**
 * Die kleinen Zeichen in den UI-Bausteinen (Schichten, Prozess, Chips).
 * 24x24, damit sie neben 13px-Text nicht nachgeschaerft werden muessen.
 */
export type MicroKind = "sunrise" | "sun" | "moon" | "calendar" | "check" | "document";

const MICRO: Record<MicroKind, React.ReactNode> = {
  sunrise: (
    <>
      <path d="M12 6v2m-6.4.6 1.4 1.4m9.6-1.4-1.4 1.4" />
      <path d="M7 16a5 5 0 0 1 10 0" />
      <path d="M3 16h2m14 0h2M4 20h16" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />,
  calendar: (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M8 3v5m8-5v5M3.5 10.5h17" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  document: (
    <>
      <path d="M13.5 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5L13.5 3Z" />
      <path d="M13.5 3v5.5H19M8.5 13h7m-7 3.5h4.5" />
    </>
  ),
};

export default function MicroSymbol({ kind, size = 24, ...rest }: IconProps & { kind: MicroKind; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {MICRO[kind]}
    </svg>
  );
}
