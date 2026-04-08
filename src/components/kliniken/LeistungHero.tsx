import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

interface LeistungHeroProps {
  label: string;
  headline: string;
  headlineAccent: string;
  subline: string;
  ctaPrimary: string;
  ctaSecondary?: string;
  onAnfrage: () => void;
}

const LeistungHero = ({ label, headline, headlineAccent, subline, ctaPrimary, ctaSecondary, onAnfrage }: LeistungHeroProps) => (
  <section
    className="relative py-24 md:py-32 overflow-hidden"
    style={{ background: "var(--gradient-brand)" }}
  >
    <div className="absolute top-[-80px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none"
      style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.15) 0%, transparent 70%)" }} />
    <div className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none"
      style={{ background: "radial-gradient(circle, hsla(27,96%,61%,0.12) 0%, transparent 70%)" }} />

    <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
      <AnimatedSection>
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="w-[3px] h-5 rounded-full bg-white/60" />
          <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">{label}</span>
          <div className="w-[3px] h-5 rounded-full bg-white/60" />
        </div>
        <h1 className="font-heading font-extrabold text-[32px] md:text-[52px] lg:text-[60px] leading-[1.1] tracking-[-0.03em] text-white mb-5">
          {headline}<br />
          <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {headlineAccent}
          </span>
        </h1>
        <p className="text-[17px] md:text-[19px] text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
          {subline}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <GradientButton variant="accent" onClick={onAnfrage}>
            {ctaPrimary} <ArrowRight className="w-4 h-4" />
          </GradientButton>
          <a href="tel:+4930208475040">
            <GradientButton variant="primary">
              <Phone className="w-4 h-4" /> +49 30 208 475 040
            </GradientButton>
          </a>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default LeistungHero;
