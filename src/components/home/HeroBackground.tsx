import { useState, useEffect, useRef } from "react";
import { imgSrc } from "@/lib/imageHelper";

import krankenschwester from "@/assets/krankenschwester.webp";
import krankenschwesterOp from "@/assets/krankenschwester-1.webp";

const SLIDES = [
  { src: krankenschwester, alt: "Pflegefachkraft mit Stethoskop" },
  { src: krankenschwesterOp, alt: "Krankenschwester im OP-Bereich" },
];

const INTERVAL = 5000;

const HeroBackground = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % SLIDES.length);
    }, INTERVAL);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ── Mobile: Festes Bild (blonde Frau, perfekt geframet) ── */}
      <div className="absolute inset-0 md:hidden">
        <img
          src={imgSrc(krankenschwester)}
          alt="Pflegefachkraft"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "35% center" }}
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* ── Desktop: Slideshow mit beiden echten Fotos ── */}
      <div className="absolute inset-0 hidden md:block">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <img
              src={imgSrc(slide.src as any)}
              alt={slide.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                transform: `scale(${i === current ? 1.05 : 1})`,
                transition: "transform 6s ease-out",
                willChange: "transform",
                objectPosition: "center center",
              }}
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* ── Overlay: stärker auf Mobile für Lesbarkeit ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/65 to-slate-900/40 md:from-slate-900/75 md:via-slate-900/55 md:to-slate-900/45" />

      
    </div>
  );
};

export default HeroBackground;
