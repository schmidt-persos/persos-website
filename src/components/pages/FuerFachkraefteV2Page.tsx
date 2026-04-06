import { useState } from "react";

import { ArrowRight, Phone, Clock, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import stepImg1 from "@/assets/process-step-1-bewerbung.webp";
import stepImg2 from "@/assets/process-step-2-gespraech.webp";
import stepImg3 from "@/assets/process-step-3-einsatz.webp";
import {
  TempWorkIcon, PermanentIcon, CheckmarkIcon,
} from "@/components/icons/UtilityIcons";
import GoogleReviewsSection from "@/components/shared/GoogleReviewsSection";
import FachkraefteHeroV2 from "@/components/fachkraefte/FachkraefteHeroV2";
import BenefitsShowcase from "@/components/fachkraefte/BenefitsShowcase";
import QuickApplyModal from "@/components/ui/QuickApplyModal";
import BerufsgruppenTabs from "@/components/fachkraefte/BerufsgruppenTabs";
import KarriereBewerbung from "@/components/karriere/KarriereBewerbung";
import StickyCardStack from "@/components/ui/StickyCardStack";
import LaraSection from "@/components/shared/LaraSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FuerFachkraefteV2 = () => {
  const [quickApplyOpen, setQuickApplyOpen] = useState(false);
return (
    <main>
      {/* HERO V2 */}
      <FachkraefteHeroV2 onOpenModal={() => setQuickApplyOpen(true)} />

      {/* Rest identical to original */}
      <BenefitsShowcase onOpenModal={() => setQuickApplyOpen(true)} />
      <LaraSection variant="primary" onOpenModal={() => setQuickApplyOpen(true)} />
      <BerufsgruppenTabs />
      <GoogleReviewsSection onOpenModal={() => setQuickApplyOpen(true)} />

      <section id="bewerbung" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-10">
            <SectionLabel className="justify-center">In 30 Sekunden bewerben</SectionLabel>
            <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
              Bereit durchzustarten?
            </h2>
            <p className="text-slate-500 text-[17px] max-w-[520px] mx-auto">
              Bewirb dich jetzt kostenlos und unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.
            </p>
          </AnimatedSection>
          <div className="max-w-[560px] mx-auto">
            <KarriereBewerbung />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "linear-gradient(135deg, hsl(222,47%,11%) 0%, hsl(215,28%,17%) 100%)" }}>
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-heading font-bold text-[28px] md:text-[36px] text-white mb-3">
              Noch Fragen?
            </h2>
            <p className="text-white/70 text-[17px] mb-8 max-w-[480px] mx-auto">
              Sprich direkt mit uns – wir sind 24/7 für dich da.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+4930208475040">
                <GradientButton variant="primary">
                  <Phone className="w-4 h-4" /> +49 30 208475040
                </GradientButton>
              </a>
              <a href="https://wa.me/4930208475040" target="_blank" rel="noopener noreferrer">
                <GradientButton variant="accent">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </GradientButton>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <QuickApplyModal isOpen={quickApplyOpen} onClose={() => setQuickApplyOpen(false)} />
    </main>
  );
};

export default FuerFachkraefteV2;
