import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { ArrowRight } from "lucide-react";

const BERUFE = [
  { label: "GKP",        festanstellung: [3100, 3900], persos: [4200, 5200], diff: 38 },
  { label: "AP",         festanstellung: [2900, 3700], persos: [3800, 4800], diff: 35 },
  { label: "FGKP ITS",   festanstellung: [3800, 4500], persos: [5200, 5800], diff: 48 },
  { label: "OTA",        festanstellung: [3400, 4200], persos: [4600, 5400], diff: 42 },
  { label: "Rettung",    festanstellung: [2800, 3600], persos: [3600, 4500], diff: 32 },
  { label: "Hilfskraft", festanstellung: [2000, 2700], persos: [2800, 3600], diff: 28 },
];

const LEFT = [
  "Dienstplan von der Station",
  "Einspringen wenn jemand fehlt",
  "Überstunden oft unbezahlt",
  "Eine Einrichtung, kein Spielraum",
];

const RIGHT = [
  "Wunschdienstplan – du entscheidest",
  "Kein ungeplantes Einspringen",
  "Jede Minute wird bezahlt",
  "200+ Berliner Einrichtungen zur Wahl",
];

const GehaltsSplit = () => {
  const [active, setActive] = useState(0);
  const beruf = BERUFE[active];
  const diff = beruf.persos[1] - beruf.festanstellung[1];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4">

        <AnimatedSection className="text-center mb-12">
          <SectionLabel className="justify-center">Gehalt in Berlin</SectionLabel>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-slate-900 mb-4 leading-tight">
            Was du jetzt verdienst.<br />
            <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
              Was du verdienen könntest.
            </span>
          </h2>
          <p className="text-slate-500 text-[17px] max-w-xl mx-auto font-body">
            Der Unterschied entsteht nicht durch mehr Arbeit – sondern durch den richtigen Arbeitgeber.
          </p>
        </AnimatedSection>

        {/* Beruf-Tabs */}
        <AnimatedSection delay={100}>
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {BERUFE.map((b, i) => (
              <button
                key={b.label}
                onClick={() => setActive(i)}
                className={`px-4 py-2 rounded-full text-[13px] font-heading font-semibold transition-all duration-200 border ${
                  active === i
                    ? "bg-slate-900 text-white border-slate-900 shadow-md"
                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-700"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Split Card – persos-gradient-border */}
        <AnimatedSection delay={150}>
          <div className="max-w-3xl mx-auto persos-gradient-border">
            <div className="persos-gradient-border-overlay" />
            <div className="persos-gradient-border-inner !p-0 overflow-hidden rounded-[18px]">
              <div className="grid md:grid-cols-2">

                {/* Festanstellung */}
                <div className="bg-slate-50 p-8 md:p-10">
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-4">
                    Festanstellung (Berlin Ø)
                  </div>
                  <div className="font-heading font-extrabold text-[42px] md:text-[52px] text-slate-700 leading-none mb-1">
                    {beruf.festanstellung[1].toLocaleString("de-DE")}€
                  </div>
                  <div className="text-slate-400 text-[14px] font-body mb-6">brutto/Monat</div>
                  <div className="space-y-2.5">
                    {LEFT.map(t => (
                      <div key={t} className="flex items-center gap-2.5 text-slate-400 text-[13px] font-body">
                        <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center shrink-0 text-[9px]">✕</span>
                        {t}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Persos */}
                <div className="bg-slate-900 p-8 md:p-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-blue-500/10 blur-[60px] pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full bg-orange-500/10 blur-[60px] pointer-events-none" />
                  <div className="relative z-10">
                    <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-orange-400 mb-4">
                      Persos Personal – außertariflich
                    </div>
                    <div className="font-heading font-extrabold text-[42px] md:text-[52px] text-white leading-none mb-1">
                      {beruf.persos[1].toLocaleString("de-DE")}€
                    </div>
                    <div className="text-white/40 text-[14px] font-body mb-6">brutto/Monat*</div>
                    <div className="space-y-2.5 mb-6">
                      {RIGHT.map(t => (
                        <div key={t} className="flex items-center gap-2.5 text-white/80 text-[13px] font-body">
                          <span className="w-4 h-4 rounded-full bg-emerald-500/25 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400 text-[9px] font-bold">✓</span>
                          {t}
                        </div>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-400/30 rounded-full px-4 py-2">
                      <span className="text-orange-300 font-heading font-bold text-[13px]">
                        +{diff.toLocaleString("de-DE")}€ mehr / Monat
                      </span>
                      <span className="text-orange-400/60 text-[11px]">= +{beruf.diff}%</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* CTA bar außerhalb der Card */}
          <div className="max-w-3xl mx-auto mt-4 bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/80 text-[13px] font-body">
              *Inkl. steuerfreier Zuschläge nach TV GVP. Individuell je nach Qualifikation.
            </p>
            <a href="/quiz"
              className="shrink-0 inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 rounded-xl px-5 py-2.5 text-white text-[13px] font-heading font-semibold transition-all duration-200 whitespace-nowrap">
              Mein Vorteilsprofil berechnen <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </AnimatedSection>

        <p className="text-center text-slate-400 text-[12px] font-body mt-5">
          Basiswerte TV GVP 2026. Festanstellungs-Ø basiert auf aktuellen Berliner Stellenanzeigen.
        </p>

      </div>
    </section>
  );
};

export default GehaltsSplit;
