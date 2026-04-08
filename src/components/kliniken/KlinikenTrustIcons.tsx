interface IconProps {
  className?: string;
  size?: number;
}

/** QualifiedShieldIcon – Schild mit Checkmark + Stethoskop-Detail */
export const QualifiedShieldIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="qs-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Shield body */}
    <path d="M20 3l13 6v10c0 8-5.5 14-13 17C12.5 33 7 27 7 19V9l13-6z" stroke="url(#qs-sky)" strokeWidth="2" strokeLinejoin="round" fill="url(#qs-sky)" fillOpacity="0.1" />
    {/* Inner glow circle */}
    <circle cx="20" cy="18" r="8" fill="url(#qs-sky)" opacity="0.08" />
    {/* Checkmark */}
    <path d="M13 19l4 4 10-10" stroke="url(#qs-sky)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Stethoscope detail top-right */}
    <circle cx="31" cy="9" r="3" stroke="url(#qs-sky)" strokeWidth="1.2" opacity="0.5" />
    <path d="M31 12v2c0 2-1.5 3-3 3" stroke="url(#qs-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    {/* Glanz-Striche */}
    <line x1="10" y1="7" x2="12" y2="9" stroke="url(#qs-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
    <circle cx="33" cy="5" r="1" fill="url(#qs-sky)" opacity="0.3" />
  </svg>
);

/** Hotline247Icon – Telefon-Hörer mit Wellen + "24/7" Badge */
export const Hotline247Icon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="h247-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Phone handset */}
    <path d="M8 6c0 0-3 2-3 6s4 10 9 15s11 8 15 8s6-3 6-3l-5-5-4 2c-2 1-6-2-9-5s-6-7-5-9l2-4L8 6z" stroke="url(#h247-sky)" strokeWidth="2" strokeLinejoin="round" fill="url(#h247-sky)" fillOpacity="0.08" />
    {/* Signal waves */}
    <path d="M27 5c3 2 5 5 5 9" stroke="url(#h247-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <path d="M24 8c2 1.5 3.5 3.5 3.5 6" stroke="url(#h247-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    {/* 24/7 badge */}
    <rect x="22" y="26" width="16" height="10" rx="5" fill="url(#h247-sky)" opacity="0.15" />
    <text x="30" y="34" textAnchor="middle" fontSize="7" fontWeight="800" fill="url(#h247-sky)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.9">24/7</text>
    {/* Glanz */}
    <circle cx="6" cy="4" r="1.2" fill="url(#h247-sky)" opacity="0.3" />
  </svg>
);

/** SpeedClockIcon – Stoppuhr mit Blitz-Symbol */
export const SpeedClockIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="sc-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Stopwatch body */}
    <circle cx="20" cy="22" r="14" stroke="url(#sc-sky)" strokeWidth="2" fill="url(#sc-sky)" fillOpacity="0.08" />
    <circle cx="20" cy="22" r="10" fill="url(#sc-sky)" opacity="0.06" />
    {/* Crown button */}
    <rect x="18" y="4" width="4" height="5" rx="1.5" stroke="url(#sc-sky)" strokeWidth="1.5" />
    <line x1="20" y1="2" x2="20" y2="4" stroke="url(#sc-sky)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Side button */}
    <line x1="30" y1="12" x2="33" y2="9" stroke="url(#sc-sky)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Lightning bolt inside */}
    <path d="M22 16l-5 7h4l-1 6 5-7h-4l1-6z" fill="url(#sc-sky)" opacity="0.85" />
    {/* Tick marks */}
    <line x1="20" y1="10" x2="20" y2="12" stroke="url(#sc-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    <line x1="28" y1="22" x2="30" y2="22" stroke="url(#sc-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    <line x1="10" y1="22" x2="12" y2="22" stroke="url(#sc-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    {/* Glanz */}
    <circle cx="32" cy="6" r="1" fill="url(#sc-sky)" opacity="0.3" />
  </svg>
);

