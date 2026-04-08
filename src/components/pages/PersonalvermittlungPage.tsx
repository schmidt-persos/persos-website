import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import BjoernSection from "@/components/shared/BjoernSection";
import LeistungAnfrageForm from "@/components/kliniken/LeistungAnfrageForm";
import {
  PersonMatchIcon, LockDiscreetIcon, SuccessFeeIcon,
  QualifiedShieldIcon, PartnershipIcon,
} from "@/components/kliniken/KlinikenTrustIcons";

const trustBadges = [
  { Icon: PersonMatchIcon, highlight: "100%", label: "persönlich", desc: "Kein Algorithmus – echtes Matching durch unser Team", variant: "sky" as const, bg: "bg-sky-50" },
  { Icon: QualifiedShieldIcon, highlight: "∅", label: "Massenversand", desc: "Nur vorqualifizierte, geprüfte Kandidaten", variant: "sky" as const, bg: "bg-sky-50" },
  { Icon: LockDiscreetIcon, highlight: "100%", label: "diskret", desc: "Laufende Mitarbeiter erfahren nichts", variant: "accent" as const, bg: "bg-orange-50" },
  { Icon: SuccessFeeIcon, highlight: "0€", label: "bei Misserfolg", desc: "Erfolgsbasiert – Sie zahlen nur bei Einstellung", variant: "accent" as const, bg: "bg-orange-50" },
  { Icon: PartnershipIcon, highlight: "∞", label: "Nachbetreuung", desc: "Wir begleiten Sie durch den gesamten Onboarding-Prozess", variant: "sky" as const, bg: "bg-sky-50" },
];

const vergleich = [
  { label: "Arbeitgeber", av: "Ihre Einrichtung", zeit: "Persos" },
  { label: "Kosten", av: "Einmaliges Honorar", zeit: "Laufender Verrechnungssatz" },
  { label: "Vertragsdauer", av: "Unbegrenzt", zeit: "Max. 18 Monate (AÜG)" },
  { label: "Eignung für", av: "Schlüsselpositionen, Führung", zeit: "Kurzfristiger Bedarf" },
  { label: "Risiko", av: "Nachbesetzungsgarantie", zeit: "Ersatzstellung bei Ausfall" },
];

const vorteile = [
  { Icon: PersonMatchIcon, title: "Persönliches Matching", body: "Kein Datenbankabgleich. Wir sprechen persönlich mit Kandidaten und prüfen ob Qualifikation, Persönlichkeit und Teamkultur passen. Sie sehen nur wen wir wirklich empfehlen würden.", bg: "bg-sky-50" },
  { Icon: QualifiedShieldIcon, title: "Vorqualifiziert & geprüft", body: "Qualifikationsnachweise, Berufserfahrung, Referenzen – wir prüfen alles persönlich. Kein Kandidat kommt zu Ihnen ohne unser explizites Okay.", bg: "bg-sky-50" },
  { Icon: LockDiscreetIcon, title: "100 % diskret", body: "Laufende Mitarbeiter erfahren nichts. Wir suchen passiv und aktiv – ohne öffentliche Stellenausschreibungen die intern für Unruhe sorgen könnten.", bg: "bg-orange-50" },
  { Icon: SuccessFeeIcon, title: "Erfolgsbasiert", body: "Kein Aufwand, kein Fixkostenrisiko. Unsere Vergütung ist ein einmaliges Honorar – fällig erst wenn Ihre neue Kraft den Vertrag unterschreibt.", bg: "bg-orange-50" },
];

const ablauf = [
  { num: "01", title: "Briefing", desc: "Wir lernen Ihre Einrichtung kennen. Persönlich, nicht per Formular." },
  { num: "02", title: "Suche", desc: "Wir aktivieren unser Netzwerk und sprechen Kandidaten direkt an." },
  { num: "03", title: "Vorauswahl", desc: "Sie erhalten nur passende, geprüfte Kandidatenprofile." },
  { num: "04", title: "Einstellung", desc: "Finales Gespräch durch Sie. Wir begleiten das Onboarding." },
];

