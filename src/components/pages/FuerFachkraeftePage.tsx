import { imgSrc } from "@/lib/imageHelper";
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
import FachkraefteHero from "@/components/fachkraefte/FachkraefteHero";
import BenefitsShowcase from "@/components/fachkraefte/BenefitsShowcase";
import QuickApplyModal from "@/components/ui/QuickApplyModal";
import BerufsgruppenTabs from "@/components/fachkraefte/BerufsgruppenTabs";
import KarriereBewerbung from "@/components/karriere/KarriereBewerbung";
import StickyCardStack from "@/components/ui/StickyCardStack";
import LaraSection from "@/components/shared/LaraSection";
import AdsLandingSection from "@/components/ads/AdsLandingSection";
import { ImageVariantsProvider, ResponsiveImg, type ImageVariantMap } from "@/components/shared/ImageVariants";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ── SEO ── */
interface FuerFachkraefteProps {
  headline?: string;
  subheadline?: string;
  badge?: string;
  hideFaq?: boolean;
  showAdsSections?: boolean;
  adsStat?: string;
  /** Höchstwert der Anzeigengruppe im Hero (L-003). */
  adsHoechstwert?: number;
  adsStatLabel?: string;
  adsSubheadline?: string;
  adsTrustCards?: { icon: string; title: string; text: string }[];
  adsFaqs?: { q: string; a: string }[];
  adsKeywordShort?: string;
  adsKeywordPlural?: string;
  /** Beim Build in der .astro-Seite erzeugt (src/lib/imageVariants.ts). */
  imageVariants?: ImageVariantMap;
}

const FuerFachkraefte = ({ headline, subheadline, badge, hideFaq, showAdsSections, adsStat, adsHoechstwert, adsStatLabel, adsSubheadline, adsTrustCards, adsFaqs, adsKeywordShort, adsKeywordPlural, imageVariants }: FuerFachkraefteProps = {}) => {
  const [quickApplyOpen, setQuickApplyOpen] = useState(false);
return (
  <ImageVariantsProvider value={imageVariants}>
    <main>
      {/* SEKTION 1: HERO */}
      <FachkraefteHero onOpenModal={() => setQuickApplyOpen(true)} headline={headline} subheadline={subheadline} badge={badge} hoechstwert={adsHoechstwert} />

      {/* SEKTIONEN 2-8: BENEFITS + CTAs (SchnellerPitch → CTA → DetailBenefits → QualKarten → CTA → WeitereVorteile → CTA) */}
      <BenefitsShowcase onOpenModal={() => setQuickApplyOpen(true)} />

      {/* SEKTION 9: ZEITARBEIT vs. FESTANSTELLUNG (vorerst ausgeblendet) */}
      {/* <ComparisonSection /> */}

      {/* SEKTION 10: LARA – PRIMARY */}
      <LaraSection variant="primary" onOpenModal={() => setQuickApplyOpen(true)} />

      {/* SEKTION 11: BERUFSGRUPPEN */}
      <BerufsgruppenTabs />

      {/* ADS: Wir suchen dich + FAQ — nur auf Ads-Seiten */}
      {showAdsSections && adsStat && (
        <AdsLandingSection
          keyword=""
          keywordShort={adsKeywordShort || "Pflegefachkraft"}
          keywordPlural={adsKeywordPlural}
          text=""
          stat={adsStat}
          statLabel={adsStatLabel || ""}
          subheadlineSpecific={adsSubheadline || ""}
          trustCards={adsTrustCards || []}
          faqs={adsFaqs || []}
          onOpenModal={() => setQuickApplyOpen(true)}
        />
      )}

      {/* SEKTION 12: SO FUNKTIONIERT'S */}
      <ProcessSection onOpenModal={() => setQuickApplyOpen(true)} />

      {/* SEKTION 13: GOOGLE REVIEWS */}

      {/* SEKTION 14: BEWERBUNGSFORMULAR */}
      {/* QUIZ NUDGE – vor Bewerbungsformular */}
      <div className="bg-slate-50 py-6 border-y border-slate-100">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-[800px]">
          <div>
            <p className="font-heading font-bold text-slate-900 text-[15px]">💡 Bist du GKP, OTA, FGKP oder Altenpfleger/in?</p>
            <p className="text-slate-500 text-[13px] font-body">Finde in 2 Minuten deinen passenden Job – und was dir wirklich zusteht.</p>
          </div>
          <a href="/quiz/"
            className="shrink-0 inline-flex items-center gap-2 px-5 h-[44px] rounded-xl font-heading font-bold text-[13px] text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all duration-200 shadow-sm whitespace-nowrap">
            Passende Jobs finden →
          </a>
        </div>
      </div>

      <section id="bewerbung" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-10">
            <SectionLabel className="justify-center">In 30 Sekunden bewerben</SectionLabel>
            <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
              Bereit durchzustarten?
            </h2>
            <p className="text-slate-500 text-[17px] max-w-[520px] mx-auto mb-2">
              Ohne Lebenslauf. Ohne Anschreiben. 100% unverbindlich.
            </p>
            <p className="text-slate-500 text-[14px] max-w-[520px] mx-auto">
              Wir melden uns persönlich innerhalb von 24 Stunden. Kurzes Telefonat, ca. 5 Minuten.
            </p>
          </AnimatedSection>
          <div className="max-w-[560px] mx-auto">
            <KarriereBewerbung defaultBerufsgruppe={
              adsKeywordShort === "Krankenschwester" || adsKeywordShort === "Krankenpfleger" || adsKeywordShort === "Pflegefachkraft"
                ? "Pflegefachkraft (3-jährig)"
                : adsKeywordShort === "Pflegeleasing" || adsKeywordShort === "Pflegekraft Zeitarbeit"
                ? "Pflegefachkraft (3-jährig)"
                : undefined
            } />
          </div>
        </div>
      </section>

      {/* SEKTION 15: FAQ */}
      {!hideFaq && <FAQSection />}

      {/* SEKTION 16: FINAL CTA */}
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
                  <Phone className="w-4 h-4" /> +49 30 208 475 040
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
  </ImageVariantsProvider>
  );
};

