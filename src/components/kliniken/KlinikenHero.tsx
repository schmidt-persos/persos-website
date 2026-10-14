import { useState, useEffect, useRef } from "react";
import krankenhausModern from "@/assets/extern/krankenhaus-modern.jpg";
import beratungsgespraech from "@/assets/extern/beratungsgespraech.jpg";
import pflegeteamArbeit from "@/assets/extern/pflegeteam-bei-der-arbeit.jpg";
import pflegeteamEinsatz from "@/assets/extern/pflegeteam-im-einsatz.jpg";
import { ArrowRight, Star } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";

const SLIDES = [
  { src: krankenhausModern.src, alt: "Modernes Krankenhaus" },
  { src: beratungsgespraech.src, alt: "Geschäftliches Beratungsgespräch" },
  { src: pflegeteamArbeit.src, alt: "Pflegeteam bei der Arbeit" },
  { src: pflegeteamEinsatz.src, alt: "Professionelle Pflege" },
];

const INTERVAL = 5000;

const KlinikenHero = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % SLIDES.length);
    }, INTERVAL);
    return () => clearInterval(timerRef.current);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Slideshow Background */}
      <div className="absolute inset-0 overflow-hidden">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                transform: `scale(${i === current ? 1.05 : 1})`,
                transition: "transform 6s ease-out",
                willChange: "transform",
              }}
              loading={i === 0 ? "eager" : "lazy"}
              {...(i === 0 ? { fetchPriority: "high" as const } : {})}
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/65 to-slate-900/40" />
        
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16 lg:pt-0 lg:pb-0">
        <div className="flex items-center gap-8 lg:gap-16">
          {/* Left: Text */}
          <div className="flex-1 max-w-3xl">
            <AnimatedSection>
              <SectionLabel hell>Für Kliniken & Einrichtungen</SectionLabel>
              <h1 className="font-heading font-extrabold text-[38px] md:text-[52px] lg:text-[64px] leading-[1.15] tracking-[-0.03em] text-white mb-5">
                Ihr Personal.{" "}
                <br />
                <span className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-transparent">
                  Unsere Lösung.
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={150}>
              <p className="font-heading font-medium text-xl md:text-[22px] text-white/90 mb-4">
                Schnell. Zuverlässig. Passgenau.
              </p>
              <p className="text-[17px] text-white/70 max-w-[520px] leading-relaxed mb-8">
                Qualifizierte Pflegefachkräfte und Hilfskräfte für Ihre Einrichtung – ob Arbeitnehmerüberlassung, Direktvermittlung oder Team-Coaching. 24/7 erreichbar, Besetzung i.d.R. taggleich bzw. innerhalb 48h im Rahmen der Arbeitnehmerüberlassung.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <GradientButton variant="accent" onClick={() => scrollTo("anfrage")}>
                  Kostenlose Beratung <ArrowRight className="w-4 h-4" />
                </GradientButton>
                <GradientButton variant="outline" onClick={() => scrollTo("arbeitnehmerueberlassung")}>
                  Unsere Services
                </GradientButton>
              </div>
              <a href="/quiz/einrichtung"
                className="inline-flex items-center gap-2 text-white/55 hover:text-white/85 text-[13px] font-heading transition-colors duration-200 group">
                <span className="text-base">📋</span>
                Erst Bedarf analysieren – 3 Minuten
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-sky-300 text-sky-300" />
                  ))}
                </div>
                <span>
                  Über <strong className="text-white">150 Fachkräfte</strong> aktiv in Berlin
                </span>
              </div>
            </AnimatedSection>
          </div>

        </div>
      </div>
    </section>
  );
};

export default KlinikenHero;
