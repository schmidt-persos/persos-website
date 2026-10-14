import { useState } from "react";
import krankenhausModern from "@/assets/extern/krankenhaus-modern.jpg";
import pflegeheim from "@/assets/extern/pflegeheim-seniorenresidenz.jpg";
import ambulantePflege from "@/assets/extern/ambulante-pflege.jpg";
import rehaKlinik from "@/assets/extern/rehabilitationsklinik.jpg";
import intensivpflegeBeatmung from "@/assets/extern/intensivpflege-beatmung.jpg";
import arztpraxisMvz from "@/assets/extern/arztpraxis-mvz.jpg";
import { imgSrc } from "@/lib/imageHelper";


import {
  ArrowRight, Phone, Users, ShieldCheck, Clock,
  Building2, Home, Stethoscope,
  Activity, HeartPulse, Briefcase,
  Send, ClipboardList, UserCheck, Rocket,
  CheckCircle, Mail,
} from "lucide-react";
import berlinMapImg from "@/assets/berlin-map-persos.webp";
import berlinSkylineImg from "@/assets/berlin-skyline.webp";
import teamPflegekraefteImg from "@/assets/team-pflegekraefte.webp";
import bjoernImg from "@/assets/team/bjoern.webp";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import StickyCardStack from "@/components/ui/StickyCardStack";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import {
  QualifiedShieldIcon, Hotline247Icon, SpeedClockIcon,
  ThreeModelsIcon, TransparentPriceIcon,
  RegionalExpertIcon, QualityGuaranteeIcon, FastResponseIcon,
  PartnershipIcon, FairPricingIcon, AlwaysAvailableIcon,
} from "@/components/kliniken/KlinikenTrustIcons";
import KlinikenHero from "@/components/kliniken/KlinikenHero";
import ServiceCards from "@/components/kliniken/ServiceCards";
import KlinikenAnfrageForm from "@/components/kliniken/KlinikenAnfrageForm";
import BjoernSection from "@/components/shared/BjoernSection";
import SocialProofSection from "@/components/shared/SocialProofSection";
import StatsSectionV2 from "@/components/sections/home/StatsSectionV2";

const FuerKlinikenEinrichtungen = () => {
return (
    <main>
      <KlinikenHero />
      <BerlinIntroSection />
      <QuizTeaserEinrichtung />
      <WhyPersosSection />
      <TrustBadges />
      <BjoernSection variant="primary" />
      <FacilityTypesSection />
      <SocialProofSection variant="b2b" />
      {/* Zahlen: dieselbe Sektion wie auf der Startseite, in der Sie-Form (Owner 14.10.2026) */}
      <StatsSectionV2 fuerEinrichtungen />
      <BjoernSection variant="secondary" />
      <ProcessSection />
      <ServicesSection />
      <AnfrageSection />
    </main>
  );
};

/* ── Berlin Intro Section ── */
const berlinUSPs = [
  "100 % auf Pflege & Medizin spezialisiert",
  "Verwurzelt in Berlin – seit Jahren vor Ort",
  "Über 120.000 Schichten erfolgreich besetzt",
  "24/7 erreichbar – auch am Wochenende",
];

