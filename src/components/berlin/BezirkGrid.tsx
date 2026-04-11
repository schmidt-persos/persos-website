import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";

const BEZIRKE = [
  {
    name: "Mitte",
    count: "18+",
    type: "Kliniken & Pflegeheime",
    color: "from-blue-600 to-blue-700",
    highlights: ["Charité – CCM", "DRK Kliniken Mitte", "Vivantes Am Urban"],
  },
  {
    name: "Charlottenburg",
    count: "14+",
    type: "Kliniken & ambulant",
    color: "from-sky-500 to-blue-600",
    highlights: ["Charité – CVK", "Caritas-Klinik St. Anna", "DRK Westend"],
  },
  {
    name: "Neukölln",
    count: "12+",
    type: "Kliniken & Pflegeheime",
    color: "from-indigo-500 to-blue-600",
    highlights: ["Vivantes Klinikum Neukölln", "Pflegeheime Neukölln", "Ambulante Dienste"],
  },
  {
    name: "Friedrichshain",
    count: "10+",
    type: "Kliniken & Reha",
    color: "from-blue-500 to-indigo-600",
    highlights: ["Vivantes Friedrichshain", "Reha-Einrichtungen", "Pflegeheime"],
  },
  {
    name: "Wedding",
    count: "9+",
    type: "Uni-Kliniken",
    color: "from-sky-600 to-blue-700",
    highlights: ["Charité – Virchow-Klinikum", "Ambulante Dienste Wedding", "Pflegeeinrichtungen"],
  },
  {
    name: "Spandau",
    count: "9+",
    type: "Kliniken & Pflegeheime",
    color: "from-blue-600 to-sky-700",
    highlights: ["Vivantes Klinikum Spandau", "Ev. Waldkrankenhaus", "Pflegeheime Spandau"],
  },
  {
    name: "Köpenick",
    count: "7+",
    type: "Kliniken & ambulant",
    color: "from-teal-600 to-blue-600",
    highlights: ["DRK Kliniken Köpenick", "Ambulante Pflege", "Seniorenresidenzen"],
  },
  {
    name: "Prenzlauer Berg",
    count: "7+",
    type: "Praxen & Pflegeheime",
    color: "from-blue-500 to-teal-600",
    highlights: ["Park-Klinik Weißensee", "MVZ Prenzlauer Berg", "Pflegeeinrichtungen"],
  },
  {
    name: "Steglitz",
    count: "8+",
    type: "Kliniken & Reha",
    color: "from-sky-500 to-indigo-500",
    highlights: ["Helios Emil von Behring", "MEDIAN Kliniken", "Pflegeheime Steglitz"],
  },
  {
    name: "Reinickendorf",
    count: "6+",
    type: "Kliniken & Pflegeheime",
    color: "from-indigo-600 to-blue-500",
    highlights: ["Caritas-Klinik Dominikus", "Pflegeheime Reinickendorf", "Ambulante Dienste"],
  },
  {
    name: "Pankow",
    count: "7+",
    type: "Kliniken & Heime",
    color: "from-blue-600 to-indigo-500",
    highlights: ["Helios Klinikum Berlin-Buch", "Ev. Krankenhaus Herzberge", "Pflegeheime"],
  },
  {
    name: "Lichtenberg",
    count: "6+",
    type: "Kliniken & Pflege",
    color: "from-sky-600 to-blue-500",
    highlights: ["Sana Klinikum Lichtenberg", "Pflegeeinrichtungen Ost", "Ambulante Dienste"],
  },
];

const BezirkGrid = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-slate-900 overflow-hidden relative">
      {/* Background grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-12">
          <SectionLabel className="justify-center" withBar={false}>
            <span className="text-orange-400">Berlin – alle 12 Bezirke</span>
          </SectionLabel>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-white mb-4 leading-tight">
            Du wählst deinen Kiez.<br />
            <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">Wir finden die Klinik.</span>
          </h2>
          <p className="text-white/50 text-[16px] max-w-xl mx-auto font-body leading-relaxed">
            Wohnortnahe Einsätze haben Vorrang. Kein Grund mehr, quer durch Berlin zu fahren.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {BEZIRKE.map((b, i) => (
              <div
                key={b.name}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative rounded-2xl border border-white/10 overflow-hidden cursor-default group transition-all duration-300 hover:border-white/25 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                style={{ background: hovered === i ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)" }}
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${b.color} opacity-70 group-hover:opacity-100 transition-opacity`} />

                <div className="p-4 md:p-5">
                  {/* Count badge */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-heading font-extrabold text-[22px] text-white leading-none">{b.name}</span>
                    <span className={`bg-gradient-to-r ${b.color} text-white text-[11px] font-heading font-bold px-2 py-0.5 rounded-full shrink-0`}>
                      {b.count}
                    </span>
                  </div>
                  <p className="text-white/40 text-[12px] font-heading mb-3">{b.type}</p>

                  {/* Highlights – appear on hover */}
                  <div className={`overflow-hidden transition-all duration-300 ${hovered === i ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="space-y-1 pt-2 border-t border-white/8">
                      {b.highlights.map(h => (
                        <div key={h} className="flex items-center gap-1.5 text-white/60 text-[11px] font-body">
                          <span className="text-orange-400 text-[8px]">▸</span>
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hover CTA */}
                  <div className={`overflow-hidden transition-all duration-300 ${hovered === i ? "max-h-10 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                    <a href="/pflegekraefte#bewerbung"
                      className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 text-[11px] font-heading font-semibold transition-colors">
                      Jobs in {b.name} ansehen →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200} className="text-center mt-10">
          <p className="text-white/30 text-[13px] font-body">
            Nicht in deinem Bezirk? Kein Problem – ruf uns an, wir finden eine Lösung.{" "}
            <a href="tel:+4930208475040" className="text-sky-400/70 hover:text-sky-400 transition-colors">030 208 475 040</a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default BezirkGrid;
