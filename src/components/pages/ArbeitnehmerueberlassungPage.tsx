import { useState } from "react";
import { ArrowRight, ShieldCheck, Clock, Users, FileText, CheckCircle, AlertCircle } from "lucide-react";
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
    icon: ShieldCheck,
    title: "Sie tragen kein Arbeitgeberrisiko",
    body: "Wir bleiben der Arbeitgeber. Lohnkosten, Sozialabgaben, Krankentagegeld – alles bei uns. Sie zahlen nur den vereinbarten Verrechnungssatz. Keine versteckten Kosten.",
    color: "sky",
  },
  {
    icon: Clock,
    title: "Personal i.d.R. taggleich bis 48h",
    body: "Notfall auf Station? Wir reagieren schnell. Qualifiziertes Personal steht oft innerhalb von 24–48 Stunden im Rahmen der Arbeitnehmerüberlassung bereit.",
    color: "blue",
  },
  {
    icon: Users,
    title: "Alle Qualifikationsstufen aus einer Hand",
    body: "Von der Pflegehilfskraft bis zur Fachgesundheits- und Krankenpflegerin ITS – wir besetzen jede Position mit vorgeprüftem Personal.",
    color: "orange",
  },
  {
    icon: FileText,
    title: "Rechtssicher nach AÜG",
    body: "Unsere unbefristete AÜG-Erlaubnis der Bundesagentur für Arbeit (Regionaldirektion Berlin-Brandenburg) schützt Sie vor rechtlichen Risiken.",
    color: "sky",
  },
];

const ablauf = [
  { num: "01", title: "Anfrage", desc: "Sie schildern uns Ihren Bedarf – telefonisch oder per Formular. Wir melden uns innerhalb von 2 Stunden." },
  { num: "02", title: "Matching", desc: "Wir prüfen unseren Personalpool und schlagen passende, vorqualifizierte Fachkräfte vor." },
  { num: "03", title: "Einsatzstart", desc: "Die Fachkraft startet i.d.R. taggleich oder innerhalb 48h. Wir bleiben Ihr Ansprechpartner während des Einsatzes." },
  { num: "04", title: "Abrechnung", desc: "Monatliche Abrechnung zum vereinbarten Verrechnungssatz. Transparent, ohne Überraschungen." },
];

const faqItems = [
  {
    q: "Was kostet Arbeitnehmerüberlassung wirklich?",
    a: "Sie zahlen einen Verrechnungssatz pro Stunde. Darin enthalten: Bruttolohn, Sozialabgaben, Urlaub, Lohnfortzahlung im Krankheitsfall, Verwaltung. Kein Aufschlag, keine versteckten Kosten. Konkrete Sätze besprechen wir in einem kurzen Gespräch – sie richten sich nach Qualifikation und Einsatzdauer.",
  },
  {
    q: "Haftet Persos wenn eine Fachkraft einen Fehler macht?",
    a: "Die Fachkraft ist nach AÜG in Ihre betriebliche Weisungsstruktur integriert. Für Schäden aus der fachlichen Anleitung liegt die Verantwortung beim Entleiher. Persos haftet als Arbeitgeber für Schäden, die aus der mangelnden Qualifikation entstehen – daher prüfen wir jede Fachkraft persönlich.",
  },
  {
    q: "Wie lange kann ich eine Fachkraft leihen?",
    a: "Nach § 1 Abs. 1b AÜG maximal 18 aufeinanderfolgende Monate bei demselben Entleiher. Danach ist eine Übernahme in Festanstellung möglich – was viele unserer Kliniken aktiv nutzen.",
  },
  {
    q: "Kann ich die Fachkraft übernehmen?",
    a: "Ja. Eine Übernahme in Festanstellung ist nach der gesetzlichen Überlassungshöchstdauer möglich. Sprechen Sie uns an – wir regeln das fair und unkompliziert.",
  },
];

const ArbeitnehmerueberlassungPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const scrollToAnfrage = () => document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <LeistungHero
        label="Für Einrichtungen & Kliniken"
        headline="Pflegepersonal kurzfristig –"
        headlineAccent="risikofrei nach AÜG."
        subline="Qualifizierte Fachkräfte und Hilfskräfte auf Abruf. Wir bleiben der Arbeitgeber – Sie zahlen nur den Verrechnungssatz. Taggleich bis 48h einsatzbereit."
        ctaPrimary="Jetzt Personal anfragen"
        onAnfrage={scrollToAnfrage}
      />

      {/* Vorteile – Sticky Card Stack auf Mobile */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Warum Persos AÜG</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Flexibilität ohne Risiko –<br />
              <GradientText>das ist unser Versprechen</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack
            className="grid md:grid-cols-2 gap-6"
            variant="light"
          >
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
            <SectionLabel className="justify-center">So funktioniert's</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Von der Anfrage zum Einsatz –<br />
              <GradientText>in 4 Schritten</GradientText>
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

      {/* Qualifikationen – was wir besetzen */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Unser Personalpool</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Alle Qualifikationen –<br />
              <GradientText>aus einer Hand</GradientText>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <GlassCard className="p-8">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Pflegefachkraft / GKP / Altenpfleger/in",
                  "Fachgesundheitspfleger/in ITS, IMC, OP, ZNA",
                  "Gesundheits- und Kinderkrankenpfleger/in (GKKP)",
                  "OTA / OP-Schwester / -Pfleger",
                  "Wachkoma & Beatmungspflege",
                  "Rettungssanitäter/in & Notfallsanitäter/in",
                  "Pflegehelfer/in mit und ohne Basiskurs",
                  "Stationsassistent/in & Einzelbetreuer/in",
                  "Alten- und Krankenpflegehelfer/in (APH/KPH)",
                  "Medizinische Fachangestellte (MFA)",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-sky-500 shrink-0" />
                    <span className="text-[15px] text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                <GradientButton variant="primary" onClick={scrollToAnfrage}>
                  Jetzt Personal anfragen <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </GlassCard>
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
                <GlassCard hover={false} className="overflow-hidden">
                  <button
                    className="w-full text-left p-6 flex items-start justify-between gap-4"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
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
        service="arbeitnehmerueberlassung"
        bedarfPlaceholder="Welche Qualifikation suchen Sie? Wie viele Stunden/Schichten? Ab wann? Besondere Anforderungen?"
      />
    </main>
  );
};

export default ArbeitnehmerueberlassungPage;
