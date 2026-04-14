import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";

const BEZIRKE = [
  { name: "Mitte", count: "18+", type: "Kliniken & Pflegeheime", highlights: ["Charité – CCM", "DRK Kliniken Mitte", "Vivantes Am Urban"] },
  { name: "Charlottenburg", count: "14+", type: "Kliniken & ambulant", highlights: ["Charité – CVK", "Caritas-Klinik St. Anna", "DRK Westend"] },
  { name: "Neukölln", count: "12+", type: "Kliniken & Pflegeheime", highlights: ["Vivantes Klinikum Neukölln", "Pflegeheime Neukölln", "Ambulante Dienste"] },
  { name: "Friedrichshain", count: "10+", type: "Kliniken & Reha", highlights: ["Vivantes Friedrichshain", "Reha-Einrichtungen", "Pflegeheime"] },
  { name: "Wedding", count: "9+", type: "Uni-Kliniken", highlights: ["Charité – Virchow-Klinikum", "Ambulante Dienste", "Pflegeeinrichtungen"] },
  { name: "Spandau", count: "9+", type: "Kliniken & Pflegeheime", highlights: ["Vivantes Klinikum Spandau", "Ev. Waldkrankenhaus", "Pflegeheime Spandau"] },
  { name: "Köpenick", count: "7+", type: "Kliniken & ambulant", highlights: ["DRK Kliniken Köpenick", "Ambulante Pflege", "Seniorenresidenzen"] },
  { name: "Prenzlauer Berg", count: "7+", type: "Praxen & Pflegeheime", highlights: ["Park-Klinik Weißensee", "MVZ Prenzlauer Berg", "Pflegeeinrichtungen"] },
  { name: "Steglitz", count: "8+", type: "Kliniken & Reha", highlights: ["Helios Emil von Behring", "MEDIAN Kliniken", "Pflegeheime Steglitz"] },
  { name: "Reinickendorf", count: "6+", type: "Kliniken & Pflegeheime", highlights: ["Caritas-Klinik Dominikus", "Pflegeheime", "Ambulante Dienste"] },
  { name: "Pankow", count: "7+", type: "Kliniken & Heime", highlights: ["Helios Klinikum Berlin-Buch", "Ev. Krankenhaus Herzberge", "Pflegeheime"] },
  { name: "Lichtenberg", count: "6+", type: "Kliniken & Pflege", highlights: ["Sana Klinikum Lichtenberg", "Pflegeeinrichtungen Ost", "Ambulante Dienste"] },
];

const BezirkGrid = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-slate-900 overflow-hidden relative">
      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-14">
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-white/6 rounded-2xl overflow-hidden border border-white/8">
            {BEZIRKE.map((b, i) => (
              <div
                key={b.name}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative bg-slate-900 p-5 md:p-6 cursor-default transition-all duration-200 group card-lift"
                style={{ background: hovered === i ? "rgba(255,255,255,0.05)" : "hsl(217,45%,9%)" }}
              >
                {/* Bottom reveal line – das visuelle Pattern */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-500"
                  style={{
                    background: "linear-gradient(90deg, hsl(213,72%,39%), hsl(27,96%,61%))",
                    transform: hovered === i ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                  }}
                />

                {/* Count badge */}
                <div className="flex items-start justify-between mb-3">
                  {/* Bezirk-Name – groß, dramatisch */}
                  <h3
                    className="font-heading font-extrabold leading-none text-white transition-colors duration-200"
                    style={{
                      fontSize: b.name.length > 10 ? "18px" : "22px",
                      letterSpacing: "-0.03em",
                      color: hovered === i ? "white" : "rgba(255,255,255,0.85)",
                    }}
                  >
                    {b.name}
                  </h3>
                  <span
                    className="font-heading font-bold text-[11px] px-2 py-0.5 rounded-full shrink-0 ml-2 transition-all duration-200"
                    style={{
                      background: hovered === i ? "rgba(249,115,22,0.2)" : "rgba(255,255,255,0.08)",
                      color: hovered === i ? "#fb923c" : "rgba(255,255,255,0.4)",
                      border: hovered === i ? "1px solid rgba(249,115,22,0.3)" : "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    {b.count}
                  </span>
                </div>

                <p className="text-white/55 text-[11px] font-heading uppercase tracking-wider mb-3">{b.type}</p>

                {/* Highlights – appear on hover */}
                <div className="overflow-hidden transition-all duration-400"
                  style={{ maxHeight: hovered === i ? "80px" : "0px", opacity: hovered === i ? 1 : 0 }}>
                  <div className="space-y-1 pt-2 border-t border-white/8">
                    {b.highlights.map(h => (
                      <div key={h} className="flex items-center gap-1.5 text-white/55 text-[11px] font-body">
                        <span className="text-orange-400/70 text-[8px]">▸</span>
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200} className="text-center mt-8">
          <p className="text-white/50 text-[13px] font-body">
            Nicht in deinem Bezirk? Kein Problem.{" "}
            <a href="tel:+4930208475040" className="text-sky-400/70 hover:text-sky-400 transition-colors">+49 30 208 475 040</a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default BezirkGrid;
