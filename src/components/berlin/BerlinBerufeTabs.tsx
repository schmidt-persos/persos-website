import { useState } from "react";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";

const BERUFE = [
  {
    id: "gkp", label: "GKP", icon: "🩺",
    full: "Gesundheits- & Krankenpfleger/in",
    gehalt: "bis 5.200€", diff: "+38%", color: "sky",
    highlights: ["Alle Berliner Kliniken", "Wunschdienstplan ab Tag 1", "ITS/ZNA-Einsätze möglich"],
    jobHref: "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp",
    offene: 12,
  },
  {
    id: "ap", label: "AP", icon: "🤝",
    full: "Altenpfleger/in",
    gehalt: "bis 4.800€", diff: "+35%", color: "blue",
    highlights: ["Pflegeheime & ambulant Berlin", "Wohnortnah einsetzen", "Dauereinsätze möglich"],
    jobHref: "/jobs/job-als-examinierte-altenpfleger-in-ap",
    offene: 8,
  },
  {
    id: "fgkp", label: "FGKP", icon: "🎓",
    full: "Fachkraft mit Weiterbildung",
    gehalt: "bis 5.800€", diff: "+48%", color: "indigo",
    highlights: ["ITS, Anästhesie, IMC, OP", "Höchste außertarifliche Vergütung", "Charité & Vivantes"],
    jobHref: "/jobs/fgkp-its",
    offene: 6,
  },
  {
    id: "ota", label: "OTA", icon: "🔬",
    full: "Operationstechnische/r Assistent/in",
    gehalt: "bis 5.400€", diff: "+42%", color: "sky",
    highlights: ["OP-Pflege & Funktionsdienst", "Alle Berliner Klinik-Verbünde", "Direkteinsatz möglich"],
    jobHref: "/jobs/job-als-ota-op-schwester",
    offene: 4,
  },
  {
    id: "rettung", label: "Rettung", icon: "🚑",
    full: "RS / Notfallsanitäter/in",
    gehalt: "bis 4.500€", diff: "+32%", color: "orange",
    highlights: ["Berliner Rettungsdienst", "Notaufnahmen & ZNA", "Flexible Einsatzplanung"],
    jobHref: "/jobs/job-als-rettungssanitaeter-in",
    offene: 3,
  },
  {
    id: "hilfe", label: "Hilfskräfte", icon: "🧑‍⚕️",
    full: "Pflegefachassistent/in & Helfer",
    gehalt: "bis 3.600€", diff: "+28%", color: "emerald",
    highlights: ["Top Bezahlung über Markt", "Alle Einrichtungstypen", "Einstieg auch ohne Vorerfahrung"],
    jobHref: "/jobs/job-als-pflegehelfer-in-ph",
    offene: 5,
  },
];

const COLOR_MAP: Record<string, { tab: string; badge: string; bar: string }> = {
  sky:     { tab: "bg-sky-500 text-white",     badge: "bg-sky-50 text-sky-700 border-sky-200",     bar: "from-sky-400 to-blue-500" },
  blue:    { tab: "bg-blue-600 text-white",    badge: "bg-blue-50 text-blue-700 border-blue-200",    bar: "from-blue-400 to-blue-600" },
  indigo:  { tab: "bg-indigo-600 text-white",  badge: "bg-indigo-50 text-indigo-700 border-indigo-200", bar: "from-indigo-400 to-indigo-600" },
  orange:  { tab: "bg-orange-500 text-white",  badge: "bg-orange-50 text-orange-700 border-orange-200", bar: "from-orange-400 to-orange-500" },
  emerald: { tab: "bg-emerald-600 text-white", badge: "bg-emerald-50 text-emerald-700 border-emerald-200", bar: "from-emerald-400 to-emerald-600" },
};

const BerlinBerufeTabs = () => {
  const [active, setActive] = useState(0);
  const b = BERUFE[active];
  const colors = COLOR_MAP[b.color];

  return (
    <section className="py-20 md:py-28 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-10">
          <SectionLabel className="justify-center">Für wen wir da sind in Berlin</SectionLabel>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-slate-900 mb-3 leading-tight">
            Dein Beruf. Dein Gehalt. Dein Kiez.
          </h2>
          <p className="text-slate-400 text-[16px] max-w-lg mx-auto font-body">
            Von Intensivpflege bis Hilfskraft – wir haben für jede Qualifikation offene Stellen in Berlin.
          </p>
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection delay={100}>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {BERUFE.map((beruf, i) => (
              <button
                key={beruf.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-heading font-semibold transition-all duration-200 border ${
                  active === i
                    ? `${COLOR_MAP[beruf.color].tab} border-transparent shadow-md`
                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                }`}
              >
                <span>{beruf.icon}</span>
                {beruf.label}
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active === i ? "bg-white/25 text-white" : "bg-slate-100 text-slate-400"}`}>
                  {beruf.offene}
                </span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Content Card */}
        <AnimatedSection delay={150}>
          <div className="max-w-3xl mx-auto rounded-[28px] bg-white border border-slate-200 shadow-[0_8px_48px_rgba(0,0,0,0.07)] overflow-hidden">
            {/* Top bar */}
            <div className={`h-1.5 w-full bg-gradient-to-r ${colors.bar}`} />

            <div className="grid md:grid-cols-2 gap-0">
              {/* Left */}
              <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-100">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{b.icon}</span>
                  <div>
                    <p className="font-heading font-extrabold text-[18px] text-slate-900">{b.label}</p>
                    <p className="text-slate-400 text-[12px] font-body">{b.full}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-1">Gehaltspotenzial Berlin</div>
                  <div className="font-heading font-extrabold text-[40px] text-slate-900 leading-none">{b.gehalt}</div>
                  <div className="text-[13px] font-body text-slate-400">brutto/Monat* inkl. steuerfreier Zuschläge</div>
                </div>

                <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 text-[12px] font-heading font-bold ${colors.badge} mb-6`}>
                  Außertariflich {b.diff} über Tarif
                </div>

                <div className="space-y-2">
                  {b.highlights.map(h => (
                    <div key={h} className="flex items-center gap-2.5 text-slate-600 text-[13px] font-body">
                      <span className="w-4 h-4 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-500 text-[9px] font-bold">✓</span>
                      {h}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="p-8 md:p-10 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-4">{b.offene} offene Stellen in Berlin</div>

                  <div className="space-y-3 mb-8">
                    {["30 Sekunden bewerben", "Antwort in 24h", "Keine Unterlagen nötig", "Wunschdienstplan von Anfang an"].map(t => (
                      <div key={t} className="flex items-center gap-2.5 text-[14px] font-body text-slate-700">
                        <span className="text-orange-400">→</span> {t}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <a href="/pflegekraefte#bewerbung"
                    className="block w-full h-[50px] rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white text-[14px] font-heading font-bold text-center flex items-center justify-center gap-2 transition-all duration-200">
                    Als {b.label} bewerben <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href={b.jobHref}
                    className="block w-full h-[44px] rounded-xl border border-slate-200 hover:border-sky-300 text-slate-500 hover:text-sky-600 text-[13px] font-heading font-semibold text-center flex items-center justify-center gap-1.5 transition-all duration-200">
                    Alle {b.label}-Stellen ansehen →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default BerlinBerufeTabs;
