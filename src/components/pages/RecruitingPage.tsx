// RecruitingPage.tsx – Astro-kompatibler Wrapper für RecruitingLanding
// useParams/Navigate entfernt – data kommt direkt als Props von Astro
import { useState, useRef, ReactNode } from "react";
import {
  ArrowRight, Star, Phone, Clock, ChevronLeft, ChevronRight,
  Check, Stethoscope, Pill, ClipboardList, HeartPulse, Users, ShieldPlus,
  Heart, Activity, MessageCircle, Siren, Ambulance, Wrench,
  GraduationCap, Stamp, HeartHandshake,
} from "lucide-react";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import { motion, AnimatePresence } from "framer-motion";
import { type RecruitingPageData } from "@/data/recruitingData";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import { useIsMobile } from "@/hooks/use-mobile";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import StickyCardStack from "@/components/ui/StickyCardStack";
import RecruitingApplyModal from "@/components/recruiting/RecruitingApplyModal";
import LaraSection from "@/components/shared/LaraSection";
import { GoogleLogoSVG } from "@/components/icons/HeroIcons";
import SocialProofSection from "@/components/shared/SocialProofSection";
import { AnimatedEuroIcon } from "@/components/icons/AnimatedBenefitIcons";
import TaskShowcase from "@/components/recruiting/TaskShowcase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import bewerbungImg from "@/assets/jobs/bewerbung-persos.webp";
import stepImg1 from "@/assets/process-step-1-bewerbung.webp";
import stepImg2 from "@/assets/process-step-2-gespraech.webp";
import stepImg3 from "@/assets/process-step-3-einsatz.webp";
import laraImg from "@/assets/team/lara.webp";
import logoImg from "@/assets/persos-logo.webp";

function injectPayAsterisk(text: string): ReactNode {
  // Suche nach * im String – an dieser Stelle den klickbaren Stern einfügen
  const idx = text.indexOf("*");
  if (idx === -1) return <>{text}</>;
  return <>{text.slice(0, idx)}<PayAsterisk />{text.slice(idx + 1)}</>;
}

const taskIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope, Pill, ClipboardList, HeartPulse, Users, ShieldPlus,
  Heart, Activity, MessageCircle, Siren, Ambulance, Wrench,
};

const benefitVisualAccents: Record<string, { accent: string; type: "number" | "svg" }> = {
  money: { accent: "", type: "number" },
  sun: { accent: "32", type: "number" },
  user: { accent: "calendar", type: "svg" },
  briefcase: { accent: "∞", type: "number" },
  car: { accent: "0€", type: "number" },
};

const BenefitAccentSVG = ({ icon }: { icon: string }) => {
  if (icon === "user") return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <rect x="5" y="8" width="30" height="26" rx="4" stroke="url(#grad-accent)" strokeWidth="2" />
      <line x1="5" y1="16" x2="35" y2="16" stroke="url(#grad-accent)" strokeWidth="2" />
      <line x1="13" y1="4" x2="13" y2="12" stroke="url(#grad-accent)" strokeWidth="2" strokeLinecap="round" />
      <line x1="27" y1="4" x2="27" y2="12" stroke="url(#grad-accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M15 25l4 4 6-8" stroke="url(#grad-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <defs><linearGradient id="grad-accent" x1="0" y1="0" x2="40" y2="40"><stop offset="0%" stopColor="hsl(198,93%,60%)" /><stop offset="100%" stopColor="hsl(217,91%,60%)" /></linearGradient></defs>
    </svg>
  );
  if (icon === "briefcase") return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <path d="M20 4L6 10v10c0 9 6 16 14 18 8-2 14-9 14-18V10L20 4z" stroke="url(#grad-shield)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 21l4 4 8-8" stroke="url(#grad-shield)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <defs><linearGradient id="grad-shield" x1="0" y1="0" x2="40" y2="40"><stop offset="0%" stopColor="hsl(198,93%,60%)" /><stop offset="100%" stopColor="hsl(217,91%,60%)" /></linearGradient></defs>
    </svg>
  );
  return null;
};

interface Props { data: RecruitingPageData; }