/* ── Sektion: 3-Step Prozess ── */
const photoSteps = [
  {
    num: "01",
    image: stepImg1,
    title: "Bewerbung",
    desc: "Füll unser kurzes Formular aus oder ruf uns einfach an. Dauert keine 30 Sekunden.",
    time: "~30 Sek",
    isOrange: false,
  },
  {
    num: "02",
    image: stepImg2,
    title: "Persönliches Gespräch",
    desc: "Wir lernen dich kennen: Deine Wünsche, deine Stärken, dein Traumjob. Alles vertraulich.",
    time: "~24h",
    isOrange: false,
  },
  {
    num: "03",
    image: stepImg3,
    title: "Einsatz starten",
    desc: "Wir finden den perfekten Match für dich. Oft schon innerhalb von 48 Stunden.",
    time: "~48h",
    isOrange: true,
  },
];

const ProcessSection = ({ onOpenModal }: { onOpenModal: () => void }) => (
  <section
    className="py-20 md:py-28 relative"
    style={{ background: "linear-gradient(135deg, hsl(213,70%,97%) 0%, hsl(213,70%,96%) 100%)", overflowX: "clip" as any }}
  >
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-60"
        style={{ background: "radial-gradient(circle, hsl(213,65%,92%) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full opacity-40"
        style={{ background: "radial-gradient(circle, hsl(213,65%,93%) 0%, transparent 70%)" }}
      />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <AnimatedSection className="text-center mb-14">
        <SectionLabel className="justify-center" withBar={false}>In 3 Schritten zum Traumjob</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
          So einfach geht's mit <GradientText>Persos</GradientText>
        </h2>
        <p className="text-slate-500 text-[17px] max-w-[520px] mx-auto mt-2">
          Kein Papierkram, kein Warten. Wir machen den Großteil der Arbeit für dich.
        </p>
      </AnimatedSection>

      <StickyCardStack className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
        {photoSteps.map((step, i) => (
          <AnimatedSection key={step.num} delay={i * 120}>
            <div
              className="bg-white overflow-hidden flex flex-col"
              style={{
                borderRadius: 20,
                boxShadow: "0 4px 24px -4px rgba(15,23,42,0.10), 0 1px 4px -1px rgba(15,23,42,0.06)",
              }}
            >
              <div className="relative overflow-hidden" style={{ height: 220 }}>
                <ResponsiveImg
                  src={imgSrc(step.image as any)}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  alt={step.title}
                  className="w-full h-full object-cover"
                  style={{ transition: "transform 0.5s ease" }}
                  loading="lazy"
                  decoding="async"
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(15,23,42,0.18) 0%, transparent 50%)" }}
                />
                <div
                  className="absolute top-4 left-4 flex items-center justify-center rounded-full font-heading font-bold"
                  style={{
                    width: 38,
                    height: 38,
                    fontSize: 13,
                    letterSpacing: "0.02em",
                    background: step.isOrange
                      ? "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))"
                      : "linear-gradient(135deg, hsl(213,72%,39%), hsl(215,70%,45%))",
                    color: "white",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
                  }}
                >
                  {step.num}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-slate-900 mb-2" style={{ fontSize: 19 }}>
                  {step.title}
                </h3>
                <p className="text-slate-500 leading-relaxed flex-1" style={{ fontSize: 15 }}>
                  {step.desc}
                </p>
                <div className="mt-4">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading font-semibold text-[13px]"
                    style={
                      step.isOrange
                        ? { background: "hsl(27,96%,95%)", color: "hsl(25,95%,36%)" }
                        : { background: "hsl(213,65%,92%)", color: "hsl(213,72%,30%)" }
                    }
                  >
                    <Clock size={13} />
                    {step.time}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </StickyCardStack>

      <div className="text-center mt-12">
        <GradientButton variant="accent" onClick={() => { trackEvent("cta_click", { label: "jetzt_bewerben", category: "pflegekraefte" }); onOpenModal(); }}>
          Jetzt bewerben <ArrowRight className="w-4 h-4" />
        </GradientButton>
      </div>
    </div>
  </section>
);

/* ── Sektion: Zeitarbeit vs. Festanstellung ── */
const scrollToBewerbung = () => {
  document.getElementById("bewerbung")?.scrollIntoView({ behavior: "smooth" });
};

const zeitarbeitBullets = [
  <>Außertarifliche Bezahlung<PayAsterisk /> + Zuschläge</>,
  "Du bestimmst Arbeitszeiten & Einsatzorte",
  "Verschiedene Einrichtungen kennenlernen",
  "Sofortiger Einsatz möglich",
  "Bis zu 35 Urlaubstage",
  "24/7 Ansprechpartner",
];

const festanstellungBullets = [
  "Vermittlung an Top-Arbeitgeber",
  "Unbefristete Verträge",
  "Persönliches Matching – kein Massenversand",
  "Für dich komplett kostenlos",
  "Absolute Diskretion",
  "Langfristige Betreuung auch nach Vermittlung",
];

const ComparisonSection = () => (
  <section className="py-20 md:py-28 bg-white" style={{ overflowX: "clip" as any }}>
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-12">
        <SectionLabel className="justify-center" withBar={false}>Dein Weg</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
          Zeitarbeit oder <GradientText variant="accent">Festanstellung</GradientText>?
        </h2>
        <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
          Beide Wege führen zu mehr Gehalt und mehr Lebensqualität. Du entscheidest.
        </p>
      </AnimatedSection>

      <div className="relative">
        <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg">
            <span className="font-heading font-bold text-white text-sm">VS</span>
          </div>
        </div>

        <StickyCardStack variant="light" className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatedSection>
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner p-8 flex flex-col h-full">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "hsl(213,65%,92%)" }}
                >
                  <TempWorkIcon size={28} />
                </div>
                <h3 className="font-heading font-bold text-[24px] text-slate-900 mb-1">Leasing (Zeitarbeit)</h3>
                <p className="text-sm font-medium mb-4" style={{ color: "hsl(213,72%,39%)" }}>Maximale Flexibilität</p>
                <div className="h-px bg-slate-100 mb-5" />
                <p className="text-[15px] text-slate-600 leading-relaxed mb-5">
                  Du entscheidest, wann du arbeitest, wo du arbeitest und wie viel du arbeitest. Verschiedene Einrichtungen kennenlernen, Erfahrung sammeln, außertariflich<PayAsterisk /> verdienen.
                </p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {zeitarbeitBullets.map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.07, duration: 0.3 }}
                      >
                        <CheckmarkIcon className="text-sky-500 shrink-0 mt-0.5" size={17} />
                      </motion.div>
                      {p}
                    </li>
                  ))}
                </ul>
                <GradientButton variant="primary" className="mt-auto w-full" onClick={scrollToBewerbung}>
                  Leasing starten <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner p-8 flex flex-col h-full">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "hsl(27,96%,97%)" }}
                >
                  <PermanentIcon size={28} />
                </div>
                <h3 className="font-heading font-bold text-[24px] text-slate-900 mb-1">Festanstellung</h3>
                <p className="text-sm font-medium mb-4" style={{ color: "hsl(25,95%,53%)" }}>Langfristige Sicherheit</p>
                <div className="h-px bg-slate-100 mb-5" />
                <p className="text-[15px] text-slate-600 leading-relaxed mb-5">
                  Du suchst einen festen Arbeitgeber, der wirklich zu dir passt? Wir vermitteln dich direkt – kostenlos, diskret und mit persönlichem Matching.
                </p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {festanstellungBullets.map((p, idx) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.07, duration: 0.3 }}
                      >
                        <CheckmarkIcon className="text-orange-400 shrink-0 mt-0.5" size={17} />
                      </motion.div>
                      {p}
                    </li>
                  ))}
                </ul>
                <GradientButton variant="accent" className="mt-auto w-full" onClick={scrollToBewerbung}>
                  Festanstellung finden <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </div>
          </AnimatedSection>
        </StickyCardStack>
      </div>
    </div>
  </section>
);

