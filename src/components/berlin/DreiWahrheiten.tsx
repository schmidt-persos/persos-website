import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { ArrowRight } from "lucide-react";

const WAHRHEITEN = [
  {
    num: "01",
    icon: "⏱",
    headline: "Jede Minute wird bezahlt.",
    sub: "Nicht \"plus minus\".",
    body: "Übergaben, Einarbeitung, Dokumentation. In vielen Berliner Einrichtungen läuft die Uhr erst wenn du am Bett stehst. Bei Persos zählt die Zeit ab der ersten Minute. Das ist kein Bonus – das ist der Standard nach TV GVP. Und wir halten ihn ein.",
    proof: "TV GVP §5 – Vergütung jeder Arbeitsminute",
    cta: null,
  },
  {
    num: "02",
    icon: "📅",
    headline: "Kein ungeplantes Einspringen.",
    sub: "Kein schlechtes Gewissen.",
    body: "Dein Frei ist dein Frei. Was nicht in deinem Wunschdienstplan steht, wird nicht von dir erwartet. Kein Anruf um 6 Uhr. Kein \"wir haben sonst niemanden\". Dein Plan steht – weil wir mit 200+ Berliner Einrichtungen arbeiten und immer eine Lösung finden. Nur nicht auf deinem Rücken.",
    proof: "120.000+ Schichten besetzt – ohne Zwang",
    cta: null,
  },
  {
    num: "03",
    icon: "💶",
    headline: "Nachtdienste – brutto gleich netto.",
    sub: "Das unterschätzen fast alle.",
    body: "Zuschläge für Nacht-, Sonn- und Feiertagsdienste sind nach § 3 Nr. 31 EStG steuerfrei. Was du bekommst, behältst du. Wer bei Persos gezielt Nächte wählt, wählt damit auch gezielt mehr Geld – ohne Abzüge. Und weil du deinen Dienstplan selbst gestaltest, kannst du das auch wirklich nutzen.",
    proof: "§ 3 Nr. 31 EStG – Steuerfreiheit von Schichtzuschlägen",
    cta: "/quiz/",
  },
];

const DreiWahrheiten = () => (
  <section className="py-20 md:py-28 bg-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-40 pointer-events-none"
      style={{ background: "hsl(213,72%,39%)" }} />

    <div className="container mx-auto px-4 relative z-10">
      <AnimatedSection className="text-center mb-14">
        <SectionLabel className="justify-center">Was Persos wirklich anders macht</SectionLabel>
        <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-slate-900 mb-4 leading-tight">
          Drei Dinge. Kein Marketing.
        </h2>
        <p className="text-slate-400 text-[16px] max-w-lg mx-auto font-body">
          Alle behaupten das. Wir zeigen warum es bei uns stimmt.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {WAHRHEITEN.map((w, i) => (
          <AnimatedSection key={w.num} delay={i * 100}>
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner !p-7 flex flex-col h-full">
                {/* Icon + Number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl">{w.icon}</span>
                  <span className="font-heading font-extrabold text-[13px] text-slate-200 tracking-[0.2em]">{w.num}</span>
                </div>

                <h3 className="font-heading font-extrabold text-[19px] md:text-[21px] text-slate-900 leading-snug mb-1">
                  {w.headline}
                </h3>
                <p className="text-slate-400 text-[13px] font-body mb-4 italic">{w.sub}</p>

                <p className="text-slate-600 text-[14px] font-body leading-relaxed flex-1 mb-5">
                  {w.body}
                </p>

                {/* Proof – Persos-style: subtle, no border */}
                <div className="bg-slate-50 rounded-xl px-3 py-2.5 text-[11px] font-heading font-semibold text-slate-400 mb-4">
                  § {w.proof}
                </div>

                {w.cta && (
                  <a href={w.cta}
                    className="inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-sky-700 hover:text-sky-800 transition-colors">
                    Vorteile entdecken <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default DreiWahrheiten;
