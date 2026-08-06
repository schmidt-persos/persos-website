import { useState, useEffect, useRef } from "react";

export interface HeroSlide {
  /** Fallback-URL (größte Variante) */
  src: string;
  /** Responsive Kandidaten, in Astro via getImage() erzeugt */
  srcSet?: string;
  alt: string;
}

interface HeroBackgroundProps {
  slides: HeroSlide[];
}

const INTERVAL = 5000;

// Full-bleed Hintergrund: der Browser darf immer die volle Viewport-Breite annehmen.
const SIZES = "100vw";

const HeroBackground = ({ slides }: HeroBackgroundProps) => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (slides.length < 2) return;
    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [slides.length]);

  const first = slides[0];

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ── Mobile: festes Bild, bewusst DIESELBE URL wie Slide 0 ──
          Früher lag hier /hero-mobile.webp — eine byte-identische Kopie von
          krankenschwester.webp unter zweitem Namen. Ergebnis: derselbe Inhalt
          wurde auf Mobile zweimal geladen (~140 KB). Eine URL = ein Download. */}
      <div className="absolute inset-0 md:hidden">
        <img
          src={first.src}
          srcSet={first.srcSet}
          sizes={SIZES}
          alt={first.alt}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "35% top" }}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
      </div>

      {/* ── Desktop: Slideshow mit beiden echten Fotos ── */}
      <div className="absolute inset-0 hidden md:block">
        {slides.map((slide, i) => (
          <div
            key={`slide-${i}`}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <img
              src={slide.src}
              srcSet={slide.srcSet}
              sizes={SIZES}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${i === current ? "scale-105" : "scale-100"}`}
              style={{ objectPosition: "center center", willChange: "transform" }}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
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