const BerlinIntroSection = () => (
  <section className="bg-white py-16 md:py-24">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left – Text + Björn Card + USPs */}
        <div>
          <AnimatedSection delay={100}>
            <SectionLabel>Ihr Partner in Berlin</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 leading-[1.2] mb-4">
              Pflege & Medizin –{" "}
              <GradientText>Fachkräfte für Berlin</GradientText>
            </h2>
            <p className="text-[16px] md:text-[17px] text-slate-500 leading-relaxed max-w-[480px] mb-6">
              Persos ist Ihr Spezialist für medizinisches Fachpersonal in Berlin. Wir verbinden examinierte Pflegekräfte mit Einrichtungen, die höchste Ansprüche an Qualität und Zuverlässigkeit stellen.
            </p>
          </AnimatedSection>

          {/* Mobile-only Map – between text and USPs */}
          <AnimatedSection delay={150} className="md:hidden">
            <div className="relative my-6">
              <img
                src={imgSrc(berlinMapImg)}
                alt="Persos Standorte in Berlin – Pflege & Medizin Fachkräfte"
                className="w-full max-h-[280px] object-contain rounded-2xl"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-sky-100/40 blur-2xl" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <ul className="space-y-3 mb-8">
              {berlinUSPs.map((usp) => (
                <li key={usp} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                  <span className="text-[15px] text-slate-700 font-medium">{usp}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={250}>
            <div className="persos-gradient-border max-w-md">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner">
                <div className="flex items-center gap-4">
                  <img
                    src={imgSrc(bjoernImg)}
                    alt="Björn – Niederlassungsleitung"
                    className="w-[72px] h-[72px] rounded-2xl object-cover border-2 border-sky-100 shadow-md shrink-0"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="text-[13px] italic text-sky-700 mb-1">„Lassen Sie uns sprechen."</p>
                    <p className="font-heading font-bold text-[17px] text-slate-900">Björn</p>
                    <p className="text-[13px] text-slate-500">Niederlassungsleitung</p>
                    <div className="flex items-center gap-3 mt-2">
                      <a href="tel:+4930208475040" className="flex items-center gap-1 text-[13px] text-sky-500 hover:text-sky-600 transition-colors">
                        <Phone className="w-3.5 h-3.5" /> Anrufen
                      </a>
                      <span className="text-slate-300">|</span>
                      <a href="mailto:bjoern@persos-personal.de" className="flex items-center gap-1 text-[13px] text-sky-500 hover:text-sky-600 transition-colors">
                        <Mail className="w-3.5 h-3.5" /> E-Mail
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Right – Desktop-only Berlin Map */}
        <AnimatedSection delay={150} className="hidden md:block">
          <div className="relative">
            <img
              src={imgSrc(berlinMapImg)}
              alt="Persos Standorte in Berlin – Pflege & Medizin Fachkräfte"
              className="w-full max-h-[480px] object-contain rounded-2xl"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-sky-100/40 blur-2xl" />
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

/* ── Trust Badges ── */
const trustBadges = [
  {
    icon: QualifiedShieldIcon,
    highlight: "100%",
    highlightVariant: "sky" as const,
    label: "qualifiziert",
    desc: "Examiniertes Pflegepersonal – jede Fachkraft persönlich geprüft",
    title: "Geprüfte Fachkräfte",
    iconBg: "bg-sky-50",
    accent: "sky" as const,
  },
  {
    icon: Hotline247Icon,
    highlight: "24/7",
    highlightVariant: "sky" as const,
    label: "erreichbar",
    desc: "Auch am Wochenende und nachts bei dringendem Personalbedarf",
    title: "Notfall-Hotline",
    iconBg: "bg-sky-50",
    accent: "sky" as const,
  },
  {
    icon: SpeedClockIcon,
    highlight: "<48h",
    highlightVariant: "sky" as const,
    label: "Besetzungszeit",
    desc: "Schnelle Reaktion – oft innerhalb eines Tages einsatzbereit",
    title: "Besetzungsgarantie",
    iconBg: "bg-sky-50",
    accent: "sky" as const,
  },
  {
    icon: ThreeModelsIcon,
    highlight: "3",
    highlightVariant: "sky" as const,
    label: "Modelle",
    desc: "Leasing (Zeitarbeit), Vermittlung oder Hybrid – Sie entscheiden",
    title: "Flexible Modelle",
    iconBg: "bg-sky-50",
    accent: "sky" as const,
  },
  {
    icon: TransparentPriceIcon,
    highlight: "0€",
    highlightVariant: "accent" as const,
    label: "Versteckte Kosten",
    desc: "Klare Stundensätze, keine Überraschungen – volle Transparenz",
    title: "Faire Konditionen",
    iconBg: "bg-orange-50",
    accent: "orange" as const,
  },
];

const TrustBadges = () => (
  <section className="relative bg-gradient-to-b from-slate-50 to-white py-16 md:py-24" style={{ overflowX: "clip" as any }}>
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-12">
        <SectionLabel className="justify-center" withBar={false}>Ihre Sicherheit</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[36px] tracking-[-0.02em] text-slate-900">
          Was Sie von uns <GradientText>erwarten können</GradientText>
        </h2>
      </AnimatedSection>
      <StickyCardStack className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5" variant="light">
        {trustBadges.map((badge, i) => {
          const Icon = badge.icon;
          const isOrange = badge.accent === "orange";
          return (
            <AnimatedSection key={badge.title} delay={i * 80}>
              <div className="persos-gradient-border h-full">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl ${isOrange ? "bg-orange-50" : "bg-sky-50"} flex items-center justify-center mb-4 shrink-0`}>
                    <Icon size={36} />
                  </div>
                  <GradientText variant={badge.highlightVariant} className="text-3xl md:text-4xl font-extrabold leading-none mb-1">
                    {badge.highlight}
                  </GradientText>
                  <p className="font-heading font-bold text-[16px] text-slate-800 mb-2">{badge.label}</p>
                  <p className="text-[13px] text-slate-500 leading-relaxed">{badge.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </StickyCardStack>
    </div>
  </section>
);

/* ── Services ── */
const ServicesSection = () => (
  <section id="arbeitnehmerueberlassung" className="relative py-16 md:py-24">
    <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-sky-100/50 pointer-events-none" />
    <div className="container mx-auto px-4 relative z-10">
      <AnimatedSection className="text-center mb-0">
        <SectionLabel className="justify-center" withBar={false}>Unsere Dienstleistungen</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
          Drei Wege zu Ihrem <GradientText>Wunschpersonal</GradientText>
        </h2>
        <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
          Von der kurzfristigen Unterstützung bis zur langfristigen Besetzung – wir haben die passende Lösung.
        </p>
      </AnimatedSection>
      <ServiceCards />
    </div>
  </section>
);

/* ── Process Section – Premium Card Design ── */
const processSteps = [
  { num: "01", title: "Anfrage", desc: "Schildern Sie uns Ihren Bedarf – telefonisch, per E-Mail oder über unser Formular.", icon: Send },
  { num: "02", title: "Bedarfsanalyse", desc: "Wir analysieren Ihre Anforderungen: Qualifikation, Einsatzort, Dauer, Teampassung.", icon: ClipboardList },
  { num: "03", title: "Personalvorschlag", desc: "Sie erhalten passende Kandidatenprofile – vorqualifiziert und geprüft.", icon: UserCheck },
  { num: "04", title: "Einsatzstart", desc: "Ihr neues Personal startet – i.d.R. taggleich bzw. innerhalb 48h im Rahmen der Arbeitnehmerüberlassung. Wir bleiben Ihr Ansprechpartner.", icon: Rocket },
];

const ProcessSection = () => (
  <section id="coaching" className="relative py-16 md:py-24 bg-white" style={{ overflowX: "clip" as any }}>
    <div className="container mx-auto px-4 relative z-10">
      <AnimatedSection className="text-center mb-12">
        <SectionLabel className="justify-center" withBar={false}>Ihr Weg zu uns</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
          So einfach geht <GradientText>Zusammenarbeit</GradientText>
        </h2>
      </AnimatedSection>

      {/* Desktop */}
      <div className="hidden lg:grid grid-cols-4 gap-6 relative">
        {/* Connection lines between cards */}
        {[0, 1, 2].map((i) => (
          <div
            key={`line-${i}`}
            className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-sky-300 to-blue-500 opacity-20 pointer-events-none"
            style={{
              left: `calc(${(i + 1) * 25}% - 12px)`,
              width: "24px",
            }}
          />
        ))}
        {processSteps.map((step, i) => {
          const StepIcon = step.icon;
          return (
            <AnimatedSection key={step.num} delay={i * 120}>
              <div className="persos-gradient-border h-full">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner text-left">
                  <span className="inline-block bg-sky-100 text-sky-700 font-mono font-bold text-xs px-3 py-1 rounded-full mb-4">
                    {step.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center mb-4">
                    <StepIcon className="w-6 h-6 text-sky-500" />
                  </div>
                  <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-2">{step.title}</h3>
                  <div className="w-full h-px bg-slate-100 my-3" />
                  <p className="text-[14px] text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>

      {/* Mobile – StickyCardStack */}
      <StickyCardStack className="hidden" mobileClassName="lg:hidden" variant="light">
        {processSteps.map((step, i) => {
          const StepIcon = step.icon;
          return (
            <AnimatedSection key={step.num} delay={i * 80}>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-block bg-sky-100 text-sky-700 font-mono font-bold text-xs px-3 py-1 rounded-full">
                    {step.num}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                    <StepIcon className="w-5 h-5 text-sky-500" />
                  </div>
                </div>
                <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-2">{step.title}</h3>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </AnimatedSection>
          );
        })}
      </StickyCardStack>
    </div>
  </section>
);

/* ── Warum Persos? ── */
const uspCards = [
  { icon: RegionalExpertIcon, iconBg: "bg-sky-50", label: "Regionale Expertise", body: "Wir kennen den Berliner Pflegemarkt wie unsere Westentasche. Jede Einrichtung, jede Anforderung, jedes Gehaltsband." },
  { icon: QualityGuaranteeIcon, iconBg: "bg-sky-50", label: "Qualitätsgarantie", body: "Jede Fachkraft und Hilfskraft wird von uns persönlich geprüft: Qualifikation, Erfahrung, Zuverlässigkeit. Keine Überraschungen." },
  { icon: FastResponseIcon, iconBg: "bg-sky-50", label: "Reaktion in unter 2h", body: "Bei dringenden Anfragen antworten wir innerhalb von 2 Stunden – auch außerhalb der Bürozeiten." },
  { icon: PartnershipIcon, iconBg: "bg-sky-50", label: "Partnerschaftlich", body: "Wir denken langfristig. Keine Einmal-Deals, sondern nachhaltige Partnerschaften auf Augenhöhe." },
  { icon: FairPricingIcon, iconBg: "bg-orange-50", label: "Faire Konditionen", body: "Transparente Stundensätze ohne versteckte Kosten. Individuelle Pakete für Ihre Bedürfnisse." },
  { icon: AlwaysAvailableIcon, iconBg: "bg-sky-50", label: "24/7 erreichbar", body: "Personalengpass am Sonntagabend? Kein Problem. Unsere Notfall-Hotline ist rund um die Uhr besetzt." },
];

const WhyPersosSection = () => {
  return (
    <section className="relative py-16 md:py-24" style={{ overflowX: "clip" as any }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300/30 to-transparent" />
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-12">
          <SectionLabel className="justify-center" withBar={false}>Warum Persos?</SectionLabel>
          <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
            Was uns von anderen <GradientText>unterscheidet</GradientText>
          </h2>
          <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
            Wir sind nicht einfach ein Personaldienstleister. Wir sind Ihr strategischer Partner für nachhaltige Personallösungen.
          </p>
        </AnimatedSection>

        {/* Desktop Bento Grid */}
        <div
          className="hidden md:grid grid-cols-3 gap-5"
          style={{ gridTemplateRows: "minmax(220px, auto) minmax(220px, auto) minmax(200px, auto)" }}
        >
          {/* Karte 1: Regionale Expertise – row-span-2 */}
          <AnimatedSection delay={0} className="col-span-1 row-span-2">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-left flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${uspCards[0].iconBg} flex items-center justify-center mb-4`}>
                  <RegionalExpertIcon size={36} />
                </div>
                <p className="font-heading font-bold text-[17px] text-slate-900 mb-2">{uspCards[0].label}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{uspCards[0].body}</p>
                <img
                  src={imgSrc(berlinSkylineImg)}
                  alt="Sonnige Berlin Skyline mit Fernsehturm"
                  className="mt-auto pt-4 w-full h-[200px] object-cover rounded-xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Karte 2: Qualitätsgarantie */}
          <AnimatedSection delay={80} className="col-span-1 row-span-1">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-left flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${uspCards[1].iconBg} flex items-center justify-center mb-4`}>
                  <QualityGuaranteeIcon size={36} />
                </div>
                <p className="font-heading font-bold text-[17px] text-slate-900 mb-2">{uspCards[1].label}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{uspCards[1].body}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Karte 3: Reaktion in unter 2h */}
          <AnimatedSection delay={160} className="col-span-1 row-span-1">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-left flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${uspCards[2].iconBg} flex items-center justify-center mb-4`}>
                  <FastResponseIcon size={36} />
                </div>
                <p className="font-heading font-bold text-[17px] text-slate-900 mb-2">{uspCards[2].label}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{uspCards[2].body}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Karte 4: Partnerschaftlich */}
          <AnimatedSection delay={120} className="col-span-1 row-span-1">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-left flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${uspCards[3].iconBg} flex items-center justify-center mb-4`}>
                  <PartnershipIcon size={36} />
                </div>
                <p className="font-heading font-bold text-[17px] text-slate-900 mb-2">{uspCards[3].label}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{uspCards[3].body}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Karte 5: Faire Konditionen */}
          <AnimatedSection delay={200} className="col-span-1 row-span-1">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-left flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${uspCards[4].iconBg} flex items-center justify-center mb-4`}>
                  <FairPricingIcon size={36} />
                </div>
                <p className="font-heading font-bold text-[17px] text-slate-900 mb-2">{uspCards[4].label}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{uspCards[4].body}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Karte 6: 24/7 erreichbar – col-span-2 */}
          <AnimatedSection delay={160} className="col-span-2 row-span-1">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-left flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${uspCards[5].iconBg} flex items-center justify-center mb-4`}>
                  <AlwaysAvailableIcon size={36} />
                </div>
                <p className="font-heading font-bold text-[17px] text-slate-900 mb-2">{uspCards[5].label}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[14px] text-slate-500 leading-relaxed">{uspCards[5].body}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Karte 7: Team-Foto – dekorativ */}
          <AnimatedSection delay={240} className="col-span-1 row-span-1">
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner p-2 overflow-hidden h-full">
                <img src={imgSrc(teamPflegekraefteImg)} alt="Unser Pflegeteam" className="w-full h-full object-cover rounded-xl min-h-[180px]" loading="lazy" decoding="async" />
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Mobile – StickyCardStack */}
        <div className="md:hidden">
          <StickyCardStack variant="light">
            {uspCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="persos-gradient-border">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center shrink-0`}>
                        <Icon size={30} />
                      </div>
                      <p className="font-heading font-bold text-[17px] text-slate-900">{card.label}</p>
                    </div>
                    <div className="w-full h-px bg-slate-100 my-3" />
                    <p className="text-[14px] text-slate-500 leading-relaxed">{card.body}</p>
                    {card.label === "Regionale Expertise" && (
                      <img src={imgSrc(berlinSkylineImg)} alt="Sonnige Berlin Skyline" className="mt-4 w-full h-[160px] object-cover rounded-xl" />
                    )}
                  </div>
                </div>
              );
            })}
            <div className="p-2">
              <img src={imgSrc(teamPflegekraefteImg)} alt="Unser Pflegeteam" className="w-full h-[200px] object-cover rounded-xl" />
            </div>
          </StickyCardStack>
        </div>
      </div>
    </section>
  );
};

