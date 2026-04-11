import { useEffect, useRef, useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { ArrowRight } from "lucide-react";

const WAHRHEITEN = [
  {
    num: "01",
    icon: "⏱",
    accent: "from-sky-500 to-blue-600",
    accentLight: "bg-sky-50 text-sky-700 border-sky-200",
    headline: "Jede Minute wird bezahlt.",
    sub: "Nicht \"plus minus\".",
    body: "Übergaben, Einarbeitung, Dokumentation. In vielen Berliner Einrichtungen läuft die Uhr erst wenn du am Bett stehst. Bei Persos zählt die Zeit ab der ersten Minute. Das ist kein Bonus – das ist der Standard nach TV GVP. Und wir halten ihn ein.",
    proof: "TV GVP §5 – Vergütung jeder Arbeitsminute",
    cta: null,
  },
  {
    num: "02",
    icon: "📅",
    accent: "from-orange-400 to-orange-500",
    accentLight: "bg-orange-50 text-orange-700 border-orange-200",
    headline: "Kein ungeplantes Einspringen.",
    sub: "Kein schlechtes Gewissen.",
    body: "Dein Frei ist dein Frei. Was nicht in deinem Wunschdienstplan steht, wird nicht von dir erwartet. Kein Anruf um 6 Uhr. Kein \"wir haben sonst niemanden\". Dein Plan steht – weil wir mit 200+ Berliner Einrichtungen arbeiten und immer eine Lösung finden. Nur nicht auf deinem Rücken.",
    proof: "120.000+ Schichten besetzt – ohne einen einzigen Notfall-Zwang",
    cta: null,
  },
  {
    num: "03",
    icon: "💶",
    accent: "from-emerald-500 to-teal-600",
    accentLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
    headline: "Nachtdienste – brutto gleich netto.",
    sub: "Das unterschätzen fast alle.",
    body: "Zuschläge für Nacht-, Sonn- und Feiertagsdienste sind nach § 3 Nr. 31 EStG steuerfrei. Was du bekommst, behältst du. Wer bei Persos gezielt Nächte wählt, wählt damit auch gezielt mehr Geld – ohne Abzüge. Und weil du deinen Dienstplan selbst gestaltest, kannst du das auch wirklich nutzen.",
    proof: "§ 3 Nr. 31 EStG – Steuerfreiheit von Schichtzuschlägen",
    cta: "/quiz",
  },
];

// Count-up hook for the number in each card
function useCountUp(target: number, trigger: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const dur = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(ease * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [trigger, target]);
  return val;
}

const DreiWahrheiten = () => (
  <section className="py-20 md:py-28 bg-white relative overflow-hidden">
    {/* Subtle bg decoration */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-slate-50 rounded-full blur-[100px] opacity-60 pointer-events-none" />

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
            <div className="h-full rounded-[24px] border border-slate-100 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.10)] transition-all duration-300 overflow-hidden group flex flex-col">
              {/* Top accent bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${w.accent}`} />

              <div className="p-7 flex-1 flex flex-col">
                {/* Icon + Number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl">{w.icon}</span>
                  <span className="font-heading font-extrabold text-[13px] text-slate-200 tracking-[0.2em]">{w.num}</span>
                </div>

                {/* Headline */}
                <h3 className="font-heading font-extrabold text-[19px] md:text-[21px] text-slate-900 leading-snug mb-1">
                  {w.headline}
                </h3>
                <p className="text-slate-400 text-[13px] font-body mb-4 italic">{w.sub}</p>

                {/* Body */}
                <p className="text-slate-600 text-[14px] font-body leading-relaxed flex-1 mb-5">
                  {w.body}
                </p>

                {/* Proof badge */}
                <div className={`inline-flex items-center gap-2 border rounded-lg px-3 py-2 text-[11px] font-heading font-semibold ${w.accentLight} mb-4`}>
                  <span className="opacity-60">§</span>
                  {w.proof}
                </div>

                {/* Optional CTA */}
                {w.cta && (
                  <a href={w.cta}
                    className="inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-slate-500 hover:text-slate-900 transition-colors group-hover:gap-2.5 duration-200">
                    Gehalt berechnen <ArrowRight className="w-3.5 h-3.5" />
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
