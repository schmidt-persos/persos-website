import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import BjoernSection from "@/components/shared/BjoernSection";
import LeistungAnfrageForm from "@/components/kliniken/LeistungAnfrageForm";
import {
  AUGShieldIcon, NoRiskIcon, SpeedClockIcon,
  Hotline247Icon, TransparentPriceIcon, QualifiedShieldIcon,
} from "@/components/kliniken/KlinikenTrustIcons";

const trustBadges = [
  { Icon: AUGShieldIcon, highlight: "AÜG", label: "rechtssicher", desc: "Unbefristete Erlaubnis der Bundesagentur für Arbeit", variant: "sky" as const, bg: "bg-sky-50" },
  { Icon: NoRiskIcon, highlight: "0%", label: "Arbeitgeberrisiko", desc: "Lohn, Sozialabgaben, Krankengeld – alles bei uns", variant: "sky" as const, bg: "bg-sky-50" },
  { Icon: SpeedClockIcon, highlight: "<48h", label: "Besetzungszeit", desc: "Taggleich bis 48h im Rahmen der Arbeitnehmerüberlassung", variant: "sky" as const, bg: "bg-sky-50" },
  { Icon: Hotline247Icon, highlight: "24/7", label: "erreichbar", desc: "Auch am Wochenende bei dringendem Personalbedarf", variant: "sky" as const, bg: "bg-sky-50" },
  { Icon: TransparentPriceIcon, highlight: "0€", label: "versteckte Kosten", desc: "Ein Verrechnungssatz. Keine Überraschungen.", variant: "accent" as const, bg: "bg-orange-50" },
];

const vorteileLinks = [
  { Icon: AUGShieldIcon, title: "Rechtssicher nach AÜG", body: "Unsere unbefristete AÜG-Erlaubnis der Bundesagentur für Arbeit schützt Sie. Alle Überlassungen laufen sauber, gesetzeskonform und dokumentiert ab. Kein Risiko für Ihre Einrichtung.", bg: "bg-sky-50" },
  { Icon: NoRiskIcon, title: "Sie tragen kein Arbeitgeberrisiko", body: "Lohnkosten, Sozialabgaben, Urlaub, Lohnfortzahlung im Krankheitsfall – das alles liegt bei uns. Sie zahlen ausschließlich den vereinbarten Verrechnungssatz. Mehr nicht.", bg: "bg-sky-50" },
  { Icon: QualifiedShieldIcon, title: "Jede Fachkraft persönlich geprüft", body: "Kein ungeprüftes Personal. Qualifikationsnachweise, Berufserfahrung, Referenzen – wir prüfen alles persönlich bevor jemand zu Ihnen kommt.", bg: "bg-sky-50" },
];

const vorteileRechts = [
  { Icon: SpeedClockIcon, title: "Personal i.d.R. taggleich bis 48h", body: "Notfall auf Station? Wir reagieren. Qualifiziertes Personal steht oft innerhalb von 24–48 Stunden im Rahmen der AÜG bereit. Ruf uns an – auch nachts.", bg: "bg-sky-50" },
  { Icon: Hotline247Icon, title: "24/7 Notfall-Hotline", body: "Personalausfall um 22 Uhr? Kein Problem. Unsere Notfall-Hotline ist rund um die Uhr besetzt – auch am Wochenende und an Feiertagen.", bg: "bg-sky-50" },
  { Icon: TransparentPriceIcon, title: "Ein Satz. Keine Überraschungen.", body: "Klarer Verrechnungssatz pro Stunde, monatliche Abrechnung. Keine Verwaltungsgebühren, keine Aufschläge, keine Überraschungen auf der Rechnung.", bg: "bg-orange-50" },
];

const ablauf = [
  { num: "01", title: "Anfrage", desc: "Telefonisch, per Mail oder Formular. Wir melden uns in unter 2 Stunden." },
  { num: "02", title: "Matching", desc: "Wir prüfen unseren Pool und schlagen geeignete, vorqualifizierte Fachkräfte vor." },
  { num: "03", title: "Einsatzstart", desc: "Die Fachkraft startet – i.d.R. taggleich oder binnen 48h. Wir bleiben Ansprechpartner." },
  { num: "04", title: "Abrechnung", desc: "Monatlich zum vereinbarten Verrechnungssatz. Transparent, pünktlich, nachvollziehbar." },
];

