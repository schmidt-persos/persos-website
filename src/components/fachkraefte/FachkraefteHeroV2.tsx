import { ArrowRight, Star } from "lucide-react";
import { imgSrc } from "@/lib/imageHelper";
import { reviewStats } from "@/data/reviewStats";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import { SpecialistSidebar } from "./SpecialistSidebar";
import heroNurseImg from "@/assets/hero-nurse.webp";

interface FachkraefteHeroV2Props {
  onOpenModal?: () => void;
}

const FachkraefteHeroV2 = ({ onOpenModal }: FachkraefteHeroV2Props) => {

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle radial gradients */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(var(--sky-400) / 0.06) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(var(--orange-400) / 0.04) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 container mx-auto px-4 pt-20 md:pt-32 pb-1 md:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16">
          {/* Left column */}
          <div className="flex-1 max-w-2xl">
            <AnimatedSection>
              <SectionLabel hell>Für Pflegefachkräfte</SectionLabel>
              <h1 className="font-heading font-extrabold text-[28px] md:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.03em] text-foreground mb-1">
                Examinierte
                <br />
                <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                  Pflegefachkraft in Berlin.
                </span>
              </h1>
              <p className="font-heading font-medium text-[15px] md:text-[18px] text-muted-foreground mb-1">
                Mehr Lohn, Wunschdienstplan und jede Minute wird bezahlt.
              </p>
            </AnimatedSection>

            {/* Photo – mobile: centered with gradient blob */}
            <AnimatedSection className="flex justify-center lg:hidden mb-2">
              <div className="relative">
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, hsl(var(--sky-400) / 0.15) 0%, hsl(var(--orange-400) / 0.10) 50%, transparent 80%)" }}
                />
                <img
                  src={imgSrc(heroNurseImg)}
                  alt="Pflegefachkraft bei Persos"
                  className="relative z-10 max-w-[220px] w-full h-auto"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </AnimatedSection>

            {/* CTA directly after photo */}
            <AnimatedSection>
              <GradientButton
                variant="accent"
                className="w-full sm:w-auto min-h-[52px]"
                onClick={onOpenModal}
              >
                Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
              </GradientButton>
              <p className="text-[13px] text-muted-foreground italic mt-1.5 mb-2">
                Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.
              </p>
            </AnimatedSection>

            {/* Trust Badges */}
            <AnimatedSection>
              <div className="flex items-stretch gap-3 mb-3">
                <div className="flex items-center gap-2 bg-secondary rounded-xl px-4 py-2">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <div className="text-[13px] leading-tight">
                    <span className="font-heading font-bold text-foreground">{reviewStats.ratingLabel}</span>
                    <span className="text-muted-foreground ml-1">Google-Bewertung</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-secondary rounded-xl px-4 py-2">
                  <span className="text-base">👩‍⚕️</span>
                  <div className="text-[13px] leading-tight">
                    <span className="font-heading font-bold text-foreground">120.000+</span>
                    <span className="text-muted-foreground ml-1">Schichten</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

          </div>

          {/* Right column – Desktop */}
          <div className="hidden lg:flex flex-col items-center gap-6 w-[320px] shrink-0 pt-4">
            <div className="relative">
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, hsl(var(--sky-400) / 0.15) 0%, hsl(var(--orange-400) / 0.10) 50%, transparent 80%)" }}
              />
              <img
                src={imgSrc(heroNurseImg)}
                alt="Pflegefachkraft bei Persos"
                className="relative z-10 max-w-[280px] w-full h-auto"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div
              className="rounded-2xl p-[1px] w-full"
              style={{
                background: "linear-gradient(135deg, hsl(var(--sky-400) / 0.6), hsl(var(--orange-400) / 0.4), hsl(220 40% 13% / 0.6))",
              }}
            >
              <div
                className="rounded-2xl px-4 py-5"
                style={{ background: "hsl(var(--background))" }}
              >
                <SpecialistSidebar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FachkraefteHeroV2;
