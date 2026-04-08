import { useState } from "react";
import { ArrowRight, Brain, Heart, MessageSquare, Zap, BarChart3, Users } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import LeistungHero from "@/components/kliniken/LeistungHero";
import LeistungAnfrageForm from "@/components/kliniken/LeistungAnfrageForm";
import BjoernSection from "@/components/shared/BjoernSection";

const module = [
  {
    icon: Brain,
    title: "Stressmanagement & Burnout-Prävention",
    body: "Pflegekräfte gehören zu den am stärksten Burnout-gefährdeten Berufsgruppen. Unser Coaching gibt Ihrem Team konkrete Techniken zur Stressregulation – nicht Theorie, sondern sofort anwendbar auf der Station.",
    color: "sky",
    dauer: "1 Tag oder 2 × halbtags",
  },
  {
    icon: MessageSquare,
    title: "Kommunikation & Konfliktmanagement",
    body: "Konflikte im Pflegeteam kosten Zeit, Nerven und im schlimmsten Fall Mitarbeitende. Wir trainieren wertschätzende Kommunikation, Deeskalation und konstruktive Konfliktlösung – für weniger Fluktuation, mehr Zusammenhalt.",
    color: "blue",
    dauer: "1–2 Tage",
  },
  {
    icon: Zap,
    title: "Motivationsarbeit & Sinnfindung",
    body: "Warum tun wir das eigentlich noch? Wenn Pflegekräfte den Sinn ihrer Arbeit verlieren, verliert die Einrichtung sie bald. Unser Motivationscoaching stärkt die intrinsische Motivation – auf Basis echter Gespräche, nicht Motivationsposters.",
    color: "orange",
    dauer: "Halbtag bis 1 Tag",
  },
  {
    icon: Heart,
    title: "Resilienz & psychische Gesundheit",
    body: "Die Pflege konfrontiert täglich mit Leid, Tod und Druck. Resilienz ist kein Persönlichkeitsmerkmal – sie ist erlernbar. Wir geben Ihrem Team Werkzeuge, die auch nach dem Coaching-Tag wirken.",
    color: "sky",
    dauer: "1 Tag",
  },
  {
    icon: Users,
    title: "Führungskräfte-Coaching",
    body: "Pflegedienstleitungen und Stationsleitungen stehen zwischen den Anforderungen der Geschäftsführung und den Bedürfnissen des Teams. Wir coachen Führungskräfte in der Pflege – individuell, praxisnah, auf ihre Situation zugeschnitten.",
    color: "blue",
    dauer: "Individuell vereinbart",
  },
  {
    icon: BarChart3,
    title: "Teambuilding & Zusammenarbeit",
    body: "Wenn Stationen gut zusammenarbeiten, sinken Fehlerquoten und Fluktuation – das ist bewiesen. Unser Teambuilding-Format baut echte Verbindungen auf, keine aufgesetzten Spielchen.",
    color: "orange",
    dauer: "1 Tag",
  },
];

const stats = [
  { end: 40, suffix: "%", label: "weniger Burnout-Fälle nach Stressmanagement-Training (Studienlage)" },
  { end: 32, suffix: "%", label: "niedrigere Fluktuation in Einrichtungen mit Teamcoaching" },
  { end: 60, suffix: "%", label: "der Pflegekräfte berichten über mangelnde Wertschätzung" },
];

const faqItems = [
  {
    q: "Findet das Coaching in unserer Einrichtung statt?",
    a: "Ja, grundsätzlich kommen wir zu Ihnen. Das reduziert Aufwand für Ihr Team und ermöglicht uns, den realen Arbeitskontext einzubeziehen. Auf Wunsch organisieren wir auch externe Locations in Berlin.",
  },
  {
    q: "Wie werden die Inhalte auf uns zugeschnitten?",
    a: "Vor jedem Coaching führen wir ein Briefing-Gespräch mit der Pflegedienstleitung. Auf Wunsch auch kurze anonyme Umfragen im Team. Die Module werden danach konkret auf Ihre Situation angepasst.",
  },
  {
    q: "Kann das Coaching während laufender Schichten stattfinden?",
    a: "Wir koordinieren Termin und Format so, dass der Betrieb so wenig wie möglich beeinträchtigt wird – halbtags, in Blöcken oder an freien Tagen. Das besprechen wir gemeinsam.",
  },
  {
    q: "Was kostet ein Coaching-Tag?",
    a: "Die Kosten richten sich nach Teilnehmerzahl, Dauer und Modulauswahl. Wir erstellen Ihnen nach dem Erstgespräch ein transparentes Angebot. Kein Honorar, keine versteckten Kosten.",
  },
];

const TeamCoachingPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const scrollToAnfrage = () => document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <LeistungHero
        label="Für Einrichtungen & Kliniken"
        headline="Ihr Pflegeteam brennt aus?"
        headlineAccent="Wir machen es wieder stark."
        subline="Praxisnahe Coachings direkt in Ihrer Einrichtung. Stressmanagement, Kommunikation, Resilienz, Führung – maßgeschneidert für die Pflege."
        ctaPrimary="Coaching anfragen"
        onAnfrage={scrollToAnfrage}
      />

      {/* Warum Coaching jetzt */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Die Realität in der Pflege</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Warum Coaching in der Pflege<br />
              <GradientText>keine Kür ist – sondern Pflicht</GradientText>
            </h2>
            <p className="text-[16px] text-slate-500 max-w-2xl mx-auto mt-4 leading-relaxed">
              Pflege ist einer der emotionalsten und physisch anspruchsvollsten Berufe überhaupt. Ohne gezielte Unterstützung führt das zu Burnout, Fluktuation und sinkender Pflegequalität.
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 100} className="text-center">
                <div className="font-heading font-extrabold text-[48px] tracking-[-0.03em] mb-2"
                  style={{ background: "var(--gradient-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  <AnimatedCounter end={s.end} suffix={s.suffix} />
                </div>
                <p className="text-[14px] text-slate-500 leading-relaxed">{s.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Module */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Unsere Coaching-Module</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Sechs Module –<br />
              <GradientText>ein stärkeres Team</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" variant="light">
            {module.map((m, i) => {
              const Icon = m.icon;
              const accent = m.color === "orange" ? "text-orange-500 bg-orange-50" : m.color === "blue" ? "text-blue-500 bg-blue-50" : "text-sky-500 bg-sky-50";
              return (
                <AnimatedSection key={m.title} delay={i * 80}>
                  <GlassCard className="p-7 h-full flex flex-col">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${accent}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-[19px] text-slate-900 mb-2">{m.title}</h3>
                    <p className="text-[14px] text-slate-500 leading-relaxed flex-1 mb-4">{m.body}</p>
                    <div className="flex items-center gap-2 mt-auto">
                      <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-slate-400">Dauer:</span>
                      <span className="text-[12px] text-slate-600 font-medium">{m.dauer}</span>
                    </div>
                  </GlassCard>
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
            <SectionLabel className="justify-center">Unser Vorgehen</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Kein Schema F –<br />
              <GradientText>jedes Coaching ist individuell</GradientText>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { num: "01", title: "Erstgespräch", desc: "Wir hören zu. Was beschäftigt das Team? Was hat die Leitung beobachtet? Erst verstehen, dann planen." },
              { num: "02", title: "Konzept", desc: "Wir entwickeln ein maßgeschneidertes Coaching-Konzept für Ihre Einrichtung und Ihren Kontext." },
              { num: "03", title: "Durchführung", desc: "Praxisnahe Sessions – direkt bei Ihnen, mit echten Situationen aus dem Pflegealltag als Grundlage." },
              { num: "04", title: "Nachbesprechung", desc: "Nach dem Coaching sprechen wir mit der Führungskraft über Erkenntnisse und nächste Schritte." },
            ].map((step, i) => (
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
              Alles zum <GradientText>Team-Coaching</GradientText>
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
        service="team_coaching"
        bedarfPlaceholder="Welche Themen beschäftigen Ihr Team? Wie viele Mitarbeitende? Welcher Zeitraum wäre passend? Haben Sie konkrete Herausforderungen die Sie beschreiben möchten?"
      />
    </main>
  );
};

export default TeamCoachingPage;