/* ── Einrichtungstypen mit Fotos ── */
const facilityTypes = [
  { icon: Building2, title: "Krankenhäuser & Kliniken", body: "Stationsbesetzung, OP-Personal, Intensivpflege – wir liefern qualifiziertes Personal für alle Bereiche.", image: krankenhausModern.src },
  { icon: Home, title: "Pflegeheime & Seniorenresidenzen", body: "Examinierte Altenpfleger, Pflegehelfer und Betreuungskräfte für stationäre Langzeitpflege.", image: pflegeheim.src },
  { icon: Stethoscope, title: "Ambulante Pflegedienste", body: "Flexible Unterstützung für Ihre Touren – zuverlässige Fachkräfte, die Ihre Patienten kennenlernen.", image: ambulantePflege.src },
  { icon: Activity, title: "Rehabilitationskliniken", body: "Spezialisiertes Personal für Reha-Maßnahmen, Therapiebegleitung und Übergangspflege.", image: rehaKlinik.src },
  { icon: HeartPulse, title: "Intensivpflege & Beatmung", body: "Hochqualifizierte ICU-Fachkräfte und Beatmungspfleger für anspruchsvollste Einsätze.", image: intensivpflegeBeatmung.src },
  { icon: Briefcase, title: "Arztpraxen & MVZ", body: "MFA, medizinisches Fachpersonal und Praxismanagement – passgenau für Ihre Praxis.", image: arztpraxisMvz.src },
];

