import { useState } from "react";
import { ArrowRight, Target, UserCheck, Lock, TrendingUp, CheckCircle } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import LeistungHero from "@/components/kliniken/LeistungHero";
import LeistungAnfrageForm from "@/components/kliniken/LeistungAnfrageForm";
import BjoernSection from "@/components/shared/BjoernSection";

const vorteile = [
  {
    icon: Target,
    title: "Persönliches Matching statt Massenversand",
    body: "Kein Datenbankabgleich, kein Algorithmus. Wir sprechen persönlich mit Kandidaten und prüfen ob Qualifikation, Persönlichkeit und Kultur zu Ihrer Einrichtung passen.",
    color: "sky",
  },
  {
    icon: UserCheck,
    title: "Vorqualifiziert & persönlich geprüft",
    body: "Jede Kandidatin und jeder Kandidat wird von uns interviewt, Qualifikationen werden geprüft, Referenzen eingeholt. Sie sehen nur wen wir wirklich empfehlen würden.",
    color: "blue",
  },
  {
    icon: Lock,
    title: "100 % diskret",
    body: "Laufende Mitarbeiter erfahren nichts. Wir suchen passiv und aktiv – ohne öffentliche Stellenausschreibungen die intern für Unruhe sorgen.",
    color: "orange",
  },
  {
    icon: TrendingUp,
    title: "Erfolgsbasiert – Sie zahlen nur bei Einstellung",
    body: "Kein Aufwand, kein Risiko, keine Fixkosten. Unsere Vergütung ist erfolgsbasiert. Erst wenn Ihre neue Kraft den Vertrag unterschreibt, fällt ein Honorar an.",
    color: "sky",
  },
];

const ablauf = [
  { num: "01", title: "Briefing", desc: "Wir lernen Ihre Einrichtung, das Team und die Anforderungen kennen. Persönlich, nicht per Formular." },
  { num: "02", title: "Suche", desc: "Wir aktivieren unser Netzwerk – diskret, aktiv und passiv. Wir sprechen Kandidaten direkt an." },
  { num: "03", title: "Vorauswahl", desc: "Wir interviewen, prüfen Qualifikationen und präsentieren Ihnen nur passende Kandidatenprofile." },
  { num: "04", title: "Einstellung", desc: "Sie führen das finale Gespräch. Wir begleiten den Onboarding-Prozess und bleiben Ansprechpartner." },
];

const faqItems = [
  {
    q: "Was kostet die Personalvermittlung?",
    a: "Unsere Vergütung ist erfolgsbasiert – ein einmaliges Honorar, das erst bei erfolgreicher Einstellung fällig wird. Die genaue Höhe richtet sich nach Qualifikation und Gehaltsband. Konkrete Konditionen besprechen wir im Erstgespräch.",
  },
  {
    q: "Wie lange dauert eine Vermittlung?",
    a: "Das hängt von Qualifikation und Verfügbarkeit ab. Für häufig gesuchte Positionen wie GKP oder Altenpflege haben wir oft innerhalb von 2–4 Wochen passende Kandidaten. Für spezialisierte Positionen wie FGKP ITS planen wir 4–8 Wochen ein.",
  },
  {
    q: "Was passiert wenn die neue Fachkraft die Probezeit nicht besteht?",
    a: "Wir bieten eine Nachbesetzungsgarantie. Im Falle des Scheiterns innerhalb der Probezeit starten wir die Suche erneut – ohne zusätzliches Honorar. Die genauen Konditionen regeln wir vertraglich.",
  },
  {
    q: "Können wir auch intern nicht besetzbare Stellen vermitteln lassen?",
    a: "Gerade dann. Viele unserer Aufträge kommen von Einrichtungen, die eine Stelle seit Monaten nicht besetzen konnten. Unser Netzwerk und unsere direkte Ansprache von passiven Kandidaten löst das oft schnell.",
  },
];

const PersonalvermittlungPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const scrollToAnfrage = () => document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <LeistungHero
        label="Für Einrichtungen & Kliniken"
        headline="Feste Stellen besetzen –"
        headlineAccent="ohne monatelange Suche."
        subline="Persönliches Matching, vorqualifizierte Kandidaten, absolute Diskretion. Erfolgsbasiert – Sie zahlen nur bei Einstellung."
        ctaPrimary="Jetzt Vermittlung anfragen"
        onAnfrage={scrollToAnfrage}
      />

      {/* Unterschied zu AÜG */}
      <section className="py-16 md:py-20 bg-sky-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection>
            <GlassCard className="p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <SectionLabel>Direktvermittlung vs. Zeitarbeit</SectionLabel>
                  <h2 className="font-heading font-bold text-[24px] text-slate-900 mb-4">
                    Der entscheidende Unterschied
                  </h2>
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    Bei der Direktvermittlung wird die Fachkraft direkt Ihr Angestellter – kein Verrechnungssatz, keine laufenden Kosten. Einmalig unser Honorar, langfristig Ihr Gewinn.
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Arbeitgeber", av: "Ihre Einrichtung", zeit: "Persos" },
                    { label: "Kosten", av: "Einmaliges Honorar", zeit: "Laufender Verrechnungssatz" },
                    { label: "Dauer", av: "Unbegrenzt", zeit: "Max. 18 Monate AÜG" },
                    { label: "Eignung für", av: "Schlüsselpositionen, Führung", zeit: "Kurzfristiger Bedarf" },
                  ].map((row) => (
                    <div key={row.label} className="grid grid-cols-3 gap-2 text-[13px]">
                      <span className="font-heading font-semibold text-slate-500">{row.label}</span>
                      <span className="text-sky-700 font-medium">{row.av}</span>
                      <span className="text-slate-400">{row.zeit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Unsere Arbeitsweise</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              So unterscheiden wir uns –<br />
              <GradientText>von anderen Headhuntern</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack className="grid md:grid-cols-2 gap-6" variant="light">
            {vorteile.map((v, i) => {
              const Icon = v.icon;
              const accent = v.color === "orange" ? "text-orange-500 bg-orange-50" : v.color === "blue" ? "text-blue-500 bg-blue-50" : "text-sky-500 bg-sky-50";
              return (
                <AnimatedSection key={v.title} delay={i * 100}>
                  <GlassCard className="p-7 h-full">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${accent}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-[20px] text-slate-900 mb-2">{v.title}</h3>
                    <p className="text-[15px] text-slate-500 leading-relaxed">{v.body}</p>
                  </GlassCard>
                </AnimatedSection>
              );
            })}
          </StickyCardStack>
        </div>
      </section>

      {/* Ablauf */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Der Prozess</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Von der Anfrage zur <GradientText>Einstellung</GradientText>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {ablauf.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 100}>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-heading font-bold text-[18px]"
                    style={{ background: "var(--gradient-brand)" }}>
                    {step.num}
                  </div>
                  <h3 className="font-heading font-bold text-[18px] text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-[14px] text-slate-500 leading-relaxed">{step.desc}</p>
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
                <GlassCard hover={false} className="overflow-hidden">
                  <button className="w-full text-left p-6 flex items-start justify-between gap-4"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className="font-heading font-semibold text-[16px] text-slate-900">{item.q}</span>
                    <span className="text-sky-500 font-bold text-xl shrink-0">{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-6 text-[15px] text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {item.a}
                    </div>
                  )}
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <LeistungAnfrageForm
        service="personalvermittlung"
        bedarfPlaceholder="Welche Position suchen Sie? Qualifikation, Führungsverantwortung, gewünschter Starttermin? Je mehr Sie uns mitteilen, desto gezielter suchen wir."
      />
    </main>
  );
};

export default PersonalvermittlungPage;
