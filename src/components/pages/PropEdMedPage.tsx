
import { Building2, GraduationCap, Stethoscope, Target, TrendingUp, Shield, Building, ArrowRight, Check } from "lucide-react";
import { imgSrc } from "@/lib/imageHelper";

import heroImg from "@/assets/team/prop-ed-med-team.webp";
import benjaminImg from "@/assets/team/benjamin-haas-new.webp";
import logoPersos from "@/assets/persos-logo.webp";

import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedSection from "@/components/ui/AnimatedSection";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import StickyCardStack from "@/components/ui/StickyCardStack";
import { CheckmarkIcon } from "@/components/icons/UtilityIcons";

const bereiche = [
  {
    Icon: Building2,
    title: "Property",
    badge: "Immobilien",
    text: "Erwerb und Entwicklung von Bestandsimmobilien mit langfristiger Perspektive. Fokus auf werthaltige Nutzungskonzepte, nachhaltige Bewirtschaftung und innovative Wohnformen wie Service- oder betreutes Wohnen. Wir verbinden Kapitalstärke mit verantwortungsvoller Immobilienstrategie.",
  },
  {
    Icon: GraduationCap,
    title: "Education",
    badge: "Bildung",
    text: "Qualifizierung, Coaching und Weiterentwicklung von Fachkräften. Insbesondere im medizinisch-pflegerischen Umfeld fördern wir Weiterbildung, berufliche Integration und nachhaltige Fachkräftesicherung. Bildung ist für uns nicht Ergänzung, sondern strategischer Bestandteil.",
  },
  {
    Icon: Stethoscope,
    title: "Medicine",
    badge: "Versorgung",
    text: "Verknüpfung von Personal, Infrastruktur und pflegenahen Einsatzfeldern. Hier entstehen Synergien zwischen Immobilienbestand, qualifiziertem Fachpersonal und modernen Versorgungskonzepten. Wir schaffen Strukturen, in denen Versorgung wirtschaftlich und menschlich funktioniert.",
  },
];

const prinzipien = [
  { Icon: Target, title: "Unternehmerische Klarheit", text: "Klare Strukturen, definierte Prozesse und transparente Entscheidungswege." },
  { Icon: TrendingUp, title: "Strategische Weitsicht", text: "Langfristige Perspektiven statt kurzfristiger Gewinne." },
  { Icon: Shield, title: "Kapital- und Strukturstärke", text: "Solide Basis für nachhaltiges Wachstum und stabile Partnerschaften." },
  { Icon: Building, title: "Langfristiger Bestandsfokus", text: "Wir denken in Jahrzehnten, nicht in Quartalen." },
];

const stats = [
  { end: 3, suffix: "", label: "Geschäftsbereiche" },
  { end: 100, suffix: "+", label: "Partner-Einrichtungen" },
  { end: 120, suffix: "k+", label: "Besetzte Schichten" },
  { end: 24, suffix: "/7", label: "Erreichbarkeit" },
];

const visionPoints = [
  "Nachhaltige Strukturen",
  "Langfristige Bestandsstrategie",
  "Wirtschaftlich tragfähig",
  "Gesellschaftlich relevant",
];