const FacilityTypesSection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const scrollToAnfrage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-12">
          <SectionLabel className="justify-center" withBar={false}>Wir unterstützen</SectionLabel>
          <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
            Jede Art von <GradientText>Einrichtung</GradientText>
          </h2>
          <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
            Ob Krankenhaus, Pflegeheim oder ambulanter Dienst – wir kennen Ihre spezifischen Anforderungen.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilityTypes.map((f, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <AnimatedSection key={f.title} delay={i * 80}>
                <div
                  className="group relative rounded-2xl overflow-hidden cursor-pointer"
                  style={{ aspectRatio: "4/3" }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onTouchStart={() => setHoveredIdx(isHovered ? null : i)}
                >
                  {/* Photo */}
                  <img
                    src={f.image}
                    alt={f.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[400ms] ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                  />

                  {/* Overlay – normal */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(to top, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.20) 55%, transparent 100%)",
                      opacity: isHovered ? 0 : 1,
                    }}
                  />

                  {/* Overlay – hover (darker) */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(to top, rgba(15,23,42,0.97) 0%, rgba(15,23,42,0.75) 70%, rgba(15,23,42,0.20) 100%)",
                      opacity: isHovered ? 1 : 0,
                    }}
                  />

                  {/* Normal state – title at bottom */}
                  <div
                    className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-300"
                    style={{ opacity: isHovered ? 0 : 1 }}
                  >
                    <h3 className="font-heading font-bold text-white text-[16px] leading-snug">
                      {f.title}
                    </h3>
                  </div>

                  {/* Hover state – full content + CTA */}
                  <div
                    className="absolute inset-0 p-5 flex flex-col justify-between transition-all duration-300"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      pointerEvents: isHovered ? "auto" : "none",
                    }}
                  >
                    <div>
                      <p className="font-heading font-bold text-white/60 text-[11px] uppercase tracking-widest mb-2">
                        {f.title}
                      </p>
                      <p className="text-white text-[14px] leading-relaxed">
                        {f.body}
                      </p>
                    </div>
                    <button
                      onClick={scrollToAnfrage}
                      className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-heading font-semibold text-slate-900 transition-colors hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, hsl(198,93%,60%), hsl(217,91%,60%))" }}
                    >
                      Jetzt Personal anfragen <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Arrow icon top-right – normal state */}
                  <div
                    className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(4px)",
                      opacity: isHovered ? 0 : 0.8,
                    }}
                  >
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};