const faqItems = [
  { q: "Was kostet die Personalvermittlung?", a: "Unser Honorar ist erfolgsbasiert – einmalig, fällig bei erfolgreicher Einstellung. Die Höhe richtet sich nach Qualifikation und Gehaltsband. Konkrete Konditionen besprechen wir transparent im Erstgespräch." },
  { q: "Wie lange dauert eine Vermittlung?", a: "Für häufig gesuchte Positionen wie GKP oder Altenpflege oft 2–4 Wochen. Für spezialisierte Positionen wie FGKP ITS planen wir 4–8 Wochen ein. Wir halten Sie laufend auf dem Laufenden." },
  { q: "Was passiert wenn die neue Fachkraft die Probezeit nicht besteht?", a: "Wir bieten eine Nachbesetzungsgarantie. Bei Scheitern innerhalb der Probezeit starten wir erneut – ohne zusätzliches Honorar. Die genauen Konditionen regeln wir vertraglich." },
  { q: "Können intern nicht besetzbare Stellen vermittelt werden?", a: "Gerade dann. Viele unserer Aufträge kommen von Einrichtungen, die eine Stelle seit Monaten nicht besetzen konnten. Unser Netzwerk und unsere direkte Kandidatenansprache löst das oft schnell." },
];

const PersonalvermittlungPage = () => {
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
              Feste Stellen besetzen –<br />
              <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                ohne monatelange Suche.
              </span>
            </h1>
            <p className="text-[17px] md:text-[19px] text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
              Persönliches Matching, vorqualifizierte Kandidaten, 100 % diskret. Erfolgsbasiert – Sie zahlen nur bei erfolgreicher Einstellung.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <GradientButton variant="accent" onClick={scrollToAnfrage}>
                Jetzt Vermittlung anfragen <ArrowRight className="w-4 h-4" />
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

      {/* Trust Badges */}
      <section className="relative bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center" withBar={false}>Unsere Arbeitsweise</SectionLabel>
            <h2 className="font-heading font-bold text-[28px] md:text-[36px] tracking-[-0.02em] text-slate-900">
              Vermittlung die <GradientText>wirklich funktioniert</GradientText>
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
                      <div className={`w-16 h-16 rounded-2xl ${b.bg} flex items-center justify-center mb-4 shrink-0`}>
                        <Icon size={36} />
                      </div>
                      <GradientText variant={b.variant} className="text-3xl md:text-4xl font-extrabold leading-none mb-1">{b.highlight}</GradientText>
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

      {/* Vergleich AÜG vs. Direktvermittlung */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-10">
            <SectionLabel className="justify-center">Direktvermittlung vs. Zeitarbeit</SectionLabel>
            <h2 className="font-heading font-extrabold text-[26px] md:text-[36px] tracking-[-0.02em] text-slate-900">
              Der entscheidende <GradientText>Unterschied</GradientText>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="persos-gradient-border">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner !p-0 overflow-hidden">
                <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-100">
                  <div className="p-4 text-[12px] font-heading font-bold uppercase tracking-wider text-slate-400" />
                  <div className="p-4 text-center">
                    <span className="text-[13px] font-heading font-bold text-sky-600 uppercase tracking-wider">Direktvermittlung</span>
                  </div>
                  <div className="p-4 text-center">
                    <span className="text-[13px] font-heading font-bold text-slate-400 uppercase tracking-wider">Zeitarbeit</span>
                  </div>
                </div>
                {vergleich.map((row, i) => (
                  <div key={row.label} className={`grid grid-cols-3 border-b border-slate-50 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                    <div className="p-4 text-[13px] font-heading font-semibold text-slate-500">{row.label}</div>
                    <div className="p-4 text-center">
                      <span className="text-[14px] font-heading font-bold text-sky-700">{row.av}</span>
                    </div>
                    <div className="p-4 text-center">
                      <span className="text-[13px] text-slate-400">{row.zeit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">So unterscheiden wir uns</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Kein Headhunter –<br /><GradientText>ein echter Partner</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto" variant="light">
            {vorteile.map((v, i) => {
              const Icon = v.Icon;
              return (
                <AnimatedSection key={v.title} delay={i * 80}>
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
          </StickyCardStack>
        </div>
      </section>

      {/* Ablauf */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Der Prozess</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Von Anfrage zur <GradientText>Einstellung</GradientText>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {ablauf.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 80}>
                <div className="persos-gradient-border h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-white font-heading font-extrabold text-[18px]" style={{ background: "var(--gradient-brand)" }}>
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

      <BjoernSection variant="primary" />

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Häufige Fragen</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900">
              Alles zur <GradientText>Direktvermittlung</GradientText>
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
                    {openFaq === i && <div className="px-6 pb-5 text-[14px] text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{item.a}</div>}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <LeistungAnfrageForm service="personalvermittlung" bedarfPlaceholder="Welche Position? Qualifikation, Führungsverantwortung, Wunschstarttermin? Je mehr Details, desto gezielter suchen wir." />
    </main>
  );
};

export default PersonalvermittlungPage;