/** ThreeModelsIcon – Drei verbundene Wege / Puzzle-Stücke */
export const ThreeModelsIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="tm-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Central hub */}
    <circle cx="20" cy="20" r="5" fill="url(#tm-sky)" opacity="0.15" stroke="url(#tm-sky)" strokeWidth="2" />
    <circle cx="20" cy="20" r="2" fill="url(#tm-sky)" opacity="0.6" />
    {/* Three satellite nodes */}
    <circle cx="10" cy="8" r="4" stroke="url(#tm-sky)" strokeWidth="1.8" fill="url(#tm-sky)" fillOpacity="0.1" />
    <circle cx="32" cy="12" r="4" stroke="url(#tm-sky)" strokeWidth="1.8" fill="url(#tm-sky)" fillOpacity="0.1" />
    <circle cx="14" cy="33" r="4" stroke="url(#tm-sky)" strokeWidth="1.8" fill="url(#tm-sky)" fillOpacity="0.1" />
    {/* Connecting lines */}
    <line x1="16" y1="17" x2="12" y2="11" stroke="url(#tm-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <line x1="24" y1="18" x2="29" y2="14" stroke="url(#tm-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <line x1="18" y1="24" x2="15" y2="30" stroke="url(#tm-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    {/* Labels inside nodes */}
    <text x="10" y="10" textAnchor="middle" fontSize="5" fontWeight="800" fill="url(#tm-sky)" fontFamily="Plus Jakarta Sans, sans-serif">A</text>
    <text x="32" y="14" textAnchor="middle" fontSize="5" fontWeight="800" fill="url(#tm-sky)" fontFamily="Plus Jakarta Sans, sans-serif">B</text>
    <text x="14" y="35" textAnchor="middle" fontSize="5" fontWeight="800" fill="url(#tm-sky)" fontFamily="Plus Jakarta Sans, sans-serif">C</text>
    {/* Glanz */}
    <circle cx="36" cy="6" r="1" fill="url(#tm-sky)" opacity="0.3" />
    <line x1="28" y1="30" x2="30" y2="28" stroke="url(#tm-sky)" strokeWidth="1" strokeLinecap="round" opacity="0.25" />
  </svg>
);

/** TransparentPriceIcon – Euro mit Lupe + Checkmark (Orange) */
export const TransparentPriceIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="tp-og2" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <circle cx="18" cy="18" r="12" stroke="url(#tp-og2)" strokeWidth="2" fill="url(#tp-og2)" fillOpacity="0.08" />
    <circle cx="18" cy="18" r="8" fill="url(#tp-og2)" opacity="0.06" />
    <line x1="27" y1="27" x2="35" y2="35" stroke="url(#tp-og2)" strokeWidth="3" strokeLinecap="round" />
    <text x="12" y="24" fontSize="16" fontWeight="900" fill="url(#tp-og2)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.85">€</text>
    <circle cx="32" cy="10" r="5" fill="url(#tp-og2)" opacity="0.15" stroke="url(#tp-og2)" strokeWidth="1.5" />
    <path d="M30 10l1.5 1.5 3-3" stroke="url(#tp-og2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="8" y1="6" x2="10" y2="8" stroke="url(#tp-og2)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
    <circle cx="5" cy="10" r="1" fill="url(#tp-og2)" opacity="0.25" />
  </svg>
);

/* ── USP Bento Grid Icons ── */

/** RegionalExpertIcon – Berliner Fernsehturm mit Pin-Marker */
export const RegionalExpertIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="re-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* TV Tower */}
    <line x1="20" y1="4" x2="20" y2="36" stroke="url(#re-sky)" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="20" cy="16" rx="6" ry="8" stroke="url(#re-sky)" strokeWidth="1.8" fill="url(#re-sky)" fillOpacity="0.1" />
    <circle cx="20" cy="14" r="3" fill="url(#re-sky)" opacity="0.2" />
    <circle cx="20" cy="14" r="1.5" fill="url(#re-sky)" opacity="0.7" />
    {/* Observation deck */}
    <line x1="16" y1="20" x2="24" y2="20" stroke="url(#re-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    {/* Pin marker */}
    <circle cx="32" cy="28" r="5" fill="url(#re-sky)" fillOpacity="0.15" stroke="url(#re-sky)" strokeWidth="1.5" />
    <circle cx="32" cy="28" r="2" fill="url(#re-sky)" opacity="0.8" />
    {/* Signal waves */}
    <path d="M28 10c-2-1-3-3-3-5" stroke="url(#re-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
    <path d="M12 10c2-1 3-3 3-5" stroke="url(#re-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
    {/* Glanz */}
    <circle cx="8" cy="6" r="1" fill="url(#re-sky)" opacity="0.3" />
  </svg>
);

