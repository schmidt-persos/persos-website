import { ArrowRight, UserCheck, Building2, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { MitSternen } from "@/components/shared/PayDisclaimerProvider";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import logoPersos from "@/assets/persos-logo.webp";
import pflegekraefteOutdoorImg from "@/assets/jobs/pflegekraefte-outdoor.webp";
import fachkraefteStationImg from "@/assets/jobs/fachkraefte-station.webp";
import { ImageVariantsProvider, ResponsiveImg, type ImageVariantMap } from "@/components/shared/ImageVariants";

const ClinicsTeaser = ({ imageVariants }: { imageVariants?: ImageVariantMap } = {}) => (
  <ImageVariantsProvider value={imageVariants}>
  <section className="py-20 md:py-28 bg-white overflow-x-clip">
    <div className="container mx-auto px-4">
      <AnimatedSection className="flex justify-center gap-3 mb-6">
        <span className="px-4 py-2 rounded-full border border-sky-200 bg-sky-50 text-sky-700 text-[13px] font-heading font-semibold">Für Pflege-Fachkräfte</span>
        <span className="px-4 py-2 rounded-full border border-orange-200 bg-orange-50 text-orange-700 text-[13px] font-heading font-semibold">Für Einrichtungen</span>
      </AnimatedSection>

      <AnimatedSection className="text-center mb-12">
        <img src={(logoPersos as any).src ?? logoPersos} alt="Persos" className="w-10 h-10 object-contain mx-auto mb-4" loading="lazy" />
        <h2 className="font-heading font-extrabold text-[28px] md:text-[42px] tracking-[-0.02em] text-slate-900 mb-3">
          Personalengpässe lösen – <GradientText>mit System.</GradientText>
        </h2>
        <p className="text-slate-500 text-[17px] max-w-[580px] mx-auto">
          Qualifizierte Pflegefachkräfte für Ihre Einrichtung – zuverlässig, diskret und passgenau.
        </p>
      </AnimatedSection>

      <StickyCardStack variant="light" className="grid lg:grid-cols-2 gap-6">
        <AnimatedSection delay={100}>
          <div className="persos-gradient-border h-full">
            <div className="persos-gradient-border-overlay" />
            <div className="persos-gradient-border-inner p-0 overflow-hidden">
              <ResponsiveImg sizes="(min-width: 768px) 50vw, 100vw" src={(pflegekraefteOutdoorImg as any).src ?? pflegekraefteOutdoorImg} alt="Pflegekräfte im Team" className="w-full h-[220px] object-cover object-[center_20%]" loading="lazy" />
              <div className="p-6 pt-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center"><UserCheck className="w-5 h-5 text-sky-700" /></div>
                  <h3 className="font-heading font-bold text-[20px] text-slate-900">Wir bieten unseren Mitarbeitenden</h3>
                </div>
                <div className="w-full h-px bg-slate-100 mb-4" />
                <ul className="space-y-3 mb-6">
                  {["Sehr hohe außertarifliche Vergütung*","Einen sicheren, langfristigen Arbeitsplatz","Maximal flexible Arbeitszeiten","Höhere Lebensqualität durch mehr Freiheit"].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                      <CheckCircle2 className="w-[18px] h-[18px] text-sky-500 shrink-0 mt-0.5" /><span><MitSternen text={item} /></span>
                    </li>
                  ))}
                </ul>
                <a href="/pflegekraefte/#bewerbung" onClick={() => trackEvent("cta_click", { label: "clinics_teaser_mitarbeiter" })}>
                  <GradientButton variant="primary" className="w-full">
                    Dann bewirb dich jetzt <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="persos-gradient-border h-full">
            <div className="persos-gradient-border-overlay" />
            <div className="persos-gradient-border-inner p-0 overflow-hidden">
              <ResponsiveImg sizes="(min-width: 768px) 50vw, 100vw" src={(fachkraefteStationImg as any).src ?? fachkraefteStationImg} alt="Krankenhaus-Station" className="w-full h-[220px] object-cover object-[center_20%]" loading="lazy" />
              <div className="p-6 pt-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center"><Building2 className="w-5 h-5 text-orange-700" /></div>
                  <h3 className="font-heading font-bold text-[20px] text-slate-900">Wir bieten unseren Kunden</h3>
                </div>
                <div className="w-full h-px bg-slate-100 mb-4" />
                <ul className="space-y-3 mb-6">
                  {["Zuverlässigkeit bei jeder Besetzung","Hervorragendes Preis-Leistungs-Verhältnis","Kompetentes und empathisches Personal","24/7 Erreichbarkeit & schnelle Nachbesetzung"].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                      <CheckCircle2 className="w-[18px] h-[18px] text-orange-700 shrink-0 mt-0.5" />{item}
                    </li>
                  ))}
                </ul>
                <a href="/einrichtungen/" onClick={() => trackEvent("cta_click", { label: "clinics_teaser_kunden" })}>
                  <GradientButton variant="accent" className="w-full">
                    Kostenlose Beratung anfragen <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </StickyCardStack>
    </div>
  </section>
  </ImageVariantsProvider>
);

export default ClinicsTeaser;