/* ── Sektion: FAQ ── */
const faqs = [
  { num: "01", q: "Was kostet mich die Vermittlung?", a: "Für dich als Fachkraft ist unser Service komplett kostenlos. Wir finanzieren uns über unsere Partnereinrichtungen." },
  { num: "02", q: "Wie schnell kann ich anfangen?", a: "In vielen Fällen innerhalb von 48 Stunden. Nach deinem Erstgespräch geht es oft sehr schnell." },
  { num: "03", q: "Kann ich meinen Dienstplan mitgestalten?", a: "Ja – bei uns hast du einen verlässlichen Wunschdienstplan. Du sagst uns, wann du arbeiten möchtest." },
  { num: "04", q: "Was passiert, wenn ich krank werde?", a: "Volle Lohnfortzahlung ab Tag 1, wie bei jedem regulären Arbeitgeber. Wir kümmern uns um alles." },
  { num: "05", q: "Was ist Zeitarbeit / Leasing?", a: "Du bist bei Persos angestellt und wirst in verschiedenen Einrichtungen eingesetzt. Alle Rechte eines Festangestellten, aber mit mehr Flexibilität und oft höherem Gehalt." },
  { num: "06", q: "Kann ich auch direkt in Festanstellung vermittelt werden?", a: "Ja – wir arbeiten mit über 200 Partnereinrichtungen zusammen und vermitteln dich kostenlos in eine Festanstellung, die zu dir passt." },
];

const FAQSection = () => (
  <section
    className="py-20 md:py-28"
    style={{ background: "linear-gradient(135deg, hsl(222,47%,11%) 0%, hsl(215,28%,17%) 100%)" }}
  >
    <div className="container mx-auto px-4 max-w-3xl">
      <AnimatedSection className="text-center mb-12">
        <div className="section-label-on-navy mb-4 mx-auto w-fit">
          <span>Häufige Fragen</span>
        </div>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-white">
          Alles, was du wissen musst
        </h2>
      </AnimatedSection>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq) => (
          <AnimatedSection key={faq.num}>
            <AccordionItem
              value={faq.num}
              className="persos-card-glass px-5 py-1 border-none"
            >
              <AccordionTrigger className="text-left text-white hover:no-underline py-4 gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="faq-number-badge">{faq.num}</span>
                  <span className="font-heading font-semibold text-[15px] md:text-[16px]">{faq.q}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-white/70 text-[15px] leading-relaxed pb-5 pl-10">
                <div className="faq-answer-inner pl-4">
                  {faq.a}
                </div>
              </AccordionContent>
            </AccordionItem>
          </AnimatedSection>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FuerFachkraefte;
