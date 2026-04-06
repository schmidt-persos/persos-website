import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const S = 48;

/** Euro coin with upward arrow – gentle y-bounce */
export const MobileEuroIcon = () => (
  <motion.svg
    width={S} height={S} viewBox="0 0 48 48" fill="none"
    animate={{ y: [0, -3, 0] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
  >
    <circle cx="22" cy="26" r="15" stroke="white" strokeWidth="2" opacity="0.85" />
    <circle cx="22" cy="26" r="11" stroke="white" strokeWidth="1.2" opacity="0.35" />
    <path d="M18 23h9M18 27h7.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <path d="M27 20c-1.4-1.8-3.5-2.8-5.8-2.5-3.6.5-6.2 3.8-5.7 7.4.5 3.6 3.8 6.2 7.4 5.7 1.9-.3 3.5-1.3 4.5-2.8" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M38 16V7m0 0l-4 4M38 7l4 4" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="40" y1="4" x2="42" y2="2.5" stroke="white" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
    <line x1="44" y1="7" x2="46" y2="6" stroke="white" strokeWidth="1.2" opacity="0.4" strokeLinecap="round" />
  </motion.svg>
);

/** Headset with signal waves – pulse on waves */
export const MobileHeadsetIcon = () => (
  <svg width={S} height={S} viewBox="0 0 48 48" fill="none">
    <path d="M10 26c0-7.7 6.3-14 14-14s14 6.3 14 14" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <rect x="8" y="24" width="6" height="10" rx="3" stroke="white" strokeWidth="2" />
    <rect x="34" y="24" width="6" height="10" rx="3" stroke="white" strokeWidth="2" />
    <path d="M38 34v2a4 4 0 01-4 4h-6" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    <circle cx="26" cy="40" r="2" stroke="white" strokeWidth="1.5" opacity="0.6" />
    <motion.path
      d="M20 18c-2.5 2-4 5-4 8.5"
      stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"
      animate={{ opacity: [0.2, 0.6, 0.2] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.path
      d="M16 15c-3.5 3-5.5 7-5.5 12"
      stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"
      animate={{ opacity: [0.1, 0.45, 0.1] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
    />
  </svg>
);

/** Palm tree with sun – gentle pendulum sway */
export const MobilePalmIcon = () => (
  <svg width={S} height={S} viewBox="0 0 48 48" fill="none">
    {/* Sun */}
    <motion.circle
      cx="36" cy="12" r="5" stroke="white" strokeWidth="1.5" opacity="0.6"
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <motion.line
        key={deg}
        x1="36" y1="4" x2="36" y2="2"
        stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.35"
        transform={`rotate(${deg}, 36, 12)`}
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    ))}
    {/* Trunk */}
    <path d="M20 44V24" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    {/* Leaves */}
    <motion.g
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      style={{ originX: "20px", originY: "24px" }}
    >
      <path d="M20 24c-8-2-14-8-12-14 4 4 10 6 12 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="white" fillOpacity="0.08" />
      <path d="M20 24c6-4 14-4 16 2-5-2-12-1-16 0" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="white" fillOpacity="0.08" />
      <path d="M20 24c-4-6-2-14 4-14-2 5-2 10-2 14" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="white" fillOpacity="0.06" />
    </motion.g>
  </svg>
);

/** Compass needle – slow rotation */
const CompassNeedle = () => {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = ((now - start) % 4000) / 4000;
      setAngle(Math.sin(t * Math.PI * 2) * 18);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <g transform={`rotate(${angle}, 24, 24)`}>
      <polygon points="24,8 21,24 27,24" fill="white" opacity="0.9" />
      <polygon points="24,40 21,24 27,24" fill="white" opacity="0.25" />
    </g>
  );
};

export const MobileCompassIcon = () => (
  <svg width={S} height={S} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" stroke="white" strokeWidth="1.8" opacity="0.4" />
    <circle cx="24" cy="24" r="16" stroke="white" strokeWidth="1" opacity="0.2" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <line key={deg} x1="24" y1="6" x2="24" y2="8" stroke="white" strokeWidth="1.2" opacity="0.35" strokeLinecap="round" transform={`rotate(${deg}, 24, 24)`} />
    ))}
    <text x="24" y="8" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="white" opacity="0.65" fontFamily="Plus Jakarta Sans, sans-serif">N</text>
    <text x="24" y="46" textAnchor="middle" fontSize="4.5" fontWeight="600" fill="white" opacity="0.3" fontFamily="Plus Jakarta Sans, sans-serif">S</text>
    <text x="5" y="26" textAnchor="middle" fontSize="4.5" fontWeight="600" fill="white" opacity="0.3" fontFamily="Plus Jakarta Sans, sans-serif">W</text>
    <text x="43" y="26" textAnchor="middle" fontSize="4.5" fontWeight="600" fill="white" opacity="0.3" fontFamily="Plus Jakarta Sans, sans-serif">O</text>
    <CompassNeedle />
    <circle cx="24" cy="24" r="3" fill="white" opacity="0.85" />
    <circle cx="24" cy="24" r="1.2" fill="white" />
  </svg>
);

/** Bus/Train – horizontal glide */
export const MobileBusIcon = () => (
  <motion.svg
    width={S} height={S} viewBox="0 0 48 48" fill="none"
    animate={{ x: [0, 4, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  >
    <rect x="6" y="12" width="28" height="20" rx="4" stroke="white" strokeWidth="2" opacity="0.85" />
    <line x1="6" y1="20" x2="34" y2="20" stroke="white" strokeWidth="1.5" opacity="0.5" />
    <rect x="10" y="14" width="6" height="5" rx="1" stroke="white" strokeWidth="1.2" opacity="0.5" />
    <rect x="20" y="14" width="6" height="5" rx="1" stroke="white" strokeWidth="1.2" opacity="0.5" />
    <circle cx="13" cy="35" r="3" stroke="white" strokeWidth="1.8" />
    <circle cx="27" cy="35" r="3" stroke="white" strokeWidth="1.8" />
    <line x1="6" y1="35" x2="10" y2="35" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <line x1="16" y1="35" x2="24" y2="35" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <line x1="30" y1="35" x2="34" y2="35" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    {/* Speed lines */}
    <line x1="38" y1="18" x2="44" y2="18" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
    <line x1="40" y1="24" x2="46" y2="24" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    <line x1="38" y1="30" x2="44" y2="30" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
  </motion.svg>
);

/** Rising bars with star – scale pulse on star */
export const MobileChartIcon = () => (
  <svg width={S} height={S} viewBox="0 0 48 48" fill="none">
    <rect x="6" y="30" width="7" height="12" rx="2" stroke="white" strokeWidth="1.8" fill="white" fillOpacity="0.08" />
    <rect x="16" y="22" width="7" height="20" rx="2" stroke="white" strokeWidth="1.8" fill="white" fillOpacity="0.12" />
    <rect x="26" y="14" width="7" height="28" rx="2" stroke="white" strokeWidth="1.8" fill="white" fillOpacity="0.18" />
    <motion.g
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      style={{ originX: "40px", originY: "10px" }}
    >
      <path d="M40 4l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
    </motion.g>
    <path d="M9.5 28l10-6 10-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.4" />
  </svg>
);
