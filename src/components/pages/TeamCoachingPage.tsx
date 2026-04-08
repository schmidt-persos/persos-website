import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import BjoernSection from "@/components/shared/BjoernSection";
import LeistungAnfrageForm from "@/components/kliniken/LeistungAnfrageForm";
import {
  BrainCoachIcon, HeartResilienceIcon, TeamBuildIcon,
  PartnershipIcon, FastResponseIcon, AlwaysAvailableIcon,
} from "@/components/kliniken/KlinikenTrustIcons";

const stats = [
  { end: 40, suffix: "%", label: "weniger Burnout-Fälle nach gezieltem Stressmanagement-Training" },
  { end: 32, suffix: "%", label: "niedrigere Fluktuation in Einrichtungen mit regelmäßigem Teamcoaching" },
  { end: 60, suffix: "%", label: "der Pflegekräfte berichten über fehlende Wertschätzung am Arbeitsplatz" },
];

const module = [
  { Icon: BrainCoachIcon, bg: "bg-sky-50", title: "Stressmanagement & Burnout-Prävention", dauer: "1 Tag oder 2 × halbtags", body: "Pflegekräfte gehören zu den am stärksten burnoutgefährdeten Berufsgruppen. Unser Coaching vermittelt konkrete Techniken zur Stressregulation – sofort anwendbar auf der Station, nicht nur in der Theorie." },
  { Icon: PartnershipIcon, bg: "bg-sky-50", title: "Kommunikation & Konfliktmanagement", dauer: "1–2 Tage", body: "Konflikte im Pflegeteam kosten Zeit, Nerven und im schlimmsten Fall Mitarbeitende. Wir trainieren wertschätzende Kommunikation, Deeskalation und konstruktive Konfliktlösung." },
  { Icon: FastResponseIcon, bg: "bg-sky-50", title: "Motivationsarbeit & Sinnfindung", dauer: "Halbtag bis 1 Tag", body: "Wenn Pflegekräfte den Sinn ihrer Arbeit verlieren, verliert die Einrichtung sie bald. Unser Motivationscoaching stärkt die intrinsische Motivation – auf Basis echter Gespräche." },
  { Icon: HeartResilienceIcon, bg: "bg-orange-50", title: "Resilienz & psychische Gesundheit", dauer: "1 Tag", body: "Die Pflege konfrontiert täglich mit Leid, Tod und Druck. Resilienz ist kein Persönlichkeitsmerkmal – sie ist erlernbar. Wir geben Ihrem Team Werkzeuge die auch nach dem Coaching-Tag wirken." },
  { Icon: AlwaysAvailableIcon, bg: "bg-sky-50", title: "Führungskräfte-Coaching", dauer: "Individuell vereinbart", body: "PDL und Stationsleitungen stehen zwischen Geschäftsführung und Team. Wir coachen Führungskräfte in der Pflege – individuell, praxisnah, auf ihre konkrete Situation zugeschnitten." },
  { Icon: TeamBuildIcon, bg: "bg-sky-50", title: "Teambuilding & Zusammenarbeit", dauer: "1 Tag", body: "Wenn Stationen gut zusammenarbeiten, sinken Fehlerquoten und Fluktuation. Unser Teambuilding-Format baut echte Verbindungen auf – keine aufgesetzten Spielchen." },
];

const ablauf = [
  { num: "01", title: "Erstgespräch", desc: "Wir hören zu. Was beschäftigt das Team? Erst verstehen, dann planen." },
  { num: "02", title: "Konzept", desc: "Maßgeschneidertes Coaching für Ihre Einrichtung und Ihren Kontext." },
  { num: "03", title: "Durchführung", desc: "Praxisnah – direkt bei Ihnen, mit echten Situationen als Grundlage." },
  { num: "04", title: "Nachbesprechung", desc: "Erkenntnisse und konkrete nächste Schritte mit der Führungskraft." },
];

