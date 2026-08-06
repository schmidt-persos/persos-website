import { ArrowRight, Check, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import bjoernImg from "@/assets/team/bjoern.webp";
import logoImg from "@/assets/persos-logo.webp";
import { imgSrc } from "@/lib/imageHelper";
import { ResponsiveImg } from "@/components/shared/ImageVariants";

interface BjoernSectionProps {
  variant: "primary" | "secondary";
}

const BjoernSection = ({ variant }: BjoernSectionProps) => {
  const ctaText = "Jetzt Fachpersonal anfragen";
  const subtitle = variant === "primary"
    ? "Ihr persönlicher Ansprechpartner für maßgeschneiderte Personallösungen."
    : "Sie haben Fragen? Björn berät Sie persönlich und unverbindlich.";
  const h2Text = variant === "primary"
    ? "Lassen Sie uns über Ihren Personalbedarf sprechen"
    : "Jetzt mit Björn sprechen";

  const scrollToAnfrage = () => {
    document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-brand">
      <div className="absolute top-[-80px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(27,96%,61%,0.10) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-[3px] h-5 rounded-full bg-white/60" />
            <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">
              Ihr persönlicher Ansprechpartner
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-[26px] leading-[1.2] tracking-[-0.02em] text-white mb-6">
            {h2Text}
          </h2>

          <div className="persos-card-glass !rounded-2xl flex items-center gap-4 mb-6 p-4">
            <ResponsiveImg sizes="72px" src={imgSrc(bjoernImg)} alt="Björn" className="w-[72px] h-[72px] rounded-2xl object-cover border-2 border-white/30 shadow-lg shrink-0" loading="lazy" decoding="async" />
            <div>
              <p className="font-heading font-bold text-[18px] text-white">Björn</p>
              <p className="text-[14px] text-white/70">Niederlassungsleitung</p>
              <p className="text-[12px] text-white/50 mt-1">Persos Personal GmbH</p>
            </div>
          </div>

          <div className="flex items-end gap-4 mb-8">
            <div className="space-y-3 flex-1">
              {["Unverbindlich & kostenlos", "Antwort innerhalb von 2h", "100% diskret"].map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white/20">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-[15px] text-white/90 font-medium">{text}</span>
                </div>
              ))}
            </div>
            <img src={imgSrc(logoImg)} alt="Persos" className="w-12 h-12 object-contain opacity-50 shrink-0" loading="lazy" decoding="async" />
          </div>

          <button
            onClick={scrollToAnfrage}
            className="w-full inline-flex items-center justify-center gap-2 font-heading font-semibold rounded-xl px-7 h-[52px] text-[15px] bg-white text-slate-900 transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(255,255,255,0.4)] active:scale-[0.98]"
          >
            {ctaText} <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mt-4">
            <Phone className="w-[18px] h-[18px] text-white/70" />
            <a href="tel:+4930208475040" className="font-heading font-semibold text-[15px] text-white hover:text-white/80">
              +49 30 208 475 040
            </a>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <AnimatedSection>
            <div
              className="persos-card-glass !rounded-3xl overflow-hidden max-w-[960px] mx-auto"
              style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.25)" }}
            >
              <div className="grid grid-cols-5 gap-0">
                <div className="col-span-2 relative min-h-[400px]">
                  <ResponsiveImg sizes="384px" src={imgSrc(bjoernImg)} alt="Björn – Ihr Ansprechpartner bei Persos" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, hsla(222,47%,11%,0.8) 0%, transparent 50%)" }} />
                  <div className="absolute bottom-6 left-6">
                    <p className="font-heading font-bold text-[22px] text-white">Björn</p>
                    <p className="text-[14px] text-white/70">Niederlassungsleitung</p>
                  </div>
                </div>

                <div className="col-span-3 p-8 lg:p-10 flex flex-col justify-center">
                  <img src={imgSrc(logoImg)} alt="Persos" className="h-8 mb-4 opacity-70 self-start" loading="lazy" decoding="async" />

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-[3px] h-5 rounded-full bg-white/60" />
                    <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">
                      Ihr persönlicher Ansprechpartner
                    </span>
                  </div>

                  <h2 className="font-heading font-extrabold text-[32px] lg:text-[36px] leading-[1.2] tracking-[-0.02em] text-white mb-3">
                    {h2Text}
                  </h2>
                  <p className="text-[15px] text-white/70 mb-6 max-w-[420px] leading-relaxed">
                    {subtitle}
                  </p>

                  <div className="space-y-3 mb-8">
                    {["Unverbindlich & kostenlos", "Antwort innerhalb von 2h", "100% diskret"].map((text) => (
                      <div key={text} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white/20">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-[15px] text-white/90 font-medium">{text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={scrollToAnfrage}
                      className="inline-flex items-center justify-center gap-2 font-heading font-semibold rounded-xl px-7 h-[52px] text-[15px] bg-white text-slate-900 transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(255,255,255,0.4)] active:scale-[0.98]"
                    >
                      {ctaText} <ArrowRight className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2">
                      <Phone className="w-[18px] h-[18px] text-white/70" />
                      <a href="tel:+4930208475040" className="font-heading font-semibold text-[15px] text-white hover:text-white/80">
                        +49 30 208 475 040
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default BjoernSection;