const RecruitingPage = ({ data }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const isMobile = useIsMobile();

  // Hero carousel
  const heroImages = data.heroImages;

  const photoSteps = [
    { img: stepImg1, step: "01", title: "Bewerbung einreichen", desc: "Formular ausfüllen – dauert 60 Sekunden." },
    { img: stepImg2, step: "02", title: "Persönliches Gespräch", desc: "Lara meldet sich innerhalb von 24h." },
    { img: stepImg3, step: "03", title: "Einsatz starten", desc: "Meist innerhalb weniger Tage einsatzbereit." },
  ];

  const requirementIcons = [GraduationCap, Stamp, HeartHandshake, Clock, MessageCircle];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center overflow-hidden">
        {heroImages.map((img, i) => (
          <motion.div key={i} className="absolute inset-0" initial={false}
            animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 1.05 }}
            transition={{ opacity: { duration: 1.2, ease: "easeInOut" }, scale: { duration: 8, ease: "linear" } }}>
            <img src={typeof img === "string" ? img : (img as any).src} alt="" role="presentation" className="w-full h-full object-cover" />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <AnimatedSection><SectionLabel className="text-white/80 mb-4">Deine Karriere bei Persos</SectionLabel></AnimatedSection>
            <AnimatedSection delay={100}>
              <h1 className="font-heading font-extrabold text-[32px] md:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.02em] text-white mb-4">{data.heroH1}</h1>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p className="text-[16px] md:text-[18px] text-white/75 leading-relaxed mb-6 max-w-xl">{injectPayAsterisk(data.heroSub)}</p>
            </AnimatedSection>
            <AnimatedSection delay={250}>
              <p className="text-[15px] text-white/50 max-w-xl leading-relaxed mb-6">{data.heroIntro}</p>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <div className="flex items-center gap-2 text-sm text-white/70 mb-8">
                <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-sky-400 text-sky-400" />)}</div>
                <span>Bereits <strong className="text-white">120.000+ Schichten</strong> besetzt</span>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={350}>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3 inline-flex flex-col gap-1 mb-8">
                <div className="flex items-center gap-3">
                  <span className="font-heading font-extrabold text-[22px] md:text-[26px] text-white">{data.salary}<PayAsterisk /></span>
                  <span className="text-[13px] text-white/60">{data.salaryDetail}</span>
                </div>
                {(data as any).salaryNote && (
                  <span className="text-[12px] text-white/50 italic">{(data as any).salaryNote}</span>
                )}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={400}>
              <GradientButton variant="accent" onClick={() => setModalOpen(true)} className="mr-3">
                Jetzt bewerben <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </AnimatedSection>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 4v10M5 10l4 4 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </motion.div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <SocialProofSection />

      {/* TASKS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Dein Arbeitsalltag</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mt-2">
              Was dich bei uns erwartet
            </h2>
          </AnimatedSection>
          <TaskShowcase tasks={data.tasks} onOpenModal={() => setModalOpen(true)} taskIconMap={taskIconMap} />
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 md:py-28" style={{ background: "var(--gradient-brand)" }}>
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-[3px] h-5 rounded-full bg-white/60" />
              <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">Deine Benefits</span>
              <div className="w-[3px] h-5 rounded-full bg-white/60" />
            </div>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-white mb-3">
              Was Persos dir bietet
            </h2>
          </AnimatedSection>
          <StickyCardStack variant="glass" className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.benefits.map((benefit, i) => {
              const va = benefitVisualAccents[benefit.icon];
              return (
                <div key={benefit.title} className="benefit-card h-full">
                    <div className="benefit-icon-pill mb-4">
                      {va?.type === "svg" ? <BenefitAccentSVG icon={benefit.icon} /> : benefit.icon === "money" ? <AnimatedEuroIcon /> : (
                        <span className="font-heading font-extrabold text-[22px] text-white">{va?.accent}</span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-[18px] text-white mb-1">{injectPayAsterisk(benefit.title)}</h3>
                    <p className="text-[13px] text-white/70 mb-2">{benefit.subtitle}</p>
                    <p className="text-[13px] text-white/60 leading-relaxed">{benefit.description}</p>
                  </div>
              );
            })}

            {/* ── 6. Karte: Jetzt bewerben – dunkle CTA-Karte ─────────── */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="benefit-card h-full flex items-stretch text-left group cursor-pointer w-full p-0"
              style={{
                background: "linear-gradient(145deg, hsl(217,45%,6%) 0%, hsl(217,40%,10%) 100%)",
                border: "1px solid rgba(255,255,255,0.10)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 24px 48px rgba(0,0,0,0.35)",
                transition: "all 0.25s ease",
                overflow: "hidden",
              }}
            >
              {/* Lara Foto – links */}
              <div className="relative w-[42%] shrink-0 overflow-hidden">
                <img
                  src={laraImg.src}
                  alt="Lara – Deine Ansprechpartnerin bei Persos"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                  style={{ filter: "brightness(0.85)" }}
                />
                {/* Gradient-Fade rechts */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to right, transparent 55%, hsl(217,42%,8%) 100%)" }}
                />
                {/* Online-Dot */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
                  <span className="text-[10px] font-heading text-white/70">Online</span>
                </div>
              </div>

              {/* Content – rechts */}
              <div className="flex-1 flex flex-col justify-between p-5 relative">
                {/* Glow */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)" }}
                />
                <div className="relative z-10">
                  <p className="text-[10px] font-heading font-semibold uppercase tracking-[0.14em] text-orange-400/80 mb-2">
                    Kostenlos · Kein Lebenslauf
                  </p>
                  <h3 className="font-heading font-extrabold text-[16px] leading-snug text-white mb-2">
                    In 30 Sek.<br />bewerben
                  </h3>
                  <p className="text-[11px] text-white/45 leading-relaxed">
                    Lara meldet sich<br />innerhalb von 24h.
                  </p>
                </div>
                {/* CTA */}
                <div
                  className="relative z-10 mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-heading font-semibold text-[11px] text-white self-start group-hover:gap-2.5 transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, hsl(27,96%,58%), hsl(25,94%,50%))",
                    boxShadow: "0 4px 14px rgba(249,115,22,0.4)",
                  }}
                >
                  Jetzt starten
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform duration-200">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>

          </StickyCardStack>
        </div>
      </section>

      {/* BENEFITS DISCLAIMER */}
      <div className="container mx-auto px-4 pb-2">
        <p className="text-[11px] text-slate-400 leading-relaxed max-w-3xl">
          * Gehaltsangaben beziehen sich auf Bruttoverdienste bei Vollzeittätigkeit (151,67 Std./Monat) im sozialversicherungspflichtigen Beschäftigungsverhältnis. Die tatsächliche Vergütung richtet sich nach Qualifikation, einschlägiger Berufserfahrung und Einsatzbereich gemäß TV GVP/DGB. Angaben sind unverbindlich und dienen der Orientierung.
        </p>
      </div>

      {/* REQUIREMENTS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-10">
            <SectionLabel className="justify-center">Voraussetzungen</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900 mt-2">
              Was du mitbringen solltest
            </h2>
          </AnimatedSection>
          <div className="space-y-4">
            {data.requirements.map((req, i) => {
              const Icon = requirementIcons[i] ?? Check;
              return (
                <AnimatedSection key={i} delay={i * 60}>
                  <div className="persos-gradient-border">
                    <div className="persos-gradient-border-overlay" />
                    <div className="persos-gradient-border-inner flex items-center gap-4">
                      <div className="icon-pill-md shrink-0"><Icon className="w-5 h-5 text-sky-700" /></div>
                      <p className="text-[15px] text-slate-700 leading-relaxed">{req}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 md:py-28" style={{ background: "hsl(215, 40%, 13%)" }}>
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <div className="section-label-on-navy mb-5"><span>In 3 Schritten zum Job</span></div>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-white">
              So einfach geht's
            </h2>
          </AnimatedSection>
          <StickyCardStack variant="dark" className="grid md:grid-cols-3 gap-6">
            {photoSteps.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 100}>
                <div className="persos-card-on-navy overflow-hidden">
                  <div className="relative h-[200px]">
                    <img src={typeof step.img === "string" ? step.img : (step.img as any).src} alt={step.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="font-heading font-black text-[40px] leading-none text-white/20">{step.step}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-[18px] text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-[14px] text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </StickyCardStack>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}

      {/* LARA */}
      <LaraSection onOpenModal={() => setModalOpen(true)} variant="primary" />

      {/* FAQ */}
      {data.faqs.length > 0 && (
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <AnimatedSection className="text-center mb-10">
              <SectionLabel className="justify-center">FAQ</SectionLabel>
              <h2 className="font-heading font-extrabold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900 mt-2">
                Häufige Fragen
              </h2>
            </AnimatedSection>
            <Accordion type="single" collapsible className="space-y-3">
              {data.faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="persos-card px-6">
                  <AccordionTrigger className="font-heading font-semibold text-[16px] text-slate-900 text-left hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-slate-600 leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="py-20 md:py-28" style={{ background: "var(--gradient-brand)" }}>
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-white mb-4">
              Bereit für deinen nächsten Schritt?
            </h2>
            <p className="text-[17px] text-white/75 mb-8 max-w-xl mx-auto">
              Bewirb dich jetzt – kostenlos, unverbindlich und in unter 60 Sekunden.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GradientButton variant="accent" onClick={() => setModalOpen(true)}>
                <Clock className="w-4 h-4" /> Jetzt in 60 Sekunden bewerben <ArrowRight className="w-4 h-4" />
              </GradientButton>
              <a href="tel:+4930208475040" className="flex items-center gap-2 text-white font-heading font-semibold text-[16px] hover:text-white/80 transition-colors">
                <Phone className="w-5 h-5" /> +49 30 208 475 040
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <RecruitingApplyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} profession={data.profession} displayName={data.displayName} />
    </>
  );
};

export default RecruitingPage;