/** QualityGuaranteeIcon – Schild mit Checkmark + Sterne */
export const QualityGuaranteeIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="qg-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Shield */}
    <path d="M20 3l14 6v10c0 8.5-5.8 14.5-14 17.5C11.8 33.5 6 27.5 6 19V9l14-6z" stroke="url(#qg-sky)" strokeWidth="2" strokeLinejoin="round" fill="url(#qg-sky)" fillOpacity="0.08" />
    {/* Inner glow */}
    <circle cx="20" cy="18" r="7" fill="url(#qg-sky)" opacity="0.06" />
    {/* Checkmark */}
    <path d="M14 18l4 4 8-8" stroke="url(#qg-sky)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Stars */}
    <circle cx="33" cy="6" r="1.5" fill="url(#qg-sky)" opacity="0.6" />
    <circle cx="36" cy="10" r="1" fill="url(#qg-sky)" opacity="0.4" />
    <circle cx="7" cy="5" r="1.2" fill="url(#qg-sky)" opacity="0.5" />
    {/* Star shape */}
    <path d="M34 3l.6 1.2 1.4.2-1 1 .2 1.4L34 6.2l-1.2.6.2-1.4-1-1 1.4-.2z" fill="url(#qg-sky)" opacity="0.45" />
  </svg>
);

/** FastResponseIcon – Stoppuhr mit "2h" + Blitz */
export const FastResponseIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="fr-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Stopwatch body */}
    <circle cx="20" cy="22" r="14" stroke="url(#fr-sky)" strokeWidth="2" fill="url(#fr-sky)" fillOpacity="0.08" />
    <circle cx="20" cy="22" r="10" fill="url(#fr-sky)" opacity="0.05" />
    {/* Crown */}
    <rect x="18" y="4" width="4" height="5" rx="1.5" stroke="url(#fr-sky)" strokeWidth="1.5" />
    <line x1="20" y1="2" x2="20" y2="4" stroke="url(#fr-sky)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Side button */}
    <line x1="30" y1="12" x2="33" y2="9" stroke="url(#fr-sky)" strokeWidth="1.5" strokeLinecap="round" />
    {/* "2h" text */}
    <text x="20" y="26" textAnchor="middle" fontSize="10" fontWeight="800" fill="url(#fr-sky)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.85">2h</text>
    {/* Lightning bolt */}
    <path d="M30 18l-3 4h2l-1 4 3-4h-2l1-4z" fill="url(#fr-sky)" opacity="0.7" />
    {/* Glanz */}
    <circle cx="8" cy="8" r="1" fill="url(#fr-sky)" opacity="0.3" />
  </svg>
);

