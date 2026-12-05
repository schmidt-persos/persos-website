import { bisZuKlein, STARTSEITE_WERT } from "@/data/gehaelter";
import InfoVergleichswert from "@/components/shared/InfoVergleichswert";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, Star } from "lucide-react";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import HeroBackground, { type HeroSlide } from "@/components/home/HeroBackground";

interface HeroSectionProps {
  /** In index.astro via getImage() erzeugt — Astro kann Bildvarianten, React nicht. */
  heroSlides: HeroSlide[];
}

const HeroSection = ({ heroSlides }: HeroSectionProps) => (
  <section className="relative min-h-[100svh] max-h-[100svh] flex items-center overflow-hidden">
    <HeroBackground slides={heroSlides} />
    <div className="relative z-10 container mx-auto px-4 pt-20 pb-10 lg:pt-0 lg:pb-0">
      <div className="flex items-center gap-8 lg:gap-16">
        <div className="flex-1 max-w-2xl">
          <AnimatedSection>
            <SectionLabel hell>Fachkräfte für Pflege & Medizin</SectionLabel>
            <h1 className="font-heading font-extrabold text-[28px] md:text-[46px] lg:text-[60px] leading-[1.15] tracking-[-0.03em] text-white mb-5">
              Pflege-Jobs in Berlin –<br />
              <span className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-transparent">
                {bisZuKlein(STARTSEITE_WERT)}/Std.
              </span>
            </h1>
            {/* Einordnung direkt an der Zahl (Owner 16.10. Seite Pflegefachkraft, seit 19.10.2026 jede Seite mit Hoechstsatz).
                Text 19.10.2026: das Sternchen steht am Begriff, nicht an der Zahl in der Ueberschrift. */}
            <p className="-mt-3 mb-5 font-heading font-medium text-[16px] md:text-[20px] text-white/85">(rechnerischer Bruttovergleichswert<PayAsterisk variante="vergleichswert-pfk" className="align-super text-[0.6em] leading-none text-white/85 hover:text-white cursor-pointer" />)</p>
            {/* Owner 28.10.2026: Sprung zur Verguetung, klappt „Mehr zur Vergütung“ auf. */}
            <InfoVergleichswert className="-mt-4 mb-4" />
          </AnimatedSection>

          <AnimatedSection delay={120}>
            <p className="font-heading font-bold text-[18px] md:text-[20px] text-white mb-4">
              Mehr Lohn und mehr Lebensqualität!
            </p>
            <p className="text-[15px] md:text-[16px] text-white/75 max-w-[520px] leading-relaxed mb-3">
              Außertarifliche Bezahlung<PayAsterisk />, zusätzlich Zuschläge für Feiertags-, Sonntags- &amp; Nachtarbeit, Fahrtkostenübernahme und vieles mehr.
            </p>
            <p className="text-[15px] md:text-[16px] text-white/75 max-w-[520px] leading-relaxed mb-6">
              Bis zu 32 Urlaubstage ab Beginn &amp; maximale Flexibilität. Du entscheidest immer selbst, wann und wie oft du arbeiten möchtest.
            </p>
            <p className="text-[15px] md:text-[16px] text-white/60 italic mb-6">Klingt gut, oder?</p>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <a href="/pflegekraefte/#bewerbung" className="w-full sm:w-auto"
                onClick={() => trackEvent("cta_click", { label: "hero_cta", category: "homepage" })}>
                <GradientButton variant="blue" className="w-full sm:w-auto">
                  Dann bewirb dich jetzt <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </a>
              <a href="/pflegekraefte/" className="w-full sm:w-auto"
                onClick={() => trackEvent("cta_click", { label: "hero_cta_job", category: "homepage" })}>
                <GradientButton variant="accent" className="w-full sm:w-auto">
                  Einen Job finden <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </a>
            </div>
            <a href="/quiz/"
              onClick={() => trackEvent("cta_click", { label: "hero_quiz", category: "homepage" })}
              className="inline-flex items-center gap-2 text-white/55 hover:text-white/85 text-[13px] font-heading transition-colors duration-200 group">
              <span className="text-base">💡</span>
              In 2 Minuten zum passenden Job
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="flex items-center gap-2 text-sm text-white/70">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-sky-300 text-sky-300" />)}
              </div>
              <span>Bereits <strong className="text-white">120.000+ Schichten</strong> besetzt</span>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