/* ── Anfrage-Formular ── */

const QuizTeaserEinrichtung = () => (
  <section className="py-16 md:py-24" style={{ background: "linear-gradient(135deg, hsl(215,38%,17%) 0%, hsl(217,45%,12%) 100%)" }}>
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 text-white/70 text-xs font-heading font-semibold uppercase tracking-widest mb-5">
            <span>📋</span> Online-Bedarfsanalyse
          </div>
          <h2 className="font-heading font-extrabold text-[24px] md:text-[34px] text-white leading-tight mb-4">
            Wie viele Fachkräfte fehlen Ihnen –{" "}
            <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
              und wie schnell liefern wir?
            </span>
          </h2>
          <p className="text-white/60 text-[15px] font-body leading-relaxed mb-6">
            Beantworten Sie 4 kurze Fragen. Björn erstellt Ihnen auf dieser Basis ein individuelles Angebot – innerhalb von 2 Stunden.
          </p>
          <div className="space-y-2.5 mb-7">
            {[
              { icon: "🏥", text: "Einrichtungstyp & Bedarfsbereiche" },
              { icon: "⚡", text: "Dringlichkeit & Zeitrahmen" },
              { icon: "📞", text: "Björn meldet sich direkt bei Ihnen" },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="text-lg w-7 text-center shrink-0">{item.icon}</span>
                <span className="text-white/75 text-[14px] font-heading">{item.text}</span>
              </div>
            ))}
          </div>
          <a href="/quiz/einrichtung/"
            className="inline-flex items-center gap-2 h-[52px] px-7 rounded-xl font-heading font-bold text-[15px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 shadow-[0_4px_20px_rgba(249,115,22,0.3)]">
            Bedarfsanalyse starten – 3 Min. <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        {/* Right: Visual card */}
        <div className="relative">
          <div className="rounded-2xl border border-white/10 overflow-hidden p-6" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)" }}>
            <p className="text-white/40 text-xs font-heading uppercase tracking-widest mb-4">Beispiel-Ergebnis</p>
            <div className="space-y-3">
              {[
                { label: "Einrichtungstyp", value: "Krankenhaus / Klinik", icon: "🏥" },
                { label: "Bedarf", value: "GKP + ITS-Fachkräfte", icon: "👩‍⚕️" },
                { label: "Dringlichkeit", value: "Sofort – diese Woche", icon: "🔴" },
                { label: "Reaktionszeit", value: "Björn meldet sich in 2h", icon: "⚡" },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between py-2.5 border-b border-white/8 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{row.icon}</span>
                    <span className="text-white/40 text-[12px] font-heading">{row.label}</span>
                  </div>
                  <span className="text-white/85 text-[13px] font-heading font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-[12px] font-heading font-semibold">Kandidatenprofile werden vorbereitet</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AnfrageSection = () => (
  <section id="anfrage" className="relative py-16 md:py-24">
    <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-sky-100/50 pointer-events-none" />
    <div className="container mx-auto px-4 relative z-10">
      <AnimatedSection className="text-center mb-10">
        <SectionLabel className="justify-center" withBar={false}>Jetzt anfragen</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
          Unverbindlich <GradientText>anfragen</GradientText>
        </h2>
        <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
          Schildern Sie uns Ihren Bedarf – wir melden uns innerhalb von 2 Stunden bei Ihnen.
        </p>
      </AnimatedSection>

      <div className="max-w-2xl mx-auto">
        <KlinikenAnfrageForm />
        <div className="flex items-center justify-center gap-3 mt-8 text-slate-500 text-sm">
          <span>Oder rufen Sie uns direkt an:</span>
          <a href="tel:+4930208475040" className="inline-flex items-center gap-1.5 text-sky-500 font-heading font-semibold hover:text-sky-600 transition-colors">
            <Phone className="w-4 h-4" />
            +49 30 208 475 040
          </a>
          <span>– 24/7 erreichbar</span>
        </div>
      </div>
    </div>
  </section>
);

export default FuerKlinikenEinrichtungen;