const faqItems = [
  { q: "Findet das Coaching bei uns statt?", a: "Ja, grundsätzlich kommen wir zu Ihnen. Das reduziert den Aufwand für Ihr Team und ermöglicht uns, den realen Arbeitskontext einzubeziehen. Auf Wunsch organisieren wir auch externe Locations in Berlin." },
  { q: "Wie werden die Inhalte auf uns zugeschnitten?", a: "Vor jedem Coaching führen wir ein Briefing-Gespräch mit der Pflegedienstleitung. Auf Wunsch auch kurze anonyme Umfragen im Team. Die Module werden dann konkret auf Ihre Situation angepasst." },
  { q: "Kann das Coaching während laufender Schichten stattfinden?", a: "Wir koordinieren Termin und Format so, dass der Betrieb so wenig wie möglich beeinträchtigt wird – halbtags, in Blöcken oder an freien Tagen. Das besprechen wir gemeinsam im Erstgespräch." },
  { q: "Was kostet ein Coaching-Tag?", a: "Die Kosten richten sich nach Teilnehmerzahl, Dauer und Modulauswahl. Wir erstellen Ihnen nach dem Erstgespräch ein transparentes Angebot. Kein verstecktes Honorar, keine Überraschungen." },
];

const TeamCoachingPage = () => {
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
              Ihr Pflegeteam brennt aus?<br />
              <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Wir machen es wieder stark.
              </span>
            </h1>
            <p className="text-[17px] md:text-[19px] text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
              Praxisnahe Coachings direkt in Ihrer Einrichtung. Stressmanagement, Kommunikation, Resilienz, Führung – maßgeschneidert für die Pflege.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <GradientButton variant="accent" onClick={scrollToAnfrage}>
                Coaching anfragen <ArrowRight className="w-4 h-4" />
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

      {/* Stats */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Die Realität in der Pflege</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Warum Coaching keine Kür ist –<br /><GradientText>sondern Pflicht</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack className="grid md:grid-cols-3 gap-5" variant="light">
            {stats.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 100}>
                <div className="persos-gradient-border h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner flex flex-col items-center text-center">
                    <div className="font-heading font-extrabold text-[48px] tracking-[-0.03em] leading-none mb-3"
                      style={{ background: "var(--gradient-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                      <AnimatedCounter end={s.end} suffix={s.suffix} />
                    </div>
                    <p className="text-[13px] text-slate-500 leading-relaxed">{s.label}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </StickyCardStack>
        </div>
      </section>

      {/* Module */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Unsere Coaching-Module</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Sechs Module –<br /><GradientText>ein stärkeres Team</GradientText>
            </h2>
          </AnimatedSection>
          <StickyCardStack className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" variant="light">
            {module.map((m, i) => {
              const Icon = m.Icon;
              return (
                <AnimatedSection key={m.title} delay={i * 70}>
                  <div className="persos-gradient-border h-full">
                    <div className="persos-gradient-border-overlay" />
                    <div className="persos-gradient-border-inner flex flex-col">
                      <div className={`w-14 h-14 rounded-2xl ${m.bg} flex items-center justify-center mb-4`}>
                        <Icon size={32} />
                      </div>
                      <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-2">{m.title}</h3>
                      <p className="text-[13px] text-slate-500 leading-relaxed flex-1 mb-4">{m.body}</p>
                      <div className="flex items-center gap-2 mt-auto pt-3 border-t border-slate-100">
                        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-slate-400">Dauer:</span>
                        <span className="text-[12px] text-slate-600 font-heading font-semibold">{m.dauer}</span>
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
            <SectionLabel className="justify-center">Unser Vorgehen</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Kein Schema F –<br /><GradientText>jedes Coaching individuell</GradientText>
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
              Alles zum <GradientText>Team-Coaching</GradientText>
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

      <LeistungAnfrageForm service="team_coaching" bedarfPlaceholder="Welche Themen beschäftigen Ihr Team? Wie viele Mitarbeitende? Welcher Zeitraum? Konkrete Herausforderungen?" />
    </main>
  );
};

export default TeamCoachingPage;
