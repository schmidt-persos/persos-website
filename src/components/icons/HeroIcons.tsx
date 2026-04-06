import { motion } from "framer-motion";

// ─── HERO + BADGE ICONS ───────────────────────────────────────────────────────

export const TopPaymentHeroIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="tp-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <circle cx="18" cy="22" r="14" stroke="url(#tp-og)" strokeWidth="2" fill="none" opacity="0.9" />
    <circle cx="18" cy="22" r="10" fill="url(#tp-og)" opacity="0.12" />
    <text x="11" y="29" fontSize="13" fontWeight="900" fill="url(#tp-og)" fontFamily="Plus Jakarta Sans, sans-serif">€</text>
    <line x1="12" y1="10" x2="14" y2="12" stroke="url(#tp-og)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <line x1="8" y1="13" x2="10" y2="14" stroke="url(#tp-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
    <path d="M30 16V6M30 6l-4 4M30 6l4 4" stroke="url(#tp-og)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="30" cy="19" r="2" fill="url(#tp-og)" opacity="0.3" />
  </svg>
);

export const NightShiftHeroIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="ns-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <circle cx="26" cy="20" r="8" fill="url(#ns-sky)" opacity="0.18" />
    <circle cx="26" cy="20" r="5" stroke="url(#ns-sky)" strokeWidth="1.8" fill="none" />
    {[0,45,90,135,180,225,270,315].map((deg) => {
      const rad = deg * Math.PI / 180;
      const x1 = 26 + 7 * Math.cos(rad), y1 = 20 + 7 * Math.sin(rad);
      const x2 = 26 + 9 * Math.cos(rad), y2 = 20 + 9 * Math.sin(rad);
      return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#ns-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />;
    })}
    <path d="M18 12 C12 14 10 20 12 26 C8 24 6 20 8 15 C10 10 15 9 18 12Z" fill="url(#ns-sky)" opacity="0.9" />
    <path d="M33 8 L34 11 L37 11 L35 13 L36 16 L33 14 L30 16 L31 13 L29 11 L32 11Z" fill="url(#ns-sky)" opacity="0.75" />
    <line x1="20" y1="10" x2="20" y2="30" stroke="url(#ns-sky)" strokeWidth="1" opacity="0.15" strokeDasharray="2 2" />
  </svg>
);

export const CalendarChoiceHeroIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="cc-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
    </defs>
    <rect x="5" y="9" width="26" height="22" rx="3" stroke="url(#cc-sky)" strokeWidth="2" fill="none" opacity="0.85" />
    <rect x="5" y="9" width="26" height="7" rx="3" fill="url(#cc-sky)" opacity="0.18" />
    <line x1="12" y1="5" x2="12" y2="12" stroke="url(#cc-sky)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <line x1="24" y1="5" x2="24" y2="12" stroke="url(#cc-sky)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    {[0,1,2,3,4,5].map((i) => (
      <circle key={i} cx={10 + (i % 3) * 8} cy={22 + Math.floor(i / 3) * 7} r="2" fill="url(#cc-sky)" opacity={i === 1 ? 0.9 : 0.25} />
    ))}
    <circle cx="18" cy="22" r="3.5" fill="url(#cc-sky)" opacity="0.85" />
    <path d="M28 26 L28 34 L30.5 31.5 L33 35 L34.5 34 L32 30.5 L35 29Z" fill="url(#cc-sky)" opacity="0.9" />
  </svg>
);

export const GiftBoxHeroIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="gb-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <rect x="7" y="20" width="26" height="16" rx="2" stroke="url(#gb-og)" strokeWidth="2" fill="url(#gb-og)" fillOpacity="0.12" opacity="0.9" />
    <rect x="5" y="15" width="30" height="7" rx="2" stroke="url(#gb-og)" strokeWidth="2" fill="url(#gb-og)" fillOpacity="0.18" opacity="0.9" />
    <line x1="20" y1="15" x2="20" y2="36" stroke="url(#gb-og)" strokeWidth="2" opacity="0.7" />
    <line x1="5" y1="18.5" x2="35" y2="18.5" stroke="url(#gb-og)" strokeWidth="2" opacity="0.7" />
    <path d="M20 15 C16 10 10 9 11 13 C12 16 17 15 20 15Z" stroke="url(#gb-og)" strokeWidth="1.8" fill="url(#gb-og)" fillOpacity="0.2" strokeLinejoin="round" opacity="0.9" />
    <path d="M20 15 C24 10 30 9 29 13 C28 16 23 15 20 15Z" stroke="url(#gb-og)" strokeWidth="1.8" fill="url(#gb-og)" fillOpacity="0.2" strokeLinejoin="round" opacity="0.9" />
    <path d="M32 8 L33 10.5 L35.5 10.5 L33.5 12 L34.5 14.5 L32 13 L29.5 14.5 L30.5 12 L28.5 10.5 L31 10.5Z" fill="url(#gb-og)" opacity="0.7" />
  </svg>
);

export const GoogleLogoSVG = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);