const qualifikationen = [
  "Pflegefachkraft / GKP / Altenpfleger/in",
  "FGKP ITS, IMC, OP, ZNA, Onkologie, Geriatrie…",
  "Gesundheits- und Kinderkrankenpflege (GKKP)",
  "OTA / OP-Schwester / -Pfleger",
  "Wachkoma & Beatmungspflege",
  "Rettungssanitäter/in & Notfallsanitäter/in",
  "Pflegehelfer/in mit und ohne Basiskurs",
  "Stationsassistent/in & Einzelbetreuer/in",
  "Alten- und Krankenpflegehelfer/in (APH/KPH)",
  "Medizinische Fachangestellte (MFA)",
];

const faqItems = [
  { q: "Was kostet Arbeitnehmerüberlassung?", a: "Sie zahlen einen Verrechnungssatz pro Stunde – darin enthalten sind Bruttolohn, Sozialabgaben, Urlaubsgeld, Lohnfortzahlung im Krankheitsfall und Verwaltung. Kein Aufschlag, keine versteckten Kosten. Konkrete Sätze besprechen wir im Erstgespräch – sie richten sich nach Qualifikation und Einsatzdauer." },
  { q: "Wie lange kann ich eine Fachkraft leihen?", a: "Nach § 1 Abs. 1b AÜG maximal 18 aufeinanderfolgende Monate bei demselben Entleiher. Danach ist eine Übernahme in Festanstellung möglich – was viele unserer Kliniken aktiv nutzen." },
  { q: "Haftet Persos wenn eine Fachkraft einen Fehler macht?", a: "Die Fachkraft ist nach AÜG in Ihre betriebliche Weisungsstruktur integriert. Für fachliche Anleitung liegt die Verantwortung beim Entleiher. Persos haftet für Schäden die aus mangelnder Qualifikation entstehen – daher prüfen wir jede Fachkraft persönlich." },
  { q: "Kann ich die Fachkraft anschließend übernehmen?", a: "Ja – eine Übernahme in Festanstellung ist möglich und wird von uns aktiv unterstützt. Sprechen Sie uns an, wir regeln das fair und unkompliziert." },
  { q: "Was passiert bei Ausfall der Fachkraft?", a: "Wir stellen schnellstmöglich Ersatz – das ist unser Versprechen. Unsere 24/7-Hotline ist genau dafür da." },
];

const ArbeitnehmerueberlassungPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const scrollToAnfrage = () => document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: "var(--gradient-brand)" }}>
        <div className="absolute top-[-80px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.15) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(27,96%,61%,0.12) 0%, transparent 70%)" }} />
        <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-[3px] h-5 rounded-full bg-white/60" />
              <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">Für Einrichtungen & Kliniken</span>
              <div className="w-[3px] h-5 rounded-full bg-white/60" />
            </div>
            <h1 className="font-heading font-extrabold text-[32px] md:text-[56px] leading-[1.1] tracking-[-0.03em] text-white mb-5">
              Pflegepersonal kurzfristig –<br />
              <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                risikofrei nach AÜG.
              </span>
            </h1>
            <p className="text-[17px] md:text-[19px] text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
              Qualifizierte Fachkräfte und Hilfskräfte auf Abruf. Wir bleiben der Arbeitgeber – Sie zahlen nur den Verrechnungssatz. Taggleich bis 48h einsatzbereit.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <GradientButton variant="accent" onClick={scrollToAnfrage}>
                Jetzt Personal anfragen <ArrowRight className="w-4 h-4" />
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

      {/* Trust Badges – persos-gradient-border */}
      <section className="relative bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center" withBar={false}>Ihre Sicherheit</SectionLabel>
            <h2 className="font-heading font-bold text-[28px] md:text-[36px] tracking-[-0.02em] text-slate-900">
              Was Sie von uns <GradientText>erwarten können</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5" variant="light">
            {trustBadges.map((b, i) => {
              const Icon = b.Icon;
              const isOrange = b.variant === "accent";
              return (
                <AnimatedSection key={b.label} delay={i * 80}>
                  <div className="persos-gradient-border h-full">
                    <div className="persos-gradient-border-overlay" />
                    <div className="persos-gradient-border-inner flex flex-col items-center text-center">
                      <div className={`w-16 h-16 rounded-2xl ${isOrange ? "bg-orange-50" : "bg-sky-50"} flex items-center justify-center mb-4 shrink-0`}>
                        <Icon size={36} />
                      </div>
                      <GradientText variant={b.variant} className="text-3xl md:text-4xl font-extrabold leading-none mb-1">
                        {b.highlight}
                      </GradientText>
                      <p className="font-heading font-bold text-[15px] text-slate-800 mb-1">{b.label}</p>
                      <p className="text-[12px] text-slate-500 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </StickyCardStack>
        </div>
      </section>

      {/* Vorteile 2-Spalten */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Warum Persos AÜG</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Flexibilität ohne Risiko –<br />
              <GradientText>das ist unser Versprechen</GradientText>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            <div className="space-y-5">
              {vorteileLinks.map((v, i) => {
                const Icon = v.Icon;
                return (
                  <AnimatedSection key={v.title} delay={i * 100}>
                    <div className="persos-gradient-border h-full">
                      <div className="persos-gradient-border-overlay" />
                      <div className="persos-gradient-border-inner">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-2xl ${v.bg} flex items-center justify-center shrink-0`}>
                            <Icon size={28} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-1">{v.title}</h3>
                            <p className="text-[14px] text-slate-500 leading-relaxed">{v.body}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
            <div className="space-y-5">
              {vorteileRechts.map((v, i) => {
                const Icon = v.Icon;
                return (
                  <AnimatedSection key={v.title} delay={i * 100 + 50}>
                    <div className="persos-gradient-border h-full">
                      <div className="persos-gradient-border-overlay" />
                      <div className="persos-gradient-border-inner">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-2xl ${v.bg} flex items-center justify-center shrink-0`}>
                            <Icon size={28} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-1">{v.title}</h3>
                            <p className="text-[14px] text-slate-500 leading-relaxed">{v.body}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">So funktioniert's</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Von Anfrage zu Einsatz –<br /><GradientText>in 4 Schritten</GradientText>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {ablauf.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 80}>
                <div className="persos-gradient-border h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-white font-heading font-extrabold text-[18px]"
                      style={{ background: "var(--gradient-brand)" }}>
                      {step.num}
                    </div>
                    <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-[13px] text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifikationen */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Unser Personalpool</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Alle Qualifikationen –<br /><GradientText>aus einer Hand</GradientText>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="persos-gradient-border">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner p-8">
                <div className="grid md:grid-cols-2 gap-3">
                  {qualifikationen.map((q) => (
                    <div key={q} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                        <div className="w-2 h-2 rounded-full bg-sky-500" />
                      </div>
                      <span className="text-[15px] text-slate-700 font-medium">{q}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                  <GradientButton variant="accent" onClick={scrollToAnfrage}>
                    Jetzt Personal anfragen <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <BjoernSection variant="primary" />

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Häufige Fragen</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900">
              Alles zur <GradientText>Arbeitnehmerüberlassung</GradientText>
            </h2>
          </AnimatedSection>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <div className="persos-gradient-border">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner !p-0 overflow-hidden">
                    <button className="w-full text-left px-6 py-5 flex items-start justify-between gap-4" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <span className="font-heading font-semibold text-[15px] text-slate-900">{item.q}</span>
                      <GradientText className="font-bold text-xl shrink-0">{openFaq === i ? "−" : "+"}</GradientText>
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-5 text-[14px] text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{item.a}</div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <LeistungAnfrageForm service="arbeitnehmerueberlassung" bedarfPlaceholder="Welche Qualifikation? Wie viele Stunden/Schichten? Ab wann? Besondere Anforderungen?" />
    </main>
  );
};

export default ArbeitnehmerueberlassungPage;