/** PartnershipIcon – Handshake mit Herz */
export const PartnershipIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="ps-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Left hand */}
    <path d="M4 22l6-4 5 2 5-2" stroke="url(#ps-sky)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="url(#ps-sky)" fillOpacity="0.06" />
    {/* Right hand */}
    <path d="M36 22l-6-4-5 2-5-2" stroke="url(#ps-sky)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="url(#ps-sky)" fillOpacity="0.06" />
    {/* Clasp */}
    <path d="M15 22h10" stroke="url(#ps-sky)" strokeWidth="2.5" strokeLinecap="round" />
    {/* Arms */}
    <path d="M4 22l-1 8h6l1-8" stroke="url(#ps-sky)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    <path d="M36 22l1 8h-6l-1-8" stroke="url(#ps-sky)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    {/* Heart above */}
    <path d="M20 8c-1.5-3-5-3.5-6-1s.5 5 6 8c5.5-3 7-5.5 6-8s-4.5-2-6 1z" fill="url(#ps-sky)" opacity="0.25" stroke="url(#ps-sky)" strokeWidth="1.2" />
    {/* Glanz */}
    <circle cx="34" cy="6" r="1" fill="url(#ps-sky)" opacity="0.3" />
    <line x1="7" y1="5" x2="9" y2="7" stroke="url(#ps-sky)" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
  </svg>
);

/** FairPricingIcon – Euro mit Waage (Orange) */
export const FairPricingIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="fp-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    {/* Balance beam */}
    <line x1="8" y1="14" x2="32" y2="14" stroke="url(#fp-og)" strokeWidth="2" strokeLinecap="round" />
    {/* Fulcrum */}
    <line x1="20" y1="14" x2="20" y2="36" stroke="url(#fp-og)" strokeWidth="2" strokeLinecap="round" />
    <path d="M15 36h10" stroke="url(#fp-og)" strokeWidth="2" strokeLinecap="round" />
    {/* Left pan */}
    <path d="M5 22c0 0 3 4 7 4s7-4 7-4" stroke="url(#fp-og)" strokeWidth="1.5" strokeLinecap="round" fill="url(#fp-og)" fillOpacity="0.08" />
    <line x1="8" y1="14" x2="5" y2="22" stroke="url(#fp-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <line x1="8" y1="14" x2="19" y2="22" stroke="url(#fp-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    {/* Right pan */}
    <path d="M21 22c0 0 3 4 7 4s7-4 7-4" stroke="url(#fp-og)" strokeWidth="1.5" strokeLinecap="round" fill="url(#fp-og)" fillOpacity="0.08" />
    <line x1="32" y1="14" x2="21" y2="22" stroke="url(#fp-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <line x1="32" y1="14" x2="35" y2="22" stroke="url(#fp-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    {/* Euro on top */}
    <text x="16" y="12" fontSize="10" fontWeight="900" fill="url(#fp-og)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.85">€</text>
    {/* Glanz */}
    <circle cx="35" cy="6" r="1" fill="url(#fp-og)" opacity="0.3" />
    <circle cx="5" cy="8" r="1.2" fill="url(#fp-og)" opacity="0.25" />
  </svg>
);

/** AlwaysAvailableIcon – Telefon mit 24/7 Badge */
export const AlwaysAvailableIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="aa-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    {/* Phone */}
    <path d="M10 7c0 0-4 2-4 7s5 12 10 17s12 9 17 9s7-4 7-4l-6-6-4 3c-2 1-7-3-10-6s-7-8-6-10l3-4L10 7z" stroke="url(#aa-sky)" strokeWidth="2" strokeLinejoin="round" fill="url(#aa-sky)" fillOpacity="0.08" />
    {/* Signal */}
    <path d="M28 6c3 2 5 5 5 9" stroke="url(#aa-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M25 9c2 1.5 3 3 3 5" stroke="url(#aa-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
    {/* 24/7 badge */}
    <rect x="22" y="25" width="16" height="10" rx="5" fill="url(#aa-sky)" opacity="0.15" />
    <text x="30" y="33" textAnchor="middle" fontSize="7" fontWeight="800" fill="url(#aa-sky)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.9">24/7</text>
    {/* Glanz */}
    <circle cx="7" cy="4" r="1.2" fill="url(#aa-sky)" opacity="0.3" />
  </svg>
);

/* ── Leistungsseiten Icons ── */

/** AUGShieldIcon – AÜG Schutzschild mit Paragraf */
export const AUGShieldIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="aug-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <path d="M20 2l15 7v11c0 9-6 16-15 19C11 36 5 29 5 20V9L20 2z" stroke="url(#aug-sky)" strokeWidth="2" strokeLinejoin="round" fill="url(#aug-sky)" fillOpacity="0.1" />
    <text x="20" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill="url(#aug-sky)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.85">§</text>
    <circle cx="33" cy="8" r="1.5" fill="url(#aug-sky)" opacity="0.4" />
    <line x1="7" y1="6" x2="9" y2="8" stroke="url(#aug-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
  </svg>
);

/** NoRiskIcon – Schild mit X-Durchstreichung Risiko */
export const NoRiskIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="nr-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="15" stroke="url(#nr-sky)" strokeWidth="2" fill="url(#nr-sky)" fillOpacity="0.08" />
    <path d="M12 12l16 16M28 12L12 28" stroke="url(#nr-sky)" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
    <path d="M14 20l4 4 8-8" stroke="url(#nr-sky)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="32" cy="8" r="1.2" fill="url(#nr-sky)" opacity="0.4" />
  </svg>
);

/** PersonMatchIcon – Zwei Personen mit Verbindungslinie */
export const PersonMatchIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="pm-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <circle cx="10" cy="12" r="5" stroke="url(#pm-sky)" strokeWidth="1.8" fill="url(#pm-sky)" fillOpacity="0.1" />
    <path d="M3 28c0-5 3-8 7-8s7 3 7 8" stroke="url(#pm-sky)" strokeWidth="1.8" strokeLinecap="round" fill="url(#pm-sky)" fillOpacity="0.06" />
    <circle cx="30" cy="12" r="5" stroke="url(#pm-sky)" strokeWidth="1.8" fill="url(#pm-sky)" fillOpacity="0.1" />
    <path d="M23 28c0-5 3-8 7-8s7 3 7 8" stroke="url(#pm-sky)" strokeWidth="1.8" strokeLinecap="round" fill="url(#pm-sky)" fillOpacity="0.06" />
    <path d="M17 20h6" stroke="url(#pm-sky)" strokeWidth="2" strokeLinecap="round" />
    <path d="M19 18l2 2-2 2" stroke="url(#pm-sky)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="35" cy="6" r="1" fill="url(#pm-sky)" opacity="0.35" />
  </svg>
);

/** LockDiscreetIcon – Schloss mit Auge durchgestrichen */
export const LockDiscreetIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="ld-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <rect x="8" y="20" width="24" height="16" rx="4" stroke="url(#ld-og)" strokeWidth="2" fill="url(#ld-og)" fillOpacity="0.1" />
    <path d="M13 20v-6c0-4 3.5-7 7-7s7 3 7 7v6" stroke="url(#ld-og)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="20" cy="28" r="3" fill="url(#ld-og)" opacity="0.5" />
    <line x1="20" y1="31" x2="20" y2="34" stroke="url(#ld-og)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    <circle cx="34" cy="8" r="1.2" fill="url(#ld-og)" opacity="0.4" />
    <line x1="7" y1="6" x2="9" y2="8" stroke="url(#ld-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
  </svg>
);

/** SuccessFeeIcon – Handschlag mit Häkchen und Euro */
export const SuccessFeeIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="sf-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <path d="M4 22l6-4 5 2 5-2 6 4" stroke="url(#sf-og)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="url(#sf-og)" fillOpacity="0.06" />
    <path d="M26 22l6-4 4 3" stroke="url(#sf-og)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 22l-1 8h6l1-8" stroke="url(#sf-og)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    <circle cx="28" cy="10" r="7" fill="url(#sf-og)" fillOpacity="0.12" stroke="url(#sf-og)" strokeWidth="1.8" />
    <text x="28" y="14" textAnchor="middle" fontSize="10" fontWeight="900" fill="url(#sf-og)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.85">€</text>
    <path d="M25 10l2 2 4-4" stroke="url(#sf-og)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
    <circle cx="35" cy="30" r="1.2" fill="url(#sf-og)" opacity="0.35" />
  </svg>
);

/** BrainCoachIcon – Gehirn mit Blitz */
export const BrainCoachIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="bc-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <path d="M20 8c-6 0-11 4-11 10 0 3 1.5 6 4 8v4h14v-4c2.5-2 4-5 4-8 0-6-5-10-11-10z" stroke="url(#bc-sky)" strokeWidth="2" strokeLinejoin="round" fill="url(#bc-sky)" fillOpacity="0.1" />
    <line x1="20" y1="8" x2="20" y2="10" stroke="url(#bc-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M13 14c2-2 5-3 7-1" stroke="url(#bc-sky)" strokeWidth="1.3" strokeLinecap="round" opacity="0.4" />
    <path d="M27 14c-2-2-5-3-7-1" stroke="url(#bc-sky)" strokeWidth="1.3" strokeLinecap="round" opacity="0.4" />
    <path d="M22 16l-4 5h3l-1 5 4-5h-3l1-5z" fill="url(#bc-sky)" opacity="0.85" />
    <circle cx="33" cy="7" r="1.2" fill="url(#bc-sky)" opacity="0.4" />
    <line x1="7" y1="7" x2="9" y2="9" stroke="url(#bc-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
  </svg>
);

/** HeartResilienceIcon – Herz mit Puls-Linie */
export const HeartResilienceIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="hr-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <path d="M20 34C10 28 4 22 4 14c0-5 4-9 8.5-9 2.5 0 5 1.5 7.5 4 2.5-2.5 5-4 7.5-4 4.5 0 8.5 4 8.5 9 0 8-6 14-16 20z" stroke="url(#hr-og)" strokeWidth="2" strokeLinejoin="round" fill="url(#hr-og)" fillOpacity="0.12" />
    <path d="M9 21h4l3-6 4 12 3-8 2 2h6" stroke="url(#hr-og)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="33" cy="7" r="1.2" fill="url(#hr-og)" opacity="0.4" />
  </svg>
);

/** TeamBuildIcon – Drei Personen im Kreis */
export const TeamBuildIcon = ({ size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="tb-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="11" r="5" stroke="url(#tb-sky)" strokeWidth="1.8" fill="url(#tb-sky)" fillOpacity="0.1" />
    <circle cx="9" cy="29" r="4.5" stroke="url(#tb-sky)" strokeWidth="1.8" fill="url(#tb-sky)" fillOpacity="0.1" />
    <circle cx="31" cy="29" r="4.5" stroke="url(#tb-sky)" strokeWidth="1.8" fill="url(#tb-sky)" fillOpacity="0.1" />
    <path d="M15 19c1.5-2 3-3 5-3s3.5 1 5 3" stroke="url(#tb-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M13 25c-1-1.5-3-2.5-4-2.5" stroke="url(#tb-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M27 25c1-1.5 3-2.5 4-2.5" stroke="url(#tb-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <circle cx="35" cy="8" r="1" fill="url(#tb-sky)" opacity="0.35" />
  </svg>
);
