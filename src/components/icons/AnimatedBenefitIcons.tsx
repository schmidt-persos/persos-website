import { motion } from "framer-motion";

const SIZE = 40;

/** Euro – coin with upward arrow, inner circle, shine strokes */
export const AnimatedEuroIcon = () => (
  <motion.svg
    width={SIZE} height={SIZE} viewBox="0 0 40 40" fill="none"
    animate={{ scale: [1, 1.06, 1] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Outer coin */}
    <circle cx="18" cy="22" r="14" stroke="white" strokeWidth="1.5" opacity="0.3" />
    <circle cx="18" cy="22" r="11" stroke="white" strokeWidth="1.5" opacity="0.5" />
    {/* Euro symbol */}
    <path d="M15 18.5h7M15 21.5h6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 16c-1.2-1.5-3-2.2-4.8-2-3 .4-5.2 3.2-4.8 6.2.4 3 3.2 5.2 6.2 4.8 1.6-.2 3-1.1 3.8-2.4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    {/* Upward arrow */}
    <path d="M30 14V5m0 0l-3.5 3.5M30 5l3.5 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Shine */}
    <line x1="32" y1="2" x2="34" y2="0.5" stroke="white" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
    <line x1="36" y1="5" x2="38" y2="4" stroke="white" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
    <line x1="35" y1="9" x2="37" y2="8.5" stroke="white" strokeWidth="1" opacity="0.3" strokeLinecap="round" />
  </motion.svg>
);

/** Calendar – detailed with checkmark, highlighted day, tabs */
export const AnimatedCalendarIcon = () => (
  <motion.svg
    width={SIZE} height={SIZE} viewBox="0 0 40 40" fill="none"
    animate={{ y: [0, -2, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Calendar body */}
    <rect x="4" y="8" width="32" height="28" rx="4" stroke="white" strokeWidth="1.5" />
    {/* Header bar */}
    <rect x="4" y="8" width="32" height="8" rx="4" fill="white" fillOpacity="0.15" />
    <line x1="4" y1="16" x2="36" y2="16" stroke="white" strokeWidth="1.5" />
    {/* Tabs */}
    <line x1="12" y1="4" x2="12" y2="12" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <line x1="28" y1="4" x2="28" y2="12" stroke="white" strokeWidth="2" strokeLinecap="round" />
    {/* Grid dots */}
    <circle cx="12" cy="21" r="1.2" fill="white" opacity="0.4" />
    <circle cx="20" cy="21" r="1.2" fill="white" opacity="0.4" />
    <circle cx="28" cy="21" r="1.2" fill="white" opacity="0.4" />
    <circle cx="12" cy="28" r="1.2" fill="white" opacity="0.4" />
    <circle cx="28" cy="28" r="1.2" fill="white" opacity="0.4" />
    {/* Highlighted day with check */}
    <rect x="16" y="24.5" width="8" height="8" rx="2" fill="white" fillOpacity="0.2" />
    <path d="M18 28.5l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </motion.svg>
);

/** Clock – 24/7 badge, signal waves – uses inline CSS animation */
const RotatingHandSimple = () => (
  <motion.line
    x1="17" y1="20" x2="17" y2="11"
    stroke="white" strokeWidth="1.5" strokeLinecap="round"
    style={{ originX: "17px", originY: "20px" }}
    animate={{ rotate: 360 }}
    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
  />
);

export const AnimatedClockMiniIcon = () => (
  <svg width={SIZE} height={SIZE} viewBox="0 0 40 40" fill="none">
    {/* Clock face */}
    <circle cx="17" cy="20" r="14" stroke="white" strokeWidth="1.5" opacity="0.5" />
    <circle cx="17" cy="20" r="11" stroke="white" strokeWidth="1" opacity="0.2" />
    {/* Hour markers */}
    <line x1="17" y1="8" x2="17" y2="10" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <line x1="17" y1="30" x2="17" y2="32" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <line x1="5" y1="20" x2="7" y2="20" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <line x1="27" y1="20" x2="29" y2="20" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    {/* Hour hand */}
    <line x1="17" y1="20" x2="17" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round" transform="rotate(300, 17, 20)" />
    {/* Minute hand (rotating) */}
    <RotatingHandSimple />
    <circle cx="17" cy="20" r="1.8" fill="white" />
    {/* 24/7 badge */}
    <rect x="26" y="3" width="13" height="9" rx="3" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1" />
    <text x="32.5" y="10" textAnchor="middle" fontSize="6" fontWeight="800" fill="white" fontFamily="Plus Jakarta Sans, sans-serif">24/7</text>
    {/* Signal waves */}
    <path d="M33 14c1 1.5 1 3 0 4.5" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    <path d="M36 13c1.5 2.5 1.5 5 0 7" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.25" />
  </svg>
);

/** Compass – detailed with directions, freedom feel */
export const AnimatedCompassIcon = () => (
  <svg width={SIZE} height={SIZE} viewBox="0 0 40 40" fill="none">
    {/* Outer ring */}
    <circle cx="20" cy="20" r="17" stroke="white" strokeWidth="1.5" opacity="0.4" />
    <circle cx="20" cy="20" r="14" stroke="white" strokeWidth="1" opacity="0.2" />
    {/* Direction markers */}
    <text x="20" y="7" textAnchor="middle" fontSize="5" fontWeight="700" fill="white" opacity="0.6" fontFamily="Plus Jakarta Sans, sans-serif">N</text>
    <text x="20" y="38" textAnchor="middle" fontSize="4" fontWeight="600" fill="white" opacity="0.3" fontFamily="Plus Jakarta Sans, sans-serif">S</text>
    <text x="5" y="22" textAnchor="middle" fontSize="4" fontWeight="600" fill="white" opacity="0.3" fontFamily="Plus Jakarta Sans, sans-serif">W</text>
    <text x="35" y="22" textAnchor="middle" fontSize="4" fontWeight="600" fill="white" opacity="0.3" fontFamily="Plus Jakarta Sans, sans-serif">O</text>
    {/* Compass needle – animated */}
    <motion.g
      animate={{ rotate: [-12, 12, -12] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      style={{ originX: "20px", originY: "20px" }}
    >
      <polygon points="20,8 17.5,20 22.5,20" fill="white" opacity="0.9" />
      <polygon points="20,32 17.5,20 22.5,20" fill="white" opacity="0.25" />
    </motion.g>
    <circle cx="20" cy="20" r="2.5" fill="white" opacity="0.9" />
    <circle cx="20" cy="20" r="1" fill="white" />
    {/* Decorative ring ticks */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
      <line key={deg} x1="20" y1="5" x2="20" y2="6.5" stroke="white" strokeWidth="1" opacity="0.3" strokeLinecap="round" transform={`rotate(${deg}, 20, 20)`} />
    ))}
  </svg>
);

/** Star – Google-style with 4.9 text, shine, second small star */
export const AnimatedStarIcon = () => (
  <motion.svg
    width={SIZE} height={SIZE} viewBox="0 0 40 40" fill="none"
    animate={{ scale: [1, 1.08, 1] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Main star */}
    <path
      d="M17 5l3.8 7.8 8.6 1.2-6.2 6 1.5 8.5L17 24.3l-7.7 4.2 1.5-8.5-6.2-6 8.6-1.2z"
      fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round"
    />
    {/* Inner star highlight */}
    <path
      d="M17 9l2.3 4.7 5.2.8-3.7 3.6.9 5.1L17 20.8l-4.7 2.4.9-5.1-3.7-3.6 5.2-.8z"
      fill="white" fillOpacity="0.1"
    />
    {/* 4.9 text */}
    <text x="32" y="13" textAnchor="middle" fontSize="9" fontWeight="800" fill="white" fontFamily="Plus Jakarta Sans, sans-serif">4,9</text>
    {/* Small star */}
    <path
      d="M33 20l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z"
      fill="white" fillOpacity="0.3" stroke="white" strokeWidth="0.8" strokeLinejoin="round"
    />
    {/* Shine lines */}
    <line x1="27" y1="4" x2="29" y2="2" stroke="white" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
    <line x1="30" y1="6" x2="32" y2="5" stroke="white" strokeWidth="1" opacity="0.3" strokeLinecap="round" />
  </motion.svg>
);

/** Zap – bolt in circle with speed lines, energy streaks */
export const AnimatedZapIcon = () => (
  <motion.svg
    width={SIZE} height={SIZE} viewBox="0 0 40 40" fill="none"
    animate={{ opacity: [0.7, 1, 0.7] }}
    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Outer circle */}
    <circle cx="20" cy="20" r="17" stroke="white" strokeWidth="1.5" opacity="0.3" />
    {/* Inner glow circle */}
    <circle cx="20" cy="20" r="12" fill="white" fillOpacity="0.07" />
    {/* Main bolt */}
    <path
      d="M22 6L10 22h8l-3 12 14-18H21l1-10z"
      fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"
    />
    {/* Speed lines */}
    <line x1="4" y1="15" x2="7" y2="15" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    <line x1="3" y1="20" x2="6" y2="20" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    <line x1="4" y1="25" x2="7" y2="25" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    {/* Energy sparks */}
    <circle cx="30" cy="10" r="1" fill="white" opacity="0.4" />
    <circle cx="33" cy="14" r="0.8" fill="white" opacity="0.3" />
    <circle cx="32" cy="28" r="0.8" fill="white" opacity="0.3" />
  </motion.svg>
);
