import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export const StatsNurseIcon = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="sn-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    {/* Head */}
    <circle cx="20" cy="10" r="6" stroke="url(#sn-og)" strokeWidth="2" fill="url(#sn-og)" fillOpacity="0.1" />
    {/* Body */}
    <path d="M10 35v-6c0-5 4-9 10-9s10 4 10 9v6" stroke="url(#sn-og)" strokeWidth="2" strokeLinecap="round" fill="url(#sn-og)" fillOpacity="0.06" />
    {/* Cross on cap */}
    <line x1="20" y1="6" x2="20" y2="10" stroke="url(#sn-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    <line x1="18" y1="8" x2="22" y2="8" stroke="url(#sn-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    {/* EKG line */}
    <polyline points="4,28 8,28 11,22 14,34 17,26 20,28 24,28" stroke="url(#sn-og)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    {/* Heart */}
    <path d="M33 10c-1-2-3-2.5-4-.8s.3 3.5 4 5.8c3.7-2.3 5-4.1 4-5.8s-3-1.2-4 .8z" fill="url(#sn-og)" opacity="0.5" />
    {/* Glanz */}
    <circle cx="6" cy="6" r="1" fill="url(#sn-og)" opacity="0.3" />
  </svg>
);

/** StatsPartnerIcon – Verbundene Gebaeude/Netzwerk (Sky) */
export const StatsPartnerIcon = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="sp-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    {/* Building left */}
    <rect x="4" y="14" width="12" height="22" rx="2" stroke="url(#sp-sky)" strokeWidth="1.8" fill="url(#sp-sky)" fillOpacity="0.08" />
    <rect x="7" y="18" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.4" />
    <rect x="7" y="24" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.4" />
    <rect x="12" y="18" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.3" />
    {/* Building right */}
    <rect x="24" y="8" width="12" height="28" rx="2" stroke="url(#sp-sky)" strokeWidth="1.8" fill="url(#sp-sky)" fillOpacity="0.08" />
    <rect x="27" y="12" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.4" />
    <rect x="27" y="18" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.4" />
    <rect x="27" y="24" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.3" />
    <rect x="32" y="12" width="3" height="3" rx="0.5" fill="url(#sp-sky)" opacity="0.3" />
    {/* Connection line */}
    <path d="M16 22h8" stroke="url(#sp-sky)" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 2" opacity="0.6" />
    {/* Network nodes */}
    <circle cx="16" cy="22" r="2.5" fill="url(#sp-sky)" opacity="0.5" />
    <circle cx="24" cy="22" r="2.5" fill="url(#sp-sky)" opacity="0.5" />
    {/* Glanz */}
    <circle cx="34" cy="4" r="1" fill="url(#sp-sky)" opacity="0.3" />
    <line x1="18" y1="4" x2="20" y2="6" stroke="url(#sp-sky)" strokeWidth="1" strokeLinecap="round" opacity="0.25" />
  </svg>
);

/** StatsSpeedIcon – Stoppuhr mit Blitz (Orange) */
export const StatsSpeedIcon = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="ss-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="22" r="14" stroke="url(#ss-og)" strokeWidth="2" fill="url(#ss-og)" fillOpacity="0.08" />
    <circle cx="20" cy="22" r="10" fill="url(#ss-og)" opacity="0.05" />
    <rect x="18" y="4" width="4" height="5" rx="1.5" stroke="url(#ss-og)" strokeWidth="1.5" />
    <line x1="20" y1="2" x2="20" y2="4" stroke="url(#ss-og)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="30" y1="12" x2="33" y2="9" stroke="url(#ss-og)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 16l-5 7h4l-1 6 5-7h-4l1-6z" fill="url(#ss-og)" opacity="0.85" />
    <line x1="20" y1="10" x2="20" y2="12" stroke="url(#ss-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    <line x1="28" y1="22" x2="30" y2="22" stroke="url(#ss-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    <line x1="10" y1="22" x2="12" y2="22" stroke="url(#ss-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    <circle cx="32" cy="6" r="1" fill="url(#ss-og)" opacity="0.3" />
  </svg>
);

/** StatsHotlineIcon – Telefon mit Headset (Orange) */
export const StatsHotlineIcon = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="sh-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    {/* Headset band */}
    <path d="M8 20c0-7 5-13 12-13s12 6 12 13" stroke="url(#sh-og)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    {/* Left earpiece */}
    <rect x="4" y="18" width="6" height="10" rx="3" fill="url(#sh-og)" fillOpacity="0.15" stroke="url(#sh-og)" strokeWidth="1.5" />
    {/* Right earpiece */}
    <rect x="30" y="18" width="6" height="10" rx="3" fill="url(#sh-og)" fillOpacity="0.15" stroke="url(#sh-og)" strokeWidth="1.5" />
    {/* Mic arm */}
    <path d="M30 26c0 4-2 6-6 7" stroke="url(#sh-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <circle cx="24" cy="33" r="2.5" fill="url(#sh-og)" fillOpacity="0.2" stroke="url(#sh-og)" strokeWidth="1.5" />
    {/* Signal waves */}
    <path d="M18 12c1-.5 2.5-.5 4 0" stroke="url(#sh-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    {/* 24/7 badge */}
    <rect x="0" y="30" width="16" height="9" rx="4.5" fill="url(#sh-og)" opacity="0.15" />
    <text x="8" y="37" textAnchor="middle" fontSize="6" fontWeight="800" fill="url(#sh-og)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.85">24/7</text>
    {/* Glanz */}
    <circle cx="35" cy="6" r="1" fill="url(#sh-og)" opacity="0.3" />
  </svg>
);

// ─── VALUES SECTION ICONS (Wofür wir stehen) ──────────────────────────────────

/** HeartHandsIcon – Herz mit zwei umfassenden Händen (Menschlich) */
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
