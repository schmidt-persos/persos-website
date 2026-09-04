import { motion } from "framer-motion";
import { useEffect, useState } from "react";
export const EuroArrowIllustration = ({ size = 110 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <defs>
      <linearGradient id="og" x1="0" y1="110" x2="110" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.18" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.10" />
      </linearGradient>
      <linearGradient id="og-stroke" x1="0" y1="110" x2="110" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    {/* Background circle */}
    <circle cx="55" cy="68" r="42" fill="url(#og)" />
    {/* Large € symbol */}
    <text
      x="14"
      y="96"
      fontSize="88"
      fontWeight="900"
      fill="url(#og-stroke)"
      fontFamily="Plus Jakarta Sans, sans-serif"
      opacity="0.85"
    >
      €
    </text>
    {/* Animated upward arrow */}
    <motion.g
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
    >
      <path
        d="M82 44V22M82 22l-9 9M82 22l9 9"
        stroke="url(#og-stroke)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.g>
  </svg>
);

/** SVG-native rotating hand – useState + rAF, 100% reliable */
const RotatingHand = ({
  x1, y1, x2, y2,
  stroke,
  strokeWidth,
  strokeLinecap,
  opacity,
  duration,
  initialAngle = 0,
}: {
  x1: number; y1: number; x2: number; y2: number;
  stroke: string;
  strokeWidth: number;
  strokeLinecap?: "round" | "butt" | "square";
  opacity?: number;
  duration: number;
  initialAngle?: number;
}) => {
  const [angle, setAngle] = useState(initialAngle);

  useEffect(() => {
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const deg = (initialAngle + (elapsed / duration) * 360) % 360;
      setAngle(deg);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, initialAngle]);

  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap ?? "round"}
      opacity={opacity ?? 1}
      transform={`rotate(${angle}, 65, 65)`}
    />
  );
};

/** 2. ClockIllustration – 24/7-Karte (Minutenzeiger rotiert kontinuierlich) */
export const ClockIllustration = ({ size = 130 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 130 130" fill="none">
    <defs>
      <linearGradient id="og-clock" x1="0" y1="130" x2="130" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.18" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.10" />
      </linearGradient>
      <linearGradient id="og-clock-stroke" x1="0" y1="130" x2="130" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>

    {/* Clock face */}
    <circle cx="65" cy="65" r="57" fill="url(#og-clock)" />
    <circle cx="65" cy="65" r="57" stroke="url(#og-clock-stroke)" strokeWidth="2.5" opacity="0.55" />

    {/* Hour tick marks – 12 positions */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
      const isMajor = i % 3 === 0;
      const r1 = 48;
      const r2 = isMajor ? 38 : 43;
      const rad = (deg - 90) * Math.PI / 180;
      return (
        <line
          key={deg}
          x1={65 + r1 * Math.cos(rad)}
          y1={65 + r1 * Math.sin(rad)}
          x2={65 + r2 * Math.cos(rad)}
          y2={65 + r2 * Math.sin(rad)}
          stroke="url(#og-clock-stroke)"
          strokeWidth={isMajor ? 3 : 1.5}
          strokeLinecap="round"
          opacity={isMajor ? 0.75 : 0.38}
        />
      );
    })}

    {/* Hour hand – static at 300° (10:00 position), SVG-native rotate */}
    <line
      x1="65" y1="65" x2="65" y2="34"
      stroke="url(#og-clock-stroke)"
      strokeWidth="4.5"
      strokeLinecap="round"
      transform="rotate(300, 65, 65)"
    />

    {/* Minute hand – continuously rotating, SVG-native via MotionValue */}
    <RotatingHand
      x1={65} y1={65} x2={65} y2={20}
      stroke="url(#og-clock-stroke)"
      strokeWidth={2.5}
      duration={8}
    />

    {/* Second hand – fast rotating, thin */}
    <RotatingHand
      x1={65} y1={70} x2={65} y2={16}
      stroke="hsl(27,96%,61%)"
      strokeWidth={1.5}
      opacity={0.65}
      duration={1.5}
    />

    {/* Center dot */}
    <circle cx="65" cy="65" r="4.5" fill="url(#og-clock-stroke)" />
    <circle cx="65" cy="65" r="2" fill="white" />

    {/* 24/7 text */}
    <text
      x="65" y="101"
      textAnchor="middle"
      fontSize="12"
      fontWeight="800"
      fill="url(#og-clock-stroke)"
      fontFamily="Plus Jakarta Sans, sans-serif"
      opacity="0.55"
    >24/7</text>
  </svg>
);