const PropEdMed = () => {
return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center overflow-hidden">
        <img
          src={imgSrc(heroImg as any)}
          alt="PROP ED MED Team im strategischen Austausch"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/65 to-slate-900/40" />

        <div className="relative z-10 container mx-auto px-4 py-32">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <SectionLabel className="mb-4 justify-center md:justify-start">
              <span className="text-white/80">HOLDING</span>
            </SectionLabel>
            <h1 className="font-heading font-extrabold text-[40px] md:text-[56px] lg:text-[64px] leading-[1.1] text-white mb-5">
              PROP ED <GradientText>MED</GradientText>
            </h1>
            <p className="font-heading font-medium text-xl md:text-[22px] text-white/90 italic mb-6">
              Property. Education. Medicine.
            </p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {[
                { icon: Building2, label: "Property" },
                { icon: GraduationCap, label: "Education" },
                { icon: Stethoscope, label: "Medicine" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="badge-on-navy inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wider">
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VISION ───────────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <AnimatedSection className="order-2 md:order-1">
              <SectionLabel>UNSERE VISION</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3 mb-4">
                Unsere <GradientText>Vision</GradientText>
              </h2>
              <p className="text-[17px] text-slate-600 leading-relaxed mb-4">
                PROP ED MED steht für einen integrierten unternehmerischen Ansatz, der Immobilienkompetenz, Qualifizierung und medizinisch-pflegerische Perspektiven miteinander verbindet.
              </p>
              <p className="text-[15px] text-slate-500 leading-relaxed mb-6">
                Wir entwickeln nachhaltige Strukturen, in denen Wohnen, Arbeiten und Versorgung sinnvoll ineinandergreifen. Dabei verfolgen wir eine langfristige Bestandsstrategie und denken Projekte nicht isoliert, sondern ganzheitlich – wirtschaftlich tragfähig und gesellschaftlich relevant.
              </p>
              <div className="space-y-3">
                {visionPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckmarkIcon className="text-sky-500 shrink-0" />
                    <span className="text-[15px] text-slate-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={150} className="order-1 md:order-2">
              <div className="rounded-2xl overflow-hidden shadow-sky">
                <img
                  src={imgSrc(benjaminImg as any)}
                  alt="Benjamin Haas – Gründer & Geschäftsführer"
                  className="w-full h-[400px] object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── BEREICHE ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <SectionLabel className="justify-center">UNSERE BEREICHE</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3">
                Drei Säulen. Eine <GradientText>Vision.</GradientText>
              </h2>
            </div>
          </AnimatedSection>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {bereiche.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 100}>
                <div className="persos-gradient-border group hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner p-7 h-full">
                    <div className="icon-pill-md mb-4">
                      <b.Icon className="w-6 h-6 text-sky-500" />
                    </div>
                    <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-3">{b.title}</h3>
                    <div className="h-px bg-slate-100 mb-3" />
                    <p className="text-[14px] text-slate-500 leading-relaxed mb-4">{b.text}</p>
                    <span className="badge-sky text-[11px]">{b.badge}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <StickyCardStack stickyTop={72} stickyIncrement={12}>
              {bereiche.map((b) => (
                <div key={b.title} className="persos-gradient-border">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner p-6">
                    <div className="icon-pill-md mb-4">
                      <b.Icon className="w-6 h-6 text-sky-500" />
                    </div>
                    <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-2">{b.title}</h3>
                    <div className="h-px bg-slate-100 mb-2" />
                    <p className="text-[14px] text-slate-500 leading-relaxed mb-3">{b.text}</p>
                    <span className="badge-sky text-[11px]">{b.badge}</span>
                  </div>
                </div>
              ))}
            </StickyCardStack>
          </div>
        </div>
      </section>

      {/* ── PERSOS SPOTLIGHT ─────────────────────────────────── */}
      <section className="section-navy py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <span className="section-label-on-navy">OPERATIVE EINHEIT</span>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-4 mb-1">
                Persos
              </h2>
              <p className="font-heading font-medium text-xl text-white/70 mb-4">Personal Services</p>
              <p className="text-white/60 text-[15px] leading-relaxed max-w-2xl mx-auto mb-10">
                Persos Personal Services ist die operative Gesellschaft der PROP ED MED Gruppe im Bereich Personalvermittlung, Arbeitnehmerüberlassung und Qualifikation. Als Schnittstelle zwischen Fachkräften, Einrichtungen und Unternehmen sorgt Persos für professionelle Besetzung, strukturierte Prozesse und nachhaltige Zusammenarbeit.
              </p>

              <div className="persos-gradient-card rounded-2xl p-8 max-w-xl mx-auto text-left">
                <div className="flex items-center gap-3 mb-5">
                  <img src={imgSrc(logoPersos)} alt="Persos Logo" className="w-8 h-8 object-contain" />
                  <span className="font-heading font-bold text-white text-lg tracking-wide">
                    PERSOS <span className="font-normal text-white/70 text-sm">PERSONAL SERVICES</span>
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  {["Personalvermittlung", "Arbeitnehmerüberlassung", "Qualifikation"].map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 text-white/90 text-[13px]">
                      <Check className="w-4 h-4 text-white/70 shrink-0" />
                      {item}
                    </span>
                  ))}
                </div>
                <a href="/pflegekraefte">
                  <GradientButton variant="accent">
                    Zu Persos Personal <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-sky-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <AnimatedSection key={stat.label}>
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                <p className="text-white/50 text-sm font-heading font-medium mt-2">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINZIPIEN ───────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <SectionLabel className="justify-center">WAS UNS ANTREIBT</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3">
                Substanz statt <GradientText>Größenwahn.</GradientText>
              </h2>
            </div>
          </AnimatedSection>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {prinzipien.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 100}>
                <div className="persos-gradient-border group hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner p-6 h-full">
                    <div className="flex items-start gap-4">
                      <div className="icon-pill-md shrink-0">
                        <p.Icon className="w-6 h-6 text-sky-500" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-1">{p.title}</h3>
                        <p className="text-[14px] text-slate-500 leading-relaxed">{p.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <StickyCardStack stickyTop={72} stickyIncrement={12}>
              {prinzipien.map((p) => (
                <div key={p.title} className="persos-gradient-border">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner p-5">
                    <div className="flex items-start gap-4">
                      <div className="icon-pill-md shrink-0">
                        <p.Icon className="w-6 h-6 text-sky-500" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-1">{p.title}</h3>
                        <p className="text-[14px] text-slate-500 leading-relaxed">{p.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </StickyCardStack>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-slate-900 mb-8 max-w-xl mx-auto">
              Mehr über unsere <GradientText>operative Einheit</GradientText>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/pflegekraefte">
                <GradientButton variant="accent" className="w-full sm:w-auto">
                  Pflegekräfte <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </a>
              <a href="/ueber-uns">
                <GradientButton variant="primary" className="w-full sm:w-auto">
                  Über Persos <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default PropEdMed;
