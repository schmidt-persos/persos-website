import { euroKurz } from "@/data/gehaelter";
import { useState, useEffect, useRef } from "react";
import { imgSrc } from "@/lib/imageHelper";
import { ResponsiveImg } from "@/components/shared/ImageVariants";
import { reviewStats } from "@/data/reviewStats";
import { ArrowRight, Star } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import { SpecialistSidebar } from "./SpecialistSidebar";
import { SpecialistSidebarMobile } from "./SpecialistSidebarMobile";
import QuickApplyModal from "@/components/ui/QuickApplyModal";
import { useIsMobile } from "@/hooks/use-mobile";

import pflegekraefteOutdoorImg from "@/assets/jobs/pflegekraefte-outdoor.webp";
import einzelbetreuerSeniorImg from "@/assets/jobs/einzelbetreuer-senior.webp";
import fachkraefteGkpImg from "@/assets/jobs/fachkraefte-gkp.webp";
import intensivBeatmungImg from "@/assets/jobs/intensiv-beatmung.webp";
import pflegerBlauKlemmbrettImg from "@/assets/jobs/pfleger-blau-klemmbrett.webp";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";

const SLIDES = [
  { src: pflegekraefteOutdoorImg, alt: "Zwei Pflegekräfte, fröhlich und motiviert", mobile: "center 10%", desktop: "center 20%" },
  { src: einzelbetreuerSeniorImg, alt: "Pflegerin mit älterem Patienten", mobile: "center 18%", desktop: "center 20%" },
  { src: fachkraefteGkpImg, alt: "GKP Krankenschwester auf Station", mobile: "center 12%", desktop: "center 20%" },
  { src: intensivBeatmungImg, alt: "Intensivpflegekraft an Beatmungsgerät", mobile: "center 16%", desktop: "center 20%" },
  { src: pflegerBlauKlemmbrettImg, alt: "Männlicher Pfleger mit Klemmbrett", mobile: "center 8%", desktop: "center 20%" },
];

const INTERVAL = 5000;

interface FachkraefteHeroProps {
  onOpenModal?: () => void;
  headline?: string;
  subheadline?: string;
  badge?: string;
  /** Höchstwert der Anzeigengruppe (nur Anzeigen-Seiten) — dieselbe Zahl wie die Anzeige (L-003). */
  hoechstwert?: number;
}

const FachkraefteHero = ({ onOpenModal, headline, subheadline, badge, hoechstwert }: FachkraefteHeroProps) => {
  const [current, setCurrent] = useState(0);
  // Alle Slides liegen inset-0 übereinander, sind also im Viewport — loading="lazy"
  // verschiebt hier nichts. Vorher luden deshalb alle 5 Fotos (~340 KB) sofort,
  // obwohl 5 Sekunden lang nur eines sichtbar ist. Wir mounten sie schrittweise.
  const [maxLoaded, setMaxLoaded] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const isMobile = useIsMobile();

  useEffect(() => {
    // Slide 2 erst nach dem LCP nachziehen, damit sie zum ersten Wechsel bei 5s
    // dekodiert bereitsteht und nicht aufpoppt.
    const warm = setTimeout(() => setMaxLoaded((m) => Math.max(m, 1)), 2000);

    timerRef.current = setInterval(() => {
      setCurrent((p) => {
        const next = (p + 1) % SLIDES.length;
        // Immer eine Slide Vorlauf halten.
        setMaxLoaded((m) => Math.max(m, next + 1));
        return next;
      });
    }, INTERVAL);

    return () => {
      clearTimeout(warm);
      clearInterval(timerRef.current);
    };
  }, []);

  return (
    <section className="relative min-h-[50svh] md:min-h-[70svh] flex flex-col overflow-hidden">
      {/* Slideshow Background */}
      <div className="absolute inset-0 overflow-hidden">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            {i <= maxLoaded && (
              <ResponsiveImg
                src={imgSrc(slide.src as any)}
                sizes="100vw"
                alt={slide.alt}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  objectPosition: isMobile ? slide.mobile : slide.desktop,
                  transform: `scale(${i === current ? 1.05 : 1})`,
                  transition: "transform 6s ease-out",
                  willChange: "transform",
                }}
                loading={i === 0 ? "eager" : "lazy"}
                {...(i === 0 ? { fetchPriority: "high" as const } : {})}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/65 to-slate-900/50" />
      </div>

      {/* Content – entire cluster pushed to bottom */}
      <div className="relative z-10 container mx-auto px-4 flex-1 flex flex-col justify-end pt-20 md:pt-0 pb-6 md:pb-10">
        <div className="flex items-end gap-8 lg:gap-16">
          {/* Left: Text cluster */}
          <div className="flex-1 max-w-2xl">
            <AnimatedSection className="mb-4 md:mb-6 lg:mb-8">
              <SectionLabel hell>{badge || "Für Pflegefachkräfte"}</SectionLabel>
              <h1 className="font-heading font-extrabold text-[28px] md:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.03em] text-white mb-3">
                {headline ? (
                  <span className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-transparent">{headline}</span>
                ) : (
                  <>Examinierte<br /><span className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-transparent">Pflegefachkraft in Berlin.</span></>
                )}
              </h1>
              {hoechstwert !== undefined && (
                <>
                  {/* Ruhige Unterzeile wie auf den Stellenseiten (Owner 14.10.): nur der Betrag fett. */}
                  <p className="font-heading font-medium text-[18px] md:text-[22px] leading-snug text-white/85">
                    Bis zu <strong className="font-bold text-white">{euroKurz(hoechstwert)}</strong> pro Stunde
                    <PayAsterisk variante="vergleichswert-pfk" className="ml-0.5 align-super text-[0.6em] leading-none text-white/85 hover:text-white cursor-pointer" />
                  </p>
                </>
              )}
            </AnimatedSection>

             <AnimatedSection>
               <p className="font-heading font-medium text-[15px] md:text-[18px] text-white/70 mb-3 max-w-xl">
                {subheadline || "Mehr Lohn, Wunschdienstplan und jede Minute wird bezahlt."}
              </p>


              <div className="flex flex-col sm:flex-row gap-3 mb-2">
                <GradientButton
                  variant="accent"
                  className="w-full sm:w-auto min-h-[52px]"
                  onClick={onOpenModal}
                >
                  Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
              <p className="text-[13px] text-white/40 italic mb-3">
                Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.
              </p>
            </AnimatedSection>

            {/* Trust Bar – part of the bottom cluster */}
            <AnimatedSection>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/60">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-white/80">{reviewStats.ratingLabel} Google Bewertung</span>
                </div>
                <div className="w-px h-4 bg-white/20 hidden sm:block" />
                <span>👩‍⚕️ <strong className="text-white/80">120.000+</strong> besetzte Schichten</span>
                <div className="w-px h-4 bg-white/20 hidden sm:block" />
                <span>🏥 <strong className="text-white/80">200+</strong> Partner-Einrichtungen</span>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Specialist Sidebar with gradient – Desktop only */}
          <div className="hidden lg:block w-[280px] shrink-0 mb-2">
            <div
              className="rounded-2xl p-[1px]"
              style={{
                background: "linear-gradient(135deg, hsl(199 89% 48% / 0.6), hsl(24 95% 53% / 0.4), hsl(220 40% 13% / 0.6))",
              }}
            >
              <div
                className="rounded-2xl px-4 py-5"
                style={{
                  background: "rgba(15, 23, 42, 0.75)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                }}
              >
                <SpecialistSidebar />
              </div>
            </div>
          </div>
        </div>
      </div>
      <SpecialistSidebarMobile />
    </section>
  );
};

export default FachkraefteHero;