/** 3. CalendarIllustration – Urlaub-Karte */
export const CalendarIllustration = ({ size = 115 }: { size?: number }) => {
  const days = Array.from({ length: 35 }, (_, i) => i);
  const highlighted = [14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 28, 29, 30, 31];
  return (
    <svg width={size} height={size} viewBox="0 0 115 115" fill="none">
      <defs>
        <linearGradient id="og-cal" x1="0" y1="115" x2="115" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="og-cal-stroke" x1="0" y1="115" x2="115" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(27,96%,61%)" />
          <stop offset="100%" stopColor="hsl(25,95%,53%)" />
        </linearGradient>
      </defs>
      {/* Calendar body */}
      <rect x="8" y="18" width="99" height="89" rx="10" fill="url(#og-cal)" />
      <rect x="8" y="18" width="99" height="89" rx="10" stroke="url(#og-cal-stroke)" strokeWidth="2.5" opacity="0.5" />
      {/* Header bar */}
      <rect x="8" y="18" width="99" height="22" rx="10" fill="url(#og-cal-stroke)" opacity="0.18" />
      <rect x="8" y="29" width="99" height="11" fill="url(#og-cal-stroke)" opacity="0.18" />
      {/* Hooks */}
      <line x1="32" y1="8" x2="32" y2="24" stroke="url(#og-cal-stroke)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <line x1="83" y1="8" x2="83" y2="24" stroke="url(#og-cal-stroke)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* Month label */}
      <text x="57" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fill="url(#og-cal-stroke)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.8">URLAUB</text>
      {/* Day dots – 5 rows × 7 cols */}
      {days.map((i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const x = 18 + col * 13;
        const y = 54 + row * 11;
        const isHighlighted = highlighted.includes(i);
        return (
          <motion.circle
            key={i}
            cx={x} cy={y} r={isHighlighted ? 4.5 : 3}
            fill={isHighlighted ? "url(#og-cal-stroke)" : "url(#og-cal-stroke)"}
            opacity={isHighlighted ? 0.85 : 0.2}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: isHighlighted ? 0.85 : 0.2 }}
            transition={{ delay: i * 0.025, duration: 0.3, ease: "easeOut" }}
          />
        );
      })}
      {/* "32" display */}
      <text x="57" y="113" textAnchor="middle" fontSize="11" fontWeight="800" fill="url(#og-cal-stroke)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.55">32 Tage</text>
    </svg>
  );
};

