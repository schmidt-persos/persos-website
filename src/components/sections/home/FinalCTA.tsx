import { ArrowRight, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import AnimatedSection from "@/components/ui/AnimatedSection";
import krankenschwesterImg from "@/assets/krankenschwester.webp";

const FinalCTA = () => (
  <section className="relative py-20 md:py-32 overflow-hidden">
    <img
      src={(krankenschwesterImg as any).src ?? krankenschwesterImg}
      alt="Pflegefachkraft"
      className="absolute inset-0 w-full h-full object-cover"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/85 via-orange-500/75 to-sky-500/80" />

    <div className="container mx-auto px-4 text-center relative z-10">
      <AnimatedSection>
        <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-white mb-4">
          Bereit für den nächsten Schritt?
        </h2>
        <p className="text-lg text-white/90 max-w-xl mx-auto mb-8">
          Bewirb dich jetzt in unter 3 Minuten – oder ruf uns direkt an.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a href="/pflegekraefte/#bewerbung">
            <button
              onClick={() => trackEvent("cta_click", { label: "hero_cta", category: "homepage" })}
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-heading font-semibold rounded-xl px-8 h-[52px] text-[15px] transition-shadow duration-300 hover:shadow-[0_4px_20px_-4px_rgba(255,255,255,0.4)]"
            >
              Jetzt bewerben <ArrowRight className="w-4 h-4" />
            </button>
          </a>
          <a href="tel:+4930208475040" className="flex items-center gap-2 text-white font-heading font-semibold text-lg group">
            <Phone className="w-5 h-5 transition-transform group-hover:rotate-12" />
            +49 30 208 475 040
          </a>
        </div>
        <p className="text-sm text-white/70">24/7 erreichbar – auch am Wochenende</p>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCTA;
