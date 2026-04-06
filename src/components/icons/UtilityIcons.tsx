import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export const Clock247Icon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sky-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="13" stroke="url(#sky-grad)" strokeWidth="2" />
    <path d="M16 9v7l4.5 2.5" stroke="url(#sky-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="16" r="1.5" fill="url(#sky-grad)" />
  </svg>
);

export const PaymentIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sky-grad-pay" x1="0" y1="32" x2="32" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <text x="7" y="23" fontSize="20" fontWeight="800" fill="url(#sky-grad-pay)" fontFamily="Plus Jakarta Sans, sans-serif">€</text>
    <path d="M24 22V10M24 10l-3 3M24 10l3 3" stroke="url(#sky-grad-pay)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const VacationIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sky-grad-vac" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="10" r="5" stroke="url(#sky-grad-vac)" strokeWidth="2" />
    <path d="M16 5v-2M21 10h2M11 10H9M19.5 6.5l1-1M12.5 6.5l-1-1" stroke="url(#sky-grad-vac)" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="8" y="18" width="16" height="10" rx="2" stroke="url(#sky-grad-vac)" strokeWidth="2" />
    <path d="M8 22h16" stroke="url(#sky-grad-vac)" strokeWidth="1.5" />
    <path d="M13 18v-2M19 18v-2" stroke="url(#sky-grad-vac)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const TransportIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sky-grad-car" x1="0" y1="16" x2="32" y2="16" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <path d="M5 19h22M8 19l2-6h12l2 6" stroke="url(#sky-grad-car)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="5" y="19" width="22" height="5" rx="2" stroke="url(#sky-grad-car)" strokeWidth="2" />
    <circle cx="10" cy="24" r="2" fill="url(#sky-grad-car)" />
    <circle cx="22" cy="24" r="2" fill="url(#sky-grad-car)" />
    <path d="M3 27h4M25 27h4" stroke="url(#sky-grad-car)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
  </svg>
);

export const FlexibilityIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sky-grad-flex" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="12" stroke="url(#sky-grad-flex)" strokeWidth="2" />
    <circle cx="16" cy="16" r="2" fill="url(#sky-grad-flex)" />
    <path d="M16 16l-4-8" stroke="url(#sky-grad-flex)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M16 8v-1M24 16h1M16 24v1M8 16H7" stroke="url(#sky-grad-flex)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export const TempWorkIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sky-grad-tw" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <rect x="5" y="6" width="22" height="20" rx="3" stroke="url(#sky-grad-tw)" strokeWidth="2" />
    <path d="M5 12h22" stroke="url(#sky-grad-tw)" strokeWidth="1.5" />
    <path d="M11 6V3M21 6V3" stroke="url(#sky-grad-tw)" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 18l4-3v6l4-3" stroke="url(#sky-grad-tw)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PermanentIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="blue-grad-perm" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(217,91%,60%)" />
        <stop offset="100%" stopColor="hsl(221,83%,53%)" />
      </linearGradient>
    </defs>
    <path d="M16 3l11 7v8c0 6-4.5 10.5-11 13C9.5 28.5 5 24 5 18v-8l11-7z" stroke="url(#blue-grad-perm)" strokeWidth="2" strokeLinejoin="round" />
    <path d="M11 16l3 3 7-7" stroke="url(#blue-grad-perm)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CareerIcon = ({ className, size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="orange-grad-career" x1="0" y1="32" x2="32" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <path d="M5 26h4v-6H5zM12 26h4v-10h-4zM19 26h4v-14h-4z" fill="url(#orange-grad-career)" opacity="0.3" />
    <path d="M5 26h4v-6H5v6zM12 26h4v-10h-4v10zM19 26h4v-14h-4v14z" stroke="url(#orange-grad-career)" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M26 4l-2 4 4-1-2 4" stroke="url(#orange-grad-career)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckmarkIcon = ({ className, size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className}>
    <circle cx="9" cy="9" r="8" fill="currentColor" opacity="0.12" />
    <path d="M5.5 9.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const QuoteIcon = ({ className, size = 48 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <path
      d="M14 28c-3.3 0-6-2.7-6-6 0-6.6 5.4-12 12-12v4c-4.4 0-8 3.6-8 8h2c3.3 0 6 2.7 6 6s-2.7 6-6 6zm20 0c-3.3 0-6-2.7-6-6 0-6.6 5.4-12 12-12v4c-4.4 0-8 3.6-8 8h2c3.3 0 6 2.7 6 6s-2.7 6-6 6z"
      fill="currentColor"
    />
  </svg>
);

// ─── LARGE ILLUSTRATION SVGs (animated, 80-140px, Orange-Gradient) ─────────────

const OG = "url(#og)"; // orange gradient shorthand

export const HeartHandsIcon = ({ size = 40 }: { size?: number }) => {
  const id = "hh-" + Math.random().toString(36).slice(2, 6);
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(198,93%,60%)" />
          <stop offset="100%" stopColor="hsl(217,91%,60%)" />
        </linearGradient>
      </defs>
      {/* Heart */}
      <path d="M20 34 C14 28 4 22 4 14 C4 9 8 5 12.5 5 C15.5 5 18 7 20 9.5 C22 7 24.5 5 27.5 5 C32 5 36 9 36 14 C36 22 26 28 20 34Z" stroke={`url(#${id})`} strokeWidth="2" fill={`url(#${id})`} fillOpacity="0.12" strokeLinejoin="round" />
      {/* Left hand */}
      <path d="M8 24 C5 22 3 20 3 17 C3 16 4 15 5 15.5 L10 18" stroke={`url(#${id})`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" fill="none" />
      {/* Right hand */}
      <path d="M32 24 C35 22 37 20 37 17 C37 16 36 15 35 15.5 L30 18" stroke={`url(#${id})`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" fill="none" />
      {/* Glanz */}
      <circle cx="14" cy="12" r="1.5" fill={`url(#${id})`} opacity="0.5" />
      <circle cx="33" cy="8" r="1" fill={`url(#${id})`} opacity="0.3" />
    </svg>
  );
};

/** HandshakeStarIcon – Händedruck mit kleinem Stern (Partnerschaftlich) */
export const HandshakeStarIcon = ({ size = 40 }: { size?: number }) => {
  const id = "hs-" + Math.random().toString(36).slice(2, 6);
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(198,93%,60%)" />
          <stop offset="100%" stopColor="hsl(217,91%,60%)" />
        </linearGradient>
      </defs>
      {/* Left arm */}
      <path d="M3 18 L10 22 L15 20" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right arm */}
      <path d="M37 18 L30 22 L25 20" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Handshake clasp */}
      <path d="M15 20 C17 18 19 17 20 17 C21 17 23 18 25 20 C23 22 21 23 20 23 C19 23 17 22 15 20Z" stroke={`url(#${id})`} strokeWidth="2" fill={`url(#${id})`} fillOpacity="0.15" strokeLinejoin="round" />
      {/* Fingers detail */}
      <path d="M14 21 L12 24 M16 22 L14 26 M24 22 L26 26 M26 21 L28 24" stroke={`url(#${id})`} strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
      {/* Star */}
      <path d="M20 6 L21.2 9.6 L25 9.6 L22 11.8 L23 15.4 L20 13 L17 15.4 L18 11.8 L15 9.6 L18.8 9.6Z" fill={`url(#${id})`} opacity="0.85" />
      {/* Sparkle */}
      <circle cx="8" cy="12" r="1" fill={`url(#${id})`} opacity="0.4" />
      <circle cx="32" cy="10" r="0.8" fill={`url(#${id})`} opacity="0.3" />
    </svg>
  );
};

/** DiamondCheckIcon – Diamant mit Checkmark (Exzellent) */
export const DiamondCheckIcon = ({ size = 40 }: { size?: number }) => {
  const id = "dc-" + Math.random().toString(36).slice(2, 6);
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(198,93%,60%)" />
          <stop offset="100%" stopColor="hsl(217,91%,60%)" />
        </linearGradient>
      </defs>
      {/* Diamond shape */}
      <path d="M20 4 L36 16 L20 36 L4 16Z" stroke={`url(#${id})`} strokeWidth="2" fill={`url(#${id})`} fillOpacity="0.1" strokeLinejoin="round" />
      {/* Top facet line */}
      <path d="M10 13 L20 8 L30 13" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      {/* Middle line */}
      <path d="M7 16 L33 16" stroke={`url(#${id})`} strokeWidth="1.2" opacity="0.3" />
      {/* Facet lines */}
      <path d="M14 16 L20 36 M26 16 L20 36" stroke={`url(#${id})`} strokeWidth="1" opacity="0.2" />
      {/* Checkmark */}
      <path d="M14 19 L18 23 L27 14" stroke={`url(#${id})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      {/* Sparkles */}
      <circle cx="34" cy="8" r="1.2" fill={`url(#${id})`} opacity="0.5" />
      <circle cx="6" cy="10" r="0.8" fill={`url(#${id})`} opacity="0.35" />
      <path d="M32 4 L33 6 L35 5 L34 7 L36 8 L34 8 L33 10 L32 8 L30 8 L32 7Z" fill={`url(#${id})`} opacity="0.4" />
    </svg>
  );
};