/** 4. BusIllustration – Fahrtkosten-Karte */
export const BusIllustration = ({ size = 130 }: { size?: number }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 130 91" fill="none">
    <defs>
      <linearGradient id="og-bus" x1="0" y1="91" x2="130" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.15" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.08" />
      </linearGradient>
      <linearGradient id="og-bus-stroke" x1="0" y1="91" x2="130" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    {/* Speed lines (static, behind bus) */}
    {[20, 32, 44].map((y, i) => (
      <motion.line
        key={y}
        x1="2" y1={y} x2={20 - i * 4} y2={y}
        stroke="url(#og-bus-stroke)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
        animate={{ opacity: [0.15, 0.5, 0.15], x1: [0, -6, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
      />
    ))}
    {/* Bus body – animated slide */}
    <motion.g
      animate={{ x: [0, 6, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.8 }}
    >
      {/* Body */}
      <rect x="22" y="10" width="96" height="54" rx="10" fill="url(#og-bus)" />
      <rect x="22" y="10" width="96" height="54" rx="10" stroke="url(#og-bus-stroke)" strokeWidth="2.5" opacity="0.7" />
      {/* Front windshield */}
      <rect x="96" y="18" width="16" height="22" rx="4" fill="url(#og-bus-stroke)" opacity="0.25" />
      {/* Side windows */}
      {[30, 50, 70].map((x) => (
        <rect key={x} x={x} y="19" width="14" height="14" rx="3" fill="url(#og-bus-stroke)" opacity="0.2" />
      ))}
      {/* Undercarriage */}
      <rect x="26" y="60" width="88" height="6" rx="3" fill="url(#og-bus-stroke)" opacity="0.3" />
      {/* Wheels */}
      <circle cx="48" cy="74" r="11" fill="url(#og-bus)" stroke="url(#og-bus-stroke)" strokeWidth="2.5" opacity="0.8" />
      <circle cx="96" cy="74" r="11" fill="url(#og-bus)" stroke="url(#og-bus-stroke)" strokeWidth="2.5" opacity="0.8" />
      {/* Wheel rims */}
      <circle cx="48" cy="74" r="5" fill="url(#og-bus-stroke)" opacity="0.5" />
      <circle cx="96" cy="74" r="5" fill="url(#og-bus-stroke)" opacity="0.5" />
      {/* Headlight */}
      <circle cx="114" cy="38" r="4" fill="url(#og-bus-stroke)" opacity="0.6" />
      {/* Persos logo text on bus */}
      <text x="54" y="43" fontSize="8" fontWeight="700" fill="url(#og-bus-stroke)" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.5">PERSOS</text>
    </motion.g>
  </svg>
);

/** 5. ChartIllustration – Karriere-Karte (Balken wachsen beim Enter) */
export const ChartIllustration = ({ size = 110 }: { size?: number }) => {
  const bars = [
    { x: 12, height: 28, delay: 0 },
    { x: 34, height: 44, delay: 0.1 },
    { x: 56, height: 36, delay: 0.2 },
    { x: 78, height: 58, delay: 0.3 },
    { x: 100, height: 72, delay: 0.4 },
  ];
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 122 100" fill="none">
      <defs>
        <linearGradient id="og-chart" x1="0" y1="100" x2="122" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="og-chart-bar" x1="0" y1="100" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="og-chart-stroke" x1="0" y1="100" x2="122" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(27,96%,61%)" />
          <stop offset="100%" stopColor="hsl(25,95%,53%)" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[20, 40, 60, 80].map((y) => (
        <line key={y} x1="8" y1={y} x2="114" y2={y} stroke="url(#og-chart-stroke)" strokeWidth="0.5" opacity="0.15" />
      ))}
      {/* Bars */}
      {bars.map((bar) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          y={100 - bar.height}
          width="16"
          height={bar.height}
          rx="4"
          fill="url(#og-chart-bar)"
          initial={{ scaleY: 0, originY: 1 }}
          animate={{
            scaleY: [0, 1, 0.85, 1],
          }}
          style={{ transformOrigin: `${bar.x + 8}px 100px` }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 1.5,
            delay: bar.delay,
            ease: "easeOut",
          }}
        />
      ))}
      {/* Trend arrow */}
      <motion.path
        d="M12 78 L34 62 L56 70 L78 48 L100 32 L114 20"
        stroke="url(#og-chart-stroke)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
      />
      {/* Arrow tip */}
      <motion.path
        d="M108 14 L114 20 L106 22"
        stroke="url(#og-chart-stroke)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.6"
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
};

/** 6. LocationPinIllustration – Flexibilität-Karte (Ping-Effekt) */
export const LocationPinIllustration = ({ size = 110 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <defs>
      <linearGradient id="og-loc" x1="0" y1="110" x2="110" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.14" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.07" />
      </linearGradient>
      <linearGradient id="og-loc-stroke" x1="0" y1="110" x2="110" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    {/* Map background */}
    <circle cx="55" cy="60" r="46" fill="url(#og-loc)" />
    {/* Map grid lines */}
    {[30, 45, 60, 75].map((y) => (
      <line key={`h${y}`} x1="12" y1={y} x2="98" y2={y} stroke="url(#og-loc-stroke)" strokeWidth="0.5" opacity="0.15" />
    ))}
    {[25, 40, 55, 70, 85].map((x) => (
      <line key={`v${x}`} x1={x} y1="17" x2={x} y2="103" stroke="url(#og-loc-stroke)" strokeWidth="0.5" opacity="0.15" />
    ))}
    {/* Secondary pins */}
    <circle cx="30" cy="72" r="5" fill="url(#og-loc-stroke)" opacity="0.25" />
    <path d="M30 67 C30 63 27 61 27 58 a3 3 0 0 1 6 0 c0 3 -3 5 -3 9z" fill="url(#og-loc-stroke)" opacity="0.3" />
    <circle cx="80" cy="48" r="5" fill="url(#og-loc-stroke)" opacity="0.25" />
    <path d="M80 43 C80 39 77 37 77 34 a3 3 0 0 1 6 0 c0 3 -3 5 -3 9z" fill="url(#og-loc-stroke)" opacity="0.3" />
    {/* Ping rings on main pin */}
    <motion.circle
      cx="55" cy="62" r="12"
      stroke="url(#og-loc-stroke)"
      strokeWidth="2"
      fill="none"
      opacity="0.4"
      animate={{ r: [12, 24], opacity: [0.5, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
    />
    <motion.circle
      cx="55" cy="62" r="8"
      stroke="url(#og-loc-stroke)"
      strokeWidth="1.5"
      fill="none"
      opacity="0.3"
      animate={{ r: [8, 20], opacity: [0.4, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
    />
    {/* Main pin */}
    <path
      d="M55 26 C55 18 43 14 43 26 C43 38 55 50 55 50 C55 50 67 38 67 26 C67 14 55 18 55 26z"
      fill="url(#og-loc-stroke)"
      opacity="0.85"
    />
    <circle cx="55" cy="26" r="6" fill="white" opacity="0.7" />
    {/* Shadow ellipse */}
    <ellipse cx="55" cy="54" rx="8" ry="3" fill="url(#og-loc-stroke)" opacity="0.2" />
  </svg>
);

// ─── NEW: Prozess-Step Illustrations (56px, Sky-Gradient) ──────────────────────

/** FormIconIllustration – ProcessSection Step 1 "Bewerbung" */
export const FormIconIllustration = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <defs>
      <linearGradient id="form-sky" x1="0" y1="56" x2="56" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
      <linearGradient id="form-sky-fill" x1="0" y1="56" x2="56" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" stopOpacity="0.10" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    <rect x="10" y="8" width="36" height="40" rx="4" fill="url(#form-sky-fill)" stroke="url(#form-sky)" strokeWidth="2" opacity="0.85" />
    <rect x="20" y="4" width="16" height="8" rx="3" fill="url(#form-sky-fill)" stroke="url(#form-sky)" strokeWidth="1.8" opacity="0.7" />
    <line x1="16" y1="22" x2="40" y2="22" stroke="url(#form-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
    <line x1="16" y1="29" x2="40" y2="29" stroke="url(#form-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.20" />
    <line x1="16" y1="36" x2="36" y2="36" stroke="url(#form-sky)" strokeWidth="1.5" strokeLinecap="round" opacity="0.15" />
    <motion.line
      x1="16" y1="22" x2="40" y2="22"
      stroke="url(#form-sky)"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut", times: [0, 0.4, 0.7, 1] }}
    />
    <motion.circle
      cx="16" cy="22" r="2.5"
      fill="url(#form-sky)"
      animate={{ cx: [16, 40, 40, 16] }}
      transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut", times: [0, 0.4, 0.7, 1] }}
    />
  </svg>
);

/** HandshakeIconIllustration – ProcessSection Step 2 "Persönliches Gespräch" */
export const HandshakeIconIllustration = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <defs>
      <linearGradient id="hs-sky" x1="0" y1="56" x2="56" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
      <linearGradient id="hs-fill" x1="0" y1="56" x2="56" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" stopOpacity="0.10" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    <path d="M30 28 L44 22 L46 25 L32 32Z" fill="url(#hs-fill)" stroke="url(#hs-sky)" strokeWidth="1.8" strokeLinejoin="round" opacity="0.85" />
    <path d="M30 28 L44 32 L46 29 L32 24Z" fill="url(#hs-fill)" stroke="url(#hs-sky)" strokeWidth="1.8" strokeLinejoin="round" opacity="0.65" />
    <motion.g
      animate={{ x: [0, 3, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.5 }}
    >
      <path d="M26 28 L12 22 L10 25 L24 32Z" fill="url(#hs-fill)" stroke="url(#hs-sky)" strokeWidth="1.8" strokeLinejoin="round" opacity="0.85" />
      <path d="M26 28 L12 32 L10 29 L24 24Z" fill="url(#hs-fill)" stroke="url(#hs-sky)" strokeWidth="1.8" strokeLinejoin="round" opacity="0.65" />
    </motion.g>
    <circle cx="28" cy="28" r="5" fill="url(#hs-fill)" stroke="url(#hs-sky)" strokeWidth="2" opacity="0.9" />
    <motion.path
      d="M28 27 C28 25.5 26 24 25 25.5 C24 27 26.5 29.5 28 31 C29.5 29.5 32 27 31 25.5 C30 24 28 25.5 28 27Z"
      fill="url(#hs-sky)"
      opacity="0.9"
      animate={{ scale: [1, 1.3, 1] }}
      style={{ transformOrigin: "28px 28px" }}
      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.5 }}
    />
  </svg>
);

/** RocketLaunchIllustration – ProcessSection Step 3 "Einsatz starten" */
export const RocketLaunchIllustration = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <defs>
      <linearGradient id="rl-og" x1="0" y1="56" x2="56" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
      <linearGradient id="rl-og-fill" x1="0" y1="56" x2="56" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.12" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.07" />
      </linearGradient>
    </defs>
    <motion.g
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.8 }}
    >
      <rect x="14" y="20" width="28" height="22" rx="5" fill="url(#rl-og-fill)" stroke="url(#rl-og)" strokeWidth="2.2" opacity="0.9" />
      <path d="M21 20 L21 16 Q21 13 25 13 L31 13 Q35 13 35 16 L35 20" stroke="url(#rl-og)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.75" />
      <line x1="28" y1="26" x2="28" y2="36" stroke="url(#rl-og)" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1="23" y1="31" x2="33" y2="31" stroke="url(#rl-og)" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M22 42 L20 50 L28 46 L36 50 L34 42" fill="url(#rl-og)" opacity="0.3" />
    </motion.g>
    {[38, 44, 50].map((y, i) => (
      <motion.line
        key={y}
        x1="8" y1={y} x2={16 - i * 2} y2={y}
        stroke="url(#rl-og)"
        strokeWidth="1.5"
        strokeLinecap="round"
        animate={{ opacity: [0, 0.5, 0], x1: [12, 4, 12] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.15, repeatDelay: 0.8 }}
      />
    ))}
  </svg>
);

/** MoneyGrowthIllustration – GehaltRechner Section (100px, rechte Seite) */
export const MoneyGrowthIllustration = ({ size = 100 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <defs>
      <linearGradient id="mg-og" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
      <linearGradient id="mg-og-fill" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.15" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.08" />
      </linearGradient>
    </defs>
    {/* Münze 1 (unterste) */}
    <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0 }}>
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
        <ellipse cx="38" cy="78" rx="22" ry="8" fill="url(#mg-og-fill)" stroke="url(#mg-og)" strokeWidth="2" opacity="0.7" />
        <rect x="16" y="70" width="44" height="8" rx="0" fill="url(#mg-og-fill)" />
        <ellipse cx="38" cy="70" rx="22" ry="8" fill="url(#mg-og-fill)" stroke="url(#mg-og)" strokeWidth="2" opacity="0.9" />
        <text x="38" y="74" textAnchor="middle" fontSize="10" fontWeight="800" fill="url(#mg-og)" fontFamily="Plus Jakarta Sans,sans-serif">€</text>
      </motion.g>
    </motion.g>
    {/* Münze 2 (mittlere) */}
    <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}>
        <ellipse cx="38" cy="62" rx="22" ry="8" fill="url(#mg-og-fill)" stroke="url(#mg-og)" strokeWidth="2" opacity="0.7" />
        <rect x="16" y="54" width="44" height="8" rx="0" fill="url(#mg-og-fill)" />
        <ellipse cx="38" cy="54" rx="22" ry="8" fill="url(#mg-og-fill)" stroke="url(#mg-og)" strokeWidth="2" opacity="0.9" />
        <text x="38" y="58" textAnchor="middle" fontSize="10" fontWeight="800" fill="url(#mg-og)" fontFamily="Plus Jakarta Sans,sans-serif">€</text>
      </motion.g>
    </motion.g>
    {/* Münze 3 (oberste) */}
    <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0 }}>
        <ellipse cx="38" cy="46" rx="22" ry="8" fill="url(#mg-og-fill)" stroke="url(#mg-og)" strokeWidth="2" opacity="0.7" />
        <rect x="16" y="38" width="44" height="8" rx="0" fill="url(#mg-og-fill)" />
        <ellipse cx="38" cy="38" rx="22" ry="8" fill="url(#mg-og-fill)" stroke="url(#mg-og)" strokeWidth="2" opacity="0.9" />
        <text x="38" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="url(#mg-og)" fontFamily="Plus Jakarta Sans,sans-serif">€</text>
      </motion.g>
    </motion.g>
    <motion.path
      d="M62 60 L72 48 L82 38"
      stroke="url(#mg-og)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
    />
    <motion.path
      d="M76 34 L82 38 L78 44"
      stroke="url(#mg-og)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.8 }}
      transition={{ duration: 0.3, delay: 1.8 }}
    />
  </svg>
);

/** NurseHeartIllustration – StatsSection "500+ Fachkräfte" */
export const NurseHeartIllustration = ({ size = 80 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <defs>
      <linearGradient id="nh-og" x1="0" y1="80" x2="80" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
      <linearGradient id="nh-fill" x1="0" y1="80" x2="80" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" stopOpacity="0.10" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="20" r="12" fill="url(#nh-fill)" stroke="url(#nh-og)" strokeWidth="2" opacity="0.75" />
    <path d="M20 70 C20 50 60 50 60 70" fill="url(#nh-fill)" stroke="url(#nh-og)" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
    <path d="M32 52 Q32 60 40 62 Q48 60 48 52" stroke="url(#nh-og)" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.5" />
    <motion.path
      d="M6 40 L18 40 L22 30 L26 50 L30 35 L34 40 L74 40"
      stroke="url(#nh-og)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: [0, 1], opacity: [0, 0.9] }}
      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
    />
  </svg>
);

/** SpeedClockIllustration – StatsSection "<48h Besetzungszeit" */
export const SpeedClockIllustration = ({ size = 80 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <defs>
      <linearGradient id="sc-sky" x1="0" y1="80" x2="80" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" />
      </linearGradient>
      <linearGradient id="sc-fill" x1="0" y1="80" x2="80" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(198,93%,60%)" stopOpacity="0.10" />
        <stop offset="100%" stopColor="hsl(217,91%,60%)" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    <circle cx="34" cy="40" r="28" fill="url(#sc-fill)" stroke="url(#sc-sky)" strokeWidth="2.5" opacity="0.8" />
    <line x1="34" y1="40" x2="34" y2="18" stroke="url(#sc-sky)" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
    <motion.line
      x1="34" y1="40" x2="50" y2="30"
      stroke="url(#sc-sky)" strokeWidth="2" strokeLinecap="round" opacity="0.9"
      style={{ transformOrigin: "34px 40px" }}
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    />
    <circle cx="34" cy="40" r="3" fill="url(#sc-sky)" />
    <motion.path
      d="M64 20 L58 38 L64 38 L58 60 L74 36 L66 36 L72 20Z"
      fill="url(#sc-sky)" opacity="0.85"
      style={{ transformOrigin: "66px 40px" }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    />
  </svg>
);

// ─── DEKORATIVE ILLUSTRATIONEN FÜR BEWERTUNGSSEKTION ─────────────────────────
// Alle statisch, keine motion.* Animationen, alle Flächen solid gefüllt

/** MedicalHeartIllustration – Pflegerin mit orangem Herz (links oben) */
export const MedicalHeartIllustration = ({ className }: { className?: string }) => (
  <svg width="200" height="240" viewBox="0 0 200 240" fill="none" className={className}>
    <ellipse cx="100" cy="140" rx="88" ry="90" fill="hsl(198,93%,60%)" fillOpacity="0.13" />
    <ellipse cx="100" cy="130" rx="70" ry="72" fill="hsl(198,93%,60%)" fillOpacity="0.08" />
    <ellipse cx="100" cy="52" rx="30" ry="28" fill="#2D2016" />
    <path d="M70 52 C68 40 72 28 100 26 C128 28 132 40 130 52 Z" fill="#2D2016" />
    <ellipse cx="100" cy="24" rx="12" ry="10" fill="#2D2016" />
    <rect x="94" y="18" width="12" height="22" rx="6" fill="#3D2C1A" />
    <ellipse cx="100" cy="62" rx="26" ry="28" fill="#F5C9A0" />
    <ellipse cx="74" cy="65" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="126" cy="65" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="90" cy="60" rx="3.5" ry="4" fill="#1A1A1A" />
    <ellipse cx="110" cy="60" rx="3.5" ry="4" fill="#1A1A1A" />
    <circle cx="91.5" cy="58.5" r="1" fill="white" />
    <circle cx="111.5" cy="58.5" r="1" fill="white" />
    <path d="M98 68 Q100 71 102 68" stroke="#C48060" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M92 74 Q100 80 108 74" stroke="#C45E3E" strokeWidth="2" strokeLinecap="round" fill="none" />
    <ellipse cx="84" cy="72" rx="7" ry="4" fill="#F0A080" fillOpacity="0.35" />
    <ellipse cx="116" cy="72" rx="7" ry="4" fill="#F0A080" fillOpacity="0.35" />
    <rect x="92" y="88" width="16" height="16" rx="4" fill="#F5C9A0" />
    <path d="M55 110 L60 230 L140 230 L145 110 C135 104 120 100 100 100 C80 100 65 104 55 110Z" fill="white" />
    <path d="M55 110 L60 230 L140 230 L145 110 C135 104 120 100 100 100 C80 100 65 104 55 110Z" stroke="hsl(198,93%,75%)" strokeWidth="1.5" fill="none" />
    <path d="M80 102 L100 118 L120 102 C115 99 108 97 100 97 C92 97 85 99 80 102Z" fill="hsl(198,93%,72%)" />
    <path d="M55 110 L35 150 L55 155 L65 125Z" fill="white" stroke="hsl(198,93%,75%)" strokeWidth="1.5" />
    <path d="M145 110 L165 150 L145 155 L135 125Z" fill="white" stroke="hsl(198,93%,75%)" strokeWidth="1.5" />
    <ellipse cx="48" cy="160" rx="12" ry="9" fill="#F5C9A0" />
    <path d="M38 156 Q36 148 40 146 Q44 144 46 150" fill="#F5C9A0" />
    <path d="M42 155 Q40 146 44 145 Q48 144 48 151" fill="#F5C9A0" />
    <path d="M46 154 Q45 145 49 145 Q53 145 52 152" fill="#F5C9A0" />
    <ellipse cx="152" cy="160" rx="12" ry="9" fill="#F5C9A0" />
    <path d="M162 156 Q164 148 160 146 Q156 144 154 150" fill="#F5C9A0" />
    <path d="M158 155 Q160 146 156 145 Q152 144 152 151" fill="#F5C9A0" />
    <path d="M154 154 Q155 145 151 145 Q147 145 148 152" fill="#F5C9A0" />
    <path d="M100 182 C82 168 64 152 64 136 C64 124 72 116 82 116 C90 116 97 121 100 127 C103 121 110 116 118 116 C128 116 136 124 136 136 C136 152 118 168 100 182Z" fill="hsl(27,96%,61%)" />
    <path d="M76 124 C73 128 72 134 74 140" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
    <rect x="86" y="140" width="28" height="14" rx="3" fill="hsl(27,96%,61%)" />
    <rect x="89" y="144" width="22" height="2" rx="1" fill="white" fillOpacity="0.8" />
    <rect x="89" y="149" width="16" height="2" rx="1" fill="white" fillOpacity="0.6" />
  </svg>
);

/** DoctorIllustration – Arzt mit Klemmbrett und Stethoskop (rechts oben) */
export const DoctorIllustration = ({ className }: { className?: string }) => (
  <svg width="200" height="240" viewBox="0 0 200 240" fill="none" className={className}>
    <ellipse cx="100" cy="140" rx="88" ry="90" fill="hsl(27,96%,61%)" fillOpacity="0.10" />
    <ellipse cx="100" cy="50" rx="30" ry="25" fill="#2D2016" />
    <path d="M70 55 C68 42 74 30 100 28 C126 30 132 42 130 55 Z" fill="#2D2016" />
    <ellipse cx="100" cy="63" rx="26" ry="28" fill="#F5C9A0" />
    <ellipse cx="74" cy="66" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="126" cy="66" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="90" cy="60" rx="3.5" ry="4" fill="#1A1A1A" />
    <ellipse cx="110" cy="60" rx="3.5" ry="4" fill="#1A1A1A" />
    <circle cx="91.5" cy="58.5" r="1" fill="white" />
    <circle cx="111.5" cy="58.5" r="1" fill="white" />
    <path d="M98 68 Q100 71 102 68" stroke="#C48060" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M93 75 Q100 80 107 75" stroke="#C45E3E" strokeWidth="2" strokeLinecap="round" fill="none" />
    <ellipse cx="85" cy="72" rx="6" ry="3.5" fill="#F0A080" fillOpacity="0.35" />
    <ellipse cx="115" cy="72" rx="6" ry="3.5" fill="#F0A080" fillOpacity="0.35" />
    <rect x="92" y="89" width="16" height="14" rx="4" fill="#F5C9A0" />
    <path d="M55 112 L60 230 L140 230 L145 112 C135 106 120 102 100 102 C80 102 65 106 55 112Z" fill="hsl(204,80%,88%)" />
    <path d="M55 112 L60 230 L140 230 L145 112 C135 106 120 102 100 102 C80 102 65 106 55 112Z" stroke="hsl(204,80%,72%)" strokeWidth="1.5" fill="none" />
    <path d="M82 103 L100 120 L118 103 C113 100 107 98 100 98 C93 98 87 100 82 103Z" fill="white" />
    <path d="M85 108 C80 112 76 120 76 130 C76 140 82 146 90 150" stroke="hsl(198,93%,55%)" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M115 108 C120 112 124 120 124 130 C124 140 118 146 110 150" stroke="hsl(198,93%,55%)" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M90 150 C94 154 106 154 110 150" stroke="hsl(198,93%,55%)" strokeWidth="4" strokeLinecap="round" fill="none" />
    <circle cx="100" cy="155" r="7" fill="hsl(198,93%,55%)" />
    <circle cx="100" cy="155" r="4" fill="hsl(198,93%,75%)" />
    <circle cx="84" cy="106" r="4" fill="hsl(198,93%,55%)" />
    <circle cx="116" cy="106" r="4" fill="hsl(198,93%,55%)" />
    <path d="M55 112 L34 155 L54 160 L66 128Z" fill="hsl(204,80%,88%)" stroke="hsl(204,80%,72%)" strokeWidth="1.5" />
    <path d="M145 112 L162 148 L148 158 L136 128Z" fill="hsl(204,80%,88%)" stroke="hsl(204,80%,72%)" strokeWidth="1.5" />
    <ellipse cx="155" cy="162" rx="10" ry="8" fill="#F5C9A0" />
    <rect x="134" y="148" width="36" height="48" rx="5" fill="hsl(27,96%,61%)" />
    <rect x="134" y="148" width="36" height="48" rx="5" stroke="hsl(25,95%,50%)" strokeWidth="1" fill="none" />
    <rect x="145" y="143" width="14" height="10" rx="4" fill="hsl(198,93%,60%)" />
    <rect x="148" y="141" width="8" height="5" rx="2" fill="hsl(198,93%,50%)" />
    <rect x="140" y="162" width="24" height="2.5" rx="1.2" fill="white" fillOpacity="0.85" />
    <rect x="140" y="169" width="24" height="2.5" rx="1.2" fill="white" fillOpacity="0.85" />
    <rect x="140" y="176" width="18" height="2.5" rx="1.2" fill="white" fillOpacity="0.65" />
    <rect x="140" y="183" width="14" height="2.5" rx="1.2" fill="white" fillOpacity="0.50" />
    <path d="M140 158 L143 162 L150 153" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="44" cy="162" rx="10" ry="8" fill="#F5C9A0" />
  </svg>
);

/** StethoscopeIllustration – Pflegerin lächelnd, Daumen hoch (links unten) */
export const StethoscopeIllustration = ({ className }: { className?: string }) => (
  <svg width="200" height="240" viewBox="0 0 200 240" fill="none" className={className}>
    <ellipse cx="100" cy="140" rx="88" ry="90" fill="hsl(198,93%,60%)" fillOpacity="0.10" />
    <ellipse cx="100" cy="50" rx="30" ry="26" fill="#2D2016" />
    <path d="M70 56 C68 42 74 28 100 26 C126 28 132 42 130 56 Z" fill="#2D2016" />
    <ellipse cx="100" cy="38" rx="32" ry="8" fill="none" stroke="hsl(27,96%,61%)" strokeWidth="5" />
    <ellipse cx="128" cy="42" rx="9" ry="7" fill="#3D2C1A" />
    <ellipse cx="100" cy="65" rx="26" ry="28" fill="#F5C9A0" />
    <ellipse cx="74" cy="67" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="126" cy="67" rx="5" ry="7" fill="#F0BC90" />
    <path d="M86 60 Q90 57 94 60" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <ellipse cx="90" cy="61.5" rx="3" ry="2" fill="#1A1A1A" />
    <path d="M106 60 Q110 57 114 60" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <ellipse cx="110" cy="61.5" rx="3" ry="2" fill="#1A1A1A" />
    <circle cx="91" cy="60.5" r="1" fill="white" />
    <circle cx="111" cy="60.5" r="1" fill="white" />
    <path d="M98 69 Q100 72 102 69" stroke="#C48060" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M88 76 Q100 86 112 76" stroke="#C45E3E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M89 77 Q100 85 111 77 Q100 83 89 77Z" fill="white" fillOpacity="0.7" />
    <ellipse cx="83" cy="74" rx="8" ry="5" fill="#F0A080" fillOpacity="0.45" />
    <ellipse cx="117" cy="74" rx="8" ry="5" fill="#F0A080" fillOpacity="0.45" />
    <rect x="92" y="91" width="16" height="14" rx="4" fill="#F5C9A0" />
    <path d="M55 113 L60 230 L140 230 L145 113 C135 107 120 103 100 103 C80 103 65 107 55 113Z" fill="white" />
    <path d="M55 113 L60 230 L140 230 L145 113 C135 107 120 103 100 103 C80 103 65 107 55 113Z" stroke="hsl(198,93%,80%)" strokeWidth="1.5" fill="none" />
    <path d="M82 104 L100 122 L118 104 C113 101 107 99 100 99 C93 99 87 101 82 104Z" fill="hsl(198,93%,88%)" />
    <rect x="93" y="130" width="14" height="34" rx="3" fill="hsl(27,96%,61%)" />
    <rect x="84" y="139" width="32" height="14" rx="3" fill="hsl(27,96%,61%)" />
    <rect x="60" y="140" width="26" height="14" rx="3" fill="hsl(27,96%,61%)" />
    <rect x="63" y="144" width="20" height="2" rx="1" fill="white" fillOpacity="0.85" />
    <rect x="63" y="149" width="14" height="2" rx="1" fill="white" fillOpacity="0.6" />
    <path d="M55 113 L34 155 L54 162 L66 128Z" fill="white" stroke="hsl(198,93%,80%)" strokeWidth="1.5" />
    <path d="M145 113 L166 155 L146 162 L134 128Z" fill="white" stroke="hsl(198,93%,80%)" strokeWidth="1.5" />
    <ellipse cx="42" cy="164" rx="12" ry="10" fill="#F5C9A0" />
    <path d="M36 162 C32 158 32 148 38 146 C42 144 46 148 44 154" fill="#F5C9A0" stroke="#E8B48A" strokeWidth="1" />
    <path d="M36 162 C34 170 38 176 46 174 C52 172 54 166 50 162Z" fill="#F5C9A0" stroke="#E8B48A" strokeWidth="1" />
    <path d="M32 158 C29 154 30 144 36 142 C40 140 46 144 44 152" stroke="hsl(198,93%,60%)" strokeWidth="1.5" fill="none" />
    <ellipse cx="158" cy="164" rx="12" ry="10" fill="#F5C9A0" />
  </svg>
);

/** NurseTabletIllustration – Pflegerin mit Tablet (rechts unten) */
export const NurseTabletIllustration = ({ className }: { className?: string }) => (
  <svg width="200" height="240" viewBox="0 0 200 240" fill="none" className={className}>
    <ellipse cx="100" cy="140" rx="88" ry="90" fill="hsl(195,60%,75%)" fillOpacity="0.12" />
    <ellipse cx="100" cy="50" rx="30" ry="26" fill="#2D2016" />
    <path d="M70 56 C68 42 74 28 100 26 C126 28 132 42 130 56 Z" fill="#2D2016" />
    <ellipse cx="100" cy="24" rx="11" ry="9" fill="#3D2C1A" />
    <ellipse cx="100" cy="64" rx="26" ry="28" fill="#F5C9A0" />
    <ellipse cx="74" cy="66" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="126" cy="66" rx="5" ry="7" fill="#F0BC90" />
    <ellipse cx="90" cy="62" rx="3.5" ry="3.5" fill="#1A1A1A" />
    <ellipse cx="110" cy="62" rx="3.5" ry="3.5" fill="#1A1A1A" />
    <circle cx="91.5" cy="61" r="1" fill="white" />
    <circle cx="111.5" cy="61" r="1" fill="white" />
    <path d="M98 69 Q100 72 102 69" stroke="#C48060" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M92 75 Q100 82 108 75" stroke="#C45E3E" strokeWidth="2" strokeLinecap="round" fill="none" />
    <ellipse cx="84" cy="73" rx="7" ry="4" fill="#F0A080" fillOpacity="0.35" />
    <ellipse cx="116" cy="73" rx="7" ry="4" fill="#F0A080" fillOpacity="0.35" />
    <rect x="92" y="90" width="16" height="14" rx="4" fill="#F5C9A0" />
    <path d="M55 112 L60 230 L140 230 L145 112 C135 106 120 102 100 102 C80 102 65 106 55 112Z" fill="hsl(195,60%,75%)" />
    <path d="M55 112 L60 230 L140 230 L145 112 C135 106 120 102 100 102 C80 102 65 106 55 112Z" stroke="hsl(195,60%,58%)" strokeWidth="1.5" fill="none" />
    <path d="M82 103 L100 120 L118 103 C113 100 107 98 100 98 C93 98 87 100 82 103Z" fill="hsl(195,60%,60%)" />
    <path d="M55 112 L34 155 L54 162 L66 128Z" fill="hsl(195,60%,75%)" stroke="hsl(195,60%,58%)" strokeWidth="1.5" />
    <path d="M145 112 L164 150 L148 160 L136 128Z" fill="hsl(195,60%,75%)" stroke="hsl(195,60%,58%)" strokeWidth="1.5" />
    <ellipse cx="44" cy="163" rx="10" ry="8" fill="#F5C9A0" />
    <ellipse cx="156" cy="155" rx="10" ry="8" fill="#F5C9A0" />
    <rect x="124" y="130" width="44" height="60" rx="6" fill="#1E2D3D" />
    <rect x="124" y="130" width="44" height="60" rx="6" stroke="hsl(198,93%,60%)" strokeWidth="1.5" fill="none" />
    <rect x="128" y="134" width="36" height="50" rx="4" fill="hsl(204,80%,22%)" />
    <rect x="138" y="186" width="16" height="2" rx="1" fill="hsl(198,93%,60%)" fillOpacity="0.6" />
    <polyline points="130,160 134,160 137,150 140,170 143,154 146,160 150,160 153,160 156,156 160,164" stroke="hsl(27,96%,61%)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <rect x="130" y="138" width="28" height="2" rx="1" fill="hsl(198,93%,72%)" fillOpacity="0.6" />
    <rect x="130" y="143" width="20" height="2" rx="1" fill="hsl(198,93%,72%)" fillOpacity="0.4" />
    <circle cx="146" cy="132" r="2" fill="hsl(198,93%,40%)" />
  </svg>
);

/* ── Stats Icons (40px, TrustIcon-Stil) ── */

/** StatsNurseIcon – Pflegeperson mit EKG + Herz (Orange) */
